import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './CountryDetails.css';
// import NavbarComponent from './global_components/navbar_component.jsx';

function CountryDetails() {
  const { countryCode } = useParams();
  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const response = await fetch(`https://restcountries.com/v3.1/alpha/${countryCode}`);
      const data = await response.json();
      setCountry(data[0]);
      setLoading(false);
    };
    fetchData();
  }, [countryCode]);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (!country) {
    return <div>Country not found.</div>;
  }

  return (
    <div className="country-details-container">
      {/* <NavbarComponent 
        searchTerm={searchTerm} 
        setSearchTerm={setSearchTerm} 
        setSelectedRegion={setSelectedRegion} 
        suggestions = {suggestions}
      /> */}
      <Link to="/" className="btn btn-light mb-4"> &larr; Back to Home</Link>
      <div className="row">
        <div className="col-md-6">
          <img src={country.flags.svg} alt={`Flag of ${country.name.common}`} className="img-fluid" />
        </div>
        <div className="col-md-6 details-text">
          <h2>{country.name.common}</h2>
          <p><strong>Native Name:</strong> {Object.values(country.name.nativeName)[0]?.common}</p>
          <p><strong>Population:</strong> {country.population.toLocaleString()}</p>
          <p><strong>Region:</strong> {country.region}</p>
          <p><strong>Sub Region:</strong> {country.subregion}</p>
          <p><strong>Capital:</strong> {country.capital?.join(', ')}</p>
          <p><strong>Top Level Domain:</strong> {country.tld?.join(', ')}</p>
          <p><strong>Currencies:</strong> {Object.values(country.currencies).map(c => c.name).join(', ')}</p>
          <p><strong>Languages:</strong> {Object.values(country.languages).join(', ')}</p>
          <p><strong>Story:</strong> {country.flags.alt} </p>
          <p><strong>Boarder Countries</strong>: Still Working on this</p>
          {/* <Link src=''>More</Link> */}
        </div>
      </div>
    </div>
  );
}

export default CountryDetails;