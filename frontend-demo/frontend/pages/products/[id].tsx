import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import axios from "axios";
import { Product } from "../types/product";

export default function EditProduct() {
  const [product, setProduct] = useState<Product | null>(null);
  const router = useRouter();
  const { id } = router.query;

  useEffect(() => {
    if (!id) return;
    const token = localStorage.getItem("jwt");
    axios
      .get(`http://localhost:8080/api/products/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setProduct(res.data));
  }, [id]);

  const handleUpdate = async () => {
    const token = localStorage.getItem("jwt");
    await axios.put(`http://localhost:8080/api/products/${id}`, product, {
      headers: { Authorization: `Bearer ${token}` },
    });
    router.push("/products");
  };

  if (!product) return <div>Loading...</div>;

  return (
    <div style={{ padding: 20 }}>
      <h1>Sửa sản phẩm</h1>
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
      <button onClick={handleUpdate}>Cập nhật</button>
    </div>
  );
}
