import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import { getBoards, createBoard } from "../../api/boardApi";

export const fetchBoards = createAsyncThunk(
  "boards/fetchBoards",
  async (_, { rejectWithValue }) => {
    try {
      const data = await getBoards();
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch boards",
      );
    }
  },
);

export const addBoard = createAsyncThunk(
  "boards/addBoard",
  async (boardData, { rejectWithValue }) => {
    try {
      const data = await createBoard(boardData);
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create board",
      );
    }
  },
);

const initialState = {
  boards: [],
  loading: false,
  error: null,
  creating: false,
};

const boardsSlice = createSlice({
  name: "boards",
  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder

      .addCase(fetchBoards.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchBoards.fulfilled, (state, action) => {
        state.loading = false;
        state.boards = action.payload;
      })

      .addCase(fetchBoards.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(addBoard.pending, (state) => {
        state.creating = true;
        state.error = null;
      })

      .addCase(addBoard.fulfilled, (state, action) => {
        state.creating = false;
        state.boards.push(action.payload);
      })

      .addCase(addBoard.rejected, (state, action) => {
        state.creating = false;
        state.error = action.payload;
      });
  },
});

export default boardsSlice.reducer;
