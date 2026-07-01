import api from './api';

export const getEmployees = async () => {
  const response = await api.get('/employee');
  return response.data;
};

export const deleteEmployee = async (
  id: string,
) => {
  await api.delete(`/employee/${id}`);
};