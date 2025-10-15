import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { Link } from 'react-router-dom';
// import { FaPhone,FaPhoneAlt } from 'react-icons/fa';
// import logo from "../assets/logo.png";


function Navset() {
  return (
    <div className="topdiv" >
          <Navbar expand="lg" className="bg-transparant fixed-top" >
      <Container className="mynav">
        <Navbar.Brand ><img src="\src\assets\logo.png"  /></Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className=" ms-auto navbar-font">
            {/* <Link to={"/mainpage"} > */}
            <Nav.Link href="/mainpage">home</Nav.Link>
            
            {/* </Link> */}
            <Nav.Link href="#link" >Events</Nav.Link>
            <Nav.Link href="#link" >About</Nav.Link>
            <Nav.Link href="#link" >Blog</Nav.Link>
            <Nav.Link href="#link" >Contact</Nav.Link>
            <button className="custom-btn "><a href="">Login</a>/<a href="">Register</a></button>

          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    </div>
  );
}

export default Navset