import React from 'react';
import "./Fivth.css";
import petamb from "../../../Assest/pet-ambulance.webp";
import home from "../../../Assest/toyamb.jpg";
import sup from "../../../Assest/supporter.jpg";
import wheelchair from "../../../Assest/wheelChair_and_cylinder (1).webp";

const Fivth = () => {
  return (
    <>
      <div className="home-5">
          <div className="home5-content">
             <div className="part1">
                   <div className="h5-img">
                       <img src={petamb} alt ="pet"/>
                   </div>
                   <div className="h5-tools">
                        <div className="tools-text">
                           <h2>Pet Ambulance</h2>
                           <p>Ambulance for pets,offering comfort during emergencies.</p>
                       </div>
                   </div>
             </div>
             <div className="part1">
                    <div className="h5-img">
                       <img src={home} alt="h"/>
                    </div>
                    <div className="h5-tools">
                       <div className="tools-text">
                          <h2>Funeral Services</h2>
                          <p>Complete Funeral Services are available near you.</p>
                       </div>
                    </div>
             </div>
             <div className="part1">
                 <div className="h5-img">
                      <img src={sup} alt="s"/>
                 </div>
                 <div className="h5-tools">
                        <div className="tools-text">
                          <h2>Supporter</h2>
                          <p>Female support available for patients in need</p>
                        </div>
                 </div>
             </div>
             <div className="part1">
                  <div className="h5-img">
                      <img src={wheelchair} alt="chair"/>
                   </div>
                   <div className="h5-tools">
                        <div className="tools-text">
                          <h2>Rent Tool</h2>
                          <p>Various healthcare tools aare available for rental.</p>
                        </div>
                   </div>
             </div>
          </div>
      </div>
    </>
  )
}

export default Fivth
