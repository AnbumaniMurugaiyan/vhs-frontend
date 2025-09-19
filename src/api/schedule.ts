import { requestWithJwt } from './request';

export const schedulePortList = async (port) => {
  try {
    const response: any = await requestWithJwt.get(`/auth/api/${port}/`);
    return (
      response?.map((item) => ({
        label: `${item.port_code} - ${item.port_name}`, // Concatenate name and code for uniqueness
        value: item?.port_code,
      })) || []
    );
  } catch (error) {
    console.error('Error fetching port list:', error);
    throw error;
  }
};
