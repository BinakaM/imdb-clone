import React from "react";

function MovieCard({
  movieObj,
  poster_path,
  original_name,
  original_title,
  handleAddtoWatchList,
  handleRemoveFromWatchList,
  watchlist
}) 
{

  function doesContain(movieObj) {
    for (let i = 0; i < watchlist.length; i++) {
      if (watchlist[i].id == movieObj.id) {

        return true;
      }
  }
  
      return false;
  }
     
  return (
    
    <div 
      className="h-[40vh] w-[200px] bg-center bg-cover rounded-xl hover:scale-110 duration-300 hover:cursor-pointer flex flex-col justify-between items-end"
      style={{
        backgroundImage: `url("https://image.tmdb.org/t/p/original/${poster_path}")`,
      }}
    >
      {
  
      (doesContain(movieObj)) ? (
        <div
          onClick={() => (handleRemoveFromWatchList(movieObj))}
          className="m-4 h-8 w-8 justify-center rounded-lg bg-gray-900/60"
        >
          &#10060;
        </div>
      ) : (
        <div
          onClick={() => (handleAddtoWatchList(movieObj))}
          className="m-4 h-8 w-8 justify-center rounded-lg bg-gray-900/60"
        >
          &#128525;
        </div>
      )}

      <div className="h-[10vh] w-full text-xl p-2 text-center text-white align-text-bottom">
        {original_name !== undefined ? original_name : original_title}
      </div>
    </div>
  );
}

export default MovieCard;
