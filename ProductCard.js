import './ProductCard.css';
import { useNavigate } from 'react-router-dom';

function ProductCard({ product, addToCart }) {

  const navigate = useNavigate();

  return (
    <div className="card">

      <img
        src={product.image}
        alt=""
        onClick={() => navigate(`/products/${product.id}`)}
      />

      <h3>{product.title}</h3>

      <p className="price">₹ {product.price}</p>

      <div className="btns">

        <button
          className="details-btn"
          onClick={() => navigate(`/products/${product.id}`)}
        >
          View
        </button>

        <button
          className="cart-btn"
          onClick={addToCart}
        >
          Add To Cart
        </button>

      </div>

    </div>
  );
}

export default ProductCard;