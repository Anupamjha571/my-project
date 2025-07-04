/* eslint-disable no-nested-ternary */
import moment from 'moment';
import React from 'react';

interface GuageProps {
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
}

const Guage: React.FC<GuageProps> = ({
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
  progressColor = value <= 600
    ? '#F08B5F'
    : value <= 800
    ? '#F1AF1D'
    : '#288444',
  backgroundColor = '#e5e7eb',
  textColor = '#1f2937',
  shadow = value <= 600
    ? 'drop-shadow(0px 0px 11.600000381469727px rgba(255,213,206,1.00))'
    : value <= 800
    ? 'drop-shadow(0px 0px 11.600000381469727px rgba(255,240,206,1.00))'
    : 'drop-shadow(0px 0px 11.600000381469727px rgba(208,255,223,1.00))',
}) => {
  const radius = (size - strokeWidth) / 2;
  // Gauge angle - from 135 degrees to 405 degrees (270 degree arc)
  const startAngle = 135; // 7 o'clock position
  const endAngle = 405; // 5 o'clock position (270 degrees total)
  const totalAngle = endAngle - startAngle;

  const percentage = Math.min(
    ((value - minValue) / (maxValue - minValue)) * 100,
    100
  );

  // Calculate the arc path
  const centerX = size / 2;
  const centerY = size / 2;

  // Convert angles to radians
  const startAngleRad = (startAngle * Math.PI) / 180;
  const endAngleRad = (endAngle * Math.PI) / 180;
  const progressAngleRad =
    startAngleRad + ((percentage / 100) * totalAngle * Math.PI) / 180;

  // Calculate start and end points for background arc
  const bgStartX = centerX + radius * Math.cos(startAngleRad);
  const bgStartY = centerY + radius * Math.sin(startAngleRad);
  const bgEndX = centerX + radius * Math.cos(endAngleRad);
  const bgEndY = centerY + radius * Math.sin(endAngleRad);

  // Calculate end point for progress arc
  const progressEndX = centerX + radius * Math.cos(progressAngleRad);
  const progressEndY = centerY + radius * Math.sin(progressAngleRad);

  // Create SVG path for background arc
  const backgroundPath = `
    M ${bgStartX} ${bgStartY}
    A ${radius} ${radius} 0 1 1 ${bgEndX} ${bgEndY}
  `;

  // Create SVG path for progress arc
  const progressPath =
    percentage > 0
      ? `
    M ${bgStartX} ${bgStartY}
    A ${radius} ${radius} 0 ${
          percentage > 50 ? 1 : 0
        } 1 ${progressEndX} ${progressEndY}
  `
      : '';

  return (
    <div
      className={`flex items-center justify-center bg-white-0 ${
        className || ''
      }`}
    >
      <div className="relative">
        <svg width={size} height={size} className="overflow-visible">
          {/* Background arc */}
          <path
            d={backgroundPath}
            stroke={backgroundColor}
            strokeWidth={strokeWidth}
            fill="transparent"
            className="opacity-20"
          />

          {/* Progress arc */}
          {percentage > 0 && (
            <path
              d={progressPath}
              stroke={progressColor}
              strokeWidth={strokeWidth}
              fill="transparent"
              className="transition-all duration-1000 ease-out"
              style={{
                filter: shadow,
              }}
              // shadow-[0px_0px_11.600000381469727px_5px_rgba(255,182,150,1.00)]
            />
          )}
        </svg>

        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-between">
          <div className="mt-10 flex flex-col items-center">
            <div
              className={`text-2xl font-semibold text-blue-950 ${
                valueClassName || ''
              }`}
              style={{ color: textColor }}
            >
              {value?.toLocaleString()}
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
            <div className=" flex  w-4/5 justify-between text-xs font-normal text-blue-950">
              <h1>{minValue}</h1>
              <h1>{maxValue}</h1>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Guage;
