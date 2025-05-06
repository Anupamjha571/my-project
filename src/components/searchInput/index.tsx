import Image from 'next/image';

import { debounce } from '@/utils/urlHelper';

import SearchSvg from '../../../public/search.svg';

const SearchInput = ({
  placeholder,
  handleOnChange,
  value,
  inputClass,
  className,
  SearchIcon,
}: {
  placeholder: string;
  className?: string;
  inputClass?: string;
  SearchIcon?: any;
  handleOnChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  value?: string | string[];
}) => {
  return (
    <>
      {value ? (
        <label
          className={`flex h-full cursor-pointer gap-3 rounded bg-white-100 p-3 ${
            className || ''
          }`}
        >
          <Image src={SearchIcon || SearchSvg} alt="SearchSvg" />
          <input
            type="text"
            placeholder={placeholder}
            className={`w-full bg-white-100 text-sm font-normal text-gray-0 outline-none placeholder:text-gray-0 ${
              inputClass || ''
            }`}
            value={value}
            onChange={handleOnChange}
          />
        </label>
      ) : (
        <label
          className={`flex h-full cursor-pointer gap-3 rounded bg-white-100 p-3 ${
            className || ''
          }`}
        >
          <Image src={SearchIcon || SearchSvg} alt="SearchSvg" />
          <input
            type="text"
            placeholder={placeholder}
            className={`w-full bg-white-100 text-sm font-normal text-gray-0 outline-none placeholder:text-gray-0 ${
              inputClass || ''
            }`}
            onChange={debounce(handleOnChange)}
          />
        </label>
      )}
    </>
  );
};

export default SearchInput;
