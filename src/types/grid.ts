export interface AgGridPayload {
  module: string;
  type: string;
  name: string;
  defaultTemplate: string;
  template: string;
}

export interface AgGridResponse {
  firstGridTemplateDetail: any;
  gridTemplates: GridListTemplate;
}

export interface TemplateDetail {
  id: string;
  name: string;
  module: string;
  defaultTemplate: string;
  template: string;
  type: string;
  createdUserId: string;
}

export interface ItemTemplate {
  id: string;
  module: string;
  name: string;
  type: string;
}

export interface GridListTemplate {
  data: ItemTemplate[];
}

export enum TemplateType {
  Global = 'global',
  Template = 'template',
}
