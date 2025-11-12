import { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import NewProduct from "../components/NewProduct";
import newImage from "../assets/images/new.jpg";
import newImage1 from "../assets/images/new1.jpg";
import ct1 from "../assets/images/christmastree/ct1.jpeg";
import ct2 from "../assets/images/christmastree/ct2.jpeg";
import ct3 from "../assets/images/christmastree/ct3.jpeg";
import ct4 from "../assets/images/christmastree/ct4.jpeg";

const Home = () => {
  // image banner code
  const images = [
    newImage,
    newImage1,
    // "",
    // "https://images.pexels.com/photos/34487843/pexels-photo-34487843.jpeg",
    // "https://images.pexels.com/photos/34512918/pexels-photo-34512918.jpeg",
    // "https://images.pexels.com/photos/34512916/pexels-photo-34512916.jpeg",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);
    return () => clearInterval(interval);
  }, [images.length]);

  // product display code
  const ct = [ct1, ct2, ct3, ct4];
  const products = Array.from({ length: 4 }, (_, i) => ({
    id: i + 1,
    image: ct[i],
  }));

  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 8; // Display 6 products per page

  // Calculate indexes
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = products.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );

  const totalPages = Math.ceil(products.length / productsPerPage);

  const nextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const prevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  return (
    <>
      <Header />
      {/* Image Banners */}
      <div className="slider-container">
        {images.map((img, index) => (
          <div
            key={index}
            className={`slide ${index === currentIndex ? "active" : ""}`}
          >
            <img src={img} alt={`slide-${index}`} />
            {/* <video className="banner-video" autoPlay loop muted playsInline>
            <source src={banner} type="video/mp4" />
            Your browser does not support the video tag.
          </video> */}
          </div>
        ))}

        <div className="dots">
          {images.map((_, index) => (
            <span
              key={index}
              className={`dot ${index === currentIndex ? "active" : ""}`}
              onClick={() => setCurrentIndex(index)}
            ></span>
          ))}
        </div>
      </div>
      {/* End Banner */}

      {/* New Launch */}
      <NewProduct />
      {/* End Launch */}

      {/* Product Display */}
      <div className="product-wrapper">
        <h2 className="title">Product List</h2>

        <div className="product-grid">
          {currentProducts.map((product) => (
            <div key={product.id} className="product-card">
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              {/* <p>${product.price}</p> */}
            </div>
          ))}
        </div>

        <div className="pagination">
          <button onClick={prevPage} disabled={currentPage === 1}>
            ⬅ Prev
          </button>
          <span>
            Page {currentPage} of {totalPages}
          </span>
          <button onClick={nextPage} disabled={currentPage === totalPages}>
            Next ➡
          </button>
        </div>
      </div>

      <div className="about-us">
        <h2>About Us</h2>
        <p>
          Welcome to <span className="brand-name">YourStore</span>, your
          one-stop destination for quality products at affordable prices. We are
          passionate about bringing you the latest and most reliable items —
          from gadgets to everyday essentials — all designed to make your life
          easier and better.
        </p>
        <p>
          Our mission is to combine innovation with trust, ensuring a seamless
          shopping experience for our valued customers. We believe in quality,
          transparency, and customer satisfaction above all.
        </p>
        <button className="read-more-btn">Learn More</button>
      </div>

      <div className="contact-us">
        <h2>Contact Us</h2>
        {/* <p className="contact-intro">
          Have questions or need assistance? We're here to help! Reach out to us
          anytime, and our team will get back to you shortly.
        </p> */}

        <div className="contact-container">
          {/* Contact Form */}
          <form className="contact-form">
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" rows="5" required></textarea>
            <button type="submit">Send Message</button>
          </form>

          {/* Contact Info */}
          {/* <div className="contact-info">
            <h3>Get In Touch</h3>
            <p>
              <strong> Address:</strong> New Delhi, India
            </p>
            <p>
              <strong> Phone:</strong> +91 843-765-1754
            </p>
            <p>
              <strong> Email:</strong> alexanderdung777@gmail.com
            </p>
          </div> */}
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Home;
