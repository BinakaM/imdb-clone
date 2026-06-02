import React from "react";

function Banner() {
  return (
    <div
      className="h-[10vh] md:h-[40vh] bg-cover bg-center flex items-end"
      style={{
        backgroundImage: "url(https://wallpaperaccess.com/full/1076854.jpg)",
      }}
    >
    <div className="text-white text-xl text-center w-full bg-gray-900/60 p-4">Avatar</div>
    </div>
  );
}

export default Banner;
//https://api.themoviedb.org/3/person/popular?api_key=ac05d144f135110618534437a25c4c36&language=en-US&page=2
