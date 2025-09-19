import useEffectOnce from '@/hocs/useEffectOnce';
import { ReactNode, useCallback, useEffect, useRef } from 'react';

interface Props {
  onClick: () => void;
  disabled?: boolean;
  children?: ReactNode;
}

const InvisibleBackdrop = ({ disabled, onClick, children }: Props) => {
  const ref = useRef(null);

  const handleClickOutside = useCallback(
    (e: MouseEvent) => {
      if (ref && !ref.current?.contains(e?.target as any)) {
        if (onClick) {
          onClick();
        }
      }
    },
    [onClick],
  );

  useEffect(() => {
    if (!disabled) {
      window.addEventListener('mousedown', handleClickOutside);
    } else {
      window.removeEventListener('mousedown', handleClickOutside);
    }

    return () => window.removeEventListener('mousedown', handleClickOutside);
  }, [disabled, handleClickOutside]);

  useEffectOnce(() => {
    if (!disabled) {
      window.addEventListener('mousedown', handleClickOutside);
    }
  });

  return (
    <div className="" ref={ref}>
      {children}
    </div>
  );
};

export default InvisibleBackdrop;
