import { IUserProfile } from "@/src/types/auth";

export type IUserInformation = IUserProfile;

export interface IDataItem {
  id: number;
  name: string;
}

export interface IInitialState {
  loading: boolean;
  userInformation: IUserInformation;
  data: unknown[];
}
