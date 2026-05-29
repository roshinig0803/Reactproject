import './ProductDetails.css';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

function ProductDetails() {

  const [product, setProduct] = useState({});
  const [message, setMessage] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [showTracking, setShowTracking] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");

  const [mainImage, setMainImage] = useState("");

  const [selectedSize, setSelectedSize] = useState("M");

  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    getProduct();
  }, [id]);

  const getProduct = async () => {
    const res = await axios.get(`https://fakestoreapi.com/products/${id}`);
    setProduct(res.data);
    setMainImage(res.data.image);
  };

  const openOrderForm = () => setShowForm(true);

  const placeOrder = () => {
    if (!name || !email || !address || !paymentMethod) {
      setMessage("⚠ Please fill all details");
      return;
    }

    setMessage(`✅ Order placed successfully using ${paymentMethod}`);
    setShowTracking(true);
  };

  const cancelOrder = () => {
    setMessage("❌ Order Cancelled");
    setShowForm(false);
    setShowTracking(false);
  };

  return (
    <div className="details-container">

      {/* BACK BUTTON */}
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      {/* MAIN CARD */}
      <div className="product-card">

        {/* IMAGE SECTION */}
        <div className="image-box">
          <img src={mainImage} alt="product" className="main-product-img" />

          <div className="thumbs">
            <img src={product.image} onClick={() => setMainImage(product.image)} alt="" />
            <img
              src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
              onClick={(e) => setMainImage(e.target.src)}
              alt=""
            />
            <img
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff"
              onClick={(e) => setMainImage(e.target.src)}
              alt=""
            />
          </div>
        </div>

        {/* INFO SECTION */}
        <div className="info-box">

          <h2 className="title">{product.title}</h2>

          <p className="desc">{product.description}</p>

          <h3 className="price">₹ {product.price}</h3>

          {/* RATING */}
          <div className="rating">
            ⭐⭐⭐⭐☆
            <span>({product.rating?.rate || 4.2})</span>
          </div>

          {/* COLORS */}
          <div className="colors">
            <span className="dot green"></span>
            <span className="dot pink"></span>
            <span className="dot gray"></span>
            <span className="dot beige"></span>
          </div>

          {/* SIZE */}
          <select
            className="size-select"
            value={selectedSize}
            onChange={(e) => setSelectedSize(e.target.value)}
          >
            <option>S</option>
            <option>M</option>
            <option>L</option>
            <option>XL</option>
          </select>

          {/* SHIPPING */}
          <div className="shipping">
            ✔ Free Delivery <br />
            ✔ 3-5 Days Delivery <br />
            ✔ Easy Return
          </div>

          {/* BUTTON → UPDATED TEXT */}
          {!showForm && (
            <button className="cart-btn" onClick={openOrderForm}>
              PLACE ORDER
            </button>
          )}

          {/* FORM */}
          {showForm && (
            <div className="form">

              <input
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

              <input
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <textarea
                placeholder="Address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />

              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
              >
                <option value="">Payment Method</option>
                <option>Online Payment</option>
                <option>Cash On Delivery</option>
              </select>

              <div className="btns">
                <button onClick={placeOrder} className="buy">
                  Place Order
                </button>
                <button onClick={cancelOrder} className="cancel">
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* MESSAGE */}
          {message && <p className="msg">{message}</p>}

          {/* TRACKING */}
          {showTracking && (
            <div className="tracking">
              <h4>Order Tracking</h4>
              <p>✔ Confirmed</p>
              <p>🚚 Shipped</p>
              <p>📍 Out for Delivery</p>
              <p>🏠 Delivered</p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default ProductDetails;