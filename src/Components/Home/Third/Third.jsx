import React from 'react'
import "./Third.css";
import pet from "../../../Assest/pet-ambulance.webp";
const Third = () => {
  return (
    <>
        <div class="home-3">
                  <div className="hom3">
                       <div className="home3-pic">
                           <img src={pet}/>
                       </div> 
                       <div className="home3-text">
                            <div className="h3-text">
                                  <h1>Need Medical Help for Your Pet?</h1>
                                   <p>Book a non-emergency animal ambulance with just one click. Quick, caring, and convenient!</p>
                                   <button>Book Now</button>
                             </div>
                       </div>
                   </div>
              </div>
    </>
  )
}

export default Third
