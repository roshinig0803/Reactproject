import './Products.css';
import axios from 'axios';
import { useEffect, useState } from 'react';
import ProductCard from './ProductCard';

function Products() {

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [cartCount, setCartCount] = useState(0);

  // ADMIN LOGIN
  const [isAdmin, setIsAdmin] = useState(
    localStorage.getItem("admin") === "true"
  );

  // NEW PRODUCT
  const [newTitle, setNewTitle] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [newImage, setNewImage] = useState("");

  useEffect(() => {
    getProducts();
  }, []);

  const getProducts = async () => {

    const res = await axios.get(
      'https://fakestoreapi.com/products'
    );

    setProducts(res.data);
  };

  // ADD TO CART
  const addToCart = () => {
    setCartCount(cartCount + 1);
  };

  // UPDATE TITLE
  const updateTitle = (id, value) => {

    const updated = products.map((item) => {

      if (item.id === id) {
        return {
          ...item,
          title: value
        };
      }

      return item;
    });

    setProducts(updated);
  };

  // UPDATE PRICE
  const updatePrice = (id, value) => {

    const updated = products.map((item) => {

      if (item.id === id) {
        return {
          ...item,
          price: value
        };
      }

      return item;
    });

    setProducts(updated);
  };

  // UPDATE IMAGE
  const updateImage = (id, value) => {

    const updated = products.map((item) => {

      if (item.id === id) {
        return {
          ...item,
          image: value
        };
      }

      return item;
    });

    setProducts(updated);
  };

  // DELETE PRODUCT
  const deleteProduct = (id) => {

    const updated = products.filter(
      (item) => item.id !== id
    );

    setProducts(updated);
  };

  // ADD PRODUCT
  const addProduct = () => {

    if (!newTitle || !newPrice || !newImage) {
      alert("Fill all fields");
      return;
    }

    const product = {
      id: Date.now(),
      title: newTitle,
      price: newPrice,
      image: newImage
    };

    setProducts([product, ...products]);

    setNewTitle("");
    setNewPrice("");
    setNewImage("");
  };

  const filteredProducts = products.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="products">

      {/* ADMIN PANEL */}
      {
        isAdmin && (

          <div className="admin-panel">

            <h2>Admin Panel</h2>

            <input
              type="text"
              placeholder="Product Title"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
            />

            <input
              type="number"
              placeholder="Product Price"
              value={newPrice}
              onChange={(e) => setNewPrice(e.target.value)}
            />

            <input
              type="text"
              placeholder="Image URL"
              value={newImage}
              onChange={(e) => setNewImage(e.target.value)}
            />

            <button onClick={addProduct}>
              Add Product
            </button>

          </div>

        )
      }

      <div className="top-bar">

        <h1>All Products</h1>

        <div className="cart-box">
          🛒 Cart : {cartCount}
        </div>

      </div>

      <input
        type="text"
        placeholder="Search products..."
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="products-grid">

        {
          filteredProducts.map((product) => (

            <div key={product.id}>

              <ProductCard
                product={product}
                addToCart={addToCart}
              />

              {/* ADMIN EDIT */}
              {
                isAdmin && (

                  <div className="edit-box">

                    <input
                      type="text"
                      value={product.title}
                      onChange={(e) =>
                        updateTitle(product.id, e.target.value)
                      }
                    />

                    <input
                      type="number"
                      value={product.price}
                      onChange={(e) =>
                        updatePrice(product.id, e.target.value)
                      }
                    />

                    <input
                      type="text"
                      value={product.image}
                      onChange={(e) =>
                        updateImage(product.id, e.target.value)
                      }
                    />

                    <button
                      className="delete-btn"
                      onClick={() => deleteProduct(product.id)}
                    >
                      Delete
                    </button>

                  </div>

                )
              }

            </div>

          ))
        }

      </div>

    </div>
  );
}

export default Products;