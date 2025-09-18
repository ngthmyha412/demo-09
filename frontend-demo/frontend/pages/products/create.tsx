import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/router";
import { Product } from "../types/product";

export default function CreateProduct() {
  const [product, setProduct] = useState<Product>({ name: "", price: 0, description: "" });
  const router = useRouter();

  const handleSubmit = async () => {
    const token = localStorage.getItem("jwt");
    await axios.post("http://localhost:8080/api/products", product, {
      headers: { Authorization: `Bearer ${token}` },
    });
    router.push("/products");
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Thêm sản phẩm</h1>
      <input
        placeholder="Tên sản phẩm"
        value={product.name}
        onChange={(e) => setProduct({ ...product, name: e.target.value })}
      />
      <br />
      <input
        type="number"
        placeholder="Giá"
        value={product.price}
        onChange={(e) => setProduct({ ...product, price: Number(e.target.value) })}
      />
      <br />
      <textarea
        placeholder="Mô tả"
        value={product.description}
        onChange={(e) => setProduct({ ...product, description: e.target.value })}
      />
      <br />
      <button onClick={handleSubmit}>Lưu</button>
    </div>
  );
}
