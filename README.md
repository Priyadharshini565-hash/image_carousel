# Ex05 Image Carousel
<<<<<<< HEAD
## Date:07/12/2026
=======
## Date:
>>>>>>> 35b9921081c39863324b477f8259e52210d343d0

## AIM
To create a Image Carousel using React 

## ALGORITHM
### STEP 1 Initial Setup:
Input: A list of images to display in the carousel.

Output: A component displaying the images with navigation controls (e.g., next/previous buttons).

### Step 2 State Management:
Use a state variable (currentIndex) to track the index of the current image displayed.

The carousel starts with the first image, so initialize currentIndex to 0.

### Step 3 Navigation Controls:
Next Image: When the "Next" button is clicked, increment currentIndex.

If currentIndex is at the end of the image list (last image), loop back to the first image using modulo:
currentIndex = (currentIndex + 1) % images.length;

Previous Image: When the "Previous" button is clicked, decrement currentIndex.

If currentIndex is at the beginning (first image), loop back to the last image:
currentIndex = (currentIndex - 1 + images.length) % images.length;

### Step 4 Displaying the Image:
The currentIndex determines which image is displayed.

Using the currentIndex, display the corresponding image from the images list.

### Step 5 Auto-Rotation:
Set an interval to automatically change the image after a set amount of time (e.g., 3 seconds).

Use setInterval to call the nextImage() function at regular intervals.

Clean up the interval when the component unmounts using clearInterval to prevent memory leaks.

## PROGRAM
<<<<<<< HEAD
Carousel.js
```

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
```

Carousel.css
```

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Arial, sans-serif;
  background-color: #eaf2f8;
}

.carousel-container {
  width: 650px;
  max-width: 90%;
  margin: 60px auto;
  padding: 25px;
  text-align: center;
  background-color: white;
  border-radius: 15px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.15);
}

.carousel-container h1 {
  color: #222;
  margin-bottom: 25px;
}

.image-container {
  width: 100%;
  height: 350px;
  overflow: hidden;
  border-radius: 10px;
}

.carousel-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.controls {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 20px;
}

.controls button {
  padding: 12px 22px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 16px;
  cursor: pointer;
}

.controls button:hover {
  background-color: #0056b3;
}

.controls span {
  font-size: 18px;
  font-weight: bold;
  color: #333;
}

@media (max-width: 600px) {
  .carousel-container {
    padding: 15px;
  }

  .image-container {
    height: 220px;
  }

  .controls button {
    padding: 10px 12px;
    font-size: 14px;
  }
}
```

App.js
```

import React from "react";
import Carousel from "./Carousel";

function App() {
  return (
    <div>
      <Carousel />
    </div>
  );
}

export default App;
```
index.js
```

import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";

const root = ReactDOM.createRoot(
  document.getElementById("root")
);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```


## OUTPUT
![alt text](image.png)
![alt text](image-1.png)
![alt text](image-2.png)
![alt text](image-3.png)
=======





## RESULT
The program for creating Image Carousel using React is executed successfully.
