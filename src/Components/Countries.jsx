import { useEffect, useState } from "react";
import Country from "./Country";

const Countries = () => {
    const [countries, setCountries] = useState([]);
    const [visitedCountry, setVisitedCountry] = useState([])
    const [visitedFlags, setVisitedFlags] = useState([])

    useEffect(() => {
        fetch('https://restcountries.com/v3.1/all?fields=name,capital,region,flags')
        .then(res => res.json())
        .then(data => setCountries(data))
    } , [])

    const handleVisitedCountry  = country => {
        const newVisitedCountry =[...visitedCountry, country]
        setVisitedCountry(newVisitedCountry)
       
    } 


    const handleVisitedFlags = flags => {
        const newVisitedFlags =[...visitedFlags, flags]
        setVisitedFlags(newVisitedFlags)
    }

    return (
        <>
        <h3>Visted Country: {visitedCountry.length}</h3>
        <ul>
            {
                visitedCountry.map(country => <li> {country.name.common} </li>)
            }
        </ul>

        <h3>Visited Flags</h3>

        <div>
            {visitedFlags.map(flag =><img style={imgStyle} key={flag.flags.png} src={flag.flags.png} />)}
        </div>
        <div style={style}>
            {
                countries.map(country =>                 
                <Country 
                    key={country.name.common}
                    handleVisitedFlags= {handleVisitedFlags}
                    handleVisitedCountry= {handleVisitedCountry}
                    country={country}>
                </Country>)
            }
            
        </div>
        </>
    );
};

export default Countries;

const style = {
    display:'flex',
    flexWrap:'wrap',
    width:'100%',
    justifyContent:'center'
}


const imgStyle = {
    height:'50px'
}





