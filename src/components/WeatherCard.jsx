import React from "react"
import {useState , useEffect} from "react"




function WeatherCard()
{

    const [isLoading,setIsLoading] = useState(false);
    const [errorState,setErrorState] = useState("");
    const [weatherData,setWeatherData] = useState(null);


    useEffect(()=>{

   

    async function fetchWeather()
    {

    try{
    setErrorState("");
    setIsLoading(true);
    const url = "https://api.open-meteo.com/v1/forecast?latitude=13.0827&longitude=80.2707&current=temperature_2m,relative_humidity_2m,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min&timezone=Asia%2FKolkata";

    const response = await fetch(url);

    if(!response.ok)
    {
        throw new Error("Fetch Failed");
    }

        const wData = await response.json();

        setWeatherData(wData);
        console.log(wData);

        }   catch(error)
            {

                setErrorState(error.message);

            }

        finally{

            setIsLoading(false);

        }

    }


    fetchWeather();

     },[])


if(!weatherData) return null;




// UX AREA
    return(

        <>
            <div className="weather-card">

                <div>
                    <h2>Current Weather</h2>
                    {isLoading && <p>Loading weather ...</p>}
                    {errorState && <p>Error Loading Weather</p>}
                    
                    <p>Current Time : {weatherData.current.time}</p>
                    <p>Temperature  : {weatherData.current.temperature_2m}</p>
                    <p>Wind Speed   : {weatherData.current.wind_speed_10m}</p>
                    <p></p>
                </div>

            </div>

        
        </>
    )



}

export default WeatherCard