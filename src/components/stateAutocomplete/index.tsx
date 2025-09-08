import { Autocomplete, useLoadScript } from '@react-google-maps/api';
import React, { useRef, useState } from 'react';
import { Controller } from 'react-hook-form';

const libraries = ['places'];

const StateAutocompleteInput = ({
  control,
  setValue,
  id,
  disable,

}) => {
  const [selectedStates, setSelectedStates] = useState([]);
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
        component.types.includes('administrative_area_level_1')
      );
      if (stateComponent) {
        const newState = stateComponent.long_name;
        if (!selectedStates.includes(newState)) {
          const updatedStates = [...selectedStates, newState];
          setSelectedStates(updatedStates);
          setValue(id, updatedStates);
        }
        setInputValue('');
      }
    }
  };

  const handleRemoveState = (state) => {
    const updatedStates = selectedStates.filter((s) => s !== state);
    setSelectedStates(updatedStates);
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
          {selectedStates.map((state, index) => (
            <span
              key={index}
              className="text-white flex items-center whitespace-nowrap rounded-sm bg-white-200 px-3 py-1 text-xs"
            >
              {state}
              <button
                type="button"
                className="ml-2 text-xs focus:outline-none"
                disabled={disable}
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
              types: ['(regions)'],
              componentRestrictions: { country: 'IN' },
            }}
          >
            <input
              type="text"
              placeholder={selectedStates?.length > 0 && ''}
              className="min-w-full border-none px-2 py-1 outline-none"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              disabled={disable}
            />
          </Autocomplete>
        </div>
      ) : (
        <p className="text-xxs text-blue-400">Loading...</p>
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

export default StateAutocompleteInput;
