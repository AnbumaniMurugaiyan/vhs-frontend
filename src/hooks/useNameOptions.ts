import { useQuery } from '@tanstack/react-query';
import { requestWithJwt } from '@/api/request';

export type DropdownType =
  | 'from-port-dropdown'
  | 'to-port-dropdown'
  | 'vessel-dropdown';

export const useNameOptions = (
  dropdownType: DropdownType,
  isAuthenticated: boolean,
) => {
  return useQuery({
    queryKey: [dropdownType],
    queryFn: async () => {
      const response: any = await requestWithJwt.get(
        `/auth/api/${dropdownType}/`,
      );
      if (dropdownType === 'vessel-dropdown') {
        return (
          response?.map((item: any) => ({
            label: item.vessel_name,
            value: item.vessel_code,
          })) || []
        );
      } else {
        return (
          response?.map((item: any) => ({
            label: `${item.port_code} - ${item.port_name}`,
            value: item.port_code,
          })) || []
        );
      }
    },
    enabled: isAuthenticated,
    staleTime: 5 * 60 * 1000, // Optional: cache for 5 minutes
  });
};
