import './Opdracht2.css';
import axios from "axios";
import {useState} from "react";

function Opdracht2() {
    const [countryName, setCountryName] = useState([]);
    const [inputValue, setInputValue] = useState("");
    const [isValid, toggleIsValid] = useState(true);
    const [noValidCountry, setNoValidCountry] = useState("");

    async function functionName(name) {
        toggleIsValid(true);
        try {
            const response = await axios.get(`https://restcountries.com/v3.1/name/${name}`);
            console.log(response.data);
            setCountryName(response.data)
            setInputValue("");
        } catch (e) {
            console.log(e);
            setNoValidCountry(inputValue); //Anders vult inputValue tijdens de error message dynamisch in
            toggleIsValid(false);
        }
    }

    return (
        <div className="opdracht2">
            <h3>Search country information</h3>
            <form className="searchbar" onSubmit={(e) => {
                e.preventDefault();
                functionName(inputValue);
            }}>
                <input type="text" id="inputField" value={inputValue}
                       onChange={(e) => setInputValue(e.target.value)}></input>
                <button type="submit">Zoek</button>
            </form>
            {countryName.length > 0 && (
                isValid ? (
                    <article>
                        <div className="country-header">
                            <img className="country-flag" src={countryName[0].flags.png}
                                 alt={countryName[0].flags.alt}/>{`${countryName[0].name.common}`}
                        </div>
                        {`${countryName[0].name.common} is situated in ${countryName[0].subregion} and the capital is ${countryName[0].capital}.
         It has a population of ${countryName[0].population} and it borders with ${countryName[0].borders.length} neighboring countries.
         Websites can be found on ${countryName[0].tld} domains.`}
                    </article>
                ) : (
                    <p>{noValidCountry} is geen valide land. Probeer het opnieuw.</p>
                )
            )}
        </div>
    )
}

export default Opdracht2