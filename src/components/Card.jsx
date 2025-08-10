import { set } from 'mongoose';
import React, { useState } from 'react'

const Card = ({id, name, info, image, price,removeTour}) => {

const [readMore, setReadMore]=useState(false);


const readMoreHandler=()=>{
    setReadMore(!readMore);    
}

const infoText=readMore?info:`${info.substring(0, 200)}...`;



  return (
    <div>
          <img src={image}  alt='image'/>

           <h3>{price}</h3>

           <h3>{name}</h3>
           
           <p>{infoText}</p>
           <span onClick={readMoreHandler}>
              {readMore ?"show less" : "read more" }
           </span>

          <button onClick={()=> removeTour(id)}>Not Interested</button>


           
    </div>
  )
}

export default Card