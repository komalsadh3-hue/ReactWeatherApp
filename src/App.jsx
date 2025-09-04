// import Button from '@mui/material/Button'
// import TextField from '@mui/material/TextField';
import './App.css'

import './item.css'

import MainWeatherApp from './MainWeatherApp';
// import { useState } from 'react';





function App() {
  return(
    <>
    <div className='hello'>
      <MainWeatherApp></MainWeatherApp>
              
      
    </div>
    </>
  )

//   let[city,setcity]=useState("")

//  let hanndleclick=((evt)=>{
//    setcity(evt.target.value)
//  })

//    function handleSubmit(evt) {
//     evt.preventDefault(); 
//     console.log(city);
//     setcity("")
//   }
//   return (
//     <>
//     <div className='item'>
//       <h2>Search weather</h2>
//    <form onSubmit={handleSubmit}>
//     <TextField
//      id='city' 
//      label="city name "
//       // variant='outlined  ' 
//       required
//       value={city}
//       onChange={hanndleclick}
//       ></TextField>
//     <br></br>
//     <br></br>
//   <Button variant='contained' type='submit'>search</Button>
// </form>
//     </div>
//     </>
//   )
// }
}
export default App
