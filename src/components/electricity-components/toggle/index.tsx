import type { ToggleButtonProps } from '@/utils/interfaceConstants';

const ToggleButton: React.FC<ToggleButtonProps> = ({
  mainClass,
  knobClass,
  value,
  setValue,
}) => {
  return (
    <div className="flex flex-col gap-3">
      <div
        className={`relative flex h-10 w-full items-center justify-between rounded-lg bg-gray-200 p-1 px-2 text-sm font-semibold transition duration-300 ${mainClass}`}
      >
        {/* Hidden Input for useForm */}
        <input
          type="hidden"
          id={'toggle'}
          value={value ? 'Invoices' : 'Repayments'}
        />

        <span
          onClick={() => setValue('Repayments')}
          className={`absolute left-3 z-50 cursor-pointer px-2 py-3 text-xs font-medium transition-all duration-300 ${
            value ? 'text-black-c1' : 'text-blue-c1'
          }`}
        >
          Repayments
        </span>

        <span
          onClick={() => setValue('Invoices')}
          className={`absolute right-11 z-50 cursor-pointer px-2 py-3 text-xs font-medium transition-all duration-300 ${
            value ? 'text-blue-c1' : 'text-black-c1'
          }`}
        >
          Invoices
        </span>

        {/* Toggle Knob */}
        <div
          className={`absolute top-1 h-8 w-[108px] rounded-md bg-white-0 shadow-md transition-all duration-300 ${
            value === 'Invoices' ? 'left-[66%]' : 'left-1'
          } ${knobClass}`}
        ></div>
      </div>
    </div>
  );
};

export default ToggleButton;
