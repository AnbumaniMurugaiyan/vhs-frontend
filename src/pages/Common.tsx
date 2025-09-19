import { Checkbox } from 'antd';
import { Controller } from 'react-hook-form';

export const CarrierCheckboxGroup = ({
  control,
  filteredCarriers,
  selectedCarriers,
  handleCarrierChange,
  gridCols = false,
}) => {
  return (
    <Controller
      name="carriers"
      control={control}
      render={() => (
        <div
          className={`${gridCols ? 'grid grid-cols-2 gap-2' : 'flex flex-wrap gap-3'}  text-[10px]`}
        >
          {filteredCarriers?.map((carrier) => (
            <Checkbox
              key={carrier}
              checked={selectedCarriers?.includes(carrier)}
              onChange={(e) => handleCarrierChange(e, carrier)}
            >
              {carrier}
            </Checkbox>
          ))}
        </div>
      )}
    />
  );
};

export const DisplayErrorMsg = (error: any) => {
  return <div className="text-red-500 text-[10px]">{error}</div>;
};
