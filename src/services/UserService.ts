import axios from 'axios';

export type User = {
  id: number;
  name: string;
  username?: string;
  email?: string;
  phone?: string;
  website?: string;
  company?: { name?: string };
  address?: { street?: string; suite?: string; city?: string; zipcode?: string };
};

const BASE_URL = 'https://jsonplaceholder.typicode.com/users';

export const getUsers = () => axios.get<User[]>(BASE_URL);
export const getUser = (id: number) => axios.get<User>(`${BASE_URL}/${id}`);
