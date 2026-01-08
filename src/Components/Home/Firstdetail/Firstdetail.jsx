// import React from 'react'
// import "./Firstdetail.css"
// import workhome from "../../../Assest/work-from-home.png";
// import calender from "../../../Assest/calendar.png";
// import destination from "../../../Assest/destination.png";
// import woman from "../../../Assest/woman.png";
// import search from "../../../Assest/search-interface-symbol.png";
// const Firstdetail = () => {
//   return (
//     <>
//       <div class="home1-details">
//                     <div className="details-des">
//                      <div className="des-text">
//                         <div className="des1">
//                             <img src={workhome} alt="work"/> 
//                           <input  type="text" placeholder="Your location"/>
//                         </div>
//                         <div className="des2">
//                           <img src={destination} alt="des"/>
//                           <input  type="text" placeholder="Destination"/>
//                         </div>
//                         <div className="des3">
//                             <img src={calender} />
//                               <div className="des3-text">
//                                 <p className="journey">Date of Journey</p>
//                                 <p className="Date">19 July,2025</p>
//                              </div>
//                              <div className="des3-bn">
//                                  <button className="des3-bn1">Today</button>
//                                  <button className="des3-bn2">Tomorrow</button>
//                              </div>
//                         </div>
//                         <div className="des4">
//                             <img src={woman} alt="wom"/>
//                              <div className="des4-text">
//                                  <h3>Booking for Women </h3>
//                                <p><a href="">Know more</a></p>
//                              </div>
//                              <label className="toggle-switch">
//                                  <input type="checkbox" id="womenBooking"/>

//                              </label>
//                         </div>
//                       </div>
//                     </div>
//                     <div className="search">
//                         <img src={search}alt="sr"/>
//                          <p>Search Ambulance</p>
//                    </div>
//                </div> 
//     </>
//   )
// }

// export default Firstdetail

import React, { useState } from "react";
import "./Firstdetail.css";
import workhome from "../../../Assest/work-from-home.png";
import calender from "../../../Assest/calendar.png";
import destinationIcon from "../../../Assest/destination.png";
import woman from "../../../Assest/woman.png";
import search from "../../../Assest/search-interface-symbol.png";

const Firstdetail = () => {
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("2025-07-19");
  const [womenBooking, setWomenBooking] = useState(false);

  const locations = ["Madurai", "Sivakasi", "Salem", "Trichy", "Chennai"];

  const handleSearch = () => {
    console.log({
      source,
      destination,
      date,
      womenBooking,
    });
    // Call your API or filter ambulances here
  };

  return (
    <div className="home1-details">
      <div className="details-des">
        <div className="des-text">
          {/* Source */}
          <div className="des1">
            <img src={workhome} alt="work" />
            <select value={source} onChange={(e) => setSource(e.target.value)}>
              <option value="">Your location</option>
              {locations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          {/* Destination */}
          <div className="des2">
            <img src={destinationIcon} alt="des" />
            <select
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
            >
              <option value="">Destination</option>
                 {locations.map((loc) => (
                    <option key={loc} value={loc}>
                     {loc}
                    </option>
                 ))}
            </select>
          </div>

          {/* Date */}
              <div className="des3">
                  <img src={calender} alt="calendar" />

                   <div className="des3-text">
                          <p className="journey">Date of Journey</p>
                          <p className="Date">{date}</p>
                    </div>

                    <div className="des3-bn">
                        <button className="des3-bn1" onClick={() => setDate("2025-08-30")}>
                         Today
                         </button>
                         <button className="des3-bn2" onClick={() => setDate("2025-08-31")}>
                         Tomorrow
                        </button>
                     </div>

              {/* Calendar input for selecting custom date */}
                     <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                      />
        </div>

          {/* Women Booking */}
          <div className="des4">
            <img src={woman} alt="wom" />
            <div className="des4-text">
              <h3>Booking for Women </h3>
              <p>
                <a href="">Know more</a>
              </p>
            </div>
            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={womenBooking}
                onChange={() => setWomenBooking(!womenBooking)}
              />
            </label>
          </div>
        </div>
      </div>

      {/* Search Button */}
      <div className="search" onClick={handleSearch}>
        <img src={search} alt="sr" />
        <p>Search Ambulance</p>
      </div>
    </div>
  );
};

export default Firstdetail;
