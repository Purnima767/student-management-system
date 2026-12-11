import React from "react";
import Card from "./card";

const App = () => {
  const products = [
    {
      name: "Wireless Headphones",
      description:
        "Premium wireless headphones with noise cancellation and powerful bass.",
      price: 2499,
      range: "10 meters",
      rating: 4.5,
      image: "https://picsum.photos/300/200?random=1",
    },

    {
      name: "Smart Watch",
      description:
        "Fitness smart watch with heart rate monitoring and activity tracking.",
      price: 3999,
      range: "15 meters",
      rating: 4.3,
      image: "https://picsum.photos/300/200?random=2",
    },

    {
      name: "Bluetooth Speaker",
      description:
        "Portable Bluetooth speaker with powerful sound and deep bass.",
      price: 1799,
      range: "20 meters",
      rating: 4.6,
      image: "https://picsum.photos/300/200?random=3",
    },

    {
      name: "Gaming Mouse",
      description:
        "Ergonomic gaming mouse with RGB lighting and adjustable DPI.",
      price: 1299,
      range: "5 meters",
      rating: 4.4,
      image: "https://picsum.photos/300/200?random=4",
    },
  ];

  return (
    <>
      {products.map((ele, index) => {
        return (
          <Card
            key={index}
            name={ele.name}
            description={ele.description}
            price={ele.price}
            range={ele.range}
            rating={ele.rating}
            image={ele.image}
          />
        );
      })}
    </>
  );
};

export default App;