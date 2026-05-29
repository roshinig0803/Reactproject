import './Home.css';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="home">

      <div className="overlay">

        <div className="hero-content">

          <h1>Welcome To online shopping</h1>

          <p>
            Discover trendy fashion, electronics,
            jewellery and more with beautiful shopping experience.
          </p>

          <Link to="/products">
            <button>Shop Now</button>
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Home;