import React from "react"; // Import React
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"; // Import routing components
// Importing reusable components
import Header from "./components/Header"; // Import Header component
// Importing pages for routing
import HomePage from "./pages/HomePage"; // Import HomePage component
import SquadPage from "./pages/SquadPage"; // Import SquadPage component
import HistoryPage from "./pages/HistoryPage"; // Import HistoryPage component
import CabinetPage from "./pages/CabinetPage"; // Import CabinetPage component
import PlayerPage from "./pages/PlayerPage"; // Import PlayerPage component
import TrophyPage from "./pages/TrophyPage"; // Import TrophyPage component
import "./App.css"; // Import global CSS for styling

function App() {
  return (
    <Router> {/* Enable client-side routing */}
      {/* Top-level container for the application */}
      <div className="app-container">
        <Header /> {/* Displays the navigation bar at the top */}

        {/* Main content expands and pushes footer down */}
        <main className="main-content">
          <Routes> {/* Define application routes */}
            <Route path="/" element={<HomePage />} /> {/* Home route */}
            <Route path="/products" element={<SquadPage />} /> {/* Squad page route */}
            <Route path="/player/:id" element={<PlayerPage />} /> {/* Dynamic player page route */}
            <Route path="/cart" element={<HistoryPage />} /> {/* History page route */}
            <Route path="/help" element={<CabinetPage />} /> {/* Cabinet page route */}
            <Route path="/trophy/:id" element={<TrophyPage />} /> {/* Dynamic trophy details route */}
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App; // Export App component as default