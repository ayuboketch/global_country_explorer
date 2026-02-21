function getData(){
    fetch('https://restcountries.com/v3.1/all')
    .then(response => response.json())
    .then(data => console.log(data))
    .catch(error => console.error(error))
    return (
        <div className="mini-content">
            <div className="mini-mini-content">Flag Image</div>
            <button className="more_information" href="src/pages/details-page.jsx">More Information about this country that exceeds 300 words will be wrapped </button>
        </div>
    )
  }

export default getData;