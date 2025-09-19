import { LoadingOutlined } from '@ant-design/icons';
import { ConfigProvider, Spin } from 'antd';
import React, { PropsWithChildren } from 'react';

const ScreenLoadingComponent: React.FC<
  PropsWithChildren<{ isLoading: boolean }>
> = ({ children, isLoading = false }) => (
  <ConfigProvider
    theme={{
      components: {
        Spin: {
          contentHeight: 1000,
        },
      },
    }}
  >
    <Spin
      tip={
        <div className="pl-8 pt-8">{'Fetching schedules, please wait...'}</div>
      }
      spinning={isLoading}
      indicator={
        <LoadingOutlined style={{ fontSize: 48, color: '#1890ff' }} spin />
      }
    >
      {children}
    </Spin>
  </ConfigProvider>
);

const PrlLoading = React.memo(ScreenLoadingComponent);

export default PrlLoading;
