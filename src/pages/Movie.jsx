import React from 'react'
import {  useLoaderData } from 'react-router-dom'
import Card from '../ui/Card'

function Movie() {
    const moviesList = useLoaderData()
  return (
    <div>
      <h2>Movie page</h2>
     
      <ul>
    {
        moviesList.Search.map((curMovie)=>{
            return (
                <Card key={curMovie.imdbID} curMovie ={curMovie} />
            )
        })
    }
      </ul>
    </div>
  )
}

export default Movie
