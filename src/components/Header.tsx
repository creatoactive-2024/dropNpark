import React, { useState } from 'react';
import { Navbar, Container, Nav, Button, NavDropdown, Dropdown } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import logo from '../img/logo.png';
import hp1 from '../img/hp1.svg';
import hp2 from '../img/hp2.svg';
import hp3 from '../img/hp3.svg';

const Header: React.FC = () => (
  
  <header className="site-header">
    <Navbar bg="white" expand="lg" className="shadow-sm">
      <Container>
        <Navbar.Brand as={Link} to="/" className='brand-logo'>
          <img src={logo} alt="Drop N Park"  />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="nav" />
        <Navbar.Collapse id="nav" className='menu-bar'>
          <Nav className="mx-auto">
            <NavDropdown title="Locations" id="nav-dropdown-locations">
              <NavDropdown.Item as={Link} to="/location">All Locations</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/location/city-a">City A</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/location/city-b">City B</NavDropdown.Item>
            </NavDropdown>
            <Nav.Link as={Link} to="/services">Services</Nav.Link>
            <Nav.Link as={Link} to="/contact">Contact Us</Nav.Link>
            <Nav.Link as={Link} to="/help">Help</Nav.Link>
          </Nav>
        </Navbar.Collapse>
        <Button as={Link} to="/signin" variant="outline-primary" className="main-button">
              Sign In/Sign Up
        </Button>

        {/* dropdown code */}
        <Dropdown className="user-dropdown ms-2">
          <Dropdown.Toggle variant="light" id="dropdown-basic" className="dropdown-toggle-custom">
            <div className="user-info">
              <div className="avatar">NS</div>
              <div>
                <h6 className="user-name">Nasir Shaikh</h6>
                {/* <p className="user-email">nasirshaikh@gmail.com</p> */}
                <span className="user-role">Customer</span>
              </div>
            </div>
          </Dropdown.Toggle>

          <Dropdown.Menu className="dropdown-menu-custom">
            <Dropdown.Item href='/myprofile'>
             <img src={hp1} alt='profile' /> My Profile
            </Dropdown.Item>
            <Dropdown.Item href='/mybooking'>
              <img src={hp2} alt='book' /> My Booking
            </Dropdown.Item>
            <hr></hr>
            <Dropdown.Item className="signout">
             <img src={hp3} alt='signout' />  Sign Out
            </Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>

      </Container>
    </Navbar>
  </header>
);

export default Header;