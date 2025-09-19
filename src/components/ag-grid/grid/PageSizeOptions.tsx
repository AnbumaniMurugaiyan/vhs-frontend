import { Select } from 'antd';
// Note: Keeping antd Select here intentionally as PrlSelect attaches to forms and styles.
import React, { memo, useRef } from 'react';
interface PageSizeOptionsProps {
  defaultPageSize?: number;
  onChangePageSizeOptions?: (value: number) => void;
  moduleTemplate?: string;
  noUseClassName?: boolean;
}
const pageSizeOptions = [
  { value: 5, label: '5/Page' },
  { value: 10, label: '10/Page' },
  { value: 20, label: '20/Page' },
  { value: 35, label: '35/Page' },
  { value: 50, label: '50/Page' },
  { value: 100, label: '100/Page' },
];
const PageSizeOptions: React.FC<PageSizeOptionsProps> = memo(
  ({ onChangePageSizeOptions, defaultPageSize, moduleTemplate }) => {
    const selectRef = useRef<any>();

    return (
      <Select
        className={'wrapper-selector-small-grid h-5 mb-1.5 text-sx'}
        getPopupContainer={() =>
          document.getElementById(`agGridTableTheme${moduleTemplate}`)
        }
        defaultValue={defaultPageSize ?? 20}
        ref={selectRef}
        onChange={(value) => {
          onChangePageSizeOptions(Number(value));
          selectRef?.current?.blur(); // Use optional chaining for concise expression
        }}
        options={pageSizeOptions}
      />
    );
  },
);
export default PageSizeOptions;
