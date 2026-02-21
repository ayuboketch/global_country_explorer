import { Link } from 'react-router-dom';
import NavbarComponent from './global_components/navbar_component.jsx'
import { useState, useEffect } from 'react';
import './global_components/home.css'
import 'bootstrap/dist/css/bootstrap.min.css';

function Home() {
  const URL = 'https://restcountries.com/v3.1/all?fields=name,flags,population,region,cca3';
  const [countries, setCountries] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch(URL);
      const data = await response.json();
      console.log(data);
      setCountries(data);
    };
    fetchData();
  }, [])

  return (
    <div className="home-container">
      <NavbarComponent />
      {/* className="welcome-header" */}
      <div style={{ textAlign: 'center', marginTop: '0px',background: 'rgba(45, 44, 44, 0.4)', padding: '20px' }}>
        <h1>All Countries</h1>
        <p>Welcome to the Global Country Explorer!</p>
      </div>
      <div className="home-content">
        {countries.map((country) => (
          <div key={country.cca3} className="mini-content">
            <img className="mini-mini-content" src={country.flags.png} alt={country.name.common} />
            <button className="more_information">{country.name.common}</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home