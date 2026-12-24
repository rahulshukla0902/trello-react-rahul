import { configureStore } from "@reduxjs/toolkit";

import boardsReducer from "./slices/boardsSlice";
import boardReducer from "./slices/boardSlice";
import cardReducer from "./slices/cardDetailsSlice";

export const store = configureStore({
  reducer: {
    boards: boardsReducer,
    board: boardReducer,
    cardDetails: cardReducer,
  },
});
