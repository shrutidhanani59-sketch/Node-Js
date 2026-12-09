

import Header from "./component/Header";
import Footer from "./component/Footer";

import Home from "./pages/Home";
import Collection from "./pages/Collection";
import CollectionCard from "./pages/CollectionCard";
import CollectionCardData from "./pages/CollectionCardData";
import Account from "./pages/Account"
import Blog from "./pages/Blog"
import About from "./pages/About"
import Sale from "./pages/Sale"
import Addproduct from "../src/admin/pages/Addproduct"

import Catalog from "./pages/Catalog";
import CatalogData from "./pages/catalogData";
import SaleData from "./pages/SaleData";
import { Route , Routes } from "react-router-dom";


function App() {
  
  const product = {
  "clothing-and-accessories": [
    { id: 1, title: "Men's Gecko Fleece Pullover",  price: 46,  image: "https://images.pexels.com/photos/14440412/pexels-photo-14440412.jpeg" },
    {  id: 2, title: "Women's Casual T-Shirt",  price: 25, image: "https://images.pexels.com/photos/14440412/pexels-photo-14440412.jpeg"},
    {  id: 3, title: "Men's Denim Jacket",  price: 65, image: "https://images.pexels.com/photos/14440412/pexels-photo-14440412.jpeg" },
    {  id: 4,  title: "Women's Handbag",  price: 55,  image: "https://images.pexels.com/photos/14440412/pexels-photo-14440412.jpeg"  },
    {  id: 5,  title: "Classic Leather Belt",  price: 20,  image: "https://images.pexels.com/photos/14440412/pexels-photo-14440412.jpeg"},
    {  id: 6, title: "Men's Casual Sneakers",  price: 70,  image: "https://images.pexels.com/photos/14440412/pexels-photo-14440412.jpeg" },
    { id: 7, title: "Women's Sunglasses",  price: 30,  image: "https://images.pexels.com/photos/14440412/pexels-photo-14440412.jpeg" },
    { id: 8,  title: "Winter Wool Scarf",  price: 18, image: "https://images.pexels.com/photos/14440412/pexels-photo-14440412.jpeg"},
    {  id: 9, title: "Men's Formal Shirt", price: 40, image: "https://images.pexels.com/photos/14440412/pexels-photo-14440412.jpeg"},
    {  id: 10,  title: "Women's Fashion Watch",  price: 85, image: "https://images.pexels.com/photos/14440412/pexels-photo-14440412.jpeg"}
  ],
  "computers-and-printers": [
    {id: 11, title: "HP Pavilion Laptop", price: 650, image: "https://media.istockphoto.com/id/499566767/photo/group-of-office-equipment-laptop-monitor-tablet-pc-smart-phone.jpg?s=612x612&w=0&k=20&c=20MTOIDOy2fDTMqG8Ro6-fgqZ85uMCsFtnBu1UdC_Uc="},
    {  id: 12, title: "Dell Desktop Computer", price: 800, image: "https://media.istockphoto.com/id/499566767/photo/group-of-office-equipment-laptop-monitor-tablet-pc-smart-phone.jpg?s=612x612&w=0&k=20&c=20MTOIDOy2fDTMqG8Ro6-fgqZ85uMCsFtnBu1UdC_Uc="},
    { id: 13, title: "Canon Inkjet Printer", price: 150, image: "https://media.istockphoto.com/id/499566767/photo/group-of-office-equipment-laptop-monitor-tablet-pc-smart-phone.jpg?s=612x612&w=0&k=20&c=20MTOIDOy2fDTMqG8Ro6-fgqZ85uMCsFtnBu1UdC_Uc="},
    { id: 14, title: "Wireless Computer Mouse",  price: 25, image: "https://media.istockphoto.com/id/499566767/photo/group-of-office-equipment-laptop-monitor-tablet-pc-smart-phone.jpg?s=612x612&w=0&k=20&c=20MTOIDOy2fDTMqG8Ro6-fgqZ85uMCsFtnBu1UdC_Uc="},
    { id: 15, title: "Mechanical Gaming Keyboard", price: 75, image: "https://media.istockphoto.com/id/499566767/photo/group-of-office-equipment-laptop-monitor-tablet-pc-smart-phone.jpg?s=612x612&w=0&k=20&c=20MTOIDOy2fDTMqG8Ro6-fgqZ85uMCsFtnBu1UdC_Uc="},
    {  id: 16, title: "Samsung LED Monitor", price: 220, image: "https://media.istockphoto.com/id/499566767/photo/group-of-office-equipment-laptop-monitor-tablet-pc-smart-phone.jpg?s=612x612&w=0&k=20&c=20MTOIDOy2fDTMqG8Ro6-fgqZ85uMCsFtnBu1UdC_Uc="},
    { id: 17, title: "HP Laser Printer", price: 280,  image: "https://media.istockphoto.com/id/499566767/photo/group-of-office-equipment-laptop-monitor-tablet-pc-smart-phone.jpg?s=612x612&w=0&k=20&c=20MTOIDOy2fDTMqG8Ro6-fgqZ85uMCsFtnBu1UdC_Uc="},
    { id: 18, title: "External SSD 1TB", price: 110, image: "https://media.istockphoto.com/id/499566767/photo/group-of-office-equipment-laptop-monitor-tablet-pc-smart-phone.jpg?s=612x612&w=0&k=20&c=20MTOIDOy2fDTMqG8Ro6-fgqZ85uMCsFtnBu1UdC_Uc="},
    { id: 19, title: "USB-C Laptop Hub", price: 35, image: "https://media.istockphoto.com/id/499566767/photo/group-of-office-equipment-laptop-monitor-tablet-pc-smart-phone.jpg?s=612x612&w=0&k=20&c=20MTOIDOy2fDTMqG8Ro6-fgqZ85uMCsFtnBu1UdC_Uc="},
    { id: 20, title: "Webcam Full HD", price: 60,image: "https://media.istockphoto.com/id/499566767/photo/group-of-office-equipment-laptop-monitor-tablet-pc-smart-phone.jpg?s=612x612&w=0&k=20&c=20MTOIDOy2fDTMqG8Ro6-fgqZ85uMCsFtnBu1UdC_Uc="}
  ],
  "food-and-gift-baskets": [
  {id: 21, title: "Chocolate Gift Basket", price: 45, image: "https://assets.cntraveller.in/photos/69afbfab7e29fb1afce3b589/master/w_1600%2Cc_limit/Asian%2520Thali%2520(2).jpg"},
  {id: 22, title: "Fresh Fruit Gift Basket", price: 35, image: "https://assets.cntraveller.in/photos/69afbfab7e29fb1afce3b589/master/w_1600%2Cc_limit/Asian%2520Thali%2520(2).jpg"},
  {id: 23, title: "Birthday Gift Hamper", price: 50, image: "https://assets.cntraveller.in/photos/69afbfab7e29fb1afce3b589/master/w_1600%2Cc_limit/Asian%2520Thali%2520(2).jpg"},
  {id: 24, title: "Premium Dry Fruits Basket", price: 60, image: "https://assets.cntraveller.in/photos/69afbfab7e29fb1afce3b589/master/w_1600%2Cc_limit/Asian%2520Thali%2520(2).jpg"},
  {id: 25, title: "Cookies Gift Box", price: 25, image: "https://assets.cntraveller.in/photos/69afbfab7e29fb1afce3b589/master/w_1600%2Cc_limit/Asian%2520Thali%2520(2).jpg"},
  {id: 26, title: "Tea and Coffee Gift Set", price: 40, image: "https://assets.cntraveller.in/photos/69afbfab7e29fb1afce3b589/master/w_1600%2Cc_limit/Asian%2520Thali%2520(2).jpg"},
  {id: 27, title: "Luxury Sweet Basket", price: 55, image: "https://assets.cntraveller.in/photos/69afbfab7e29fb1afce3b589/master/w_1600%2Cc_limit/Asian%2520Thali%2520(2).jpg"},
  {id: 28, title: "Wedding Gift Basket", price: 70, image: "https://assets.cntraveller.in/photos/69afbfab7e29fb1afce3b589/master/w_1600%2Cc_limit/Asian%2520Thali%2520(2).jpg"},
  {id: 29, title: "Gourmet Food Basket", price: 65, image: "https://assets.cntraveller.in/photos/69afbfab7e29fb1afce3b589/master/w_1600%2Cc_limit/Asian%2520Thali%2520(2).jpg"},
  {id: 30, title: "Holiday Gift Hamper", price: 80, image: "https://assets.cntraveller.in/photos/69afbfab7e29fb1afce3b589/master/w_1600%2Cc_limit/Asian%2520Thali%2520(2).jpg"}
],
  "furniture": [
  {id: 31, title: "Modern Sofa", price: 100, image: "https://assets.architecturaldigest.in/photos/685286c991739b97dbc5e841/master/w_2560%2Cc_limit/Mysig%2520Umeni%2520Whiti_Set.jpg"},
  {id: 32, title: "Wooden Dining Table", price: 150, image:"https://assets.architecturaldigest.in/photos/685286c991739b97dbc5e841/master/w_2560%2Cc_limit/Mysig%2520Umeni%2520Whiti_Set.jpg"},
  {id: 33, title: "Comfortable Office Chair", price: 120, image: "https://assets.architecturaldigest.in/photos/685286c991739b97dbc5e841/master/w_2560%2Cc_limit/Mysig%2520Umeni%2520Whiti_Set.jpg"},
  {id: 34, title: "King Size Bed", price: 300, image: "https://assets.architecturaldigest.in/photos/685286c991739b97dbc5e841/master/w_2560%2Cc_limit/Mysig%2520Umeni%2520Whiti_Set.jpg"},
  {id: 35, title: "Wooden Bookshelf", price: 90, image: "https://assets.architecturaldigest.in/photos/685286c991739b97dbc5e841/master/w_2560%2Cc_limit/Mysig%2520Umeni%2520Whiti_Set.jpg"},
  {id: 36, title: "Coffee Table", price: 80, image: "https://assets.architecturaldigest.in/photos/685286c991739b97dbc5e841/master/w_2560%2Cc_limit/Mysig%2520Umeni%2520Whiti_Set.jpg"},
  {id: 37, title: "Modern TV Stand", price: 110, image: "https://assets.architecturaldigest.in/photos/685286c991739b97dbc5e841/master/w_2560%2Cc_limit/Mysig%2520Umeni%2520Whiti_Set.jpg"},
  {id: 38, title: "Bedroom Wardrobe", price: 250, image: "https://assets.architecturaldigest.in/photos/685286c991739b97dbc5e841/master/w_2560%2Cc_limit/Mysig%2520Umeni%2520Whiti_Set.jpg"},
  {id: 39, title: "Study Desk", price: 130, image: "https://assets.architecturaldigest.in/photos/685286c991739b97dbc5e841/master/w_2560%2Cc_limit/Mysig%2520Umeni%2520Whiti_Set.jpg"},
  {id: 40, title: "Accent Chair", price: 95, image: "https://assets.architecturaldigest.in/photos/685286c991739b97dbc5e841/master/w_2560%2Cc_limit/Mysig%2520Umeni%2520Whiti_Set.jpg"}
],
  "gift-cards-and-tickets": [
    {id: 41, title: "Amazon Gift Card", price: 50, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQd0sMXx0LGNn8Y2oPqt8L7xlEOJVGrlwn4FPOaA3W_UWJcKPTz5bQPS7A&s=10"},
    {id: 42, title: "Google Play Gift Card", price: 25, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQd0sMXx0LGNn8Y2oPqt8L7xlEOJVGrlwn4FPOaA3W_UWJcKPTz5bQPS7A&s=10"},
    {id: 43, title: "Steam Gaming Gift Card", price: 40, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQd0sMXx0LGNn8Y2oPqt8L7xlEOJVGrlwn4FPOaA3W_UWJcKPTz5bQPS7A&s=10"},
    {id: 44, title: "Netflix Gift Card", price: 30, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQd0sMXx0LGNn8Y2oPqt8L7xlEOJVGrlwn4FPOaA3W_UWJcKPTz5bQPS7A&s=10"},
    {id: 45, title: "Birthday Gift Card", price: 20, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQd0sMXx0LGNn8Y2oPqt8L7xlEOJVGrlwn4FPOaA3W_UWJcKPTz5bQPS7A&s=10"},
    {id: 46, title: "Movie Tickets", price: 35, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQd0sMXx0LGNn8Y2oPqt8L7xlEOJVGrlwn4FPOaA3W_UWJcKPTz5bQPS7A&s=10"},
    {id: 47, title: "Concert Tickets", price: 100, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQd0sMXx0LGNn8Y2oPqt8L7xlEOJVGrlwn4FPOaA3W_UWJcKPTz5bQPS7A&s=10"},
    {id: 48, title: "Theme Park Tickets", price: 80, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQd0sMXx0LGNn8Y2oPqt8L7xlEOJVGrlwn4FPOaA3W_UWJcKPTz5bQPS7A&s=10"},
    {id: 49, title: "Restaurant Gift Card", price: 60, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQd0sMXx0LGNn8Y2oPqt8L7xlEOJVGrlwn4FPOaA3W_UWJcKPTz5bQPS7A&s=10"},
    {id: 50, title: "Travel Gift Voucher", price: 150, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQd0sMXx0LGNn8Y2oPqt8L7xlEOJVGrlwn4FPOaA3W_UWJcKPTz5bQPS7A&s=10"}
],
  "goods-for-children": [
    {id: 51, title: "Kids Building Blocks Set", price: 30, image: "https://m.media-amazon.com/images/I/619XWBwtK3L._AC_UF1000,1000_QL80_.jpg"},
    {id: 52, title: "Remote Control Toy Car", price: 45, image: "https://m.media-amazon.com/images/I/619XWBwtK3L._AC_UF1000,1000_QL80_.jpg"},
    {id: 53, title: "Teddy Bear Soft Toy", price: 25, image: "https://m.media-amazon.com/images/I/619XWBwtK3L._AC_UF1000,1000_QL80_.jpg"},
    {id: 54, title: "Kids Coloring Book", price: 15, image: "https://m.media-amazon.com/images/I/619XWBwtK3L._AC_UF1000,1000_QL80_.jpg"},
    {id: 55, title: "Children's School Backpack", price: 35, image: "https://m.media-amazon.com/images/I/619XWBwtK3L._AC_UF1000,1000_QL80_.jpg"},
    {id: 56, title: "Kids Bicycle", price: 120, image: "https://m.media-amazon.com/images/I/619XWBwtK3L._AC_UF1000,1000_QL80_.jpg"},
    {id: 57, title: "Toy Kitchen Set", price: 60, image: "https://m.media-amazon.com/images/I/619XWBwtK3L._AC_UF1000,1000_QL80_.jpg"},
    {id: 58, title: "Educational Puzzle Game", price: 20, image: "https://m.media-amazon.com/images/I/619XWBwtK3L._AC_UF1000,1000_QL80_.jpg"},
    {id: 59, title: "Kids Water Bottle", price: 12, image: "https://m.media-amazon.com/images/I/619XWBwtK3L._AC_UF1000,1000_QL80_.jpg"},
    {id: 60, title: "Children's Art Kit", price: 40, image: "https://m.media-amazon.com/images/I/619XWBwtK3L._AC_UF1000,1000_QL80_.jpg"}
],
  "health-and-beauty": [
    {id: 61, title: "Vitamin C Face Serum", price: 25, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQe6-9Dl0RVWIKkSbXKwCt7tzrIZmUKlPWKye4rcui8CxW3PjW5cnlc1MJ_&s=10"},
    {id: 62, title: "Moisturizing Face Cream", price: 20, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQe6-9Dl0RVWIKkSbXKwCt7tzrIZmUKlPWKye4rcui8CxW3PjW5cnlc1MJ_&s=10"},
    {id: 63, title: "Herbal Face Wash", price: 15, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQe6-9Dl0RVWIKkSbXKwCt7tzrIZmUKlPWKye4rcui8CxW3PjW5cnlc1MJ_&s=10"},
    {id: 64, title: "Sunscreen SPF 50", price: 30, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQe6-9Dl0RVWIKkSbXKwCt7tzrIZmUKlPWKye4rcui8CxW3PjW5cnlc1MJ_&s=10"},
    {id: 65, title: "Hair Shampoo", price: 18, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQe6-9Dl0RVWIKkSbXKwCt7tzrIZmUKlPWKye4rcui8CxW3PjW5cnlc1MJ_&s=10"},
    {id: 66, title: "Hair Conditioner", price: 22, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQe6-9Dl0RVWIKkSbXKwCt7tzrIZmUKlPWKye4rcui8CxW3PjW5cnlc1MJ_&s=10"},
    {id: 67, title: "Makeup Brush Set", price: 35, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQe6-9Dl0RVWIKkSbXKwCt7tzrIZmUKlPWKye4rcui8CxW3PjW5cnlc1MJ_&s=10"},
    {id: 68, title: "Lipstick Set", price: 40, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQe6-9Dl0RVWIKkSbXKwCt7tzrIZmUKlPWKye4rcui8CxW3PjW5cnlc1MJ_&s=10"},
    {id: 69, title: "Electric Toothbrush", price: 50, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQe6-9Dl0RVWIKkSbXKwCt7tzrIZmUKlPWKye4rcui8CxW3PjW5cnlc1MJ_&s=10"},
    {id: 70, title: "Body Lotion", price: 20, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQe6-9Dl0RVWIKkSbXKwCt7tzrIZmUKlPWKye4rcui8CxW3PjW5cnlc1MJ_&s=10"}
],
 "home-and-decor": [
    {id: 71, title: "Decorative Wall Clock", price: 35, image: "https://cms.interiorcompany.com/wp-content/uploads/2021/09/blend-wood-and-greenery-for-natural-elegance.jpg"},
    {id: 72, title: "Modern Table Lamp", price: 45, image: "https://cms.interiorcompany.com/wp-content/uploads/2021/09/blend-wood-and-greenery-for-natural-elegance.jpg"},
    {id: 73, title: "Artificial Flower Vase", price: 25, image: "https://cms.interiorcompany.com/wp-content/uploads/2021/09/blend-wood-and-greenery-for-natural-elegance.jpg"},
    {id: 74, title: "Decorative Wall Painting", price: 60, image: "https://cms.interiorcompany.com/wp-content/uploads/2021/09/blend-wood-and-greenery-for-natural-elegance.jpg"},
    {id: 75, title: "Cushion Pillow Set", price: 30, image: "https://cms.interiorcompany.com/wp-content/uploads/2021/09/blend-wood-and-greenery-for-natural-elegance.jpg"},
    {id: 76, title: "Indoor Plant Pot", price: 20, image: "https://cms.interiorcompany.com/wp-content/uploads/2021/09/blend-wood-and-greenery-for-natural-elegance.jpg"},
    {id: 77, title: "LED Fairy Lights", price: 15, image: "https://cms.interiorcompany.com/wp-content/uploads/2021/09/blend-wood-and-greenery-for-natural-elegance.jpg"},
    {id: 78, title: "Decorative Mirror", price: 50, image: "https://cms.interiorcompany.com/wp-content/uploads/2021/09/blend-wood-and-greenery-for-natural-elegance.jpg"},
    {id: 79, title: "Modern Table Centerpiece", price: 40, image: "https://cms.interiorcompany.com/wp-content/uploads/2021/09/blend-wood-and-greenery-for-natural-elegance.jpg"},
    {id: 80, title: "Home Decor Candle Set", price: 25, image: "https://cms.interiorcompany.com/wp-content/uploads/2021/09/blend-wood-and-greenery-for-natural-elegance.jpg"}
],
  "jewelry": [
    {id: 81, title: "Gold Plated Necklace", price: 120, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtbY6hl5h5hyGPfRb7V6gojpZCJglrJfq1m2AUm4uaETdgnfDodxhvjXI&s=10"},
    {id: 82, title: "Silver Hoop Earrings", price: 35, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtbY6hl5h5hyGPfRb7V6gojpZCJglrJfq1m2AUm4uaETdgnfDodxhvjXI&s=10"},
    {id: 83, title: "Diamond Pendant", price: 200, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtbY6hl5h5hyGPfRb7V6gojpZCJglrJfq1m2AUm4uaETdgnfDodxhvjXI&s=10"},
    {id: 84, title: "Pearl Bracelet", price: 50, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtbY6hl5h5hyGPfRb7V6gojpZCJglrJfq1m2AUm4uaETdgnfDodxhvjXI&s=10"},
    {id: 85, title: "Gold Wedding Ring", price: 150, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtbY6hl5h5hyGPfRb7V6gojpZCJglrJfq1m2AUm4uaETdgnfDodxhvjXI&s=10"},
    {id: 86, title: "Fashion Anklet", price: 25, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtbY6hl5h5hyGPfRb7V6gojpZCJglrJfq1m2AUm4uaETdgnfDodxhvjXI&s=10"},
    {id: 87, title: "Charm Bracelet", price: 45, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtbY6hl5h5hyGPfRb7V6gojpZCJglrJfq1m2AUm4uaETdgnfDodxhvjXI&s=10"},
    {id: 88, title: "Traditional Jhumka Earrings", price: 40, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtbY6hl5h5hyGPfRb7V6gojpZCJglrJfq1m2AUm4uaETdgnfDodxhvjXI&s=10"},
    {id: 89, title: "Gemstone Cocktail Ring", price: 75, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtbY6hl5h5hyGPfRb7V6gojpZCJglrJfq1m2AUm4uaETdgnfDodxhvjXI&s=10"},
    {id: 90, title: "Jewelry Gift Set", price: 100, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtbY6hl5h5hyGPfRb7V6gojpZCJglrJfq1m2AUm4uaETdgnfDodxhvjXI&s=10"}
],
 "office-products": [
    {id: 91, title: "Office Notebook Set", price: 15, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSdyWuIQcww4XOpDxj-UXBt2ShJ_CJl2QTmGCAhQFKs25aevJgkmzd20vf&s=10"},
    {id: 92, title: "Ballpoint Pen Pack", price: 10, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSdyWuIQcww4XOpDxj-UXBt2ShJ_CJl2QTmGCAhQFKs25aevJgkmzd20vf&s=10"},
    {id: 93, title: "Desk Organizer", price: 25, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSdyWuIQcww4XOpDxj-UXBt2ShJ_CJl2QTmGCAhQFKs25aevJgkmzd20vf&s=10"},
    {id: 94, title: "Stapler and Staples Set", price: 12, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSdyWuIQcww4XOpDxj-UXBt2ShJ_CJl2QTmGCAhQFKs25aevJgkmzd20vf&s=10"},
    {id: 95, title: "A4 Copy Paper Pack", price: 20, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSdyWuIQcww4XOpDxj-UXBt2ShJ_CJl2QTmGCAhQFKs25aevJgkmzd20vf&s=10"},
    {id: 96, title: "Office File Folder Set", price: 18, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSdyWuIQcww4XOpDxj-UXBt2ShJ_CJl2QTmGCAhQFKs25aevJgkmzd20vf&s=10"},
    {id: 97, title: "Whiteboard Marker Set", price: 15, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSdyWuIQcww4XOpDxj-UXBt2ShJ_CJl2QTmGCAhQFKs25aevJgkmzd20vf&s=10"},
    {id: 98, title: "Desktop Calculator", price: 30, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSdyWuIQcww4XOpDxj-UXBt2ShJ_CJl2QTmGCAhQFKs25aevJgkmzd20vf&s=10"},
    {id: 99, title: "Sticky Notes Pack", price: 8, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSdyWuIQcww4XOpDxj-UXBt2ShJ_CJl2QTmGCAhQFKs25aevJgkmzd20vf&s=10"},
    {id: 100, title: "Office Shredder", price: 90, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSdyWuIQcww4XOpDxj-UXBt2ShJ_CJl2QTmGCAhQFKs25aevJgkmzd20vf&s=10"}
],
 "pet-supplies": [
    {id: 101, title: "Dog Food Premium Pack", price: 40, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSa2uwMpkhZUARhBN6vF0hotV5o1jhxPiTBdFEUwq-8nTFWddfWK3_3xE&s=10"},
    {id: 102, title: "Cat Food Pack", price: 25, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSa2uwMpkhZUARhBN6vF0hotV5o1jhxPiTBdFEUwq-8nTFWddfWK3_3xE&s=10"},
    {id: 103, title: "Pet Grooming Brush", price: 15, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSa2uwMpkhZUARhBN6vF0hotV5o1jhxPiTBdFEUwq-8nTFWddfWK3_3xE&s=10"},
    {id: 104, title: "Dog Chew Toy", price: 12, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSa2uwMpkhZUARhBN6vF0hotV5o1jhxPiTBdFEUwq-8nTFWddfWK3_3xE&s=10"},
    {id: 105, title: "Cat Scratching Post", price: 35, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSa2uwMpkhZUARhBN6vF0hotV5o1jhxPiTBdFEUwq-8nTFWddfWK3_3xE&s=10"},
    {id: 106, title: "Pet Food Bowl Set", price: 20, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSa2uwMpkhZUARhBN6vF0hotV5o1jhxPiTBdFEUwq-8nTFWddfWK3_3xE&s=10"},
    {id: 107, title: "Pet Carrier Bag", price: 50, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSa2uwMpkhZUARhBN6vF0hotV5o1jhxPiTBdFEUwq-8nTFWddfWK3_3xE&s=10"},
    {id: 108, title: "Dog Collar and Leash", price: 18, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSa2uwMpkhZUARhBN6vF0hotV5o1jhxPiTBdFEUwq-8nTFWddfWK3_3xE&s=10"},
    {id: 109, title: "Pet Sleeping Bed", price: 45, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSa2uwMpkhZUARhBN6vF0hotV5o1jhxPiTBdFEUwq-8nTFWddfWK3_3xE&s=10"},
    {id: 110, title: "Pet Shampoo", price: 15, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSa2uwMpkhZUARhBN6vF0hotV5o1jhxPiTBdFEUwq-8nTFWddfWK3_3xE&s=10"}
],
  "sale": [
    {id: 111, title: "Casual T-Shirt", price: 15, image: "https://png.pngtree.com/png-vector/20220727/ourmid/pngtree-business-product-sale-sticker-design-free-vector-and-png-png-image_6083847.png"},
    {id: 112, title: "Running Sneakers", price: 45, image: "https://png.pngtree.com/png-vector/20220727/ourmid/pngtree-business-product-sale-sticker-design-free-vector-and-png-png-image_6083847.png"},
    {id: 113, title: "Smart Watch", price: 60, image: "https://png.pngtree.com/png-vector/20220727/ourmid/pngtree-business-product-sale-sticker-design-free-vector-and-png-png-image_6083847.png"},
    {id: 114, title: "Wireless Headphones", price: 35, image: "https://png.pngtree.com/png-vector/20220727/ourmid/pngtree-business-product-sale-sticker-design-free-vector-and-png-png-image_6083847.png"},
    {id: 115, title: "Travel Backpack", price: 25, image: "https://png.pngtree.com/png-vector/20220727/ourmid/pngtree-business-product-sale-sticker-design-free-vector-and-png-png-image_6083847.png"},
    {id: 116, title: "Sunglasses", price: 20, image: "https://png.pngtree.com/png-vector/20220727/ourmid/pngtree-business-product-sale-sticker-design-free-vector-and-png-png-image_6083847.png"},
    {id: 117, title: "Kitchen Blender", price: 50, image: "https://png.pngtree.com/png-vector/20220727/ourmid/pngtree-business-product-sale-sticker-design-free-vector-and-png-png-image_6083847.png"},
    {id: 118, title: "Decorative Table Lamp", price: 30, image: "https://png.pngtree.com/png-vector/20220727/ourmid/pngtree-business-product-sale-sticker-design-free-vector-and-png-png-image_6083847.png"},
    {id: 119, title: "Leather Wallet", price: 18, image: "https://png.pngtree.com/png-vector/20220727/ourmid/pngtree-business-product-sale-sticker-design-free-vector-and-png-png-image_6083847.png"},
    {id: 120, title: "Bluetooth Speaker", price: 40, image: "https://png.pngtree.com/png-vector/20220727/ourmid/pngtree-business-product-sale-sticker-design-free-vector-and-png-png-image_6083847.png"}
],
  "sport-and-fitness": [
    {id: 121, title: "Yoga Mat", price: 25, image: "https://www.bls.gov/spotlight/2017/sports-and-exercise/images/cover_image.jpg"},
    {id: 122, title: "Adjustable Dumbbells", price: 60, image: "https://www.bls.gov/spotlight/2017/sports-and-exercise/images/cover_image.jpg"},
    {id: 123, title: "Fitness Resistance Bands", price: 15, image: "https://www.bls.gov/spotlight/2017/sports-and-exercise/images/cover_image.jpg"},
    {id: 124, title: "Running Shoes", price: 50, image: "https://www.bls.gov/spotlight/2017/sports-and-exercise/images/cover_image.jpg"},
    {id: 125, title: "Football", price: 30, image: "https://www.bls.gov/spotlight/2017/sports-and-exercise/images/cover_image.jpg"},
    {id: 126, title: "Basketball", price: 35, image: "https://www.bls.gov/spotlight/2017/sports-and-exercise/images/cover_image.jpg"},
    {id: 127, title: "Skipping Rope", price: 12, image: "https://www.bls.gov/spotlight/2017/sports-and-exercise/images/cover_image.jpg"},
    {id: 128, title: "Gym Water Bottle", price: 10, image: "https://www.bls.gov/spotlight/2017/sports-and-exercise/images/cover_image.jpg"},
    {id: 129, title: "Fitness Exercise Bench", price: 100, image: "https://www.bls.gov/spotlight/2017/sports-and-exercise/images/cover_image.jpg"},
    {id: 130, title: "Sports Duffel Bag", price: 40, image: "https://www.bls.gov/spotlight/2017/sports-and-exercise/images/cover_image.jpg"}
]
};

console.log(product);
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
        <Route path="/collection/:category" element={<CollectionCard alldata={product}/>} />
        <Route path="/product/:id"  element={<CollectionCardData alldata={product} />} />

        <Route path="/catalog" element={<Catalog />} />
        <Route  path="/catalog/product/:id"   element={<CatalogData />}  />
        <Route  path="/sale-product/:id"   element={<SaleData />}  />
        
      </Routes>

      <Footer />
   
   </>
   
  );
}

export default App;