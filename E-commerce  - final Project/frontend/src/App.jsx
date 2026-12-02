import Header from "./component/Header"
import Footer from "./component/Footer"
import Herosection from "./component/Herosection"
import Categories from "./component/Categories"
import Deals from "./component/Deals"
import Gift from "./component/Gift"
import Sellers from "./component/Sellers"
import Items from "./component/Items"
import Brand from "./component/Brand"
import Home from "./pages/Home"
import Collection from "./pages/Collection"

import { Route , Routes } from "react-router-dom"

function App() {
  

  return (
    <>
    <Header/>
    <Herosection/>
    <Categories/>
    <Deals/>
    <Gift/>
    <Sellers/>
    <Items/>
    <Brand/>


    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/collection" element={<Collection/>}/>
    </Routes>
    <Footer/>
    
    </>
  )
}

export default App
