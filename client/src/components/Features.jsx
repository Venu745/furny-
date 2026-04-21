
import React from "react";
import cancel from "../assets/cancel.png";
import delivary from "../assets/delivari.png";
import maintaince from "../assets/mantain1.png";
import quality from "../assets/quality.png";
import returnn from "../assets/return.png";
import support from "../assets/supporte.png";

const featureData = [
  { name: "Free Service", img: support },
  { name: "Fast Delivery", img: delivary },
  { name: "High Quality", img: quality },
  { name: "Maintenance", img: maintaince },
  { name: "Easy Return", img: returnn },
  { name: "Cancel Anytime", img: cancel },
];

const Features = () => {
  return (
    <div className="bg-white py-20 overflow-hidden">
      
      <div className="whitespace-nowrap marquee">
        <div className="marquee-track">
          
          {[...featureData, ...featureData].map((item, index) => (
            <div
              key={index}
              className="min-w-[150px] h-[160px] bg-gray-200 rounded-lg flex flex-col items-center justify-center mx-5 shadow-md"
            >
              <img
                src={item.img}
                alt={item.name}
                className="w-14 h-14 object-contain mb-3"
              />
              <p className="text-black text-sm font-semibold text-center px-2">
                {item.name}
              </p>
            </div>
          ))}

        </div>
      </div>

    </div>
  );
};

export default Features;