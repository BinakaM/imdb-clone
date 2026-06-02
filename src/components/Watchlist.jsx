import React, { useEffect, useState } from "react";
import genreids from "../Utility/genre";

function Watchlist({ watchlist, setWatchList,handleRemoveFromWatchList }) {
  const [search, setSearch] = useState("");
  const [genreList, setGenreList] = useState(["All Genres"]);
  const [currGenre, setCurrGenre] = useState("All Genres");

  let handleSearch = (e) => {
    setSearch(e.target.value);
  };
  let sortIncreasing = () => {
    let sortedIncreasing = watchlist.sort((movieA, movieB) => {
      return (
        movieA.known_for[0].vote_average - movieB.known_for[0].vote_average
      );
    });
    setWatchList([...sortedIncreasing]);
  };

  let handleFilter = (genre) => {
    setCurrGenre(genre);
  };

  let sortDecreasing = () => {
    let sortedDecreasing = watchlist.sort((movieA, movieB) => {
      return (
        movieB.known_for[0].vote_average - movieA.known_for[0].vote_average
      );
    });
    setWatchList([...sortedDecreasing]);
  };

  useEffect(() => {
    let temp = watchlist.map((movieObj) => {
      return genreids[movieObj.known_for[0].genre_ids[0]];
    });
    temp = new Set(temp);
    setGenreList(["All Genres", ...temp]);
    console.log(genreList);
  }, [watchlist]);

  return (
    <>
      <div className="flex justify-center flex-wrap">
        {genreList.map((genre) => {
          return (
            <div
              onClick={() => handleFilter(genre)}
              className={
                currGenre == genre
                  ? "flex justify-center items-center h-[3rem] w-[9rem] bg-blue-400 rounded-xl text-white font-bold mx-4"
                  : "flex justify-center items-center h-[3rem] w-[9rem] bg-gray-400/50 rounded-xl text-white font-bold mx-4"
              }
            >
              {genre}
            </div>
          );
        })}
      </div>
      <div className="flex justify-center my-4">
        <input
          onChange={handleSearch}
          value={search}
          type="text"
          placeholder="Search for Movies"
          className="h-[3rem] w-[18rem] bg-gray-200 outline-none px-4"
        ></input>
      </div>
      <div className="overflow-hidden rounded-lg border border-gray-200 p-8">
        <table className="w-full text-gray-500 text-center">
          <thead className="border-b-2">
            <tr>
              <th>Name</th>
              <th className="flex justify-center">
                <div onClick={sortIncreasing} className="p-2">
                  <i class="fa-solid fa-arrow-up"></i>
                </div>
                <div className="p-2"> Ratings</div>
                <div onClick={sortDecreasing} className="p-2">
                  <i class="fa-solid fa-arrow-down"></i>
                </div>
              </th>
              <th>Popularity</th>
              <th>Genre</th>
            </tr>
          </thead>
          <tbody>
            {watchlist
              .filter((movieObj) => {
                if (currGenre == "All Genres") {
                  return true;
                } else {
                  return (
                    genreids[movieObj.known_for[0].genre_ids[0]] == currGenre
                  );
                }
              })
              .filter((movieObj) => {
                return (
                  movieObj.known_for[0].original_name !== undefined
                    ? movieObj.known_for[0].original_name
                    : movieObj.known_for[0].original_title
                )
                  .toLowerCase()
                  .includes(search.toLocaleLowerCase());
              })
              .map((movieObj) => {
                return (
                  <tr className="border-b-2">
                    <td className="flex-items-center px-6 py-4">
                      <img
                        className="h-[6rem] w-[10rem]"
                        src={`https://image.tmdb.org/t/p/original/${movieObj.known_for[0].poster_path}`}
                      />
                      <div className="mx-25">
                        {movieObj.known_for[0].original_name !== undefined
                          ? movieObj.known_for[0].original_name
                          : movieObj.known_for[0].original_title}
                      </div>
                    </td>
                    <td>{movieObj.known_for[0].vote_average}</td>
                    <td>{movieObj.known_for[0].popularity}</td>
                    <td>{genreids[movieObj.known_for[0].genre_ids[0]]}</td>
                    <td onClick={()=>handleRemoveFromWatchList(movieObj)} className="text-red-800">Delete</td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default Watchlist;
