import { PrlInput } from '@/components/form-fields';

const VHSInput = ({ label }: { label: string }) => {
  return (
    <div className="form-group">
      <PrlInput size="small" label={label} style={{ width: '100%' }} />
    </div>
  );
};

export default VHSInput;
