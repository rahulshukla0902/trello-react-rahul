import axiosInstance from "./axiosInstance";

export const getCards = async (listId) => {
  const response = await axiosInstance.get(`/lists/${listId}/cards`);

  return response.data;
};

export const createCard = async (listId, name) => {
  const response = await axiosInstance.post("/cards", null, {
    params: {
      name,
      idList: listId,
    },
  });

  return response.data;
};

export const deleteCard = async (cardId) => {
  const response = await axiosInstance.delete(`/cards/${cardId}`);

  return response.data;
};
