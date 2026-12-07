
import React, { useState, useEffect } from "react";
import "./Carousel.css";

const images = [
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1000",
  "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1000",
  "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1000",
  "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1000"
];

function Carousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextImage = () => {
    setCurrentIndex((prevIndex) =>
      (prevIndex + 1) % images.length
    );
  };

  const previousImage = () => {
    setCurrentIndex((prevIndex) =>
      (prevIndex - 1 + images.length) % images.length
    );
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        (prevIndex + 1) % images.length
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="carousel-container">
      <h1>Image Carousel</h1>

      <div className="image-container">
        <img
          src={images[currentIndex]}
          alt="Nature"
          className="carousel-image"
        />
      </div>

      <div className="controls">
        <button onClick={previousImage}>
          Previous
        </button>

        <span>
          {currentIndex + 1} / {images.length}
        </span>

        <button onClick={nextImage}>
          Next
        </button>
      </div>
    </div>
  );
}

export default Carousel;
