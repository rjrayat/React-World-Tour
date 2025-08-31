import { useState } from "react";
import './country.css';
const Country = ({country, handleVisitedCountry, handleVisitedFlags}) => {
    const {name, flags, capital, region, } = country;

    

    const [visited, setVisited]= useState(false)
    
    const clickHandle = () => {
        setVisited(!visited)
    }
    return (
        <div  style={style}>
            <div style={imgBox}>
            <img style={imgStyle} src={flags.png} alt="" />
            
            </div>
        <h3>Country : {name.common}</h3> 
           <h4>Capital : {capital}</h4>
           <h4>Region : {region}</h4>
           <button onClick={()=>handleVisitedCountry(country)}>Visit</button>
           <button className={`${visited ? 'visited' : 'None'}`}  onClick={clickHandle}>{visited ? "Visited" : "Going"}</button>
           <button onClick={() => handleVisitedFlags(country)}> Visited Flags</button>
           

        </div>
    );
};

export default Country;







const style = {

    height:'auto',
    width:'230px',
    backgroundColor:'#ffffffff',
    margin:'15px',
    padding:'10px',
    boxShadow: "1px 1px 3px gray",
    borderRadius:'10px',
    

}

const imgStyle ={
    height:'150px',
    width:'95%',
    object:'cover'
   
}

const imgBox ={
     textAlign:'center'
}

