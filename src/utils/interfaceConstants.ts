import type { ActionMeta, MultiValue } from 'react-select';

export interface ResType {
  type: string;
  url: string;
  redirect: boolean;
  body: any;
  headers: any;
  ok: boolean;
  status: number;
  statusText: string;
}
export interface SearchedId {
  value?: string;
  label?: string;
}

export interface RetailTableData {
  id: string;
  payerId: string;
  paymentDate: number;
  creationDate: number;
  receiverName: string;
  utrNumber: null;
  amount: number;
  preferredPaymentDuration: number;
  status: string;
  actualPaymentDate: number;
  invoiceNumber: string;
  transactionRefId: string;
  comment: string;
}

export interface LoginApiRes {
  payload: string;
  timeStamps: number;
}

export interface UploadFilesType {
  docType: string;
  fileLabel: string;
  form: { required: string };
  id: string;
  name: string;
  placeholder: string;
  type: string;
}

export interface DeleteFileType {
  documentType: string;
  id: string | number;
}

export interface DeleteApiRes {
  error: any;
  payload: boolean;
  timestamp: number;
}

export type SelectChangeHandler = (
  selectedOptions: MultiValue<any>,
  actionMeta: ActionMeta<any>
) => void;
