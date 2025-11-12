import React from "react";
import ct1 from "../assets/images/christmastree/ct1.jpeg";
import ct2 from "../assets/images/christmastree/ct2.jpeg";
import ct3 from "../assets/images/christmastree/ct3.jpeg";
import ct4 from "../assets/images/christmastree/ct4.jpeg";
import ct5 from "../assets/images/christmastree/ct5.jpeg";

const products = [
  {
    id: 1,
    name: "Christmas Tree 1",
    price: "₹2,499",
    img: ct1,
  },
  {
    id: 2,
    name: "Christmas Tree 2",
    price: "₹4,999",
    img: ct2,
  },
  {
    id: 3,
    name: "Christmas Tree 3",
    price: "₹1,799",
    img: ct3,
  },
  {
    id: 4,
    name: "Christmas Tree 4",
    price: "₹999",
    img: ct4,
  },
  {
    id: 5,
    name: "Christmas Tree 5",
    price: "₹1,499",
    img: ct5,
  },
  // {
  //   id: 6,
  //   name: "Laptop Stand",
  //   price: "₹899",
  //   img: "https://via.placeholder.com/200x150",
  // },
];

const NewProduct = () => {
  const scrollRef = React.useRef(null);

  const scroll = (direction) => {
    const scrollAmount = 300;
    if (direction === "left") {
      scrollRef.current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    } else {
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <div className="new-products">
      <h2>New Products</h2>

      <div className="carousel-container">
        <button className="scroll-btn left" onClick={() => scroll("left")}>
          ❮
        </button>

        <div className="product-carousel" ref={scrollRef}>
          {products.map((item) => (
            <div className="product-card" key={item.id}>
              <img src={item.img} alt={item.name} />
              <h3>{item.name}</h3>
              {/* <p>{item.price}</p>
              <button>Add to Cart</button> */}
            </div>
          ))}
        </div>

        <button className="scroll-btn right" onClick={() => scroll("right")}>
          ❯
        </button>
      </div>
    </div>
  );
};

export default NewProduct;
