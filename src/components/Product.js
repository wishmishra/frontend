import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

const Product = () => {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [prize, setPrize] = useState("");
  const [isEdit, setIsEdit] = useState(false);

  const navigate = useNavigate();
  const { id } = useParams(); // comes from /edit/:id

  // Load product data if editing
  useEffect(() => {
    if (id) {
      setIsEdit(true);
      fetch(`http://localhost:5000/api/get-product/${id}`)
        .then(async (res) => {
          if (!res.ok) throw new Error("Failed to fetch product");
          const data = await res.json();
          setName(data.name || "");
          setCategory(data.category || "");
          setPrize(data.prize || "");
        })
        .catch((err) => console.error("Error loading product:", err));
    }
  }, [id]);

  const handleSubmit = async () => {
    if (!name || !category || !prize) {
      alert("All fields are required");
      return;
    }
    const token = localStorage.getItem("token");
  

   
    try {
      const response = await fetch(
        isEdit
          ? `http://localhost:5000/api/update-product/${id}`
          : "http://localhost:5000/api/add-product",
        {
          method: isEdit ? "PUT" : "POST",
          headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
          body: JSON.stringify({ name, category, prize }),
        }
      );

      if (response.status === 204) {
        alert("Operation successful, but no response body");
        navigate("/list-product");
        return;
      }

      const result = await response.json();

      if (response.ok) {
        alert(isEdit ? "Product updated successfully!" : "Product added successfully!");
        navigate("/list-product");
      } else {
        alert(result.error || "Submit failed");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Something went wrong");
    }
  };

  return (
    <div className="register">
      <h2>{isEdit ? "Update Product" : "Add Product"}</h2>

      <input
        type="text"
        className="textbox"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter Product Name"
      />
      <br />

      <input
        type="text"
        className="textbox"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        placeholder="Enter Category"
      />
      <br />

      <input
        type="number"
        className="textbox"
        value={prize}
        onChange={(e) => setPrize(e.target.value)}
        placeholder="Enter Prize"
      />
      <br />
      

      <input
        type="submit"
        value={isEdit ? "Update Product" : "Add Product"}
        onClick={handleSubmit}
        className="button"
      />
    </div>
  );
};

export default Product;
