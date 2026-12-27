import Header from "../components/header";
import { Route, Routes } from "react-router-dom";

export default function Home() {
  return (
    <div className="w-full h-screen flex flex-col items-center">
      <Header />
     <div className="w-full max-h-[calc(100vh-80px)] flex flex-col items-center justify-center">
    <Routes path="/*">
    <Route path="/" element={<h1>Home </h1>}/>
    <Route path="/products" element={<h1>Prpoduct </h1>}/>
    <Route path="/about" element={<h1>About </h1>}/>
    <Route path="/contact" element={<h1>Contact </h1>}/>
    <Route path="/*" element={<h1>404 Not Found</h1>}/>
    </Routes>
     </div>
    </div>
  );
}
