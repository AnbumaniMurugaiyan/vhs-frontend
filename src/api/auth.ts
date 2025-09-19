import { SignInPayload, SignUpPayload } from '@/types/auth';
import { requestWithoutJwt } from './request';

const authAPI = {
  signIn: (data: Omit<SignInPayload, 'rememberMe'>) =>
    requestWithoutJwt.post('auth/login/', {
      ...data,
      password: data.password,
    }),

  signUp: (data: Omit<SignUpPayload, 'rememberMe'>) =>
    requestWithoutJwt.post('auth/register/', {
      ...data,
      password: data.password,
    }),
};

export default authAPI;
