import {
  BaseRecord,
  GetListResponse,
  DataProvider,
  GetListParams,
} from "@refinedev/core";

export const dataProvider: DataProvider = {
  getList: async <TData extends BaseRecord = BaseRecord>({
    resource,
  }: GetListParams): Promise<GetListResponse<TData>> => {
    if (resource === "subjects") {
      return { data: [] as TData[], total: 0 };
    }
    return {
      data: [] as TData[],
      total: 0,
    };
  },
  getOne: async () => {
    throw new Error("This function is not presented in this data provider.");
  },
  create: async () => {
    throw new Error("This function is not presented in this data provider.");
  },
  update: async () => {
    throw new Error("This function is not presented in this data provider.");
  },
  deleteOne: async () => {
    throw new Error("This function is not presented in this data provider.");
  },

  getApiUrl: () => "",
};
