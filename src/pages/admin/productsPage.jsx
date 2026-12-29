import { useEffect, useState } from "react";
import { sampleProducts } from "../../assets/products";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { FaEdit, FaTrash } from "react-icons/fa";
import toast from "react-hot-toast";

export default function AdminProductPage() {
  const [products, setProducts] = useState(sampleProducts);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (isLoading == true) {
      getProducts();
    }
  }, [isLoading]);

  async function getProducts() {
    try {
      const response = await axios.get(
        import.meta.env.VITE_BACKEND_URL + "/products",
      );
      setProducts(response.data);
    } catch (e) {
      toast.error("Failed to load products");
    } finally {
      setIsLoading(false);
    }
  }

  async function deleteProduct(productId) {
    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("You should login first");
      return;
    }

    try {
      await axios.delete(
        import.meta.env.VITE_BACKEND_URL + "/products/" + productId,
        {
          headers: {
            Authorization: "Bearer " + token,
          },
        },
      );
      toast.success("product delete successfuly");
      setIsLoading(true);
      // await getProducts();
    } catch (e) {
      toast.error("product delete unsuccessfull");
    }
  }

  return (
    <div className="w-full h-full max-h-full  overflow-y-scroll relative">
      <Link
        to="/admin/add-product"
        className=" absolute right-5 bottom-5 bg-green-500 text-2xl text-white  font-bold w-12 h-12  rounded text-center flex justify-center items-center"
      >
        +
      </Link>
      {isLoading ? (
        <div className="w-full h-full flex justify-center items-center ">
          <div className="w-[70px] h-[70px]  border-[5px] border-gray-300 border-t-blue-500 rounded-full animate-spin"></div>
        </div>
      ) : (
        <table className="w-full text-center">
          <thead>
            <tr>
              <th>Product Id</th>
              <th>Name</th>
              <th> Image</th>
              <th>Labelled Price</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Delete/Update</th>
            </tr>
          </thead>

          <tbody>
            {products.map((product, index) => (
              <tr key={index}>
                <td>{product.productId}</td>
                <td>{product.name}</td>
                <td>
                  <img src={product.images[0]} className="w-[50px] h-[50px]" />
                </td>
                <td>{product.labelledPrice}</td>
                <td>{product.price}</td>
                <td>{product.stock}</td>
                <td>
                  <div className="flex justify-center items-center gap-3">
                    <FaTrash
                      onClick={() => deleteProduct(product.productId)}
                      className=" text-[20px] text-red-900 cursor-pointer"
                    />
                    <Link
                      to="/admin/edit-product"
                      state={product}
                      className=" text-[20px] text-blue-900 cursor-pointer"
                    >
                      <FaEdit />
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
