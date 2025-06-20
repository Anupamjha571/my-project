import React from 'react';

interface ProgressBarProps {
  bgColor: string;
  progress: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ bgColor, progress }) => {
  const containerStyles = {
    height: 6,
    width: '100%',
    backgroundColor: '#e0e0de',
    borderRadius: 50,
    marginTop: 8,
    marginBottom: 10,
  };

  const fillerStyles = {
    height: '100%',
    width: `${progress}%`,
    backgroundColor: bgColor,
    borderRadius: 'inherit',
  };

  const labelStyles = {
    padding: 5,
    color: 'white',
    fontWeight: 'bold',
  };

  return (
    <div style={containerStyles}>
      <div style={fillerStyles}>
        <span style={labelStyles}></span>
      </div>
    </div>
  );
};

export default ProgressBar;
