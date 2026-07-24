import {Link,Router,Routes,BrowserRouter,Route} from"react-router-dom";
import React from 'react';
import './Menu.css';
import Home from './Home';
import Categories from './Categories';
import Artist from './Artist';
import Aboutus from './Aboutus';
import Login from './Login';
import Register from './Register';
import Registrations from './Registrations';
import Blog from './Blog';
import Contact from './Contact';
function Menu() {
    return(
        <>
        <BrowserRouter> 
        <nav className="navbar">  
            <ul>
                <li><Link to="/Home" className="nav-links">Home</Link></li>
                <li><Link to="/Register" className="nav-links">Register</Link></li>
                <li><Link to="Login" className="nav-links">Login</Link></li>
                <li><Link to="/Artist" className="nav-links">Artist</Link></li>
                <li><Link to="/Categories" className="nav-links">Categories</Link></li>
                <li><Link to="/Blog" className="nav-links">Blog</Link></li>
                <li><Link to="/Aboutus" className="nav-links">About Us</Link></li>
                <li><Link to="/Contact" className="nav-links">Contact</Link></li>
                <li><Link to="/Registrations" className="nav-links">Registrations</Link></li>
            </ul>
            </nav>
            
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/Home" element={<Home/>}/>
            <Route path="/Register" element={<Register/>}/>
            <Route path="/Login" element={<Login/>}/>
            <Route path="/Artist" element={<Artist/>}/>
            <Route path="/Categories" element={<Categories/>}/>
            <Route path="/Blog" element={<Blog/>}/>
            <Route path="/Aboutus" element={<Aboutus/>}/>
            <Route path="/Contact" element={<Contact/>}/>
            <Route path="/Registrations" element={<Registrations/>}/>
        </Routes>
        </BrowserRouter>
        </>
    );
}
export default Menu;
