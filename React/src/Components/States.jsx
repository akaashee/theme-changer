import React from 'react'

const States = ({ states }) => {
  return (
    <>
      {states.map((state, i) => (
        <div
          key={i}
          className="bg-yellow-300 p-4 m-3 rounded-lg shadow-md"
        >
          <h1 className="text-2xl font-bold capitalize">
            {state.name}
          </h1>

          <h2 className="text-lg text-gray-700">
            Language: <span className="font-semibold">{state.language}</span>
          </h2>

          <h4 className="text-md text-gray-600">
            Population: {state.population}
          </h4>
        </div>
      ))}
    </>
  )
}

export default States
