import React from "react";
import "./HistoryPage.css"; // Import CSS for styling

function CartPage() { // Note: Likely intended as HistoryPage based on content
  return (
    <div className="history-page"> {/* Main container with history styling */}
      <h1>Chelsea FC History</h1> {/* Main heading for the page */}

      <section> {/* Section for foundation and early years */}
        <h2>Foundation and Early Years (1905–1955)</h2>
        <p>
          Chelsea Football Club was founded on 10 March 1905 at The Rising Sun pub 
          (now The Butcher’s Hook), opposite Stamford Bridge. The club was quickly 
          elected into the Football League. In their early decades, Chelsea gained 
          a reputation for attracting big-name players but did not achieve much 
          silverware, though they built a passionate fanbase in West London.
        </p>
      </section>

      <section> {/* Section for first league title */}
        <h2>First League Title (1955)</h2>
        <p>
          Under manager Ted Drake, Chelsea won their first top-flight league title 
          in the 1954–55 season. Drake modernised the club, removing old traditions 
          and focusing on youth development and fitness. This triumph put Chelsea 
          firmly on the map of English football.
        </p>
      </section>

      <section> {/* Section for 1970s success */}
        <h2>1970s Success and FA Cup Glory</h2>
        <p>
          The 1970 FA Cup Final saw Chelsea defeat Leeds United in a famous replay, 
          earning the club its first FA Cup. Two years later, they lifted the 
          European Cup Winners’ Cup, marking their first European success.
        </p>
      </section>

      <section> {/* Section for 1980s challenges */}
        <h2>Challenges in the 1980s</h2>
        <p>
          The 1980s were turbulent, with financial struggles, relegations, and 
          crowd trouble off the pitch. However, loyal supporters and club 
          restructuring kept Chelsea alive during tough times.
        </p>
      </section>

      <section> {/* Section for modern era and Abramovich influence */}
        <h2>Modern Era and Abramovich Revolution (2003–2018)</h2>
        <p>
          In 2003, Roman Abramovich purchased Chelsea, transforming the club into 
          a global powerhouse. With world-class players and managers, Chelsea 
          claimed multiple Premier League titles, FA Cups, and League Cups. 
          José Mourinho’s arrival in 2004 brought a new winning mentality, 
          leading to back-to-back league titles.
        </p>
      </section>

      <section> {/* Section for Champions League wins */}
        <h2>Champions of Europe</h2>
        <p>
          Chelsea achieved their greatest triumph in 2012, defeating Bayern Munich 
          on penalties to win the UEFA Champions League for the first time. In 2021, 
          under Thomas Tuchel, they lifted the trophy again, defeating Manchester City.
        </p>
      </section>

      <section> {/* Section for recent years */}
        <h2>Recent Years</h2>
        <p>
          Chelsea continues to compete at the highest level in English and European 
          football. With a rich history of resilience, success, and iconic players, 
          the club remains one of the most popular and successful teams in the world.
        </p>
      </section>
    </div>
  );
}

export default CartPage; // Export component (rename to HistoryPage for clarity)