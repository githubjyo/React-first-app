import React from "react";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

import Home from "./Component/Home";
import Service from "./Component/Service";
import About from "./Component/About";
import Contact from "./Component/Contact";
import Navbar from "./Component/Navbar";
import PageNotFound from "./Component/Page_Not_Fountd";
export default function App() {


    const Homedata = {
        Heading: " IT Industry",
        img: "images/coding_img.jpg",
        text: "Welcome in IT industry"
    }
    const userData = {
        name: "Jyoti",
        email: "ghugejyoti7@gmail.com",
        role: "MERN Developer"
    };
    const serviceData = {
        service1: "Web Development",
        service2: "App Development",
        service3: "UI/UX Design"
    };


    return (
        <>

        
      {/* 2 */}
      {/* is a module or function which is used to connect with browser urls */}
      {/* provide cleanest urls */}

      {/* <BrowserRouter> */}

      <Router>

        <Navbar />

        {/* Routes */}
        {/* is a container or wrapper or boundary to defined multiple routes */}
        <Routes>

          {/* defined multiple routes inside routes */}
          <Route path="/" element={ <Home
                heading={Homedata.Heading}
                img={Homedata.img}
                text={Homedata.text}
            />}></Route>
          <Route path="/about" element={<About
                name={userData.name}
                email={userData.email}
                role={userData.role}
            />}></Route>
          
          <Route path='/service' element={<Service
                service1={serviceData.service1}
                service2={serviceData.service2}
                service3={serviceData.service3}
            />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='*' element={<PageNotFound />} />


          {/* fall back routing */}
          {/* when path doesnt exists */}
          {/* * - wildcard */}
          {/* <Route path='*' element={<Page_Not_Found/>}/> */}

          {/* <Route path='*' element={<Home/>}/> */}

        </Routes>


      </Router>

      {/* </BrowserRouter> */}

          
        </>

    )


}
