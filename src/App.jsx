import { Outlet } from "react-router-dom";
import Navbar from "./components/navbar/Navbar";

export default function App() {
  return (
    <div className="w-full h-screen scroll-smooth">
      <Navbar />
      <Outlet />
    </div>
  );
}
