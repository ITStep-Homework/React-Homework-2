import { useState, useEffect } from "react";
import "./App.scss";
import Header from "./Header/Header.jsx";
import Main from "./Main/Main.jsx";
import Slider from "./Slider/Slider.jsx";
import Footer from "./Footer/Footer.jsx";


const mockApiData = [
    {
        id: 1,
        shoeName: "Air Jordan 1 High",
        releaseYear: 2015,
        brand: "Jordan",
        thumbnail: "https://sneakertown.kz/upload/iblock/308/n0ulwqcs16l5bnmxbvjh5m7siepi6cyv.jpg",
        price: "$170",
        description: "Classic basketball shoe"
    },
    {
        id: 2,
        shoeName: "Nike Dunk Low",
        releaseYear: 2021,
        brand: "Nike",
        thumbnail: "https://sneakertown.kz/upload/iblock/add/nxadnd4e838abq7fvyaq1221u63l81a7.jpg",
        price: "$100",
        description: "Popular skateboarding shoe"
    },
    {
        id: 3,
        shoeName: "Adidas Yeezy Boost",
        releaseYear: 2017,
        brand: "Adidas",
        thumbnail: "https://sneakertown.kz/upload/iblock/583/fhykr9bktcru3sz1x725n9dtndge28y0.jpg",
        price: "$220",
        description: "Designer sneaker collaboration"
    },
    {
        id: 4,
        shoeName: "Nike Air Force 1",
        releaseYear: 2007,
        brand: "Nike",
        thumbnail: "https://sneakertown.kz/upload/iblock/ef7/fvz8n58goemh3nim27jgo2ij47we8bbz.jpg",
        price: "$90",
        description: "Iconic white sneaker"
    },
    {
        id: 5,
        shoeName: "Converse Taylor",
        releaseYear: 1970,
        brand: "Converse",
        thumbnail: "https://sneakertown.kz/upload/iblock/afa/fugic37bp2lmkskvcgr65hv3htt6zpxr.jpg",
        price: "$65",
        description: "Classic canvas high-top"
    },
    {
        id: 6,
        shoeName: "Vans Old Skool",
        releaseYear: 1977,
        brand: "Vans",
        thumbnail: "https://sneakertown.kz/upload/iblock/12f/1dtpm8bng2jjozr1pnsveh0paiz89v91.jpg",
        price: "$60",
        description: "Skate shoe with side stripe"
    },
    {
        id: 7,
        shoeName: "Reebok Cloud X",
        releaseYear: 1983,
        brand: "Reebok",
        thumbnail: "https://sneakertown.kz/upload/iblock/015/pxvoomewxnjexp2xs1awzo8i2h1wouos.jpg",
        price: "$75",
        description: "Timeless running silhouette"
    },
    {
        id: 8,
        shoeName: "Crocs Classic Clog",
        releaseYear: 2019,
        brand: "Crocs",
        thumbnail: "https://sneakertown.kz/upload/iblock/ea0/6qvlkk8uq13yb75jxiaobz1tabj1bqwc.jpeg",
        price: "$175",
        description: "Comfortable casual clog"
    },
    {
        id: 9,
        shoeName: "ASICS Gel-Lyte III",
        releaseYear: 1990,
        brand: "ASICS",
        thumbnail: "https://sneakertown.kz/upload/iblock/2c8/mip9s1oqvqkrvpknnnbdvcvshlcxmhza.jpg",
        price: "$120",
        description: "Split tongue retro runner"
    },
    {
        id: 10,
        shoeName: "Salomon XT-4 White Lunar Rock",
        releaseYear: 2023,
        brand: "Salomon",
        thumbnail: "https://sneakertown.kz/upload/iblock/94b/yd5cdo03kwvazx0m409yivk804ig9t3y.jpg",
        price: "$185",
        description: "Premium made in USA sneaker"
    }
];


function App() {
    const [shoes, setShoes] = useState(mockApiData.slice(0, 6));
    const [sliderShoes, setSliderShoes] = useState(mockApiData);
    
    return <>
        <Header />
        <Main shoes={shoes} />
        <Slider sliderShoes={sliderShoes} />
        <Footer />
    </>
}

export default App;