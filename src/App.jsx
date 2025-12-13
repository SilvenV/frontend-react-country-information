import './App.css';
import {useState} from "react";
import axios from 'axios';

function App() {
    const [countryList, setCountryList] = useState([]);
    const [buttonHidden, toggleButtonHidden] = useState(false);

    async function getCountries() {
        const response = await axios.get(`https://restcountries.com/v3.1/all?fields=flags,name,population,cca3,region`);
        console.log(response.data);
        setCountryList(sortCountries(response.data));
        // setCountryList(sortCountries(countryList));
        toggleButtonHidden(!buttonHidden);
    }

    function sortCountries(countries) {
        return countries.sort((a, b) => {
            return a.population - b.population;
        })
    }

    function regionColourHelper(region) {
        switch(region){
            case 'Africa': return 'blue';
            case 'Americas': return 'green';
            case 'Asia': return 'red';
            case 'Europe': return 'yellow';
            case 'Oceania': return 'purple';
            default: return 'grey';
        }
    }


    return (
        <>
            <div className="title">
                <img className="world-map" src="src/assets/world_map.png" alt="wereldkaart"/>
                <h1>World regions</h1>
            </div>
            <hr/>
            <button onClick={getCountries} hidden={buttonHidden}>Get countries</button>
            {countryList.length > 0 && (
                <div>
                    <ul className="country-ul">
                        {countryList.map((country) => (
                            <li key={country.cca3}>
                                {/*<img className="countryFlag" src={country.flags.png} alt={country.flags.alt}/> {country.name.common} - Population: {country.population}*/}
                                <div className="country-header">
                                    <img className="country-flag" src={country.flags.png} alt={country.flags.alt}/>
                                    <h4 style={{color:regionColourHelper(country.region)}}>{country.name.common}</h4>
                                </div>
                                <p>Has a population of {country.population} people</p>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </>
    )
}

export default App
