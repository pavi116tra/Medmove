import React from 'react'
import './Navbar.css'
// import medmoveimg from "../../../Assest/Screenshot 2025-07-19 151646.png"
import medmoveimg from "../../../Assest/Screenshot 2025-07-19 151646 copy.png"
const Navbar = () => {
  return (
    <>
          <div className="top-view">
                  <div className="part1-img">
                      <img src={medmoveimg} alt="logo"/>
                  </div>
                  <div className="part1-text">
                      
                      <p className='' >Register</p>
                      <p>About us</p>
                  </div>
          </div>
    </>
  )
}

export default Navbar

{/* 
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>MedMove</title>
    <link rel="icon" type="image/png"  href="./Screenshot 2025-07-19 102323.png" />
    <link rel="stylesheet" href="./index.css">
</head>
<body>
     <div class="wholediv">
              <div class="top-view">
                  <div class="part1-img">
                      <img src="./Screenshot 2025-07-19 151646.png">
                  </div>
                  <div class="part1-text">
                      <p>Login</p>
                     <p>Register</p>
                     <p>About us</p>
                  </div>
              </div>
              <div class="home-1">
                  <div class="home1-text">
                  <h2>India's No.1  Online Non-emergency Ambulance Booking App</h2>
                  </div>
              </div>
               <div class="home1-details">
                   <div class="details-des">
                    <div class="des-text">
                       <div class="des1">
                         <img src="./work-from-home.png" >
                         <input  type="text" placeholder="Your location"/>
                       </div>
                       <div class="des2">
                         <img src="./destination.png" >
                         <input  type="text" placeholder="Destination"/>
                       </div>
                       <div class="des3">
                           <img src="./calendar.png" >
                           <div class="des3-text">
                               <p class="journey">Date of Journey</p>
                               <p class="Date">19 July,2025</p>
                            </div>
                            <div class="des3-bn">
                                <button class="des3-bn1">Today</button>
                                <button class="des3-bn2">Tomorrow</button>
                            </div>
                       </div>
                       <div class="des4">
                            <img src="./woman.png" >
                            <div class="des4-text">
                                <h3>Booking for Women </h3>
                                <p><a href="">Know more</a></p>
                            </div>
                            <label class="toggle-switch">
                                <input type="checkbox" id="womenBooking">
                                <!-- <span class="slider"></span> -->
                            </label>
                       </div>
                     </div>

                   </div>
                   <div class="search">
                       <img src="./search-interface-symbol.png">
                       <p>Search Ambulance</p>
                   </div>
              </div>
              <div class="home-2">
                  <div class="hom2">
                       <h2>Pet Care Services</h2>
                      <p>Offering a range of pet care services to ensure the well-being and happiness of your furry friends.</p>
                   </div>
              </div>
              <div class="home-3">
                  <div class="hom3">
                       <div class="home3-pic">
                           <img src="./pet-ambulance.webp">
                       </div> 
                       <div class="home3-text">
                            <div class="h3-text">
                                  <h1>Need Medical Help for Your Pet?</h1>
                                   <p>Book a non-emergency animal ambulance with just one click. Quick, caring, and convenient!</p>
                                   <button>Book Now</button>
                             </div>
                       </div>
                   </div>
              </div>
     </div>
</body>
</html>   */}