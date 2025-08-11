import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const productsData = [
  { name: 'RED RUBBY NECKLACE', price: 1848, image: 'https://1.bp.blogspot.com/-I0t6ThBRjmA/YBqqRFGnbzI/AAAAAAAAhLQ/p1ixtlZBwlQ7k0a6xEsL5qcQxcz0yx5fwCLcBGAsYHQ/s320/IMG_20210203_191725.jpg' },
  { name: 'PEACOCK LONG NECKLACE SET', price: 1999, image: 'https://southindiajewels.com/wp/wp-content/uploads/2020/11/peacock-motif-antique-polish-necklace-set-819x1024.jpg' },
  { name: 'LAKSHMI LONG NECKLACE SET', price: 2599, image: 'https://tse1.mm.bing.net/th/id/OIP.z18Z-h8InznQECAy0Hu0xQHaJ3?w=760&h=1013&rs=1&pid=ImgDetMain&o=7&rm=3' },
  { name: 'GREEN STONE CHOKER', price: 1580, image: 'https://www.southjewellery.com/wp-content/uploads/2022/09/traditional-kundan-necklace-4-scaled.jpg' },
  { name: 'BRIDAL JEWELLERY SET', price: 3899, image: 'https://tse1.mm.bing.net/th/id/OIP.D8kZf7A5P7rRkCIvhUfcQgAAAA?rs=1&pid=ImgDetMain&o=7&rm=3' },
  { name: 'GOLD FINISH KUNDAN POLKI & GREEN BEADED LONG NECKLACE SET', price: 2599, image: 'https://img.perniaspopupshop.com/catalog/product/v/a/VASJ0223527_1.jpg?impolicy=detailimageprod' },
  { name: 'SAREE CHOKER SET', price: 1598, image: 'https://i.etsystatic.com/39645855/r/il/fdb308/4819657929/il_1080xN.4819657929_6n0z.jpg' },
  { name: 'MATTE LAKSHMI PEACOCK NECKLACE', price: 1599, image: 'https://shop.southindiajewels.com/wp-content/uploads/2022/01/Matte-Lakshmi-Peacock-Necklace-1-scaled.jpg' }
];

function App() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState('');
  const [showCart, setShowCart] = useState(false);

  const addToCart = (product) => {
    const exists = cart.find(item => item.name === product.name);
    if (exists) {
      setCart(cart.map(item => item.name === product.name ? { ...item, quantity: item.quantity + 1 } : item));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const updateItem = (index, change) => {
    const updated = [...cart];
    updated[index].quantity += change;
    if (updated[index].quantity <= 0) {
      updated.splice(index, 1);
    }
    setCart(updated);
  };

  const removeItem = (index) => {
    const updated = [...cart];
    updated.splice(index, 1);
    setCart(updated);
  };

  const filteredProducts = productsData.filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  const totalPrice = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

  return (
    <div>
      {/* NAVBAR */}
      <nav className="navbar navbar-expand-sm bg-light d-flex align-items-center justify-content-between px-3 position-relative">
        <div className="d-flex align-items-center gap-3">
          {/* Logo */}
          <img
            src="https://www.shutterstock.com/image-vector/jewelry-logo-template-260nw-1325776346.jpg"
            height="100"
            alt="Logo"
          />
          {/* Center Welcome Text
      <h4 className="mb-0 ms-3 flex-grow-1 text-center">NAVARATHNA STORES</h4> */}

          <nav className="navbar navbar-expand-lg navbar-light bg-light">
  <div className="container-fluid justify-content-center">
    <h4 className="mb-0">NAVARATHNA STORES</h4>
  </div>
</nav>


          {/* Search */}
          <input
            className="form-control mr-2 ms-3"
            type="text"
            placeholder="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
                  top: '60px',
                  left: '0',
                  width: '350px',
                  maxHeight: '400px',
                  overflowY: 'auto',
                  zIndex: 1000
          />

          {/* Cart Button */}
          <div className="position-relative ms-3">
            <button
              className="btn btn-outline-success position-relative"
              onClick={() => setShowCart(!showCart)}
              
            >
              🛒
              <span className="badge badge-danger position-absolute top-0 start-100 translate-middle">
                {cart.length}
              </span>
            </button>

            {/* CART DROPDOWN */}
            {showCart && (
              <div
                className="position-absolute bg-white border shadow p-3"
                style={{
                  top: '60px',
                  left: '0',
                  width: '350px',
                  maxHeight: '400px',
                  overflowY: 'auto',
                  zIndex: 1000
                }}
              >
                <h5>Your Cart</h5>
                {cart.length === 0 ? (
                  <p className="text-muted">Cart is empty</p>
                ) : (
                  <>
                    {cart.map((item, index) => (
                      <div className="card mb-2 shadow-sm" key={index}>
                        <div className="row g-0">
                          <div className="col-4">
                            <img src={item.image} className="img-fluid rounded-start" alt={item.name} />
                          </div>
                          <div className="col-8">
                            <div className="card-body p-2">
                              <h6 className="card-title mb-1">{item.name}</h6>
                              <p className="mb-1">₹{item.price} x {item.quantity}</p>
                              <div className="mb-2">
                                <button className="btn btn-sm btn-info me-1" onClick={() => updateItem(index, 1)}>+</button>
                                <button className="btn btn-sm btn-warning me-1" onClick={() => updateItem(index, -1)}>-</button>
                              </div>
                              <div>
                                <button
                                  className="btn btn-sm btn-primary me-1"
                                  onClick={() => {
                                    alert(`You bought ${item.quantity} x ${item.name} for ₹${item.price * item.quantity}`);
                                    removeItem(index);
                                  }}
                                >
                                  Buy
                                </button>
                                <button
                                  className="btn btn-sm btn-danger"
                                  onClick={() => removeItem(index)}
                                >
                                  Remove
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                    <div className="mt-3 p-2 bg-light border rounded text-end fw-bold">
                      Total: ₹{totalPrice}
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* PRODUCT LIST - 4 COLUMNS */}
      <div className="container my-4">
        <div className="row">
          {filteredProducts.map((product, index) => (
            <div className="col-md-3 col-sm-6 d-flex justify-content-center" key={index}>
              <div className="card m-2 shadow-sm" style={{ width: '200px' }}>
                <img className="card-img-top" src={product.image} height="250" alt={product.name} />
                <div className="card-body">
                  <h4 className="card-title">₹{product.price}</h4>
                  <p className="card-text">{product.name}</p>
                  <button
                    className="btn btn-success btn-sm"
                    onClick={() => {
                      alert(`Added ${product.name} to cart`);
                      addToCart(product);
                    }}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FOOTER */}
      <footer className="footer mt-auto py-4 bg-dark text-white text-center">
        <div className="container">
          <p className="mb-1">© 2025 NAVARATHNA STORES. All rights reserved.</p>
          <p className="mb-0">
            <a href="#" className="text-white text-decoration-none">Privacy Policy</a>
            &nbsp;|&nbsp;
            <a href="#" className="text-white text-decoration-none">Terms of Service</a>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
