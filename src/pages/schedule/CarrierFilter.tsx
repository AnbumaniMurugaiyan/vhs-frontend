import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useMediaQuery } from 'react-responsive';
import { CarrierCheckboxGroup } from '../Common';
import { toastError } from '@/helpers/notification.helper';

const CarrierFilter = ({
  originalScheduleList,
  setSelectedScheduleList,
  setDisableSendButton,
}) => {
  const [selectedCarriers, setSelectedCarriers] = useState([]);
  const [allCarriers, setAllCarriers] = useState([]);
  const [filteredCarriers, setFilteredCarriers] = useState([]);
  const { control, setValue, watch } = useForm({
    defaultValues: {
      carriers: [],
      transitTime: [0, 60],
      searchQuery: '',
      carrierSearchQuery: '',
    },
  });

  // Extract unique carriers from the original data
  useEffect(() => {
    const extractedCarriers = Array.from(
      new Set(originalScheduleList?.map((item) => item.Operator_Code)),
    );
    setAllCarriers(extractedCarriers);
    setFilteredCarriers(extractedCarriers);
    setSelectedCarriers(extractedCarriers); // Preselect carriers from original data
    setValue('carriers', extractedCarriers); // Set pre-selected values in form
    onSubmit({
      carriers: extractedCarriers,
      transitTime: [0, 60],
      searchQuery: '',
    }); // Auto-trigger on load
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [originalScheduleList, setValue]);

  const isMobile = useMediaQuery({ query: '(max-width: 768px)' });

  // Handle filter logic
  const onSubmit = (data) => {
    const { carriers } = data;

    // Step 1: Filter by Carriers
    const filteredByCarriers = originalScheduleList.filter((item) =>
      carriers.includes(item.Operator_Code),
    );

    setSelectedScheduleList(filteredByCarriers);
  };

  const filters = useMemo(() => watch(), [watch]);

  useEffect(() => {
    const filterSchedules = () => {
      const { carriers, transitTime } = filters;

      const filteredByCarriers = carriers?.length
        ? originalScheduleList.filter((item) =>
            carriers?.includes(item.Operator_Code),
          )
        : originalScheduleList;

      const filteredByTransitTime = filteredByCarriers?.filter(
        (item) =>
          item.Total_Transit_Days >= transitTime[0] &&
          item.Total_Transit_Days <= transitTime[1],
      );

      setSelectedScheduleList(filteredByTransitTime);
    };

    filterSchedules();
  }, [isMobile, originalScheduleList, filters, setSelectedScheduleList]);

  useEffect(() => {
    setSelectedScheduleList(originalScheduleList);
  }, [originalScheduleList, setSelectedScheduleList]);

  // Handle Carrier Selection Change & Auto-Trigger Search
  const handleCarrierChange = (e, carrier) => {
    const newValues = e?.target?.checked
      ? [...selectedCarriers, carrier]
      : selectedCarriers?.filter((c) => c !== carrier);
    setSelectedCarriers(newValues);
    setValue('carriers', newValues, { shouldValidate: true });

    // Auto-trigger search when a checkbox is clicked
    onSubmit({
      carriers: newValues,
      transitTime: filters.transitTime,
      searchQuery: filters.searchQuery,
    });
    if (newValues?.length === 0) {
      setDisableSendButton(true);
      toastError('Select atleast one carrier');
    } else {
      setDisableSendButton(false);
    }
  };

  const renderFilterContent = () => (
    <form>
      {/* Filter Sections */}
      {allCarriers?.length > 0 ? (
        <>
          <div className="flex mt-3 justify-start items-start">
            <div className="text-[11px] font-medium">Select Carriers</div>
          </div>
          {/* Checkboxes for Carriers */}
          <CarrierCheckboxGroup
            control={control}
            filteredCarriers={filteredCarriers}
            selectedCarriers={selectedCarriers}
            handleCarrierChange={handleCarrierChange}
          />
        </>
      ) : (
        <div className="text-center text-[10px]">No Carriers found</div>
      )}
    </form>
  );

  return <>{renderFilterContent()}</>;
};

export default CarrierFilter;
