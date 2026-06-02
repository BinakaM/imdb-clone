import React, { useEffect, useState } from "react";
import MovieCard from "./MovieCard";
import axios from "axios";
import Pagination from "./Pagination";

function Movies({handleAddtoWatchList,handleRemoveFromWatchList,watchlist}) {
  const [movies, setMovies] = useState([]);
  const [pageNo, setPageNo] = useState(1);

  const handlePrev = () => {
    if (pageNo === 1) {
      setPageNo(1);
    } else {
      setPageNo(pageNo - 1);
    }
  };

  const handleNext = () => {
    setPageNo(pageNo + 1);
  };

  useEffect(() => {
    axios
      .get(
        `https://api.themoviedb.org/3/person/popular?api_key=ac05d144f135110618534437a25c4c36&language=en-US&page=${pageNo}`
      )
      .then(
        function (res) {
     
          setMovies(res.data.results)
        })
        }, [pageNo]);


    //       useEffect(()=>{
    // fetch('https://api.themoviedb.org/3/person/popular?api_key=ac05d144f135110618534437a25c4c36&language=en-US&page=1')

  return (
    <div className="p-5">
      <div className="text-2xl font-bold texf-center">Trending Movies</div>
      <div className="flex flex-row flex-wrap justify-around">
        {movies.map((movieObj) => {
          return (
            <MovieCard movieObj={movieObj}
              poster_path={movieObj.known_for[0].poster_path}
              original_name={movieObj.known_for[0].name}
              original_title={movieObj.known_for[0].original_title} 
              handleAddtoWatchList={handleAddtoWatchList}
              handleRemoveFromWatchList={handleRemoveFromWatchList}
              watchlist={watchlist}
            />
          );
        })}
      </div>
      <Pagination
        pageNo={pageNo}
        handlePrev={handlePrev}
        handleNext={handleNext}
      />
    </div>
  );
}

export default Movies;
