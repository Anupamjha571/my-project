import { Autocomplete, useLoadScript } from '@react-google-maps/api';
import React, { useRef, useState } from 'react';
import { Controller } from 'react-hook-form';

const libraries = ['places']; // Google Maps library

const CityAutocompleteInput = ({
  control,
  setValue,
  id,
  disable,
  // selectedCities = [],
  // setSelectedCities,
}) => {
  const [selectedCities, setSelectedCities] = useState([]);
  const { isLoaded } = useLoadScript({
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_API_KEY,
    libraries,
  });

  const autocompleteRef = useRef(null);
  const [inputValue, setInputValue] = useState('');

  const handlePlaceSelect = () => {
    const place = autocompleteRef.current.getPlace();
    if (place && place.address_components) {
      const stateComponent = place.address_components.find((component) =>
        component.types.includes('locality')
      );
      if (stateComponent) {
        const newState = stateComponent.long_name;

        if (!selectedCities.includes(newState)) {
          const updatedStates = [...selectedCities, newState];
          setSelectedCities(updatedStates);
          setValue(id, updatedStates);
        }

        setInputValue('');
      }
    }
  };

  const handleRemoveState = (state) => {
    const updatedStates = selectedCities.filter((s) => s !== state);
    setSelectedCities(updatedStates);
    setValue(id, updatedStates);
  };

  return (
    <div>
      {isLoaded ? (
        <div
          className={`flex h-[37px] w-full items-center gap-2  overflow-scroll rounded-md border border-gray-0 pl-2 ${
            disable && 'bg-gray-c4'
          }`}
        >
          {selectedCities?.map((state, index) => (
            <span
              key={index}
              className="flex items-center whitespace-nowrap rounded-sm bg-white-200 px-3 py-1 text-xs"
            >
              {state}
              <button
                type="button"
                className="ml-2 text-xs focus:outline-none"
                onClick={() => handleRemoveState(state)}
                disabled={disable}
              >
                ×
              </button>
            </span>
          ))}

          <Autocomplete
            className="w-full"
            onLoad={(autocomplete) => (autocompleteRef.current = autocomplete)}
            onPlaceChanged={handlePlaceSelect}
            options={{
              types: ['(cities)'],
              componentRestrictions: { country: 'IN' },
            }}
          >
            <input
              type="text"
              placeholder={selectedCities?.length > 0 && ''}
              className="min-w-full border-none px-2 py-1 outline-none"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              disabled={disable}
            />
          </Autocomplete>
        </div>
      ) : (
        <p>Loading Google Maps...</p>
      )}

      {/* Hidden input to manage selected values in form */}
      <Controller
        name={id}
        control={control}
        render={({ field }) => <input type="hidden" {...field} />}
      />
    </div>
  );
};

export default CityAutocompleteInput;
