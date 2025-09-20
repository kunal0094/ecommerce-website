import React from "react";
import new_collections from "../assets/newcollections";
import Iteam from "./Iteam";

const NewCollection = () => {
    return (
        <div className="newcollection">
            <div className="popular-items  my-3">
                <div className="container d-flex ">
                    <div className="row justify-content-center gap-5 align-items-center">
                        {new_collections.map((item, i) =>
                            <Iteam key={i}
                                id={item.id}
                                name={item.name}
                                image={item.image}
                                new_price={item.new_price}
                                old_price={item.old_price} />
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NewCollection;
