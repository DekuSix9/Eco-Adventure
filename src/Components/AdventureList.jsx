import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const AdventureList = () => {
    const[adventures,setAdventure]=useState([]);

     useEffect(()=>{
        fetch('AdventureList.json')
        .then(res=>res.json())
        .then(data=>setAdventure(data))
     },[])


    return (
         <div className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold mb-8 text-center">Adventure Experiences</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {adventures.map((adventure) => (
          <div
            key={adventure.id}
            className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition"
          >
            <img
              src={adventure.img}
              alt={adventure.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="text-xl font-semibold mb-2">{adventure.title}</h3>
              <div className="mb-4">
                <span className="font-medium">Eco Features: </span>
                {adventure.ecoFeatures.join(", ")}
              </div>
              <Link
                to={`/adventure/${adventure.id}`}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-full font-medium transition"
              >
                Explore Now
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
    );
};

export default AdventureList;