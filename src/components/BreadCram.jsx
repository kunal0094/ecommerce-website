import arrow_icon from "../assets/arrow_icon.png";

const BreadCram = (props) => {
  const { product } = props;
  return (
    <>
      <div className="breadcram d-flex justify-content-center align-items-center gap-3 pt-2">
        Home
        <img src={arrow_icon} alt="arrow_icon-image" height={"20px"} /> 
        { product.category}
        <img src={arrow_icon} alt="arrow_icon-image" height={"20px"} />
        {product.name}
        <img src={arrow_icon} alt="arrow_icon-image" height={"20px"} />
      </div>
    </>
  );
};

export default BreadCram;
