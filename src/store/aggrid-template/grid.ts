import { requestWithJwt } from '@/api/request';
import { AgGridPayload, AgGridResponse, TemplateDetail } from '@/types/grid';

const endpoint = {
  agGridTemplate: '/data-grid-template',
};
export const agGridAPI = {
  getListTemplateByModule: (params: {
    content: string;
  }): Promise<AgGridResponse> =>
    requestWithJwt.get(`${endpoint.agGridTemplate}`, {
      params,
    }),
  getDetailTemplate: (id: string): Promise<TemplateDetail> =>
    requestWithJwt.get(`${endpoint.agGridTemplate}/${id}`),
  createTemplate: (data: AgGridPayload): Promise<{ message: string }> =>
    requestWithJwt.post(`${endpoint.agGridTemplate}`, data),
  updateTemplate: (params: {
    id: string;
    data: AgGridPayload;
  }): Promise<{ message: string }> =>
    requestWithJwt.put(`${endpoint.agGridTemplate}/${params.id}`, params.data),
  deleteTemplate: (ids): Promise<{ message: string }> =>
    requestWithJwt.post(`${endpoint.agGridTemplate}/delete`, {
      listId: ids,
    }),
};
