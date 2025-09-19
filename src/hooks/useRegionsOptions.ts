import { useQuery } from '@tanstack/react-query';
import { requestWithJwt } from '@/api/request';

export const useRegionsOptions = () => {
  return useQuery({
    queryKey: ['origin-regions'],
    queryFn: async () => {
      const response: any = await requestWithJwt.get(`/auth/origin-regions/`);
      return (
        response?.origin_regions?.map((item: string) => ({
          label: item,
          value: item,
        })) || []
      );
    },
    staleTime: 5 * 60 * 1000, // Optional: data is considered fresh for 5 minutes
  });
};
