import logo from "../assets/logo.webp";
import whatapp from "../assets/whatsapp.png";
import facebook from "../assets/facebook.png";
import instagram from "../assets/instagram.png";
const Footer = () => {
  return (
    <div className="footer">
      <div className="container my-5 py-5">
        <div className=" text-center">
          <a className="navbar-brand  d-flex justify-content-center  align-items-center flex-wrap">
            <img src={logo} alt="logo" height={"70px"} />
            <br />
            <p className="fs-1 fw-bold m-0 p-0 mx-1">Shopify</p>
          </a>
          <div className="d-flex justify-content-center gap-4 align-items-center py-3 flex-wrap ">
            <a className=" text-decoration-none" href="#">
              About
            </a>
            <a className=" text-decoration-none" href="#">
              Product
            </a>
            <a className=" text-decoration-none" href="#">
              Offices
            </a>
            <a className=" text-decoration-none" href="#">
              Company
            </a>
            <a className=" text-decoration-none" href="#">
              Content
            </a>
          </div>
          <div className="icon_logo my-4">
            <a className=" text-decoration-none" href="#">
              <img
                src={instagram}
                alt="instagram_image"
                // className="img-fluid"
                style={{ width: "40px" }}
              />
            </a>
            <a className=" text-decoration-none" href="#">
              <img
                src={facebook}
                alt="facebook_image"
                // className="img-fluid"
                style={{ width: "40px" }}
              />
            </a>
            <a className=" text-decoration-none" href="#">
              <img
                src={whatapp}
                alt="whatapp_image"
                // className="img-fluid"
                style={{ width: "40px" }}
              />
            </a>
          </div>
        </div>
        <hr />
        <p className="text-center fs-5 fw-bolder">Copyright @ 2025-All Right Reserved</p>
      </div>
    </div>
  );
};

export default Footer;
