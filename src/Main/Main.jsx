import "./Main.scss";
import Shoe from "./Shoe.jsx";
import Ajio from "../assets/ajio.svg";
import Amazon from "../assets/amazon.svg";
import Ebay from "../assets/ebay.svg";


function Main({ shoes }) {
    const shoesList = shoes.map((shoe) => {
        return <Shoe data={shoe} />
    });

    return <>
        <div className="filler">
            <img src={Ajio} alt="ajio" />
            <img src={Amazon} alt="amazon" />
            <img src={Ebay} alt="ebay" />
            <img src={Ajio} alt="ajio" />
            <img src={Amazon} alt="amazon" />
            <img src={Ebay} alt="ebay" />
        </div>
        <main id="main">
            <div className="main__container">
                <div className="main__top">
                    <hr />
                    <h1 className="main__title">best selling</h1>
                    <hr />
                </div>
                <div className="main__catalog">
                    {shoesList}
                </div>
            </div>
        </main>
        <div className="filler2">
            <img src={Ajio} alt="ajio" />
            <img src={Amazon} alt="amazon" />
            <img src={Ebay} alt="ebay" />
            <img src={Ajio} alt="ajio" />
            <img src={Amazon} alt="amazon" />
            <img src={Ebay} alt="ebay" />
        </div>
    </>
}


export default Main;