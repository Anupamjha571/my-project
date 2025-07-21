
import { Autocomplete, useLoadScript } from '@react-google-maps/api';
import React, { useRef, useState } from 'react';
import { Controller } from 'react-hook-form';

const libraries = ['places']; // Google Maps library

const CityAutocompleteInput = ({
    control,
    setValue,
    name,
    selectedCities = [],
    setSelectedCities,
    types,
}) => {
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
          setValue(name, updatedStates);
        }

       
        setInputValue('');
      }
    }
  };

  const handleRemoveState = (state) => {
    const updatedStates = selectedCities.filter((s) => s !== state);
    setSelectedCities(updatedStates);
    setValue(name, updatedStates);
  };

  return (
    <div>
      {isLoaded ? (
        <div className="flex w-full items-center gap-2 overflow-scroll  rounded-md border border-gray-0 h-[37px] pl-2">
          {selectedCities?.map((state, index) => (
            <span
              key={index}
              className="text-white flex items-center whitespace-nowrap rounded-sm bg-white-200 px-3 py-1 text-xs"
            >
              {state}
              <button
                type="button"
                className="ml-2 text-xs focus:outline-none"
                onClick={() => handleRemoveState(state)}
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
              types: ['(states)'],
              componentRestrictions: { country: 'IN' },
            }}
          >
            <input
              type="text"
              placeholder="Search..."
              className=" min-w-80 w-full border-none px-2 py-1 outline-none"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />
          </Autocomplete>
        </div>
      ) : (
        <p>Loading Google Maps...</p>
      )}

      {/* Hidden input to manage selected values in form */}
      <Controller
        name={name}
        control={control}
        render={({ field }) => <input type="hidden"  {...field} />}
      />
    </div>
  );
};

export default CityAutocompleteInput;

