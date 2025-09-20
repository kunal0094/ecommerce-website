import { Link } from "react-router-dom";

const Iteam = ({ id, name, image, new_price, old_price }) => {
  return (
    <div className="csd card py-3 px-3 my-3" style={{ width: "14rem" }} onClick={window.scrollTo(0,0)}>
      <Link to={`/product/${id}`}>
        <img
          src={image}
          className="card-img-top"
          alt={`${name} img`}
          style={{ width: "100%" }}
        />
      </Link>
      <div className="card-body">
        <h5 className="card-title fw-bolder">{name}</h5>
        <div className="price d-flex gap-1">
          <p className="text-success fw-bolder">${new_price}</p>
          <p className="text-muted text-decoration-line-through">
            ${old_price}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Iteam;
