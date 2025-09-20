import { ShopContext } from "../Context/ShopContext";
import React, { useContext } from "react";
import remove_icon from "../assets/remove.webp";

const CartIteams = () => {
    const { getTotalCartAmount, all_product, cartIteam, removeCart } = useContext(ShopContext);

    return (
        <div className="container">
            {all_product.map((e) => {
                if (cartIteam[e.id] > 0) {
                    return (
                        <table className="table text-center">
                            <thead>
                                <tr>
                                    <th scope="col">Products</th>
                                    <th scope="col">Title</th>
                                    <th scope="col">Price</th>
                                    <th scope="col">Quantity</th>
                                    <th scope="col">Total</th>
                                    <th scope="col">Remove</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>
                                        <img
                                            src={e.image}
                                            alt={e.name + " image"}
                                            style={{ width: "100px" }}
                                        />
                                    </td>
                                    <td>{e.name}</td>
                                    <td>$ {e.new_price}</td>
                                    <td>
                                        <button className="px-4 py-2">{cartIteam[e.id]}</button>
                                    </td>
                                    <td>{e.new_price * cartIteam[e.id]}</td>
                                    <td>
                                        {" "}
                                        <img
                                            src={remove_icon}
                                            alt="remove_icone_image"
                                            style={{ width: "20px", cursor: "pointer" }}
                                            onClick={() => removeCart(e.id)}
                                        />
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    );
                }
            })}
            <div className="row d-flex align-items-start justify-content-between gap-3 flex-wrap">
                <h1>Cart Totals</h1>
                <div className="col-md-6 col-sm-12 col-12 mt-3 ">
                    <div className=" d-flex justify-content-between">
                        <p className="fw-bolder ">Subtotal</p>
                        <p className="fw-bolder ">$ {getTotalCartAmount()}</p>
                    </div>
                    <div className="d-flex justify-content-between">
                        <p className="fw-bolder ">Shipping Fee</p>
                        <p className="fw-bolder ">Free</p>
                    </div>
                    <div className="d-flex justify-content-between">
                        <p className="fw-bolder ">Total:</p>
                        <p className="fw-bolder ">$ {getTotalCartAmount()}</p>
                    </div>
                    <button
                        type="submit"
                        className="hero-latest-btn rounded w-100 py-2  my-4"
                    >
                        PROCEED TO CHECKOUT
                    </button>
                </div>
                <div className="col-md-4 col-sm-12 col-12">
                    <h4>If you have a Promo code, Enter it here</h4>
                    <input type="text" className="form-control my-4" placeholder="Promo code"></input>
                     <button
                        type="submit"
                        className="bg-secondary text-white rounded w-50 py-2 "
                    >
                        Submite
                    </button>
                </div>

            </div>
        </div>
    );
};

export default CartIteams;
