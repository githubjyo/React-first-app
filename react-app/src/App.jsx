import React from "react";
import Home from "./Component/Home";
import MyNavbar from "./Component/Navbar";
import Service from "./Component/Service";
import About from "./Component/About";
import Contact from "./Component/Contact";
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
            <MyNavbar />

            <Home
                heading={Homedata.Heading}
                img={Homedata.img}
                text={Homedata.text}
            />

            <About
                name={userData.name}
                email={userData.email}
                role={userData.role}
            />
            <Service
                service1={serviceData.service1}
                service2={serviceData.service2}
                service3={serviceData.service3}
            />
            <Contact />
        </>

    )


}
