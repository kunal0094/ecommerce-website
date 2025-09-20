import React, { useContext } from "react";
import { ShopContext } from "../Context/ShopContext";
import dropdown_icon from "../assets/dropdown_icon.png";
import Iteam from "./Iteam";

const ShopCategories = (props) => {
  const { all_product } = useContext(ShopContext);

  return (
    <>
      <div className="shop-category mt-5 container text-center">
        <img src={props.banner} className="img-fluid w-100" alt="banner" />
        <div className="d-flex justify-content-between align-items-center my-4">
          <p>
            <span>Showing 1-12</span> out of 36 Products
          </p>
          <p>
            <img src={dropdown_icon} alt="icon_image" className="w-25" />
          </p>
        </div>
      </div>
       <div className="popular-items  my-3">
        <div className="container d-flex  justify-content-center gap-5  align-items-center ">
          <div className="row justify-content-center align-items-center ">
            {all_product
              .filter((item) => item.category === props.category) // ✅ filter first
              .map((item, i) => (
                <div className="col-sm-6 col-md-4 col-lg-3" key={i}>
                  <Iteam
                    id={item.id}
                    name={item.name}
                    image={item.image}
                    new_price={item.new_price}
                    old_price={item.old_price}
                  />
                </div>
              ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default ShopCategories;
