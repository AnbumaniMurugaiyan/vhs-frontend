import { Status } from '@/constants/common.const';
import { CaretDownOutlined } from '@ant-design/icons';
import { RefSelectProps, Select, SelectProps } from 'antd';
import cn from 'classnames';
import { forwardRef, useCallback, useId } from 'react';
import { FieldError, FieldErrorsImpl, Merge } from 'react-hook-form';

const filterOption = (
  input: string,
  option: { label: any; value: any; status: Status; isDisplay: boolean },
) => {
  const sourceText = (option?.label?.props?.children ?? '').toLowerCase();
  const inputText = input.toLowerCase();
  return sourceText.includes(inputText);
};

type PrlSelectProps = SelectProps & {
  label?: string;
  required?: boolean;
  error?: FieldError | Merge<FieldError, FieldErrorsImpl<any>>;
  errorClassName?: string;
  labelClassName?: string;
  cssClassWrapper?: string; // Added wrapper class for customization
  width?: string;
  disabled?: boolean;
};

const PrlSelect = forwardRef<RefSelectProps, PrlSelectProps>(
  (
    {
      width,
      label,
      required,
      disabled,
      className,
      error,
      bordered = true,
      options,
      errorClassName,
      labelClassName,
      placeholder,
      cssClassWrapper, // Added cssClassWrapper,
      name,
      value,
      defaultValue,
      onBlur,
      onChange,
    },
    ref,
  ) => {
    const formFieldId = useId();

    const optionRender = useCallback((option) => {
      const status = option?.status;
      const activeRef = <span>{option?.label}</span>;
      const inactiveRef = <span className="text-danger">{option?.label}</span>;
      return status === Status.INACTIVE ? inactiveRef : activeRef;
    }, []);

    return (
      <div className={cn('prl-select', cssClassWrapper)}>
        {' '}
        {/* Apply cssClassWrapper here */}
        <div className="flex gap-1 relative">
          <label htmlFor={formFieldId}>
            <span className={`text-[13px] ${labelClassName}`}>{label}</span>
          </label>
          {!!error && (
            <div
              className={`absolute text-[10px] top-1.5 right-0 text-red-400 ${errorClassName}`}
            >
              <span>{error.message}</span>
            </div>
          )}
        </div>
        <Select
          variant={bordered ? 'outlined' : 'borderless'} // Correct variant handling
          size="middle"
          status={error ? 'error' : undefined}
          ref={ref}
          id={formFieldId}
          showSearch
          filterOption={filterOption}
          options={options?.map((option, index) => ({
            ...option,
            label: optionRender(option),
            key: index,
          }))}
          suffixIcon={
            <CaretDownOutlined className="text-[10px] text-grey-600" />
          } // Adding the suffix icon here
          className={cn(
            'h-7 text-[10px]', // Adjust text size for better readability
            className,
            { error: !!error },
            width ? `w-[${width}]` : 'w-[250px]', // Adjust width dynamically
          )}
          placeholder={`${placeholder || 'Please Select'}`}
          name={name}
          value={value === '' ? <></> : value}
          defaultValue={defaultValue}
          onChange={onChange}
          onBlur={onBlur}
          disabled={disabled}
        />
      </div>
    );
  },
);

export default PrlSelect;
