import { useLoaderData, useParams, useNavigate } from "react-router-dom";

const AdventureDetails = () => {
  const { id } = useParams();
  const data = useLoaderData();
  const navigate = useNavigate();

  // Find the adventure based on id
  const adventure = data.find((item) => item.id.toString() === id);

  // If no adventure is found
  if (!adventure) {
    return (
      <p className="text-center mt-20 text-xl font-semibold">
        Adventure not found.
      </p>
    );
  }

  const {
    title,
    img,
    description,
    ecoFeatures,
    includedItems,
    location,
    duration,
    cost,
    level,
    maxGroupSize,
    specialInstructions,
  } = adventure;

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Adventure Image */}
      <div className="w-full h-96 overflow-hidden rounded-lg mb-8">
        <img src={img} alt={title} className="w-full h-full object-cover" />
      </div>

      {/* Title & Description */}
      <h1 className="text-4xl md:text-5xl font-bold mb-4">{title}</h1>
      <p className="text-lg md:text-xl mb-6">{description}</p>

      {/* Info Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Left Column */}
        <div className="space-y-2">
          <p>
            <span className="font-semibold">Cost:</span> {cost || "N/A"}
          </p>
          <p>
            <span className="font-semibold">Location:</span> {location || "N/A"}
          </p>
          <p>
            <span className="font-semibold">Duration:</span> {duration || "N/A"}
          </p>
          <p>
            <span className="font-semibold">Adventure Level:</span> {level || "N/A"}
          </p>
          <p>
            <span className="font-semibold">Max Group Size:</span> {maxGroupSize || "N/A"}
          </p>
        </div>

        {/* Right Column */}
        <div className="space-y-4">
          {/* Included Items */}
          <div>
            <p className="font-semibold mb-2">Included Items:</p>
            <ul className="list-disc list-inside">
              {Array.isArray(includedItems) && includedItems.length > 0 ? (
                includedItems.map((item, index) => <li key={index}>{item}</li>)
              ) : (
                <li>Not available</li>
              )}
            </ul>
          </div>

          {/* Eco-Friendly Features */}
          <div>
            <p className="font-semibold mb-2">Eco-Friendly Features:</p>
            <ul className="list-disc list-inside">
              {Array.isArray(ecoFeatures) && ecoFeatures.length > 0 ? (
                ecoFeatures.map((feature, index) => <li key={index}>{feature}</li>)
              ) : (
                <li>Not available</li>
              )}
            </ul>
          </div>

          {/* Special Instructions */}
          <div>
            <p className="font-semibold mb-2">Special Instructions:</p>
            <ul className="list-disc list-inside">
              {Array.isArray(specialInstructions) && specialInstructions.length > 0 ? (
                specialInstructions.map((instr, index) => <li key={index}>{instr}</li>)
              ) : (
                <li>Not available</li>
              )}
            </ul>
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="text-center flex justify-center space-x-4">
        <button
          onClick={() => navigate(-1)}
          className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-6 py-3 rounded-full font-semibold transition"
        >
          Back
        </button>
        <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-full font-semibold transition">
          Talk With Expert
        </button>
      </div>
    </div>
  );
};

export default AdventureDetails;
