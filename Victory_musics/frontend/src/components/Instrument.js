import React, { useEffect, useState } from "react";
import axios from "axios";
import guitarImage from "../Images/music4.jpg";
import keyboardImage from "../Images/music2.jpg";
import drumKitImage from "../Images/musicdk.jpg";
import violinImage from "../Images/music7.jpg";
import fluteImage from "../Images/music8.jpg";
import trumpetImage from "../Images/music9.jpg";
import saxophoneImage from "../Images/music10.jpg";
import celloImage from "../Images/music11.jpg";
import harmonicaImage from "../Images/music12.jpg";
import tablaImage from "../Images/music13.jpg";
import rhythampads from "../Images/musicrp.jpg";

const Instrument = () => {
  const instruments = [
    {
      id: 1,
      model: "Yamaha Acoustic Guitar F310",
      price: "₹12,500",
      color: "Natural Wood",
      description: "High-quality acoustic guitar for beginners and pros.",
      details: "Solid spruce top, rosewood fingerboard, natural wood finish.",
      image: guitarImage,
    },
    {
      id: 2,
      model: "Casio Keyboard CTK-1500",
      price: "₹10,000",
      color: "Black",
      description: "Versatile keyboard with multiple sound modes.",
      details: "61 keys, 100 rhythms, built-in speakers, sleek black design.",
      image: keyboardImage,
    },
    {
      id: 3,
      model: "Roland Drum Kit TD-1K",
      price: "₹45,000",
      color: "Black and White",
      description: "Advanced drum kit with realistic sound simulation.",
      details: "Mesh pads, compact design, customizable sound modules.",
      image: drumKitImage,
    },
    {
      id: 4,
      model: "Cecilio Violin CVN-300",
      price: "₹8,500",
      color: "Glossy Brown",
      description: "Ideal violin for beginners and intermediate players.",
      details: "Hand-carved spruce top, maple back and sides, ebony fittings.",
      image: violinImage,
    },
    {
      id: 5,
      model: "Pearl Bamboo Flute",
      price: "₹1,500",
      color: "Natural Bamboo",
      description: "Traditional flute with beautiful bamboo construction.",
      details: "Perfect for classical and folk music performances.",
      image: fluteImage,
    },
    {
      id: 6,
      model: "Yamaha Trumpet YTR-2330",
      price: "₹35,000",
      color: "Gold Lacquered",
      description: "Premium trumpet for orchestras and solo performances.",
      details: "Durable brass construction, ergonomic design, smooth valves.",
      image: trumpetImage,
    },
    {
      id: 7,
      model: "Selmer Alto Saxophone AS-500",
      price: "₹65,000",
      color: "Golden",
      description: "Elegant saxophone perfect for jazz and classical performances.",
      details: "Premium brass construction, ergonomic keywork, and rich sound.",
      image: saxophoneImage,
    },
    {
      id: 8,
      model: "Cremona Cello SC-165",
      price: "₹25,000",
      color: "Natural Gloss",
      description: "High-quality cello for orchestras and solo performances.",
      details: "Hand-carved spruce top, maple back and sides, durable fittings.",
      image: celloImage,
    },
    {
      id: 9,
      model: "Hohner Blues Harmonica",
      price: "₹2,000",
      color: "Silver",
      description: "Compact harmonica for blues and folk music.",
      details: "20 reeds, robust construction, and a rich tone.",
      image: harmonicaImage,
    },
    {
      id: 10,
      model: "Punjabi Tabla Set",
      price: "₹6,500",
      color: "Wood and White",
      description: "Traditional tabla set for Indian classical music.",
      details: "Premium leather heads, high-quality wood construction.",
      image: tablaImage,
    },
    {
      id: 11,
      model: "Roland SPD20 Pad",
      price: "₹51,999",
      color: "Wood and White",
      description: "Electric percussions sound of all kits.",
      details: "Premium rich patches.",
      image: rhythampads,
    },
  ];

  const [selectedInstrument, setSelectedInstrument] = useState(null);
  const [userId, setUserId] = useState();

  useEffect(() => {
    setUserId(localStorage.getItem("userId"));
  }, []);

  const handleCardClick = (instrument) => {
    setSelectedInstrument(instrument);
  };

  const handleBackClick = () => {
    setSelectedInstrument(null);
  };

  const handleAddToCart = async (instrument) => {
    try {
      await axios.post(`http://localhost:5000/api/cart/${userId}`, instrument); // Add to backend cart
      alert(`${instrument.model} has been added to your cart!`);
    } catch (error) {
      console.error("Error adding to cart:", error);
      alert("Failed to add the item to your cart.");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 bg-gradient-to-b from-gray-800 to-blue-900 rounded-xl shadow-2xl space-y-12 font-sans">
      <h2 className="text-4xl font-bold text-center text-blue-400 tracking-wide mb-8 animate-fadeIn">
        Available Instruments
      </h2>

      {!selectedInstrument ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {instruments.map((instrument) => (
            <div
              key={instrument.id}
              className="p-5 bg-gray-700 rounded-lg shadow-lg hover:shadow-xl hover:scale-105 transition-transform duration-300 cursor-pointer"
              onClick={() => handleCardClick(instrument)}
            >
              <img
                src={instrument.image}
                alt={instrument.model}
                className="w-full h-48 object-cover rounded-t-lg"
              />
              <div className="mt-4">
                <h5 className="text-xl font-bold text-blue-300">{instrument.model}</h5>
                <p className="text-gray-300 font-medium">Price: {instrument.price}</p>
                <p className="text-gray-400 font-medium truncate">{instrument.description}</p>
                <button className="w-full mt-4 py-2 px-4 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all duration-300">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center mt-8">
          <img
            src={selectedInstrument.image}
            alt={selectedInstrument.model}
            className="mx-auto w-72 h-72 object-cover rounded-lg shadow-lg animate-fadeIn"
          />
          <h1 className="text-3xl font-bold mt-6 text-blue-300">{selectedInstrument.model}</h1>
          <p className="text-lg mt-4 text-gray-200">Price: {selectedInstrument.price}</p>
          <p className="text-lg text-gray-200">Color: {selectedInstrument.color}</p>
          <p className="text-lg text-gray-300">{selectedInstrument.description}</p>
          <p className="text-lg text-gray-300">{selectedInstrument.details}</p>
          <button
            className="mt-4 py-2 px-6 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all duration-300"
            onClick={() => handleAddToCart(selectedInstrument)}
          >
            Add to Cart
          </button>
          <button
            className="mt-4 py-2 px-6 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-all duration-300"
            onClick={handleBackClick}
          >
            Back to List
          </button>
        </div>
      )}
    </div>
  );
};

export default Instrument;
