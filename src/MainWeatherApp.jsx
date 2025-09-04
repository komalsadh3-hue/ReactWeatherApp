
import { useState } from 'react';
import Info from './infobox'
import Weatherapp from './weather';


export default function mainWeatherApp(){
    let[weatherinfo,setwhater]=useState({
        city:"Delhi",
feels_like: 24.47,
humidity: 93,
pressure: 1002,
sea_level: 1002,
temp: 23.62,
temp_max: 23.62,
temp_min: 23.62,
weather:"haze"
    })
    let updateinfo =((result)=>{
     setwhater(result)
    })
    return(<>
            
            <div>
                <h3>weather App by data</h3>
                <Weatherapp updateinfo={updateinfo}/>
                        <Info injfo={weatherinfo}/> 
            </div>




  
    </>)
}