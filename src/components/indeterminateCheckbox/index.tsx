import React from 'react';

const IndeterminateCheckbox = React.forwardRef(
  ({ indeterminate, ...rest }, ref) => {
    return (
      <>
        <input
          type="checkbox"
          {...rest}
          className="cursor-pointer"
          name="fieldName"
        />
      </>
    );
  }
);

export default IndeterminateCheckbox;
