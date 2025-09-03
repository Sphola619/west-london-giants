import React from "react"; // Import React
import { useParams } from "react-router-dom"; // Import useParams for URL parameters
import "./TrophyPage.css"; // Import CSS for styling

// Updated products data with detailed information for each year
const products = [
  {
    id: 1,
    name: "Fifa Club World Cup",
    category: "2025",
    image: "/club-world-cup.jpg",
    details: {
      "2025": "Chelsea won the first club word cup in 2025, defeating a world class PSG 3-0 with a dominant performance."
    }
  },
  {
    id: 2,
    name: "Fifa Continental Cup",
    category: "2021",
    image: "/fifa-continental-cup.jpg",
    details: {
      "2021": "Chelsea were crowned Continental Cup champions in 2021 with a 2-1 victory over Palmeiras in a extra time after a tense 90 minutes. Goals from Lukaku and Havertz clinched the title."
    }
  },
  {
    id: 3,
    name: "UEFA Champions League",
    category: "2012, 2021",
    image: "/champions-league-trophy.jpg",
    details: {
      "2012": "Chelsea won against all odds, staging a comeback against Napoli, outsmarting the great Barcelona team, and triumphing in enemy territory at the Allianz Arena with a 4-3 penalty shootout victory over Bayern Munich.",
      "2021": "Chelsea reclaimed the title in 2021 with a masterful 1-0 win over Manchester City, led by a stellar defensive display and a decisive goal from Kai Havertz."
    }
  },
  {
    id: 4,
    name: "Premier League/First Division",
    category: "1955, 2005, 2006, 2010, 2015, 2017",
    image: "/premier-league-trophy.jpg",
    details: {
      "1955": "Chelsea secured their first top-flight title in 1955, edging out Wolves with a resilient campaign under Ted Drake's management.",
      "2005": "Jose Mourinho's 'Invincibles' nearly went unbeaten in 2005, clinching the title with a record 95 points and only conceding 15 goals in 38 games.",
      "2006": "Back-to-back titles in 2006 saw Chelsea dominate the Premier league again, solidifying Mourinho's legacy.",
      "2010": "Carlo Ancelotti's side won in 2010, finishing with 103 goals in a record-breaking season and edging out Manchester United by just a single point.",
      "2015": "Jose Mourinho returned to guide Chelsea to the 2015 title, becoming the first team to remain top of the table from gameweek 1 to 38.",
      "2017": "Antonio Conte's 2017 triumph began slowly with a 3-0 defeat at the Emirates Stadium, but the blues never looked back after switching to a back 3."
    }
  },
  {
    id: 5,
    name: "FA Cup",
    category: "1970, 1997, 2000, 2007, 2009, 2010, 2012, 2018",
    image: "/fa-cup-trophy.jpg",
    details: {
      "1970": "Chelsea won their first FA Cup in 1970, defeating Leeds United 2-1 in a replay after a dramatic final.",
      "1997": "Ruud Gullit's team clinched the 1997 FA Cup with a 2-0 win over Middlesbrough, marking a new era.",
      "2000": "Gianluca Vialli's side triumphed in 2000, beating Aston Villa 1-0 with a late Roberto Di Matteo goal.",
      "2007": "Jose Mourinho's 2007 victory came with a 1-0 win over Manchester United, showcasing defensive mastery.",
      "2009": "Guus Hiddink led Chelsea to a 2-1 win over Everton in 2009, with goals from Drogba and Anelka.",
      "2010": "Carlo Ancelotti's double year saw a 1-0 FA Cup win over Portsmouth, sealed by Didier Drogba.",
      "2012": "Roberto Di Matteo guided Chelsea to a 2-1 victory over Liverpool in 2012, with late drama from Ramires and Drogba.",
      "2018": "Antonio Conte's 2018 triumph was a 1-0 win over Manchester United, with Eden Hazard's penalty deciding the final."
    }
  },
  {
    id: 6,
    name: "League Cup",
    category: "1965, 1998, 2005, 2007, 2015",
    image: "/league-cup.jpg",
    details: {
      "1965": "Chelsea won their first League Cup in 1965, beating Leicester City 3-2 on aggregate in a two-legged final.",
      "1998": "Gianluca Vialli's 1998 victory came with a 2-0 win over Middlesbrough, kickstarting a trophy-laden era.",
      "2005": "Jose Mourinho's first League Cup was a 3-2 win over Liverpool in 2005, with a dramatic comeback.",
      "2007": "Mourinho secured another in 2007, defeating Arsenal 2-1 with a late Didier Drogba goal.",
      "2015": "Jose Mourinho's third League Cup title came with a 2-0 win over Tottenham in 2015."
    }
  },
  {
    id: 7,
    name: "UEFA Europa League",
    category: "2013, 2019",
    image: "/europa-league.jpg",
    details: {
      "2013": "Rafael Benitez led Chelsea to a 2-1 win over Benfica in 2013, with a dramatic penalty shootout.",
      "2019": "Maurizio Sarri's 2019 triumph was a 4-1 victory over Arsenal, with Eden Hazard shining brightly."
    }
  },
  {
    id: 8,
    name: "UEFA Cup Winners' Cup",
    category: "1971, 1998",
    image: "/cup-winners-cup.jpg",
    details: {
      "1971": "Chelsea won in 1971 with a 2-1 replay victory over Real Madrid after a 1-1 draw.",
      "1998": "Gianluca Vialli's 1998 success came with a 1-0 win over VfB Stuttgart, marking European glory."
    }
  },
  {
    id: 9,
    name: "UEFA Conference League",
    category: "2025",
    image: "/conference-league.jpg",
    details: {
      "2025": "Chelsea dominated the 2025 final, beating a fierce rival 3-1 with a stunning second-half comeback."
    }
  },
  {
    id: 10,
    name: "UEFA Super Cup",
    category: "1998, 2021",
    image: "/uefa-super-cup.jpg",
    details: {
      "1998": "Gianluca Vialli's 1998 win was a 1-0 victory over Real Madrid, setting a European tone.",
      "2021": "Thomas Tuchel's 2021 triumph came with a 1-1 draw and 6-5 penalty shootout win over Villarreal."
    }
  },
  {
    id: 11,
    name: "Charity/Community Shield",
    category: "1955, 2000, 2005, 2009",
    image: "/community-shield.jpg",
    details: {
      "1955": "Chelsea shared the 1955 Shield with Newcastle after a 0-0 draw.",
      "2000": "Chelsea won 2-0 against Manchester United in 2000, with goals from Poyet and Hasselbaink.",
      "2005": "Jose Mourinho's 2005 victory was a 2-1 win over Arsenal.",
      "2009": "Carlo Ancelotti's 2009 triumph came with a 2-2 draw and 4-1 penalty win over Manchester United."
    }
  },
  {
    id: 12,
    name: "Full Members' Cup",
    category: "1986, 1990",
    image: "/full-members-cup.jpg",
    details: {
      "1986": "Chelsea won the 1986 final 5-4 on penalties against Manchester City after a 2-2 draw.",
      "1990": "Chelsea clinched the 1990 title with a 1-0 win over Middlesbrough."
    }
  },
]; // Array of trophy objects with id, name, category, image, and year details

function TrophyPage() {
  const { id } = useParams(); // Get the trophy id from the URL
  const trophy = products.find((p) => p.id === Number(id)); // Find trophy by id

  if (!trophy) {
    return <h2>Trophy not found</h2>; // Render error if trophy not found
  }

  // Split the category (years) into an array for better display
  const yearsWon = trophy.category.split(", ").map((year) => year.trim());

  return (
    <div className="trophy-page"> {/* Main container with trophy styling */}
      <h1>{trophy.name}</h1> {/* Display trophy name */}
      <img src={trophy.image} alt={trophy.name} className="trophy-image" /> {/* Trophy image */}
      <p>Years Won:</p> {/* Label for years list */}
      <ul> {/* List of years won */}
        {yearsWon.map((year, index) => (
          <li key={index}> {/* List item for each year */}
            <strong>{year}</strong>: {trophy.details[year] || "No additional details available."} {/* Bold year with details */}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TrophyPage; // Export component for use in routing