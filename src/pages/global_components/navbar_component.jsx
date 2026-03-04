import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './navbar_component.css';

export default function NavbarComponent(props) {
  const { searchTerm, setSearchTerm, suggestions = [], setSelectedRegion } = props;
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);

  const handleChange = (e) => {
    setSearchTerm(e.target.value);
    setShowDropdown(true);
  };

  const handleCountryClick = (country) => {
    navigate(`/country/${country.cca3}`, { state: { country } });
    setShowDropdown(false);
  };

  return (
    <Navbar expand="lg" className="custom-navbar" sticky="top" variant="dark">
      <Container>
        <Navbar.Brand href="/" title="countries icons">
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
            <Nav.Link href="/" onClick={() => props.allCountries()}>All Countries</Nav.Link>
            <NavDropdown title="Region" id="basic-nav-dropdown">
              <NavDropdown.Item href="#action/3.1" onClick={() => props.setSelectedRegion('Africa')}>Africa</NavDropdown.Item>
              <NavDropdown.Item href="#action/3.2" onClick={() => props.setSelectedRegion('Americas')}>
                Americas
              </NavDropdown.Item>
              <NavDropdown.Item href="#action/3.3" onClick={() => props.setSelectedRegion('Asia')}>Asia</NavDropdown.Item>
              <NavDropdown.Item href="#action/3.4" onClick={() => props.setSelectedRegion('Europe')}>Europe</NavDropdown.Item>
              <NavDropdown.Item href="#action/3.5" onClick={() => props.setSelectedRegion('Oceania')}>Oceania</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="#action/3.4">
                Search by Language
              </NavDropdown.Item>
            </NavDropdown>
          </Nav>
          <Form className="d-flex search-form" onSubmit={(e) => e.preventDefault()}>
            <input
              value={searchTerm}
              onChange={handleChange}
              onFocus={() => setShowDropdown(true)}
              onBlur={() => setTimeout(() => setShowDropdown(false), 150)}
              type="text"
              className="search-input"
              placeholder="Search countries..."
              aria-label="Search countries"
            />

            {showDropdown && suggestions.length > 0 && (
              <div className="dropdown-box" id="basic-nav-dropdown">
                {suggestions.map((country) => (
                  <div
                    key={country.cca3}
                    className="dropdown-item"
                    onMouseDown={() => handleCountryClick(country)} // onMouseDown prevents blur-before-click
                  >
                    {country.name.common}
                  </div>
                ))}
              </div>
            )}
          </Form>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}