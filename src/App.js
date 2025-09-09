
import './App.css';
import Nav from './components/Nav';
import { BrowserRouter, Routes, Route  } from 'react-router-dom';

import Footer from "./components/Footer";
import Register from './components/Register';
import Login from './components/Login';
import Profile from './components/Profile';
import Product from './components/Product';
import ListProduct from './components/ListProduct';
import PrivateComponent from './components/PrivateComponent';
import Conatct from './components/Conatct';
function App() {
  return (
    <div className="App">
      <BrowserRouter >
       <Nav/>
      <h1>E-Dashboard</h1>
      <Routes>
         <Route element={<PrivateComponent />}>

         <Route path="/dashboard" element={<h2>Dashboard</h2>} />
         <Route path="/product" element={<Product/>} />
         <Route path="/list-product" element={<ListProduct/>} />
         <Route path="/get-product/:id" element={<Product/>} />
         <Route path="/profile" element={<Profile/>} />
         <Route path="/logout" element={<h2>Logout</h2>} />
        </Route>

         <Route path="/Register" element={<Register/>} />
         <Route path="/login" element={<Login/>} />
         <Route path="/mailForm" element={<Conatct/>}/>
        
      </Routes>
      <Footer/>
      </BrowserRouter >
    </div>
  );
}

export default App;
