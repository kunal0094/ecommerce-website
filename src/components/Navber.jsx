import logo from "../assets/logo.webp";
import cart_icon from "../assets/cart_icon.png";
import { NavLink } from "react-router-dom";
import { useContext } from "react";
import { ShopContext } from "../Context/ShopContext";

const Navber = () => {
  const { getTotalCartIteam } = useContext(ShopContext)
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-tertiary fixed-top z-1 ">
        <div className="container-fluid px-4 ">
          <NavLink
            className="navbar-brand d-flex  align-items-center" href="/">

            <img src={logo} alt="logo" height={"50px"} />
            <br />
            <p className="fs-3 fw-bold m-0 p-0 mx-1">Shopifyss</p>
          </NavLink>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div
            className="collapse navbar-collapse "
            id="navbarSupportedContent"
          >
            <ul className="navbar-nav me-auto mb-2 mb-lg-0 mx-auto gap-3">
              <li className="nav-item">
                <NavLink className="nav-link " aria-current="page" to="/">
                  Home
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/men">
                  Men
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/women">
                  Women
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/kid">
                  Kids
                </NavLink>
              </li>
            </ul>

            <div className="d-flex align-items-center">
              <NavLink to="/cart" className="link-opacity-10">
                <div className="d-flex align-items-center underline-none ">
                  <img
                    src={cart_icon}
                    alt="cart_icon_img"
                    className="fw-bold"
                    height={"30px"}
                  />
                  <p
                    className="nav-cart-count text-white bg-danger d-flex align-items-center justify-content-center rounded-pill "
                    style={{ width: "25px", outline: "none" }}
                  >
                    {getTotalCartIteam()}
                  </p>
                </div>
              </NavLink>
              <NavLink to="/login">
                <button
                  className="btn btn-outline-secondary py-2 px-5 rounded-pill ms-3"
                  type="submit"
                >
                  Login
                </button>
              </NavLink>
            </div>
          </div>
        </div>
      </nav>
      <br />
      <br />
    </>
  );
};

export default Navber;
