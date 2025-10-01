import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // For redirection
import guitarImage from "../Images/music4.jpg"; // Example image
import keyboardImage from "../Images/music2.jpg"; // Example image
import drumKitImage from "../Images/music5.jpg"; // Example image
import pianoImage from "../Images/piano.jpg";
import fluteImage from "../Images/music8.jpg";
import violinImage from "../Images/violin.jpg";

const Lessons = () => {
  const navigate = useNavigate(); // Used to redirect to the registration page
  const lessons = [
    {
      id: 1,
      instrument: "Acoustic Guitar",
      price: "₹6,000",
      duration: "1 month",
      curriculum: [
        "Basic chords and scales",
        "Introduction to strumming",
        "Fingerpicking techniques",
        "Playing simple songs",
      ],
      notesLink: "https://www.guitarlessons.com",
      image: guitarImage,
    },
    {
      id: 2,
      instrument: "Synthesizer Keyboard",
      price: "₹6,000",
      duration: "1 month",
      curriculum: [
        "Basic keys and finger positions",
        "Understanding rhythm patterns",
        "Playing chords and scales",
        "Performing simple melodies",
      ],
      notesLink: "https://www.keyboardlessons.com",
      image: keyboardImage,
    },
    {
      id: 3,
      instrument: "Accoustic Drumming",
      price: "₹6,000",
      duration: "1 month",
      curriculum: [
        "Basics of drumming",
        "Handling drumsticks",
        "Playing beats and fills",
        "Advanced techniques",
      ],
      notesLink: "https://www.schoolofrock.com/resources/drums/drum-notation-for-beginners",
      image: drumKitImage,
    },
    {
      id: 4,
      instrument: "Grand Piano",
      price: "₹6,000",
      duration: "1 month",
      curriculum: [
        "Chords and scales",
        "Family skills",
        "Fingering skills",
        "Playing songs",
      ],
      notesLink: "https://musescore.com/sheetmusic/piano",
      image: pianoImage,
    },
    {
      id: 5,
      instrument: "Flute",
      price: "₹6,000",
      duration: "1 month",
      curriculum: [
        "finger placements",
        "blowing skills",
        "tuning skills",
        "Notation on flutes",
      ],
      notesLink: "https://oneworldflutes.com/bansurichart.html",
      image: fluteImage,
    },
    {
      id: 6,
      instrument: "Violin",
      price: "₹6,000",
      duration: "1 month",
      curriculum: [
        "Handling bow",
        "fingering skills",
        "Tuning skills",
        "Playing melodies",
      ],
      notesLink: "https://www.schoolofrock.com/resources/drums/drum-notation-for-beginners",
      image: violinImage,
    },
  ];

  const handleBookLesson = (lesson) => {
    // Redirect to registration page with lesson details
    navigate("/registration", { state: { lesson } });
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 bg-gradient-to-b from-gray-800 to-blue-900 rounded-xl shadow-xl space-y-12 font-sans">
      <h2 className="text-4xl font-bold text-center text-blue-400 tracking-wide mb-8">
        Music Lessons
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {lessons.map((lesson) => (
          <div
            key={lesson.id}
            className="p-5 bg-gray-700 rounded-lg shadow-lg hover:shadow-xl hover:scale-105 transition-transform duration-300 cursor-pointer"
          >
            <img
              src={lesson.image}
              alt={lesson.instrument}
              className="w-full h-48 object-cover rounded-t-lg"
            />
            <div className="mt-4">
              <h5 className="text-xl font-bold text-blue-300">{lesson.instrument}</h5>
              <p className="text-gray-300 font-medium">Price: {lesson.price}</p>
              <p className="text-gray-400 font-medium">Duration: {lesson.duration}</p>
              <ul className="mt-2 text-gray-400 list-disc list-inside">
                {lesson.curriculum.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
              <div className="mt-4 flex gap-4">
                <a
                  href={lesson.notesLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all duration-300"
                >
                  View Notes
                </a>
                <button
                  className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all duration-300"
                  onClick={() => handleBookLesson(lesson)}
                >
                  Book Lesson
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Lessons;
