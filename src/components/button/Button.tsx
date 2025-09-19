import { LoadingOutlined } from '@ant-design/icons';
import cx from 'classnames';
import {
  ButtonHTMLAttributes,
  forwardRef,
  ForwardRefRenderFunction,
  MutableRefObject,
} from 'react';
import './button.scss';

enum ButtonType {
  Primary = 'primary',
  Primary1 = 'primary1',
  PrimaryLight = 'PrimaryLight',
  Outline = 'outline',
  OutlineDangerous = 'outline-dangerous',
  OutlineBlock = 'OutlineBlock',
  OutlineGray = 'OutlineGray',
  Gray = 'DarkGray',
  Orange = 'orange',
  Green = 'green',
  Blue = 'blue',
  BlueChart = 'BlueChart',
  UnderLineDangerous = 'UnderLineDangerous',
  Dangerous = 'dangerous',
  Select = 'select',
  Cancel = 'cancel',
  CancelOutline = 'CancelOutline',
  Yellow = 'yellow',
  Ghost = 'Ghost',
  Submit = 'Submit',
  Review = 'Review',
  Approve = 'Approve',
  Draft = 'Draft',
  CancelAction = 'CancelAction',
  Reassign = 'Reassign',
}

enum ButtonSize {
  Large = 'l',
  Medium = 'm',
  Small = 's',
  XSmall = 'xs',
  IconLarge = 'icl',
  IconMedium = 'icm',
  IconSmall = 'ics',
  IconSmallAction = 'icsA',
  IconSmall2Action = 'icsA2',
}

interface Props extends ButtonHTMLAttributes<any> {
  buttonType?: (typeof ButtonType)[keyof typeof ButtonType];
  buttonSize?: (typeof ButtonSize)[keyof typeof ButtonSize];
  size?: (typeof ButtonSize)[keyof typeof ButtonSize];
  innerRef?: MutableRefObject<HTMLButtonElement>;
  renderPrefix?: any;
  renderSuffix?: any;
  classPrefix?: string;
  inModal?: boolean;
  classSuffix?: string;
  disabledCss?: boolean;
  loading?: boolean;
}

const Button: ForwardRefRenderFunction<HTMLButtonElement, Props> = (
  props,
  ref,
) => {
  const {
    buttonType = ButtonType.Primary,
    size,
    buttonSize = size || ButtonSize.Medium,
    children,
    className,
    innerRef,
    renderPrefix,
    renderSuffix,
    classPrefix,
    classSuffix,
    disabledCss,
    disabled,
    inModal,
    loading,
    ...other
  } = props;

  return (
    <button
      type="button"
      ref={innerRef || ref}
      className={cx(
        'button',
        {
          cancel: buttonType === ButtonType.Cancel,
          select: buttonType === ButtonType.Select,
          primary: buttonType === ButtonType.Primary,
          primary1: buttonType === ButtonType.Primary1,
          'cancel-outline': buttonType === ButtonType.CancelOutline,
          orange: buttonType === ButtonType.Orange,
          gray: buttonType === ButtonType.Gray,
          green: buttonType === ButtonType.Green,
          blueChart: buttonType === ButtonType.BlueChart,
          blue: buttonType === ButtonType.Blue,
          yellow: buttonType === ButtonType.Yellow,
          dangerous: buttonType === ButtonType.Dangerous,
          outline: buttonType === ButtonType.Outline,
          outlineBlock: buttonType === ButtonType.OutlineBlock,
          'outline-gray': buttonType === ButtonType.OutlineGray,
          'underline-dangerous': buttonType === ButtonType.UnderLineDangerous,
          'outline-dangerous': buttonType === ButtonType.OutlineDangerous,
          'primary-light': buttonType === ButtonType.PrimaryLight,
          disabled: disabledCss,
          modalSaveButton: inModal,
          medium: buttonSize === ButtonSize.Medium,
          large: buttonSize === ButtonSize.Large,
          small: buttonSize === ButtonSize.Small,
          'x-small': buttonSize === ButtonSize.XSmall,
          iconMedium: buttonSize === ButtonSize.IconMedium,
          iconLarge: buttonSize === ButtonSize.IconLarge,
          iconSmall: buttonSize === ButtonSize.IconSmall,
          iconSmallAction: buttonSize === ButtonSize.IconSmallAction,
          iconSmall2Action: buttonSize === ButtonSize.IconSmall2Action,
          btnGhost: buttonType === ButtonType.Ghost,
          btnSubmit: buttonType === ButtonType.Submit,
          btnReview: buttonType === ButtonType.Review,
          btnApprove: buttonType === ButtonType.Approve,
          btnDraft: buttonType === ButtonType.Draft,
          btnCancel: buttonType === ButtonType.CancelAction,
          btnReassign: buttonType === ButtonType.Reassign,
        },
        className,
      )}
      disabled={disabled || loading}
      {...other}
    >
      {renderPrefix && <span className={classPrefix}>{renderPrefix}</span>}
      {loading ? <LoadingOutlined /> : children}
      {renderSuffix && <span className={classSuffix}>{renderSuffix}</span>}
    </button>
  );
};
export default forwardRef<HTMLButtonElement, Props>(Button);
