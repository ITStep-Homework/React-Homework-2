import "./Shoe.scss";
import { useState } from "react";


function Shoe({ data }) {
    const [isShowingDetails, setIsShowingDetails] = useState(false);

    const handleShowDetails = () => {
        setIsShowingDetails(!isShowingDetails);
    };

    return <>
        <div className="main__catalog-item">
            <div className="main__catalog-note">New</div>
            <div 
                className={`main__catalog-show ${isShowingDetails ? 'rotated' : ''}`} 
                onClick={handleShowDetails}
            >
                <svg width="16" height="22" viewBox="0 0 16 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9.00851 1.104C9.00851 0.551719 8.5608 0.104004 8.00851 0.104004C7.45623 0.104004 7.00851 0.551719 7.00851 1.104L9.00851 1.104ZM7.30141 21.6101C7.69193 22.0006 8.3251 22.0006 8.71562 21.6101L15.0796 15.2461C15.4701 14.8556 15.4701 14.2225 15.0796 13.8319C14.6891 13.4414 14.0559 13.4414 13.6654 13.8319L8.00851 19.4888L2.35166 13.8319C1.96114 13.4414 1.32797 13.4414 0.937447 13.8319C0.546922 14.2225 0.546922 14.8556 0.937447 15.2461L7.30141 21.6101ZM7.00851 1.104L7.00851 20.903H9.00851L9.00851 1.104L7.00851 1.104Z" fill="white" />
                </svg>
            </div>

            <img src={data.thumbnail} alt={data.shoeName} className="main__catalog-img" />
            <div className="main__catalog-title">{data.shoeName}</div>
            <div className="main__catalog-description">{data.description}</div>
            
            <div className={`main__catalog-showAfter ${isShowingDetails ? 'show' : ''}`}>
                <div className="main__catalog-details">
                    <div className="main__catalog-detail-item">
                        <span className="label">Brand</span>
                        <span className="value">{data.brand}</span>
                    </div>
                    <div className="main__catalog-detail-item">
                        <span className="label">Release Year</span>
                        <span className="value">{data.releaseYear}</span>
                    </div>
                </div>
                <div className="main__catalog-price">{data.price}</div>
            </div>
        </div>
    </>
}


export default Shoe;