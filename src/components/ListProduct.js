import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
const ListProduct = () => {
  const [products, setProducts] = useState([]);
  const [allProducts, setAllProducts] = useState([]); // keep all products safe
  const navigate = useNavigate();
  useEffect(() => {
    fetch("http://localhost:5000/api/get-product")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setAllProducts(data); // ✅ save backup
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        alert("Failed to load products");
      });
  }, []);

  const handleDelete = async (id) => {
    const confirm = window.confirm("Are you sure you want to delete this product?");
    if (!confirm) return;

    try {
      const token = localStorage.getItem("token"); // 🔑 Get token from storage

      const res = await fetch(`http://localhost:5000/api/del-product/${id}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${token}`,  // ✅ send token
          "Content-Type": "application/json"
        }
      });

      const data = await res.json();
      if (res.ok) {
        alert(data.message);
        setProducts((prev) => prev.filter((product) => product.id !== id));
      } else {
        alert(data.error || data.message || "Failed to delete product");
      }
    } catch (error) {
      console.error("Delete error:", error);
      alert("Server error while deleting product");
    }
  };

const searchHandle = async (event) => {
    const key = event.target.value.trim();

    if (!key) {
      // ✅ reset to all products
      setProducts(allProducts);
      return;
    }

    try {
      const res = await fetch(`http://localhost:5000/api/search-product/${key}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      const data = await res.json();
      if (res.ok) {
        setProducts(data);
      } else {
        setProducts([]);
      }
    } catch (err) {
      console.error("Search error:", err);
      setProducts([]);
    }
  };


  return (
    
      <div className="container mt-4">
      <h2 className="text-center mb-4">📦 Product List</h2>

      {/* Search box */}
      <div className="mb-3">
        <input
          type="text"
          className="textbox"
          onChange={searchHandle}
          placeholder="🔍 Search Product by Name or Category"
        />
      </div>

      {products.length === 0 ? (
        <div className="alert alert-warning text-center">No products found.</div>
      ) : (
        <table className="table table-striped table-bordered text-center" style={{ margin: "auto", width: "500px" }} border={1}>
         
          <thead className="table-dark">
            <tr>
              <th>Name</th>
              <th>Category</th>
              <th>Prize</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((item) => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.category}</td>
                <td>₹{item.prize}</td>
                <td>
                  <button
                    className="btn btn-danger btn-sm me-2"
                    onClick={() => handleDelete(item.id)}
                  >
                    🗑 Delete
                  </button>
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => navigate(`/get-product/${item.id}`)}
                  >
                    ✏ Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ListProduct;