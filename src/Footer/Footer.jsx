import "./Footer.scss";
import Ajio from "../assets/ajio.svg";
import Amazon from "../assets/amazon.svg";
import Ebay from "../assets/ebay.svg";
import Instagram from "../assets/instagram.svg";
import Facebook from "../assets/facebook.svg";


function Footer() {
    return <>
        <footer id="footer">
            <div className="footer__container">
                <div className="footer__left">
                    <div className="footer__logo">Slick</div>
                    <div className="footer__contacts">
                        <img src={Instagram} alt="instagram" />
                        <img src={Facebook} alt="facebook" />
                    </div>
                </div>
                <div className="footer__sponsors">
                    <img src={Ajio} alt="ajio" />
                    <img src={Amazon} alt="amazon" />
                    <img src={Ebay} alt="ebay" />
                </div>
            </div>
            <div className="footer__copyright">© 2024 Slick Inc. All rights reserved.</div>
        </footer>
    </>
}


export default Footer;