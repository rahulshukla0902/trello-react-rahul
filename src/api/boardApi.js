import axiosInstance from "./axiosInstance";

export const getBoards = async () => {
  const result = await axiosInstance.get("/members/me/boards");

  return result.data;
};

export const createBoard = async (boardData) => {
  const response = await axiosInstance.post("/boards", null, {
    params: {
      ...boardData,
      defaultLists: false,
      prefs_permissionLevel: "private",
    },
  });

  return response.data;
};

export const getBoard = async (boardId) => {
  const response = await axiosInstance.get(`/boards/${boardId}`);

  return response.data;
};
