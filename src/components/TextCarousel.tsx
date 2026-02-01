import { useEffect, useState } from 'react';

const TextCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const texts = [
    { text: "WELCOME TO OUR STORE!" },
    { text: "FREE SHIPPING ON ORDERS OVER $50" },
    { text: "NEW ARRIVALS EVERY WEEK" },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % texts.length);
    }, 3000); // Change text every 3 seconds

    return () => clearInterval(interval);
  }, [texts.length]);

  return (
    <div className="h-6 overflow-hidden relative">
      <div 
        className="transition-transform duration-500 ease-in-out"
        style={{ transform: `translateY(-${currentIndex * 100}%)` }}
      >
        {texts.map((item, index) => (
          <div 
            key={index} 
            className="h-6 flex items-center justify-center"
          >
            <span className="text-sm font-medium">{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TextCarousel;
