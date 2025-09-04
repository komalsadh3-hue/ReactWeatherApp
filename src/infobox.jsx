  
import Card from '@mui/material/Card';

import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';


  
  
  
  export default function infobox({injfo}
  ) {
    const url=`https://images.pexels.com/photos/2310648/pexels-photo-2310648.jpeg`


    return (
        <>
           <div className="info"> 
             <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={ url
        }
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
         {injfo.city}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
         <div>Tempreature={injfo.temp}&deg</div>
         <div>Humaditiy={injfo.humidity}</div>
         <div>Temp -max={injfo.temp_max}</div>
          <div>Temp-min={injfo.temp_min}</div>
        </Typography>
      </CardContent>
      
    </Card> 
           </div>
        </>
    )
   }