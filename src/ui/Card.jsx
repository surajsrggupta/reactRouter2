import React from 'react'
import { NavLink } from 'react-router-dom';

function Card({curMovie}) {


    const {Title, Language , Year,Poster,imdbID} = curMovie;
  return (
    <>
      <li>{Title}</li>  
      <li>{Language}</li>  
      <li>{Year}</li>  
      <li><img src={Poster} alt={Title} /></li>  
      <NavLink to= {`/Movie/${imdbID}`}>
      <button>Watch Now</button>
      </NavLink>
      
    </>
  )
}

export default Card
