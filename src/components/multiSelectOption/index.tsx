import { components } from 'react-select';

const Option = (props: any) => {
  return (
    <div>
      <components.Option {...props}>
        <label className="pl-2 text-sm">{props.label}</label>
      </components.Option>
    </div>
  );
};

export default Option;
