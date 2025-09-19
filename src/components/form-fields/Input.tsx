import { TOOLTIP_COLOR } from '@/constants/common.const';
import { Input, InputProps, InputRef, Tooltip } from 'antd';
import cn from 'classnames';
import { forwardRef, useId, useMemo } from 'react';
import InfoBlueSVG from '../svgs/InfoBlueSVG';

type PrlInputProps = InputProps & {
  label?: string;
  error?: any;
  maxLength?: number;
  cssClassWrapper?: string;
  isHasIcon?: boolean;
  titleTooltip?: string;
  hidetooltip?: boolean;
  errorClassName?: string;
  labelClassName?: string;
};

const PrlInput = forwardRef<InputRef, PrlInputProps>(
  (
    {
      label,
      required,
      className,
      error,
      maxLength,
      value,
      cssClassWrapper,
      isHasIcon = false,
      titleTooltip,
      hidetooltip,
      errorClassName,
      labelClassName = 'text-xs',
      ...inputProps
    },
    ref,
  ) => {
    const formFieldId = useId();
    const countCharacter = useMemo(() => {
      if (maxLength) {
        return (
          <div className="text-right text-grey text-[9px] tracking-[0.4px]">
            {value?.toString()?.length ?? 0} of {maxLength} characters
          </div>
        );
      }
    }, [maxLength, value]);

    return (
      <Tooltip
        placement="topLeft"
        title={hidetooltip ? null : (value as string)}
        color={TOOLTIP_COLOR}
        arrow={true}
        styles={{
          root: {
            maxWidth: '450px',
          },
          body: {
            overflow: 'auto',
            maxHeight: '300px',
          },
        }}
      >
        <div className={cn('prl-input', cssClassWrapper)}>
          <div className="flex gap-1 relative">
            <label htmlFor={formFieldId}>
              <span className={`${labelClassName}`}>{label}</span>
            </label>
            {!!error && (
              <div
                className={`absolute text-[10px] right-0 top-1 text-red-400 ${errorClassName}`}
              >
                <span>{error.message}</span>
              </div>
            )}
            {isHasIcon && (
              <Tooltip title={titleTooltip} placement="top">
                <div className="self-center flex items-center">
                  <InfoBlueSVG />
                </div>
              </Tooltip>
            )}
          </div>

          <Input
            autoComplete={'off'}
            status={error ? 'error' : undefined}
            ref={ref}
            id={formFieldId}
            value={value}
            className={cn('overflow-ellipsis', className, { error: !!error })}
            maxLength={maxLength}
            {...inputProps}
          />

          {countCharacter}
        </div>
      </Tooltip>
    );
  },
);

export default PrlInput;
