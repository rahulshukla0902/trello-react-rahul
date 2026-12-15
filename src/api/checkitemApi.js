import axiosInstance from "./axiosInstance";

export const createCheckitem = async (checklistId, name) => {
  const response = await axiosInstance.post(
    `/checklists/${checklistId}/checkItems`,
    null,
    {
      params: { name },
    },
  );

  return response.data;
};

export const deleteCheckitem = async (checklistId, checkitemId) => {
  const response = await axiosInstance.delete(
    `/checklists/${checklistId}/checkItems/${checkitemId}`,
  );

  return response.data;
};

export const updateCheckitemState = async (
  cardId,
  checklistId,
  checkitemId,
  state,
) => {
  const response = await axiosInstance.put(
    `/cards/${cardId}/checkItem/${checkitemId}`,
    null,
    {
      params: {
        idChecklist: checklistId,
        state,
      },
    },
  );

  return response.data;
};
