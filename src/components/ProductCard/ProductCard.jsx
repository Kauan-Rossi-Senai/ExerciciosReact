import "./ProductCard.css";

const ProductCard = ({title, desc, img, alt}) => {
  return (
    <div className="card">
        <div className="card-text">
            <h3>{title}</h3>
            <h3>{desc}</h3>
        </div>
        <img src={img} alt={alt} />
    </div>
  )
}
export default ProductCard;