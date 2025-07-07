/* eslint-disable no-nested-ternary */
import moment from 'moment';
import React, { useEffect, useState } from 'react';

interface GaugeProps {
  value?: number;
  maxValue?: number;
  minValue?: number;
  size?: number;
  strokeWidth?: number;
  className?: string;
  showMinMax?: boolean;
  dateText?: string;
  valueClassName?: string;
  dateClassName?: string;
  progressColor?: string;
  backgroundColor?: string;
  textColor?: string;
  shadow?: string;
  animationDuration?: number;
}

const Gauge: React.FC<GaugeProps> = ({
  value = 700,
  maxValue = 900,
  minValue = 300,
  size = 150,
  strokeWidth = 10,
  className,
  showMinMax = true,
  dateText = `as on ${moment(new Date()).format('ll')}`,
  valueClassName,
  dateClassName,
  backgroundColor = '#e5e7eb',
  textColor = '#1f2937',
  animationDuration = 1000,
}) => {
  const [animatedVal, setAnimatedVal] = useState(minValue);

  const animateValue = (
    min: number,
    max: number,
    duration: number,
    callback: (val: number) => void
  ) => {
    const startTime = performance.now();

    function step(currentTime: number) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const newValue = Math.floor(min + (max - min) * progress);
      callback(newValue);

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }

    requestAnimationFrame(step);
  };

  useEffect(() => {
    animateValue(minValue, value, animationDuration, setAnimatedVal);
  }, []);

  const radius = (size - strokeWidth) / 2;
  const startAngle = 135;
  const endAngle = 405;
  const totalAngle = endAngle - startAngle;

  const percentage = Math.min(
    ((animatedVal - minValue) / (maxValue - minValue)) * 100,
    100
  );

  const centerX = size / 2;
  const centerY = size / 2;

  const startAngleRad = (startAngle * Math.PI) / 180;
  const progressAngleRad =
    startAngleRad + ((percentage / 100) * totalAngle * Math.PI) / 180;

  const polarToCartesian = (angle: number) => [
    centerX + radius * Math.cos(angle),
    centerY + radius * Math.sin(angle),
  ];

  const [bgStartX, bgStartY] = polarToCartesian(startAngleRad);
  const [bgEndX, bgEndY] = polarToCartesian((endAngle * Math.PI) / 180);
  const [progressStartX, progressStartY] = polarToCartesian(startAngleRad);
  const [progressEndX, progressEndY] = polarToCartesian(progressAngleRad);

  const backgroundPath = `
    M ${bgStartX} ${bgStartY}
    A ${radius} ${radius} 0 1 1 ${bgEndX} ${bgEndY}
  `;

  const angleDelta = progressAngleRad - startAngleRad;
  const isLargeArc = angleDelta > Math.PI;
  const largeArcFlag = isLargeArc ? 1 : 0;
  const sweepFlag = 1;

  const progressPath =
    percentage > 0
      ? `
    M ${progressStartX} ${progressStartY}
    A ${radius} ${radius} 0 ${largeArcFlag} ${sweepFlag} ${progressEndX} ${progressEndY}
  `
      : '';

  const dynamicColor =
    animatedVal <= 549 ? '#F08B5F' : animatedVal <= 749 ? '#F1AF1D' : '#288444';

  const dynamicShadow =
    animatedVal <= 549
      ? 'drop-shadow(0px 0px 11.6px rgba(255,213,206,1))'
      : animatedVal <= 749
      ? 'drop-shadow(0px 0px 11.6px rgba(255,240,206,1))'
      : 'drop-shadow(0px 0px 11.6px rgba(208,255,223,1))';

  return (
    <div
      className={`flex items-center justify-center bg-white-0 ${
        className || ''
      }`}
    >
      <div className="relative">
        <svg width={size} height={size} className="overflow-visible">
          <path
            d={backgroundPath}
            stroke={backgroundColor}
            strokeWidth={strokeWidth}
            fill="transparent"
            className="opacity-20"
          />

          {percentage > 0 && (
            <path
              d={progressPath}
              stroke={dynamicColor}
              strokeWidth={strokeWidth}
              fill="transparent"
              style={{ filter: dynamicShadow }}
            />
          )}
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-between">
          <div className="mt-10 flex flex-col items-center">
            <div
              className={`text-2xl font-semibold text-blue-950 ${
                valueClassName || ''
              }`}
              style={{ color: textColor }}
            >
              {animatedVal.toLocaleString()}
            </div>
            <div
              className={`text-xs text-blue-950 opacity-60 ${
                dateClassName || ''
              }`}
            >
              {dateText}
            </div>
          </div>

          {showMinMax && (
            <div className="flex w-4/5 justify-between text-xs font-normal text-blue-950">
              <span>{minValue}</span>
              <span>{maxValue}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Gauge;
