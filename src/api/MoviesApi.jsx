import React from "react";

const getMoviesApi = async () => {
  try {
    const response = await fetch(
      `https://www.omdbapi.com/?i=tt3896198&apikey=${import.meta.env.VITE_API_KEY}&s=avengers&page=1`
    );
    const movieData = await response.json();
    console.log(movieData);
    return movieData;
  } catch (error) {
    console.log(error);
  }
};

// function MoviesApi() {
//   return (
//     <div>

//     </div>
//   )
// }

export { getMoviesApi };
