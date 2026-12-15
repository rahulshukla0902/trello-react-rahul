import axiosInstance from "./axiosInstance";

export const getLists = async (boardId) => {
  const response = await axiosInstance.get(`/boards/${boardId}/lists`, {
    params: {
      filter: "open",
    },
  });

  return response.data;
};

export const createList = async (boardId, name) => {
  const response = await axiosInstance.post("/lists", null, {
    params: {
      name,
      idBoard: boardId,
    },
  });

  return response.data;
};

export const archiveList = async (listId) => {
  const response = await axiosInstance.put(`/lists/${listId}/closed`, null, {
    params: {
      value: true,
    },
  });

  return response.data;
};
