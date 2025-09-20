import React from "react";
import "../App.css";

const LoginSignUp = () => {
  return (
    <div className=" clr py-5">
      <div className="container d-flex justify-content-center align-items-center flex-col my-3 ">
        <div className="p-4 rounded-3  border border-secondary w-100 my-3 bg-white">
          <h1 className="fs-2 fw-bolder">Sign Up</h1>
          <form>
            <div className="mb-3 ">
              <label htmlFor="name" className="form-label">
                Name
              </label>

              <input
                type="text"
                className="form-control"
                id="name"
                aria-describedby="emailHelp"
              />
              <br />
              <label htmlFor="exampleInputEmail1" className="form-label">
                Email address
              </label>
              <input
                type="email"
                className="form-control"
                id="exampleInputEmail1"
                aria-describedby="emailHelp"
              />
            </div>
            <div className="mb-3">
              <label htmlFor="exampleInputPassword1" className="form-label">
                Password
              </label>
              <input
                type="password"
                className="form-control"
                id="exampleInputPassword1"
              />
            </div>

            <button
              type="submit"
              className="hero-latest-btn rounded w-100 py-2 outline-none my-2"
            >
              Continue
            </button>
            <div className="my-3 form-check">
              <label className="form-check-label  fs-5" htmlFor="exampleCheck1">
                Already have an account ? <span style={{color:"#ff4141"}}>Login here</span>
              </label>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginSignUp;
