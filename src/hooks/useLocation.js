import React, { useState, useEffect } from 'react';

function useLocation() {
  const [position, setPosition] = useState({ latitude: null, longitude: null });
  const [error, setError] = useState(null);

  useEffect(() => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setPosition({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
        },
        (error) => {
          setError(error.message);
        }
      );
    } else {
      console.log('Geolocation is not available in your browser.');
      setError('Geolocation is not supported by this browser.');
    }
  }, []);

  return { position, error };
}

export default useLocation;
