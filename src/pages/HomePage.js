import React, { useState, useEffect } from "react"; // Import React and hooks
import "./HomePage.css"; // Import CSS for styling

function HomePage() {
  const [bgIndex, setBgIndex] = useState(0); // State for current background index
  const backgrounds = [
    "/cole-p.jpg",
    "/reece-j.jpg",
    "/moi-caic.jpg",
    "/stamford-bridge.jpg",
    "/bridge.jpg",
    "/benfica-cwc.jpg",
    "/joao-p.jpg",
  ]; // Array of background image paths

  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex((prevIndex) => (prevIndex + 1) % backgrounds.length); // Cycle through backgrounds
    }, 5000); // Change every 5 seconds
    return () => clearInterval(interval); // Cleanup interval on unmount
  },); // Empty dependency array for single execution

  const landingPageStyle = {
    backgroundImage: `url(${backgrounds[bgIndex]})`, // Dynamic background image
    backgroundSize: "cover", // Cover the entire container
    backgroundPosition: "center", // Center the image
    minHeight: "100vh", // Full viewport height
    transition: "background-image 1s ease-in-out", // Smooth transition
    filter: "brightness(1.3)", // Increase brightness by 30%
  };

  return (
    <div className="landing-page" style={landingPageStyle}> {/* Main container with dynamic style */}
      <div className="background-overlay"></div> {/* Overlay for visual effect */}
    </div>
  );
}

export default HomePage; // Export component for use in routing