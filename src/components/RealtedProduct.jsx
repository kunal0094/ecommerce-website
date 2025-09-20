import Iteam from "./Iteam";
import all_product from "../assets/all_product";

const RealtedProduct = () => {
    // const {data_product} = useContext(ShopContext)
  return <div className="realteprodecte my-5">
    <div className="container">
        <h1 className="text-center mt-3">Relative Product</h1>
        <hr />
         <div className="popular-items  my-3">
                <div className="container d-flex ">
                  <div className="row justify-content-center gap-5 align-items-center">
                    {all_product.map((item,i) => (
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
  </div>;
};

export default RealtedProduct;
