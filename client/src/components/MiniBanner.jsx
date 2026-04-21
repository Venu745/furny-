
import React, { useEffect, useState } from "react";

const MiniBanner = () => {

  const banners = [
    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
    "https://images.unsplash.com/photo-1493666438817-866a91353ca9",
    "https://images.unsplash.com/photo-1555041469-a586c61ea9bc"
  ];

  const extendedBanners = [...banners, ...banners];

  const [current, setCurrent] = useState(0);
  const [transition, setTransition] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => prev + 1);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  
  useEffect(() => {
    if (current === banners.length) {
      setTimeout(() => {
        setTransition(false);  
        setCurrent(0);          

        setTimeout(() => {
          setTransition(true);  
        }, 50);
      }, 700); 
    }
  }, [current, banners.length]);

  return (
    <div className="mt-10 w-full py-6">
      <div className="max-w-7xl mx-auto overflow-hidden rounded-xl">

        <div
          className={`flex ${transition ? "transition-transform duration-700" : ""}`}
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {extendedBanners.map((img, index) => (
            <img
              key={index}
              src={img}
              alt="banner"
              className="w-full h-[250px] object-cover flex-shrink-0"
            />
          ))}
        </div>

      </div>
    </div>
  );
};

export default MiniBanner;