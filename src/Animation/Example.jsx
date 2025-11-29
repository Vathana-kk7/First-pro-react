import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

function Example() {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <div className="p-10">
      <h1 data-aos="fade-up" className="text-3xl font-bold text-white">
        Welcome to ShopHub
      </h1>
      <p data-aos="zoom-in" className="mt-4 text-gray-600">
        Best products waiting for you!
      </p>
    </div>
  );
}

export default Example;
