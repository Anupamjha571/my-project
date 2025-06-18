import React from 'react';

interface CarouselInterface {
  isSingleData?: boolean;
  children: any;
  isDesktopView: boolean;
}

const Carousel: React.FC<CarouselInterface> = ({
  isSingleData,
  children,
  isDesktopView,
}) => {
  return (
    <div
      className={`slider-container ${
        isSingleData && !isDesktopView ? 'px-3' : ''
      }`}
    >
      {children}
    </div>
  );
};

export default Carousel;
