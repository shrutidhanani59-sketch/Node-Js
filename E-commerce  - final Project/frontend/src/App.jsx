import Header from "./component/Header"
import Footer from "./component/Footer"

import Home from "./pages/Home"
import Collection from "./pages/Collection"

import CollectionCard from "./pages/CollectionCard"

import { Route , Routes } from "react-router-dom"

function App() {
 
const product = {
  "clothing-and-accessories": [
    {
      id: 1,
      title: "Men's Gecko Fleece Pullover",
      price: 46,
      image: "https://loremflickr.com/500/500/mens,pullover"
    },
    {
      id: 2,
      title: "Women's Casual T-Shirt",
      price: 25,
      image: "https://loremflickr.com/500/500/womens,tshirt"
    },
    {
      id: 3,
      title: "Men's Denim Jacket",
      price: 65,
      image: "https://loremflickr.com/500/500/denim,jacket"
    },
    {
      id: 4,
      title: "Women's Handbag",
      price: 55,
      image: "https://loremflickr.com/500/500/womens,handbag"
    },
    {
      id: 5,
      title: "Classic Leather Belt",
      price: 20,
      image: "https://loremflickr.com/500/500/leather,belt"
    },
    {
      id: 6,
      title: "Men's Casual Sneakers",
      price: 70,
      image: "https://loremflickr.com/500/500/mens,sneakers"
    },
    {
      id: 7,
      title: "Women's Sunglasses",
      price: 30,
      image: "https://loremflickr.com/500/500/womens,sunglasses"
    },
    {
      id: 8,
      title: "Winter Wool Scarf",
      price: 18,
      image: "https://loremflickr.com/500/500/wool,scarf"
    },
    {
      id: 9,
      title: "Men's Formal Shirt",
      price: 40,
      image: "https://loremflickr.com/500/500/mens,formalshirt"
    },
    {
      id: 10,
      title: "Women's Fashion Watch",
      price: 85,
      image: "https://loremflickr.com/500/500/womens,watch"
    }
  ],

  "computers-and-printers": [
    {
      id: 11,
      title: "HP Pavilion Laptop",
      price: 650,
      image: "https://loremflickr.com/500/500/hp,laptop"
    },
    {
      id: 12,
      title: "Dell Desktop Computer",
      price: 800,
      image: "https://loremflickr.com/500/500/dell,desktop"
    },
    {
      id: 13,
      title: "Canon Inkjet Printer",
      price: 150,
      image: "https://loremflickr.com/500/500/canon,printer"
    },
    {
      id: 14,
      title: "Wireless Computer Mouse",
      price: 25,
      image: "https://loremflickr.com/500/500/wireless,mouse"
    },
    {
      id: 15,
      title: "Mechanical Gaming Keyboard",
      price: 75,
      image: "https://loremflickr.com/500/500/mechanical,keyboard"
    },
    {
      id: 16,
      title: "Samsung LED Monitor",
      price: 220,
      image: "https://loremflickr.com/500/500/led,monitor"
    },
    {
      id: 17,
      title: "HP Laser Printer",
      price: 280,
      image: "https://loremflickr.com/500/500/hp,laserprinter"
    },
    {
      id: 18,
      title: "External SSD 1TB",
      price: 110,
      image: "https://loremflickr.com/500/500/external,ssd"
    },
    {
      id: 19,
      title: "USB-C Laptop Hub",
      price: 35,
      image: "https://loremflickr.com/500/500/usb,hub"
    },
    {
      id: 20,
      title: "Webcam Full HD",
      price: 60,
      image: "https://loremflickr.com/500/500/webcam"
    }
  ]
};

  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/collection" element={<Collection />} />

        <Route
          path="/collection/category"
          element={<CollectionCard title={"CLOTH AND ACCESSORIES"} data={product["clothing-and-accessories"]} />}
        />
      </Routes>

      <Footer />
    </>
  )
}

export default App
