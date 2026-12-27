import { useState } from "react";
import mediaUpload from "../../utils/mediaUpload";
import axios from "axios";
import toast from "react-hot-toast";
import { Link, useLocation, useNavigate } from "react-router-dom";

export default function EditProductPage() {
  const location = useLocation();
  const product = location.state;
  const [productId, setProductId] = useState(product.productId);
  const [name, setName] = useState(product.name);
  const [altName, setAltName] = useState(product.altName.join(","));
  const [images, setImages] = useState([]);
  const [description, setDescription] = useState(product.description);
  const [labelledPrice, setLabelledPrice] = useState(product.labelledPrice);
  const [price, setPrice] = useState(product.price);
  const [stock, setStock] = useState(product.stock);

  console.log(location);

  const navigate = useNavigate();
  let imageUrls;

  async function editProduct() {
     imageUrls = product.images;

    const promiseArray = [];

    for (let i = 0; i < images.length; i++) {
      promiseArray[i] = mediaUpload(images[i]);
    }
    try {
      if (images.length > 0) {
        imageUrls = await Promise.all(promiseArray);
      }
    } catch (e) {
      console.log(e);
    }

    const updatedProduct = {
      productId: productId,
      name: name,
      altName: altNameArray,
      images: imageUrls,
      description: description,
      labelledPrice: labelledPrice,
      price: price,
      stock: stock,
    };
    console.log(updatedProduct);

    handleUpdateProduct(updatedProduct);
  }

  const altNameArray = altName.split(",");
  const token = localStorage.getItem("token");
  if (!token) {
    toast.error("You should login first");
    return;
  }

  async function handleUpdateProduct(updatedProduct) {
    console.log("product====>", updatedProduct);

    try {
      const res = await axios.put(
        import.meta.env.VITE_BACKEND_URL + "/products/" + productId,
        updatedProduct,
        {
          headers: {
            Authorization: "Bearer " + token,
          },
        },
      );
      toast.success("product updated succesfuly");
      navigate("/admin/products");
    } catch (e) {
      toast.error("Failed to update product");
      console.log("Message =", e.response?.data?.message);
    }
  }

  return (
    <div className="w-full h-full flex flex-col justify-center items-center ">
      <div className="w-[400px] h-[500px] flex flex-col border-2 border-gray-300  items-center justify-center gap-2">
        <input
          disabled
          className="input input-bordered"
          type="text"
          placeholder="Product Id"
          value={productId}
          onChange={(e) => setProductId(e.target.value)}
        />
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Alt Names"
          value={altName}
          onChange={(e) => setAltName(e.target.value)}
        />
        <input
          type="file"
          placeholder="images"
          multiple
          onChange={(e) => setImages(e.target.files)}
        />
        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <input
          type="text"
          placeholder="Labelled Price"
          value={labelledPrice}
          onChange={(e) => setLabelledPrice(e.target.value)}
        />
        <input
          type="text"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <input
          type="text"
          placeholder="stock"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
        />
        <div className="flex flex-row justify-center items-center mt-4 gap-4">
          <button
            onClick={editProduct}
            className=" bg-blue-300 w-[120px] h-[40px] rounded-4xl text-white cursor-pointer font-bold"
          >
            Submit
          </button>
          <Link
            to="/admin/products"
            className=" bg-red-500  text-white font-bold  w-20 h-12  rounded-3xl text-center flex justify-center items-center"
          >
            cancel
          </Link>
        </div>
      </div>
    </div>
  );
}
