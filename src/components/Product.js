import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaCamera } from "react-icons/fa";

const Product = () => {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [prize, setPrize] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [isEdit, setIsEdit] = useState(false);

  const navigate = useNavigate();
  const { id } = useParams(); // from /edit/:id

  // 🧠 Load product if editing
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
          // ✅ Load existing image from backend
          if (data.image) {
            // Adjust this path as per your backend static file serving
            setPreview(`http://localhost:5000/uploads/${data.image}`);
          }
        })
        .catch((err) => console.error("Error loading product:", err));
    }
  }, [id]);

  // 📸 Handle new image upload
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file)); // Preview new image
    }
  };

  // 🚀 Submit (Add / Update)
  const handleSubmit = async () => {
    if (!name || !category || !prize) {
      alert("All fields are required");
      return;
    }

    const token = localStorage.getItem("token");
    const formData = new FormData();
    formData.append("name", name);
    formData.append("category", category);
    formData.append("prize", prize);

    if (image) {
      formData.append("image", image);
    }

    try {
      const response = await fetch(
        isEdit
          ? `http://localhost:5000/api/update-product/${id}`
          : "http://localhost:5000/api/add-product",
        {
          method: isEdit ? "PUT" : "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            // ❌ Don’t set Content-Type manually when using FormData
          },
          body: formData,
        }
      );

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
    <div className="register" style={{ textAlign: "center" }}>
      <h2>{isEdit ? "Update Product" : "Add Product"}</h2>

      {/* Name */}
      <input
        type="text"
        className="textbox"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter Product Name"
        style={{
          padding: "10px",
          width: "250px",
          borderRadius: "6px",
          border: "1px solid #ccc",
          marginBottom: "10px",
        }}
      />
      <br />

      {/* Category */}
      <input
        type="text"
        className="textbox"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        placeholder="Enter Category"
        style={{
          padding: "10px",
          width: "250px",
          borderRadius: "6px",
          border: "1px solid #ccc",
          marginBottom: "10px",
        }}
      />
      <br />

      {/* Prize */}
      <input
        type="number"
        className="textbox"
        value={prize}
        onChange={(e) => setPrize(e.target.value)}
        placeholder="Enter Prize"
        style={{
          padding: "10px",
          width: "250px",
          borderRadius: "6px",
          border: "1px solid #ccc",
          marginBottom: "15px",
        }}
      />
      <br />

      {/* Hidden file input */}
      <input
        type="file"
        id="image-upload"
        accept="image/*"
        style={{ display: "none" }}
        onChange={handleImageChange}
      />

      {/* Image preview or upload icon */}
      <label
        htmlFor="image-upload"
        style={{
          display: "inline-block",
          width: "120px",
          height: "120px",
          backgroundColor: "#f8f8f8",
          border: "2px dashed #ccc",
          borderRadius: "10px",
          cursor: "pointer",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {preview ? (
          <>
            <img
              src={preview}
              alt="Preview"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
            {/* ❌ Remove image button */}
            <button
              onClick={(e) => {
                e.preventDefault();
                setPreview(null);
                setImage(null);
              }}
              style={{
                position: "absolute",
                top: "5px",
                right: "5px",
                background: "rgba(0,0,0,0.6)",
                color: "#fff",
                border: "none",
                borderRadius: "50%",
                width: "24px",
                height: "24px",
                cursor: "pointer",
              }}
            >
              ×
            </button>
          </>
        ) : (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              height: "100%",
              color: "#999",
            }}
          >
            <FaCamera size={30} />
            <span style={{ fontSize: "12px", marginTop: "5px" }}>Upload</span>
          </div>
        )}
      </label>

      <br />

      {/* Submit */}
      <input
        type="submit"
        value={isEdit ? "Update Product" : "Add Product"}
        onClick={handleSubmit}
        className="button"
        style={{
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "5px",
          padding: "10px 20px",
          marginTop: "20px",
          cursor: "pointer",
        }}
      />
    </div>
  );
};

export default Product;
