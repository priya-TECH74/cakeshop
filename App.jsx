import React, { useState } from 'react';
import "./App.css";

// Image Imports
import cake2 from "./assets/images/cake2.jpg";
import cakestraw from "./assets/images/cakestraw.jpg";
import cakeblack from "./assets/images/cakeblack.jpg";
import redvalvetcake from "./assets/images/redvalvetcake.jpg";
import butterscotchcake from "./assets/images/butterscotchcake.jpg";
import pineapplecake from "./assets/images/pineapplecake.jpg";
import whiteforestcake from "./assets/images/whiteforestcake.jpg";

function App() {
  const [cart, setCart] = useState([]);
  const [currentPage, setCurrentPage] = useState('home');

  const cakes = [
    { id: 1, name: "Chocolate Cake", price: 500, kg: "1 KG", image: cake2 },
    { id: 2, name: "Strawberry Cake", price: 650, kg: "1.5 KG", image: cakestraw },
    { id: 3, name: "Black Forest Cake", price: 700, kg: "2 KG", image: cakeblack },
    { id: 4, name: "Red Velvet Cake", price: 800, kg: "1 KG", image: redvalvetcake },
    { id: 5, name: "Butterscotch Cake", price: 600, kg: "1 KG", image: butterscotchcake },
    { id: 6, name: "Pineapple Cake", price: 550, kg: "1 KG", image: pineapplecake },
    { id: 7, name: "White Forest Cake", price: 650, kg: "1.5 KG", image: whiteforestcake },
  ];

  const addToCart = (cake) => {
    setCart([...cart, cake]);
    alert(`${cake.name} successfully added to cart! 🛒`);
  };

  const totalAmount = cart.reduce((total, item) => total + item.price, 0);

  return (
    <div className="app">
      
      {/* NAVBAR */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px 30px', background: '#333', color: 'white' }}>
        <h2 style={{ margin: 0, cursor: 'pointer' }} onClick={() => setCurrentPage('home')}>🍰 Sweet Shop</h2>
        <ul style={{ display: 'flex', listStyle: 'none', gap: '20px', margin: 0, padding: 0, cursor: 'pointer' }}>
          <li onClick={() => setCurrentPage('home')}>Home</li>
          <li onClick={() => setCurrentPage('about')}>About Us</li>
          <li onClick={() => setCurrentPage('reviews')}>Reviews</li>
          <li onClick={() => setCurrentPage('contact')}>Contact</li>
          <li onClick={() => setCurrentPage('cart')} style={{ fontWeight: 'bold', color: '#ff4081' }}>
            🛒 Cart ({cart.length})
          </li>
        </ul>
      </nav>

      {/* MAIN CONTENT CONTAINER */}
      <div className="main-content" style={{ padding: '20px' }}>
        
        {/* PAGE 1: HOME PAGE */}
        {currentPage === 'home' && (
          <div>
            <section className="hero" style={{ textAlign: 'center', margin: '20px 0' }}>
              <h2>Fresh & Delicious Cakes</h2>
              <p>Order your favorite cake online</p>
            </section>
            <div className="cake-container">
              {cakes.map((cake) => (
                <div className="card" key={cake.id}>
                  <img src={cake.image} alt={cake.name} />
                  <h3>{cake.name}</h3>
                  <p className="price">₹{cake.price}</p>
                  <p>{cake.kg}</p>
                  <button onClick={() => addToCart(cake)}>Add to Cart</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PAGE 2: ABOUT US PAGE */}
        {currentPage === 'about' && (
          <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
            <h2>About Our Bakery</h2>
            <p style={{ lineHeight: '1.6', color: '#666' }}>
              Welcome to Sweet Cake Shop! Started in 2020, we bake premium quality cakes with 100% fresh and hygienic ingredients. 
              Our mission is to bring sweetness to all your special occasions like birthdays, weddings, and anniversaries.
            </p>
            <h3>Why Choose Us?</h3>
            <p>⭐ 100% Freshly Baked | 🥚 Egg & Eggless Options | 🚚 On-time Home Delivery</p>
          </div>
        )}

        {/* PAGE 3: REVIEWS PAGE */}
        {currentPage === 'reviews' && (
          <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            <h2 style={{ textAlign: 'center' }}>Customer Reviews ⭐</h2>
            <div style={{ background: '#f9f9f9', padding: '15px', margin: '10px 0', borderRadius: '8px', borderLeft: '5px solid #ff4081' }}>
              <p>"The Chocolate Cake was incredibly soft and rich. Everyone loved it!"</p>
              <h4>- Akash R.</h4>
            </div>
            <div style={{ background: '#f9f9f9', padding: '15px', margin: '10px 0', borderRadius: '8px', borderLeft: '5px solid #ff4081' }}>
              <p>"On-time delivery and the Strawberry Cake tasted exactly like real fruits."</p>
              <h4>- Priya S.</h4>
            </div>
          </div>
        )}

        {/* PAGE 4: CONTACT PAGE (FIXED SYNTAX HERE) */}
        {currentPage === 'contact' && (
          <div style={{ maxWidth: '500px', margin: '0 auto', textAlign: 'center' }}>
            <h2>Contact Us 📞</h2>
            <p>📍 Location: 123 Bakery Street, Chennai, India</p>
            <p>📞 Phone: +91 98765 43210</p>
            <p>✉️ Email: order@sweetcakeshop.com</p>
            <div style={{ marginTop: '20px', background: '#f5f5f5', padding: '20px', borderRadius: '8px' }}>
              <h3>Send us a message</h3>
              <input type="text" placeholder="Your Name" style={{ width: '90%', padding: '10px', marginBottom: '10px' }} /><br/>
              {/* Corrected textarea tag below */}
              <textarea placeholder="Your Message" style={{ width: '90%', padding: '10px', height: '80px' }}></textarea><br/>
              <button style={{ marginTop: '10px', padding: '10px 20px', background: '#333', color: 'white', border: 'none', cursor: 'pointer' }} onClick={() => alert('Message Sent!')}>Submit</button>
            </div>
          </div>
        )}

        {/* PAGE 5: VIEW CART PAGE */}
        {currentPage === 'cart' && (
          <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            <h2>Your Shopping Cart 🛒</h2>
            {cart.length === 0 ? (
              <p>Your cart is empty. Go back and add some yummy cakes!</p>
            ) : (
              <div>
                {cart.map((item, index) => (
                  <div key={index} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #ccc', padding: '10px 0' }}>
                    <img src={item.image} alt={item.name} style={{ width: '50px', height: '50px', borderRadius: '5px' }} />
                    <h4>{item.name} ({item.kg})</h4>
                    <p style={{ fontWeight: 'bold' }}>₹{item.price}</p>
                  </div>
                ))}
                <h3 style={{ textAlign: 'right', marginTop: '20px' }}>Total: ₹{totalAmount}</h3>
                <button 
                  onClick={() => setCurrentPage('checkout')}
                  style={{ width: '100%', padding: '12px', background: '#ff4081', color: 'white', border: 'none', fontSize: '1rem', cursor: 'pointer', fontWeight: 'bold' }}
                >
                  Proceed to Checkout →
                </button>
              </div>
            )}
          </div>
        )}

        {/* PAGE 6: CHECKOUT PAGE */}
        {currentPage === 'checkout' && (
          <div style={{ maxWidth: '500px', margin: '0 auto', background: '#fff', padding: '25px', borderRadius: '8px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}>
            <h2>Checkout Details 💳</h2>
            <p><strong>Total Items:</strong> {cart.length}</p>
            <p><strong>Final Amount:</strong> ₹{totalAmount}</p>
            
            <div style={{ margin: '20px 0', textAlign: 'left' }}>
              <label>Delivery Address:</label>
              <textarea placeholder="Enter your full address here..." style={{ width: '100%', padding: '10px', height: '60px', marginTop: '5px' }}></textarea>
            </div>

            <button 
              onClick={() => {
                alert('🎉 Congratulations! Your cake order has been successfully placed.');
                setCart([]); 
                setCurrentPage('home'); 
              }} 
              style={{ width: '100%', padding: '12px', background: '#4CAF50', color: 'white', border: 'none', fontSize: '1.1rem', cursor: 'pointer', fontWeight: 'bold' }}
            >
              Place Order (Cash on Delivery)
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;