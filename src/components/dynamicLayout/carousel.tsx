import React from 'react';

interface CarouselInterface {
  isSingleData?: boolean;
  children: any;
}

const Carousel: React.FC<CarouselInterface> = ({ isSingleData, children }) => {
  return (
    <div className={`slider-container ${isSingleData ? 'px-3' : ''}`}>
      {children}
    </div>
  );
};

export default Carousel;
