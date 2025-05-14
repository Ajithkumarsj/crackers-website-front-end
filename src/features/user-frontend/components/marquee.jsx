import React from 'react';

const Marquee = ({ text }) => {
  return (
    <div className="overflow-hidden whitespace-nowrap">
      <div className="inline-block animate-marquee text-md text-black-500 font-bold">
        {text}
      </div>
    </div>
  );
};

export default Marquee;
