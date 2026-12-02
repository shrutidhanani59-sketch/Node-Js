import Header from "./component/Header"
import Footer from "./component/Footer"
import Home from "./pages/Home"
import Collection from "./pages/Collection"

import { Route , Routes } from "react-router-dom"

function App() {
  

  return (
    <>
    <Header/>

    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/collection" element={<Collection/>}/>
    </Routes>
    <Footer/>
    
    </>
  )
}

export default App
