import ReactDom from "react-dom/client";
import "./style.css";

import Navbar from "./components/NavbarMenu";
import About from "./components/About";
import Product from "./components/Products";
import Searchbar from "./components/Searchbar";
import Footer from "./components/Footer";

const root = ReactDom.createRoot(document.getElementById("root"));
root.render(
  <div>
    <Navbar></Navbar>
    <Searchbar></Searchbar>
    <Product></Product>
    <About></About>
    <Footer></Footer>
  </div>
);
