import React from "react";

const Newsletter = () => {
  return <div className="newsletter my-5">
    <div className="container">
      <div className="row">
        <div className="text-center">
          <h1>Get Exclusive Offers on Youur Email</h1>
          <p>Subscribe to our newsletter and stay updated</p>
        </div>
        <div className="input-group py-2 my-3">
          <input type="text" className="form-control py-3 px-3 " placeholder="Your Email id" aria-label="Recipient’s username with two button addons" />
          <button className="btn btn-outline-secondary px-5 bg-black text-white" type="button">Subscribe</button>
        </div>
      </div>
    </div>
  </div>;
};

export default Newsletter;
