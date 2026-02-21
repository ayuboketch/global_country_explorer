import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { useState } from 'react';
// import countriesIcon from 'src/assets/countries.png';
import './navbar_component.css';  // Import the CSS file

function BasicExample() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <Navbar expand="lg" className="custom-navbar" sticky="top">
      <Container>
        <Navbar.Brand href="#home" title="countries icons">
            <img
                src='src/assets/countries.png'
                width="30"
                height="30"
                alt="Countries icon"
                className="d-inline-block align-top"
            />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="#link">All Countries</Nav.Link>
            <NavDropdown title="Region" id="basic-nav-dropdown">
              <NavDropdown.Item href="#action/3.1">Africa</NavDropdown.Item>
              <NavDropdown.Item href="#action/3.2">
                Americas
              </NavDropdown.Item>
              <NavDropdown.Item href="#action/3.3">Asia</NavDropdown.Item>
              <NavDropdown.Item href="#action/3.3">Europe</NavDropdown.Item>
              <NavDropdown.Item href="#action/3.3">Oceania</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="#action/3.4">
                Search by Language
              </NavDropdown.Item>
            </NavDropdown>
          </Nav>
          <Form className="d-flex search-form">
            <Form.Control
              type="search"
              placeholder="Search countries..."
              className="search-input"
              aria-label="Search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyUp={searchTerm}
            />
          </Form>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default BasicExample;