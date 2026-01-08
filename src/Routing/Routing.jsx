import React from 'react';
import {BrowserRouter,Routes,Route, Router } from "react-router-dom";
import Homepage from '../paging/Homepage';

const Routing = () => {
  return (
    <BrowserRouter>
          <Routes>
                <Route path="/" element={<Homepage/>}/>
          </Routes>
    </BrowserRouter>
  )
}

export default Routing;

