import hand_icon from "../assets/hand_icon.png"
import arrow_icon from "../assets/arrow_icon.png"
import men from "../assets/men.webp"
import "../App.css"
const Hero = () => {
  return (
    <div className="container-fluid hero pt-3">
      <div className="row ">
        <div className="col-sm-12 col-md-6 col-md-6 d-flex justify-content-center flex-column align-items-start text-white p-5 ">
          <h2 className="text-black fw-bolder fs-3">Best Deal !Best Prices</h2>
          <div className="d-flex gap-2  justify-content-center  align-items-center">
            <h1 className="fw-bolder m-0 heading ">New</h1>
            <img src={hand_icon} alt="hand_icon-img" height={"50px"} />
          </div>
          <p className=" fw-bolder m-0 heading">Collection</p>
          <p className=" fw-bolder m-0 heading">For EveryOne</p>
          <div className="rounded-pill my-4 py-2 px-4 hero-latest-btn d-flex justify-content-between gap-3 align-items-center ">
            <div>Latest Collection</div>
            <img src={arrow_icon} alt="arrow_icon-img" height={"30px"} />
          </div>
        </div>
        <div className="col-sm-12 col-md-6 col-md-6">
          <img src={men} alt="men-image" className="img-fluid" />
        </div>
      </div>
    </div>
  )
};

export default Hero;
