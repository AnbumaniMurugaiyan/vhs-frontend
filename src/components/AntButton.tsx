import { TailwindTheme } from '@/config';
import { Button, ButtonProps, ConfigProvider } from 'antd';
import React from 'react';
interface AntButtonProps extends Omit<ButtonProps, 'color'> {
  color?: string;
}
const AntButton = React.forwardRef<HTMLButtonElement, AntButtonProps>(
  ({ color, children, ...props }, ref) => {
    return (
      <ConfigProvider
        theme={{
          token: {
            colorPrimary: color ?? TailwindTheme.colors.primary['DEFAULT'],
          },
        }}
      >
        <Button className={'text-[14px] h-[25px]'} ref={ref} {...props}>
          {children}
        </Button>
      </ConfigProvider>
    );
  },
);
export default AntButton;
