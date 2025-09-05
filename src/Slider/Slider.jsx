import "./Slider.scss";
import { useState } from "react";
import arrowLeft from "../../public/arrowLeft.svg";
import arrowRight from "../../public/arrowRight.svg";


function SliderItem({ shoe }) {
    return <>
        <div className="slider__item">
            <img src={shoe.thumbnail} alt={shoe.shoeName} />
            <h3>{shoe.shoeName}</h3>
            <p>{shoe.price}</p>
        </div>
    </>
}


function Slider({ sliderShoes }) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const itemsToShow = 3;
    const maxIndex = sliderShoes.length - itemsToShow;

    const nextSlide = () => {
        setCurrentIndex(prev => (prev >= maxIndex ? 0 : prev + 1));
    };

    const prevSlide = () => {
        setCurrentIndex(prev => (prev <= 0 ? maxIndex : prev - 1));
    };

    const visibleShoes = sliderShoes.slice(currentIndex, currentIndex + itemsToShow);

    const sliderItems = visibleShoes.map(shoe => 
        <SliderItem key={shoe.id} shoe={shoe} />
    );

    return <>
        <div className="slider">
            <div className="slider__top">
                <hr />
                <h1 className="slider__title">sales</h1>
                <hr />
            </div>
            <div className="slider__container">
                <img 
                    src={arrowLeft} 
                    alt="arrowLeft" 
                    className="slider__arrow slider__arrow--left"
                    onClick={prevSlide}
                />
                <div className="slider__items-wrapper">
                    <div 
                        className="slider__items"
                        style={{
                            transform: `translateX(-${currentIndex * (309 + 49)}px)`,
                        }}
                    >
                        {sliderShoes.map(shoe => 
                            <SliderItem key={shoe.id} shoe={shoe} />
                        )}
                    </div>
                </div>
                <img 
                    src={arrowRight} 
                    alt="arrowRight" 
                    className="slider__arrow slider__arrow--right"
                    onClick={nextSlide}
                />
            </div>
        </div>
    </>
}


export default Slider;