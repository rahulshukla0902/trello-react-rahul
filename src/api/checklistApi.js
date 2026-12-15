import axiosInstance from "./axiosInstance";

export const getChecklists = async (cardId) => {
  const response = await axiosInstance.get(`/cards/${cardId}/checklists`);

  return response.data;
};

export const createChecklist = async (cardId, name) => {
  const response = await axiosInstance.post(
    `/cards/${cardId}/checklists`,
    null,
    {
      params: { name },
    },
  );

  return response.data;
};

export const deleteChecklist = async (cardId, checklistId) => {
  const response = await axiosInstance.delete(
    `/cards/${cardId}/checklists/${checklistId}`,
  );

  return response.data;
};
