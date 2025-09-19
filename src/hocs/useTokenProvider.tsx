import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch } from '@/store';
const TokenProvider = ({ children }) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  useEffect(() => {
    const access_token = localStorage.getItem('access-token');
    if (access_token) {
      console.log('access-token', access_token);
    }
  }, [dispatch, navigate]);
  return <>{children}</>;
};

export default TokenProvider;
