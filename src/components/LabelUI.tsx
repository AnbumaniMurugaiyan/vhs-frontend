import { icRequiredAsterisk, icTooltip } from '@/assets/images';
import Tooltip from 'antd/lib/tooltip';
import cx from 'classnames';
import { FC, HtmlHTMLAttributes, ReactElement } from 'react';

interface LabelUIProps {
  label: string | ReactElement;
  isRequired?: boolean;
  labelTooltipText?: string;
}

const LabelUI: FC<LabelUIProps & HtmlHTMLAttributes<HTMLDivElement>> = ({
  className,
  label,
  isRequired,
  labelTooltipText,
  ...other
}) => (
  <div className={cx(className)} {...other}>
    <div className="flex items-start">
      <div className="text-[14px]">{label}</div>
      {isRequired && (
        <img className="h-2 w-2 mt-1" src={icRequiredAsterisk} alt="required" />
      )}
      {labelTooltipText && (
        <Tooltip
          placement="topLeft"
          title={labelTooltipText}
          style={{ maxWidth: '284px', fontSize: '11px' }} // Replace overlayStyle
          className="inputTooltip"
        >
          <img src={icTooltip} alt="tooltip icon" />
        </Tooltip>
      )}
    </div>
  </div>
);

export default LabelUI;
