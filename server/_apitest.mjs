import mongoose from "mongoose";

const API = "http://localhost:3000/api";

async function call(path, method = "GET", body, token) {
  const headers = { "Content-Type": "application/json" };
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(API + path, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  let data = null;
  try { data = await res.json(); } catch { }
  return { status: res.status, data };
}

const results = {};

// Test 1: products list
const p = await call("/products?limit=3");
results["1. list products"] = `${p.status} (${p.data?.totalProducts} products)`;

// Test 2: register a throwaway customer
const email = `test_${Date.now()}@example.com`;
const reg = await call("/auth/register", "POST", { name: "Test User", email, password: "Test1234" });
results["2. register"] = `${reg.status} role=${reg.data?.user?.role} token=${!!reg.data?.token}`;
const token = reg.data?.token;
const userId = reg.data?.user?.id;

// Test 3: login
const login = await call("/auth/login", "POST", { email, password: "Test1234" });
results["3. login"] = `${login.status} token=${!!login.data?.token}`;

// Test 7: create order (with a real product)
const prod = await call(`/products/${p.data.data[0]._id}`);
const prodId = p.data.data[0]._id;
const staticProduct = await call("/products?limit=100");
const inStock = staticProduct.data.data.find((x) => x.stock > 1) || p.data.data[0];
const order = await call("/orders", "POST", {
  items: [{ product: inStock._id, quantity: 1 }],
  fullName: "Test User", phone: "21600000000", address: "1 rue Test", city: "Tunis",
}, token);
results["7. create order"] = `${order.status} total=${order.data?.data?.total} status=${order.data?.data?.status}`;

// Test 8: protected route without token
const noAuth = await call("/orders/mine");
results["8. protected without token"] = `${noAuth.status}`;

// Test 9: customer tries to add product
const custAdd = await call("/products", "POST", { name: "Hack", price: 1, category: "Test" }, token);
results["9. customer adds product"] = `${custAdd.status}`;

// Test 10: admin adds product (login admin)
const adminLogin = await call("/auth/login", "POST", { email: "admin@biyou.tn", password: "Admin123" });
results["3b. admin login"] = `${adminLogin.status} role=${adminLogin.data?.user?.role}`;
const adminToken = adminLogin.data?.token;
const adminAdd = await call("/products", "POST", {
  name: `Test Product ${Date.now()}`, price: 100, category: "Bagues", stock: 5,
}, adminToken);
results["10. admin adds product"] = `${adminAdd.status}`;
if (adminAdd.status === 201) {
  await call(`/products/${adminAdd.data.data._id}`, "DELETE", undefined, adminToken);
}

// Test 5/6 via API equivalent: update qty/remove handled by frontend Redux test; skip UI.
// PDF 7.3: GET /api/orders/my-orders alias check
const myOrders = await call("/orders/mine", "GET", undefined, token);
results["PDF /orders/my-orders alias"] = `${myOrders.status}`;
const myOrdersPdf = await call("/orders/my-orders", "GET", undefined, token);
results["PDF /orders/my-orders literal"] = `${myOrdersPdf.status}`;

// Cleanup: remove order and test user
await mongoose.connect("mongodb://127.0.0.1:27017/biyou");
const db = mongoose.connection.db;
if (order.data?.data?._id) await db.collection("orders").deleteOne({ _id: new mongoose.Types.ObjectId(order.data.data._id) });
if (inStock?._id) {
  // restore stock
  await db.collection("products").updateOne({ _id: new mongoose.Types.ObjectId(inStock._id) }, { $inc: { stock: 1 } });
}
if (userId) await db.collection("users").deleteOne({ _id: new mongoose.Types.ObjectId(userId) });
await mongoose.disconnect();

console.log(results);
