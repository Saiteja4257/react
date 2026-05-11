import React from 'react'

const Card = (props) => {
  return (
    <div className="flex flex-col md:flex-row items-center gap-8 p-7 rounded-2xl bg-gray-800 w-full text-white mb-5">

      <img
        className="w-48 h-48 object-cover rounded-xl shadow-xl"
        src="https://static.vecteezy.com/system/resources/thumbnails/049/855/708/small/nature-background-high-resolution-wallpaper-for-a-serene-and-stunning-view-free-photo.jpg"
        alt=""
      />

      <div className="flex flex-col gap-2">

        <h1 className="text-5xl font-bold">
          {props.title || "The Beauty of Nature"}
        </h1>

        <p className="text-sky-500 text-2xl font-medium">
          {props.subtitle || "The Anti-Patterns"}
        </p>

        <div className="flex gap-2 text-gray-400">
          <span>No. {props.number}</span>
          <span>•</span>
          <span>2026</span>
        </div>

      </div>
    </div>
  )
}

export default Card