import React from 'react'
import { useLoaderData } from 'react-router-dom'

function MovieDetail() {
    const movieDetail = useLoaderData()

    const {Title,imdbID,Poster,Year} = movieDetail
  return (
    <div>
      <li>Title : {Title}</li>
      <li>imdbID : {imdbID}</li>
      <li>Poster : <img src={Poster} alt={Title} /></li>
      <li>Year : {Year}</li>
    </div>
  )
}

export default MovieDetail
