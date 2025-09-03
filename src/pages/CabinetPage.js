import React from "react";
import { useLocation, Link } from "react-router-dom"; // Import hooks and Link for navigation
import "./CabinetPage.css"; // Import CSS for styling

const products = [
  { id: 1, name: "Fifa Club World Cup", category: "2025", image: "/club-world-cup.jpg" },
  { id: 2, name: "Fifa Continental Cup", category: "2021", image: "/fifa-continental-cup.jpg" },
  { id: 3, name: "UEFA Champions League", category: "2012, 2021", image: "/champions-league-trophy.jpg" },
  { id: 4, name: "Premier League/First Division", category: "1955, 2005, 2006, 2010, 2015, 2017", image: "/premier-league-trophy.jpg" },
  { id: 5, name: "FA Cup", category: "1970, 1997, 2000, 2007, 2009, 2010, 2012, 2018", image: "/fa-cup-trophy.jpg" },
  { id: 6, name: "League Cup", category: "1965, 1998, 2005, 2007, 2015", image: "/league-cup.jpg" },
  { id: 7, name: "UEFA Europa League", category: "2013, 2019", image: "/europa-league.jpg" },
  { id: 8, name: "UEFA Cup Winners' Cup", category: "1971, 1998", image: "/cup-winners-cup.jpg" },
  { id: 9, name: "UEFA Conference League", category: "2025", image: "/conference-league.jpg" },
  { id: 10, name: "UEFA Super Cup", category: "1998, 2021", image: "/uefa-super-cup.jpg" }, // Fixed duplicate id
  { id: 11, name: "Charity/Community Shield", category: "1955, 2000, 2005, 2009", image: "/community-shield.jpg" }, // Fixed duplicate id
  { id: 12, name: "Full Members' Cup", category: "1986, 1990", image: "/full-members-cup.jpg" }, // Fixed duplicate id
]; // Array of trophy objects with id, name, category (years), and image path

function CabinetPage() {
  const location = useLocation(); // Get current URL location
  const searchParams = new URLSearchParams(location.search); // Parse query parameters
  const category = searchParams.get("category"); // Extract category from URL

  return (
    <div className="help-page"> {/* Main container with CSS class */}
      <h1>{category || "Trophy Cabinet"}</h1> {/* Dynamic or default title */}
      <div className="product-grid"> {/* Grid layout for trophy cards */}
        {products.map((product) => (
          <Link to={`/trophy/${product.id}`} key={product.id} className="product-card-link"> {/* Link to trophy details page */}
            <div className="product-card"> {/* Card container for each trophy */}
              <img src={product.image} alt={product.name} /> {/* Trophy image */}
              <h3>{product.name}</h3> {/* Trophy name */}
              <p>{product.category}</p> {/* Years won */}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default CabinetPage; // Export component for use in routing