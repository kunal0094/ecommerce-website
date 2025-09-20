import full_star from "../assets/star_icon.png";
import half_star from "../assets/star_dull_icon.png";
import { useContext } from "react";
import { ShopContext } from "../Context/ShopContext";
const ProductDisplay = (props) => {
  const { product } = props;
  const {addToCart} = useContext(ShopContext)

  return (
    <div className="productDisplay">
      <div className="container my-5">
        <div className="row d-flex align-items-center justify-content-center">

          <div className="col-md-6 col-12 text-center">
            <img
              src={product.image}
              alt={product.name + " image"}
              className="img-fluid rounded-2"
              style={{ width: "350px" }}
            />
          </div>
          <div className="col-md-6 col-12">
            <h1>{product.name}</h1>
            <div className=" d-flex gap-3 my-2">
              <img src={full_star} alt="star_image" style={{ width: "25px" }} />
              <img src={full_star} alt="star_image" style={{ width: "25px" }} />
              <img src={full_star} alt="star_image" style={{ width: "25px" }} />
              <img src={full_star} alt="star_image" style={{ width: "25px" }} />
              <img src={half_star} alt="star_image" style={{ width: "25px" }} />
            </div>
            <div className="price d-flex gap-3">
              <p className="text-success fw-bolder">${product.new_price}</p>
              <p className="text-muted text-decoration-line-through">
                ${product.old_price}
              </p>
            </div>
            <p>
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Deserunt
              cupiditate dolores quam, aspernatur earum reiciendis magnam magni
              non qui nam aperiam hic nesciunt iusto voluptatem dolore quas
              incidunt, corporis iure?
            </p>
            <p className="text-secondary">Select Size</p>
            <div className="d-flex align-items-center gap-3 flex-wrap ">
              <div className="box border px-3 pt-2 bg-secondary-subtle  " style={{ cursor: "pointer" }} onClick={() => window.location.reload()}>
                <h5 className="">S</h5>
              </div>
              <div className="box border px-3 pt-2  bg-secondary-subtle " style={{ cursor: "pointer" }} onClick={() => window.location.reload()}>
                <h5 className="">M</h5>
              </div>
              <div className="box border px-3 pt-2  bg-secondary-subtle " style={{ cursor: "pointer" }} onClick={() => window.location.reload()}>
                <h5 className="">L</h5>
              </div>
              <div className="box border px-3 pt-2  bg-secondary-subtle " style={{ cursor: "pointer" }} onClick={() => window.location.reload()}>
                <h5 className="">XL</h5>
              </div>
              <div className="box border px-3 pt-2 bg-secondary-subtle  " style={{ cursor: "pointer" }} onClick={() => window.location.reload()}>
                <h5 className="">XXL</h5>
              </div>
            </div>
            <button
              type="submit"
              className="hero-latest-btn rounded w-100 py-2  my-4"
              onClick={()=> addToCart(product.id)}
            >
              ADD TO CART
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDisplay;
