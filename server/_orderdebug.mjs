const API = "http://localhost:3000/api";

async function call(path, method = "GET", body, token) {
  const headers = { "Content-Type": "application/json" };
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(API + path, { method, headers, body: body ? JSON.stringify(body) : undefined });
  let text = await res.text();
  try { text = JSON.parse(text); } catch { }
  return { status: res.status, data: text };
}

const email = `test_${Date.now()}@example.com`;
const reg = await call("/auth/register", "POST", { name: "Test User", email, password: "Test1234" });
const token = reg.data.token;
const userId = reg.data.user.id;

const products = await call("/products?limit=100");
const inStock = products.data.data.find((x) => x.stock > 1);
console.log("using product:", inStock.name, "stock:", inStock.stock, "price:", inStock.price);

const order = await call("/orders", "POST", {
  items: [{ product: inStock._id, quantity: 1 }],
  fullName: "Test User", phone: "21600000000", address: "1 rue Test", city: "Tunis",
}, token);
console.log("order result:", order.status, JSON.stringify(order.data).slice(0, 400));

// try with quantity as number explicitly JSON roundtrip (same as above)
console.log("validator file check");

// cleanup
const mongoose = await import("mongoose");
await mongoose.default.connect("mongodb://127.0.0.1:27017/biyou");
const db = mongoose.default.connection.db;
if (order.data?.data?._id) await db.collection("orders").deleteOne({ _id: new mongoose.default.Types.ObjectId(order.data.data._id) });
await db.collection("users").deleteOne({ email });
await mongoose.default.disconnect();
