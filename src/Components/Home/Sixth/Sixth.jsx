// import React from 'react'
// import './Sixth.css'
// const Sixth = () => {
//   return (
//     <>
//        <div className="home-6">
//          <div className="home6-content">
//                <div className="h2tag">
//                   <h2>Book Your Non-Emergency Ambulance with Ease</h2>
//                </div>
//                <div className="home6-innertext">
//                     <div className="innertext">
//                         <div className="hom6-part1">
//                             <div className="heading">
//                                 <h3>Quick Search</h3>
//                             </div>
//                             <div className="part1-text">
//                                 <p>Enter your source & destination, choose a date, and instantly see nearby ambulance services.</p>
//                             </div>
//                         </div>
//                          <div className="hom6-part1">
//                              <div className="heading">
//                                      <h3>Compare & Choose</h3>
//                              </div>
//                             <div className="part1-text">
//                                 <p> Compare rates, service types, and choose the ambulance that suits your needs.</p>
//                             </div>
//                          </div>
//                          <div className="hom6-part1">
//                              <div className="heading">
//                                   <h3>Support Options</h3>
//                              </div>
//                             <div className="part1-text">
//                                 <p>  Select a medical supporter if required — women supporters available for female patients.</p>
//                             </div>
//                         </div>
//                          <div className="hom6-part1">
//                              <div className="heading">
//                                   <h3>Live Tracking</h3>
//                              </div>
//                             <div className="part1-text">
//                                 <p> Track your booked ambulance in real time from Sivakasi to Madurai or anywhere you choose.</p>
//                             </div>
//                          </div>
//                    </div>
//                </div>
//          </div>
//        </div> 
//     </>
//   )
// }

// export default Sixth













import React from 'react';
import './Sixth.css';

const Sixth = () => {
  return (
    <div className="sixth-section">
      <h2 className="sixth-title">Book Your  Non-Emergency Ambulance with Ease</h2>

      <div className="sixth-grid">
        <div className="sixth-card">
          <h3 className="sixth-card-title">Quick Search</h3>
          <p className="sixth-card-text">
            Enter your source & destination, choose a date, and instantly see nearby ambulance services.
          </p>
        </div>

        <div className="sixth-card">
          <h3 className="sixth-card-title">Compare & Choose</h3>
          <p className="sixth-card-text">
            Compare rates, service types, and choose the ambulance that suits your needs.
          </p>
        </div>

        <div className="sixth-card">
          <h3 className="sixth-card-title">Support Options</h3>
          <p className="sixth-card-text">
            Select a medical supporter if required — women supporters available for female patients.
          </p>
        </div>

        <div className="sixth-card">
          <h3 className="sixth-card-title">Live Tracking</h3>
          <p className="sixth-card-text">
            Track your booked ambulance in real time from Sivakasi to Madurai or anywhere you choose.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Sixth;

