import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import {
  getChecklists,
  createChecklist,
  deleteChecklist,
} from "../../api/checklistApi";

import {
  createCheckitem,
  deleteCheckitem,
  updateCheckitemState,
} from "../../api/checkitemApi";

export const fetchChecklists = createAsyncThunk(
  "cardDetails/fetchChecklists",
  async (cardId, { rejectWithValue }) => {
    try {
      return await getChecklists(cardId);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to fetch checklists",
      );
    }
  },
);

export const addChecklist = createAsyncThunk(
  "cardDetails/addChecklist",
  async ({ cardId, name }, { rejectWithValue }) => {
    try {
      return await createChecklist(cardId, name);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create checklist",
      );
    }
  },
);

export const removeChecklist = createAsyncThunk(
  "cardDetails/removeChecklist",
  async ({ cardId, checklistId }, { rejectWithValue }) => {
    try {
      await deleteChecklist(cardId, checklistId);
      return checklistId;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete checklist",
      );
    }
  },
);

export const addCheckitem = createAsyncThunk(
  "cardDetails/addCheckitem",
  async ({ checklistId, name }, { rejectWithValue }) => {
    try {
      const checkitem = await createCheckitem(checklistId, name);

      return {
        checklistId,
        checkitem,
      };
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create checklist item",
      );
    }
  },
);

export const removeCheckitem = createAsyncThunk(
  "cardDetails/removeCheckitem",
  async ({ checklistId, checkitemId }, { rejectWithValue }) => {
    try {
      await deleteCheckitem(checklistId, checkitemId);

      return {
        checklistId,
        checkitemId,
      };
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete checklist item",
      );
    }
  },
);

export const updateCheckitem = createAsyncThunk(
  "cardDetails/updateCheckitem",
  async ({ cardId, checklistId, checkitemId, state }, { rejectWithValue }) => {
    try {
      await updateCheckitemState(cardId, checklistId, checkitemId, state);

      return {
        checklistId,
        checkitemId,
        state,
      };
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update checklist item",
      );
    }
  },
);

const initialState = {
  checklists: [],
  loading: false,
  error: null,

  creating: false,
  deletingChecklistId: null,
  creatingItemId: null,
  deletingCheckitemId: null,
  updatingCheckitemId: null,
};

const cardDetailsSlice = createSlice({
  name: "cardDetails",
  initialState,

  reducers: {
    clearCardDetails: (state) => {
      state.checklists = [];
      state.loading = false;
      state.error = null;

      state.creating = false;
      state.deletingChecklistId = null;
      state.creatingItemId = null;
      state.deletingCheckitemId = null;
      state.updatingCheckitemId = null;
    },
  },

  extraReducers: (builder) => {
    builder

      .addCase(fetchChecklists.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchChecklists.fulfilled, (state, action) => {
        state.loading = false;
        state.checklists = action.payload;
      })

      .addCase(fetchChecklists.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(addChecklist.pending, (state) => {
        state.creating = true;
      })

      .addCase(addChecklist.fulfilled, (state, action) => {
        state.creating = false;

        state.checklists.push({
          ...action.payload,
          checkItems: [],
        });
      })

      .addCase(addChecklist.rejected, (state, action) => {
        state.creating = false;
        state.error = action.payload;
      })

      // Delete checklist
      .addCase(removeChecklist.pending, (state, action) => {
        state.deletingChecklistId = action.meta.arg.checklistId;
      })

      .addCase(removeChecklist.fulfilled, (state, action) => {
        state.deletingChecklistId = null;

        state.checklists = state.checklists.filter(
          (checklist) => checklist.id !== action.payload,
        );
      })

      .addCase(removeChecklist.rejected, (state, action) => {
        state.deletingChecklistId = null;
        state.error = action.payload;
      })

      // Create checklist item
      .addCase(addCheckitem.pending, (state, action) => {
        state.creatingItemId = action.meta.arg.checklistId;
      })

      .addCase(addCheckitem.fulfilled, (state, action) => {
        state.creatingItemId = null;

        const { checklistId, checkitem } = action.payload;

        const checklist = state.checklists.find(
          (item) => item.id === checklistId,
        );

        if (checklist) {
          checklist.checkItems.push(checkitem);
        }
      })

      .addCase(addCheckitem.rejected, (state, action) => {
        state.creatingItemId = null;
        state.error = action.payload;
      })

      // Delete checklist item
      .addCase(removeCheckitem.pending, (state, action) => {
        state.deletingCheckitemId = action.meta.arg.checkitemId;
      })

      .addCase(removeCheckitem.fulfilled, (state, action) => {
        state.deletingCheckitemId = null;

        const { checklistId, checkitemId } = action.payload;

        const checklist = state.checklists.find(
          (item) => item.id === checklistId,
        );

        if (checklist) {
          checklist.checkItems = checklist.checkItems.filter(
            (item) => item.id !== checkitemId,
          );
        }
      })

      .addCase(removeCheckitem.rejected, (state, action) => {
        state.deletingCheckitemId = null;
        state.error = action.payload;
      })

      // Update checklist item
      .addCase(updateCheckitem.pending, (state, action) => {
        state.updatingCheckitemId = action.meta.arg.checkitemId;
      })

      .addCase(updateCheckitem.fulfilled, (state, action) => {
        state.updatingCheckitemId = null;

        const { checklistId, checkitemId, state: newState } = action.payload;

        const checklist = state.checklists.find(
          (item) => item.id === checklistId,
        );

        const checkitem = checklist?.checkItems.find(
          (item) => item.id === checkitemId,
        );

        if (checkitem) {
          checkitem.state = newState;
        }
      })

      .addCase(updateCheckitem.rejected, (state, action) => {
        state.updatingCheckitemId = null;
        state.error = action.payload;
      });
  },
});

export const { clearCardDetails } = cardDetailsSlice.actions;

export default cardDetailsSlice.reducer;
