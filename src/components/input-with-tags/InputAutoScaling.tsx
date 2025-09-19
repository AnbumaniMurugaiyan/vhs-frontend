import cx from 'classnames';
import { FC, MutableRefObject, useEffect, useRef, useState } from 'react';
import { MENTION_EMAIL, validateEmail } from 'constants/common.const';
import Menu from 'antd/lib/menu';
import styles from './input-with-tags.module.scss';
import { icBlackSingleClose, icWhiteSingleClose } from '@/assets/images';
import { uniqueId } from 'lodash';
import {
  accessibleOnClick,
  accessibleOnDoubleClick,
} from '@/helpers/accesibleOnClick.helper';

interface Props {
  autoFocus?: boolean;
  isTag?: boolean;
  disabled?: boolean;
  value?: string;
  onChange?: (e: any) => void;
  onKeyDown?: (e: any) => void;
  onDoubleClick?: (e: any) => void;
  onDeleteTag?: (e: any) => void;
  placeholder?: string;
  maxLength?: number;
  inputClassName?: string;
  preventRef?: MutableRefObject<boolean>;
}

const InputAutoScaling: FC<Props> = ({
  autoFocus,
  onChange,
  onKeyDown,
  onDoubleClick,
  onDeleteTag,
  value,
  isTag,
  disabled,
  placeholder,
  maxLength,
  inputClassName,
  preventRef,
}) => {
  const [width, setWidth] = useState(0);
  const spanRef = useRef(null);
  const inputRef = useRef(null);
  const [visible, setVisible] = useState<boolean>(false);
  useEffect(() => {
    setWidth(spanRef?.current?.offsetWidth);
  }, [value]);

  const onChangeValue = (e) => {
    if (String(e.target.value)?.length < maxLength) {
      onChange(e);
    }
  };
  useEffect(() => {
    if (autoFocus) {
      inputRef?.current?.focus();
      inputRef?.current?.select();
    }
  }, [autoFocus]);

  useEffect(() => {
    if (value[0] === '@') {
      setVisible(true);
    }
  }, [value]);

  if (isTag) {
    return (
      <span
        className={cx(styles.customTag, {
          [styles.emailInvalid]:
            !validateEmail(value) &&
            !MENTION_EMAIL.map((item) => item.id).includes(value),
        })}
        {...accessibleOnDoubleClick(() => onDoubleClick)}
      >
        {value}{' '}
        <div {...accessibleOnClick(onDeleteTag)}>
          <img
            src={
              validateEmail(value) ||
              MENTION_EMAIL.map((item) => item.id).includes(value)
                ? icBlackSingleClose
                : icWhiteSingleClose
            }
            alt="ic-close-modal"
            className={styles.deleteBtn}
          />
        </div>
      </span>
    );
  }

  const menuOptions = () => (
    <Menu className={styles.dropdownWrapper}>
      {MENTION_EMAIL.filter((item) =>
        item.id.toLocaleLowerCase().includes(value.toLocaleLowerCase().trim()),
      ).map((item) => (
        <Menu.Item
          key={uniqueId()}
          className={styles.dropdown_item_custom}
          onClick={() => {
            preventRef.current = true;
            onKeyDown({ value: item.id, key: 'Dropdown' });
            setVisible(false);
            inputRef?.current?.focus();
          }}
        >
          {item.display}
        </Menu.Item>
      ))}
    </Menu>
  );

  return (
    <span className={styles.wrapAutoScalingInput}>
      <span id="hide" ref={spanRef}>
        {value}
      </span>
      <input
        type="text"
        style={{ width: width + 10, minWidth: placeholder ? 120 : 'none' }}
        value={value}
        ref={inputRef}
        onKeyDown={onKeyDown}
        onChange={onChangeValue}
        disabled={disabled}
        maxLength={250}
        placeholder={placeholder || ''}
        className={cx(inputClassName, 'h-5', { [styles.disable]: disabled })}
      />
      {value[0] === '@' && autoFocus && visible && (
        <div className={styles.menu}>{menuOptions()}</div>
      )}
    </span>
  );
};

export default InputAutoScaling;
