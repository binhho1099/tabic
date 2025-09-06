import { client1 } from '@/lib/axios';

// getList: async (params?: Record<string, any>): Promise<User[]> => {
//   const { data } = await client1.get<{ data: User[] }>("/users", { params });
//   return data.data;
// },

// create: async (params: Omit<User, "id">): Promise<User> => {
//   const { data } = await client1.post<User>("/users", params);
//   return data;
// },

const UserApi = {
  getList: async (params) => {
    const { data } = await client1.get('/users', { params });
    return data?.data;
  },

  getDetail: async (id) => {
    const { data } = await client1.get(`/users/${id}`);
    return data?.data;
  },

  create: async (params) => {
    const { data } = await client1.post('/users', params);
    return data;
  },

  update: async (id, params) => {
    const { data } = await client1.put(`/users/${id}`, params);
    return data;
  },

  delete: async (id) => {
    const { data } = await client1.delete(`/users/${id}`);
    return data;
  },
};

export default UserApi;
