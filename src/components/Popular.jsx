import Iteam from "./Iteam";
import data_product from "../assets/data";

const Popular = () => {
  return (
    <div className="popular py-5">
      <h1 className="text-center">Popular in Women</h1>
      {/* <hr /> */}
      <div className="popular-items  my-3">
        <div className="container d-flex ">
          <div className="row justify-content-center gap-5 align-items-center">
            {data_product.map((item,i) => (
              <Iteam
                key={i}
                id={item.id}
                name={item.name}
                image={item.image}
                new_price={item.new_price}
                old_price={item.old_price}
              />
            ))}
          </div>

        </div>

      </div>
    </div>

  );
};

export default Popular;
