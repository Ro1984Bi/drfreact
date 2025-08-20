import { useEffect, useState } from "react";
import { deleteProduct, getProducts } from "../api/products";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

function ProductList() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();
  const loadProducts = async () => {
    const response = await getProducts();
    setProducts(response.data);
  };

  const handleDelete = async (id) => {
    await deleteProduct(id);
    toast.success("Product deleted successfully");  
    setProducts(products.filter((product) => product.id !== id));
  };

  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <div className="container mx-auto">
      <h1 className=" text-3xl font-bold text-sky-700 text-center mr-4 p-4">
        Available Products
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-3 mt-5 gap-5">
        {products.map((product) => (
          <div
            key={product.id}
            className="border p-2 m-2 text-white bg-sky-700 rounded-xl"
          >
            <h2>
              <span className="font-bold">Name: </span>
              {product.name}
            </h2>
            <h2>
              <span className="font-bold">Price: </span>
              {product.price}
            </h2>
            <p>
              <span className="font-bold">Description: </span>
              {product.description}
            </p>
            <div className=" mt-4">
              <button
                className=" bg-green-600 text-white px-2 py-1 rounded-lg"
                onClick={() => navigate(`/edit-product/${product.id}`)}
              >
                Edit
              </button>
              <button
                className=" bg-red-600 text-white px-2 py-1 rounded-lg ml-2"
                onClick={() => handleDelete(product.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
