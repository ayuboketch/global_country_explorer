import { Link } from 'react-router-dom';
import NavbarComponent from './global_components/navbar_component.jsx'
import { useState, useEffect } from 'react';
import './global_components/home.css'
import 'bootstrap/dist/css/bootstrap.min.css';

function Home() {
  const URL = 'https://restcountries.com/v3.1/all?fields=name,flags,population,region,cca3';
  const [countries, setCountries] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch(URL);
      const data = await response.json();
      console.log(data);
      setCountries(data);
    };
    fetchData();
  }, []);

  const filteredSearchResult = countries.filter(country => {
    console.log(country.name.common.toLowerCase().includes(searchTerm.toLowerCase()));
    return country.name.common.toLowerCase().includes(searchTerm.toLowerCase());
  });
  const filteredByRegion = countries.filter(country => {
    console.log(country.region === selectedRegion || selectedRegion === '');
    return country.region === selectedRegion || selectedRegion === '';
  });
  const allCountries = countries.map(country => {
    return (
      <div className="home-content">
        {countries.map((country) => (
          <Link to={`/country/${country.cca3}`} key={country.cca3} className="country-link">
            <div className="mini-content">
              <img className="mini-mini-content" src={country.flags.png} alt={country.name.common} />
              <button className="more_information">{country.name.common}</button>
            </div>
          </Link>
        ))}
      </div>
    )
  });

  const suggestions = filteredSearchResult.slice(0, 5);

  return (
    <div className="home-container">
      <NavbarComponent 
        searchTerm={searchTerm} 
        setSearchTerm={setSearchTerm} 
        setSelectedRegion={setSelectedRegion} 
        suggestions = {suggestions}
        allCountries = {allCountries}
      />
      {/* className="welcome-header" */}
      <div style={{ textAlign: 'center', marginTop: '0px', background: 'rgba(45, 44, 44, 0.4)', padding: '20px' }}>
        <h1>All Countries</h1>
        <p>Welcome to the Global Country Explorer!</p>
      </div>
      <div className="home-content">
        {filteredByRegion.map((country) => (
          <Link to={`/country/${country.cca3}`} key={country.cca3} className="country-link">
            <div className="mini-content">
              <img className="mini-mini-content" src={country.flags.png} alt={country.name.common} />
              <button className="more_information">{country.name.common}</button>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Home