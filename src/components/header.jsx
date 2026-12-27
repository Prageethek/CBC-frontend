import { Link } from "react-router-dom";
import UserData from "./userData";
import "./header.css";

export default function Header() {
  return (
    <header className=" w-full h-[80px] flex justify-center items-center  shadow-2xl">
      <Link t0="/">
        <img
          className="w-[80px] h-[80px] object-cover"
          src="/OIP.png"
          alt="logo"
        />
      </Link>
      <div className=" flex justify-center items-center w-[calc(100%-80px)] h-full bg-red-500">
        <Link to="/"className="text-[20px] font-bold mx-2">
          Home
        </Link>
        <Link to="/products" className="text-[20px] font-bold mx-2">
          Product
        </Link>
        <Link to="/about" className="text-[20px] font-bold mx-2">
          About
        </Link>
        <Link to="/contact" className="text-[20px] font-bold mx-2" >
          Contact
        </Link>
      </div>
      <div className="w-[80px] h-full bg-blue-500"></div>
    </header>
  );
}
