import { useEffect, useState } from "react";
import { createProduct, getProductsById, updateProduct } from "../api/products";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";

function ProductForm() {
  const [product, setProduct] = useState({
    name: "",
    price: 0,
    description: "",
  });

  const navigate = useNavigate();

  const params = useParams();

  useEffect(() => {
    const getProduct = async () => {
      if (params.id) {
        const response = await getProductsById(params.id);
        setProduct(response.data);
      }
    };
    getProduct();
  }, [params.id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (params.id) {
      await updateProduct(params.id, product);
      toast.success("Product updated successfully");
    }else{
      await createProduct(product);
      toast.success("Product created successfully");
    }
    
    navigate("/");
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-sky-700 text-sm font-bold mb-2">
            Product Name
          </label>
          <input
            type="text"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            onChange={(e) => setProduct({ ...product, name: e.target.value })} value={product.name}
          />
        </div>
        <div className="mb-4">
          <label className="block text-sky-700 text-sm font-bold mb-2">
            Product Price
          </label>
          <input
            type="number"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            onChange={(e) => setProduct({ ...product, price: e.target.value })} value={product.price}
          />
        </div>
        <div className="mb-4">
          <label className="block text-sky-700 text-sm font-bold mb-2">
            Product Description
          </label>
          <textarea
            type="text"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            onChange={(e) =>
              setProduct({ ...product, description: e.target.value })
            } value={product.description}
          />
        </div>
        <div className=" mt-4">
          <button className="bg-sky-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline">
            Submit
          </button>
          <button
            className=" bg-red-700 text-white font-bold py-2 px-4 rounded ml-2"
            onClick={() => navigate("/")}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default ProductForm;
