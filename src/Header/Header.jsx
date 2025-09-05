import { useState } from "react";
import "./Header.scss";
import Hero from "../../public/hero.svg";


function Header() {
    const [city, setCity] = useState("");
    const [selectedCity, setSelectedCity] = useState("");

    function handleCityChange(event) {
        setCity(event.target.value);
    }

    function handleCityClick() {
        setSelectedCity(city);   
    }

    return <header id="header">
        <div className="header__background"></div>
        <div className="header__container">
            <nav id="nav">
                <div className="nav__logo">
                    <span>Slick</span>
                    {selectedCity  && <div className="header__city">{selectedCity}</div>}
                </div>
                <div className="nav__list">
                    <li className="nav__list-item"><a href="#">Home</a></li>
                    <li className="nav__list-item"><a href="#">Shop</a></li>
                    <li className="nav__list-item"><a href="#">Sales</a></li>
                    <li className="nav__list-item"><a href="#">Contacts</a></li>
                </div>
                <div className="nav__interaction">
                    <input type="text" placeholder="Enter the city" onChange={handleCityChange} />
                    <button onClick={handleCityClick}>Find city</button>
                </div>
            </nav>
            <div className="hero">
                <div className="hero__container">
                    <div className="hero__info">
                        <div className="hero__title">Find Your Sole Mate with Us</div>
                        <div className="hero__subtitle">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod 
                        </div>
                        <button className="hero__button">Shop Now</button>
                    </div>
                    <div className="hero__image">
                        <img src={Hero} alt="hero" />
                        <div className="hero__image__info">
                            <div className="hero__image__title">Trendy slick pro</div>
                            <div className="hero__image__price">$3999.00</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </header>
}


export default Header;