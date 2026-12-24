import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import { getBoard } from "../../api/boardApi";
import { getLists, createList, archiveList } from "../../api/listApi";
import { getCards, createCard, deleteCard } from "../../api/cardApi";

export const fetchBoardData = createAsyncThunk(
  "board/fetchBoardData",
  async (boardId, { rejectWithValue }) => {
    try {
      const [board, lists] = await Promise.all([
        getBoard(boardId),
        getLists(boardId),
      ]);

      const listsWithCards = await Promise.all(
        lists.map(async (list) => {
          const cards = await getCards(list.id);

          return {
            ...list,
            cards,
          };
        }),
      );

      return {
        board,
        lists: listsWithCards,
      };
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch board data",
      );
    }
  },
);

export const addList = createAsyncThunk(
  "board/addList",
  async ({ boardId, name }, { rejectWithValue }) => {
    try {
      return await createList(boardId, name);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create list",
      );
    }
  },
);

export const archiveBoardList = createAsyncThunk(
  "board/archiveBoardList",
  async (listId, { rejectWithValue }) => {
    try {
      await archiveList(listId);
      return listId;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to archive list",
      );
    }
  },
);

export const addCard = createAsyncThunk(
  "board/addCard",
  async ({ listId, name }, { rejectWithValue }) => {
    try {
      const newCard = await createCard(listId, name);

      return {
        listId,
        card: newCard,
      };
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create card",
      );
    }
  },
);

export const removeCard = createAsyncThunk(
  "board/removeCard",
  async ({ listId, cardId }, { rejectWithValue }) => {
    try {
      await deleteCard(cardId);

      return {
        listId,
        cardId,
      };
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete card",
      );
    }
  },
);

const initialState = {
  board: null,
  lists: [],
  loading: false,
  error: null,

  creatingList: false,
  archivingListId: null,
  creatingCardListId: null,
  deletingCardId: null,
};

const boardSlice = createSlice({
  name: "board",
  initialState,

  reducers: {
    clearBoard: (state) => {
      state.board = null;
      state.lists = [];
      state.loading = false;
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder

      .addCase(fetchBoardData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchBoardData.fulfilled, (state, action) => {
        state.loading = false;
        state.board = action.payload.board;
        state.lists = action.payload.lists;
      })

      .addCase(fetchBoardData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(addList.pending, (state) => {
        state.creatingList = true;
      })

      .addCase(addList.fulfilled, (state, action) => {
        state.creatingList = false;

        state.lists.push({
          ...action.payload,
          cards: [],
        });
      })

      .addCase(addList.rejected, (state, action) => {
        state.creatingList = false;
        state.error = action.payload;
      })

      .addCase(archiveBoardList.pending, (state, action) => {
        state.archivingListId = action.meta.arg;
      })

      .addCase(archiveBoardList.fulfilled, (state, action) => {
        state.archivingListId = null;

        state.lists = state.lists.filter((list) => list.id !== action.payload);
      })

      .addCase(archiveBoardList.rejected, (state, action) => {
        state.archivingListId = null;
        state.error = action.payload;
      })

      .addCase(addCard.pending, (state, action) => {
        state.creatingCardListId = action.meta.arg.listId;
      })

      .addCase(addCard.fulfilled, (state, action) => {
        state.creatingCardListId = null;

        const { listId, card } = action.payload;

        const list = state.lists.find((item) => item.id === listId);

        if (list) {
          list.cards.push(card);
        }
      })

      .addCase(addCard.rejected, (state, action) => {
        state.creatingCardListId = null;
        state.error = action.payload;
      })

      .addCase(removeCard.pending, (state, action) => {
        state.deletingCardId = action.meta.arg.cardId;
      })

      .addCase(removeCard.fulfilled, (state, action) => {
        state.deletingCardId = null;

        const { listId, cardId } = action.payload;

        const list = state.lists.find((item) => item.id === listId);

        if (list) {
          list.cards = list.cards.filter((card) => card.id !== cardId);
        }
      })

      .addCase(removeCard.rejected, (state, action) => {
        state.deletingCardId = null;
        state.error = action.payload;
      });
  },
});

export const { clearBoard } = boardSlice.actions;

export default boardSlice.reducer;
