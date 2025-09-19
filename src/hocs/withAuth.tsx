import { ROUTES } from '@/routes/route';
import { useAppSelector } from '@/store';
import { FC } from 'react';
import { Navigate } from 'react-router-dom';

const withAuth = (Component) => {
  const ComponentWithAuth: FC = (props) => {
    const isAuthenticated = useAppSelector(
      (state) => !!state?.auth?.user?.token,
    );

    // if (!isAuthenticated) {
    //   return <Navigate to={ROUTES.allMail} />;
    // }

    return <Component {...props} />;
  };

  return ComponentWithAuth;
};

export default withAuth;
