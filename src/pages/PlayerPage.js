import React from "react";
import { useParams } from "react-router-dom";
import "./PlayerPage.css"; // Import the new CSS file

// Updated products data with unique IDs and player information
const products = [
  { id: 1, name: "Reece James (c)", category: "24", image: "/reece-james.jpg", bio: "Club captain and versatile defender.", position: "Defender", },
  { id: 2, name: "Cole Palmer", category: "10", image: "/cole-palmer.jpg", bio: "Creative attacking midfielder with flair.", position: "Midfielder",},
  { id: 3, name: "Moises Caicedo", category: "25", image: "/moises-caicedo.jpg", bio: "Dynamic box-to-box midfielder.", position: "Midfielder",},
  { id: 4, name: "Levi Colwill", category: "6", image: "/levi-colwill.jpg", bio: "Young center-back with great potential.", position: "Defender",},
  { id: 5, name: "Marc Cucurella", category: "3", image: "/marc-cucurella.jpg", bio: "Energetic left-back with technical skill.", position: "Defender",},
  { id: 6, name: "Trevoh Chalobah", category: "23", image: "/trevoh-chalobah.jpg", bio: "Strong center-back and academy graduate.", position: "Defender",},
  { id: 7, name: "Pedro Neto", category: "7", image: "/pedro-neto.jpg", bio: "Fast winger with goal-scoring ability.", position: "Forward", goals: 6 },
  { id: 8, name: "Enzo Fernandez", category: "8", image: "/enzo-fernandez.jpg", bio: "Skilful midfielder and World Cup winner.", position: "Midfielder",},
  { id: 9, name: "Joao Pedro", category: "20", image: "/joao-pedro.jpg", bio: "Versatile forward with sharp finishing.", position: "Forward",},
  { id: 10, name: "Liam Delap", category: "9", image: "/liam-delap.jpg", bio: "Promising striker with physical presence.", position: "Forward",},
  { id: 11, name: "Romeo Lavia", category: "45", image: "/romeo-lavia.jpg", bio: "Tenacious defensive midfielder.", position: "Midfielder", },
  { id: 12, name: "Robert Sanchez", category: "1", image: "/robert-sanchez.jpg", bio: "Reliable goalkeeper with strong reflexes.", position: "Goalkeeper", },
];

function PlayerPage() {
  const { id } = useParams(); // get :id from URL
  const player = products.find((p) => p.id === Number(id));

  if (!player) {
    return <h2>Player not found</h2>;
  }

  return (
    <div className="player-page">
      <h1>{player.name}</h1>
      <img src={player.image} alt={player.name} className="player-image" />
      <p>Squad Number: {player.category}</p>
      <p>Bio: {player.bio}</p>
      <p>Position: {player.position}</p>
    </div>
  );
}

export default PlayerPage;