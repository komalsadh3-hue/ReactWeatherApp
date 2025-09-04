import { useState } from "react"
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField';
// import Info from './infobox'
export  default function weatherapp({updateinfo}) {
  
 let[city,setcity]=useState("")
 let[error,setError]=useState(false)
   const url = `https://api.openweathermap.org/data/2.5/weather`;
   const apiKey = "b552a8ca64d313cc2398069aeb2f84a9";



   let hello = async()=>{
    try{

      let response = await fetch(`${url}?q=${city}&appid=${apiKey}&units=metric`)
      let jsonresponse=await response.json()
      console.log(jsonresponse)
  
      let result={
        feels_like:jsonresponse.main. feels_like,
        humidity:jsonresponse.main.humidity,  
        pressure:jsonresponse.main.pressure,
         sea_level:jsonresponse.main. sea_level,
         temp: jsonresponse.main. temp,
         temp_max:jsonresponse.main.  temp_max,
         temp_min:jsonresponse.main.  temp_min,
         weather:jsonresponse.weather[0].description,
  
      };
      console.log(result)
      return result;
    }catch(error){
      throw error;
    }
  }
      
   

 let hanndleclick=(evt)=>{
   setcity(evt.target.value)
 }

   let handleSubmit = async(evt) =>{
   try{

     evt.preventDefault(); 
     console.log(city);
     setcity("")
     let newinfo=await hello();
     updateinfo(newinfo)
   }catch(error){
    setError(true)
   }
  }
  return (
    <>
    <div className='item'>
      <h2>Search weather</h2>
   <form onSubmit={handleSubmit}>
    <TextField
     id='city' 
     label="city name "
      // variant='outlined  ' 
      required
      value={city}
      onChange={hanndleclick}
      ></TextField>
    <br></br>
    <br></br>
  <Button variant='contained' type='submit'>search</Button>
  {error &&<p style={{color:red}}>no such place exits</p>}
</form>

    </div>
    </>
  )
}