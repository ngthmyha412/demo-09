import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";
import { Product } from "../types/product";

export default function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);

  const fetchProducts = async () => {
    try {
      const token = localStorage.getItem("jwt");
      const res = await axios.get("http://localhost:8080/api/products", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Xóa sản phẩm này?")) return;
    const token = localStorage.getItem("jwt");
    await axios.delete(`http://localhost:8080/api/products/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchProducts();
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>Danh sách sản phẩm</h1>
      <Link href="/products/create">+ Thêm sản phẩm</Link>
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            {p.name} - {p.price}₫
            <Link href={`/products/${p.id}`}> ✏️</Link>
            <button onClick={() => handleDelete(p.id!)}>🗑️</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
