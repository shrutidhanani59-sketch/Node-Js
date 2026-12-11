

import Header from "./component/Header";
import Footer from "./component/Footer";

import Home from "./pages/Home";
import Collection from "./pages/Collection";
import CollectionCard from "./pages/CollectionCard";

import Account from "./pages/Account"
import Blog from "./pages/Blog"
import About from "./pages/About"
import Sale from "./pages/Sale"
import Addproduct from "../src/admin/pages/Addproduct"

import Catalog from "./pages/Catalog";

import { Route , Routes } from "react-router-dom";


function App() {
  


  return (
   
   <>
      <Header />

      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/Home" element={<Home />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/about-us" element={<About />} />
        <Route path="/sale" element={<Sale />} />
        <Route path="/account" element={<Account />} />
        <Route path="/addproduct" element={<Addproduct />} />
        <Route path="/collection" element={<Collection />} />
        <Route path="/collection/:category" element={<CollectionCard />} />
       

        <Route path="/catalog" element={<Catalog />} />
       
        
      </Routes>

      <Footer />
   
   </>
   
  );
}

export default App;