import { Spin } from 'antd';
import React, { ButtonHTMLAttributes, FC } from 'react';

type PrlButtonProps = {
  className?: string;
  translate?: string;
  sizeClass?: string;
  fontSize?: string;
  loading?: boolean;
  disabled?: boolean;
  type?: ButtonHTMLAttributes<HTMLButtonElement>['type'];
  onClick?: () => void;
  children?: React.ReactNode;
};

const PrlButton: FC<PrlButtonProps> = ({
  className = 'bg-[#3B9FF3] text-white disabled:cursor-not-allowed hover:bg-[#3572c8]',
  translate = '',
  sizeClass = 'h-6 px-1 m-w-20',
  fontSize = 'text-sm font-semibold',
  disabled = false,
  children,
  type,
  loading,
  onClick = () => {},
}) => {
  const CLASSES = `relative inline-flex items-center justify-center rounded transition-colors ${fontSize} ${sizeClass} ${translate} ${className} `;

  return (
    <button
      disabled={disabled || loading}
      className={`${CLASSES}`}
      onClick={onClick}
      type={type}
    >
      {children || `Button`}
      {loading && <Spin size="small" />}
    </button>
  );
};

export default PrlButton;
