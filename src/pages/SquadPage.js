import React from "react";
import { useLocation, Link } from "react-router-dom"; // Correct import for navigation
import "./SquadPage.css";

const products = [
  { id: 1, name: "Reece James (c)", category: "24", image: "/reece-james.jpg" },
  { id: 2, name: "Cole Palmer", category: "10", image: "/cole-palmer.jpg" },
  { id: 3, name: "Moises Caicedo", category: "25", image: "/moises-caicedo.jpg" },
  { id: 4, name: "Levi Colwill", category: "6", image: "/levi-colwill.jpg" },
  { id: 5, name: "Marc Cucurella", category: "3", image: "/marc-cucurella.jpg" },
  { id: 6, name: "Trevoh Chalobah", category: "23", image: "/trevoh-chalobah.jpg" },
  { id: 7, name: "Pedro Neto", category: "7", image: "/pedro-neto.jpg" },
  { id: 8, name: "Enzo Fernandez", category: "8", image: "/enzo-fernandez.jpg" },
  { id: 9, name: "Joao Pedro", category: "20", image: "/joao-pedro.jpg" },
  { id: 10, name: "Liam Delap", category: "9", image: "/liam-delap.jpg" }, 
  { id: 11, name: "Romeo Lavia", category: "45", image: "/romeo-lavia.jpg" }, 
  { id: 12, name: "Robert Sanchez", category: "1", image: "/robert-sanchez.jpg" }, 
];

function SquadPage() {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const category = searchParams.get("category");

  return (
    <div className="products-page">
      <h1>{category || "Squad 2025/26"}</h1>
      <div className="product-grid">
        {products.map((product) => (
          <Link to={`/player/${product.id}`} key={product.id} className="product-card-link">
            <div className="product-card">
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p>{product.category}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default SquadPage;