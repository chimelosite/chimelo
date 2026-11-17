
import React from "react";

const LocationMap: React.FC = () => {
  return (
    <div className="relative rounded-lg overflow-hidden shadow-xl border border-white/10 bg-black/20 backdrop-blur-sm">
      <iframe
        src="https://maps.google.com/maps?q=Av.%20Dr.%20Nilo%20Pe%C3%A7anha%2C%203245%20-%20Ch%C3%A1cara%20das%20Pedras%2C%20Porto%20Alegre%20-%20RS%2C%2090470-000&output=embed"
        width="100%"
        height="450"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        title="Localização do escritório"
        className="z-10 relative"
      ></iframe>
    </div>
  );
};

export default LocationMap;
