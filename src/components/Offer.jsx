import { Link } from "react-router-dom";
import exculsar_girl from "../assets/exclu.webp";
const Offer = () => {
    return (
        <div className="offer mb-5 ">
            <div className="container-fluid offer">
                <div className="row ">
                    <div className="col-sm-12 col-md-6 col-md-6 d-flex justify-content-center flex-column align-items-start p-5 ">
                        <div className="">
                            <h1 className="fw-bolder m-0 heading ">Exclusive</h1>
                        </div>
                        <p className=" fw-bolder m-0 heading">Offers For</p>
                        <p className=" fw-bolder m-0 heading">You</p>
                        <div className="rounded-pill my-4 py-3 px-5 hero-latest-btn d-flex justify-content-between gap-3 align-items-center ">
                            <Link to={"/"} >Check Now</Link >
                        </div>
                    </div>
                    <div className="col-sm-12 col-md-6 col-md-6">
                        <img src={exculsar_girl} alt="image" className="img-fluid" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Offer;
