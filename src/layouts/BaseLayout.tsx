import { TailwindTheme } from '@/config';
import Cookie from '@/layouts/Cookie';
import { App, ConfigProvider, Layout } from 'antd';
import cx from 'classnames';
import { Outlet } from 'react-router-dom';
import AppHeader from './Header';
import styles from './layout.module.scss';

const { Content } = Layout;

interface BaseLayoutProps {
  withAuth?: (Component: React.ComponentType) => React.ComponentType;
}

const BaseLayout: React.FC<BaseLayoutProps> = ({ withAuth }) => {
  const LayoutComponent = withAuth ? withAuth(() => <Outlet />) : Outlet;

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: TailwindTheme.colors.primary['DEFAULT'],
        },
      }}
    >
      <App>
        <Layout style={{ minHeight: '100vh' }}>
          <AppHeader />
          <Content className="bg-gray-100">
            <div className={cx(styles.layout, 'flex')}>
              <div className="w-full">
                <LayoutComponent />
                <Cookie />
              </div>
            </div>
          </Content>
        </Layout>
      </App>
    </ConfigProvider>
  );
};

export default BaseLayout;
