import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Item } from "../app/assignment02/types";

const initialState: Item[] = [];

const itemsSlice = createSlice({
    name: "items",
    initialState,
    reducers: {
        addItem: (state, action: PayloadAction<Item>) => {
            state.push(action.payload);
            localStorage.setItem("items", JSON.stringify(state));
        },
        updateItem: (state, action: PayloadAction<Item>) => {
            const index = state.findIndex((i) => i.key === action.payload.key);
            if (index !== -1) {
                state[index] = action.payload;
                localStorage.setItem("items", JSON.stringify(state));
            }
        },
        deleteItem: (state, action: PayloadAction<string>) => {
            const newState = state.filter((i) => i.key !== action.payload);
            localStorage.setItem("items", JSON.stringify(newState));
            return newState;
        },
        deleteSelected(state, action: PayloadAction<string[]>) {
            const newState = state.filter((item) => !action.payload.includes(item.key));
            localStorage.setItem("items", JSON.stringify(newState));
            return newState;
        },
        setItems: (state, action: PayloadAction<Item[]>) => {
            return action.payload;
        },
    },
});

export const { addItem, updateItem, deleteItem, deleteSelected, setItems } = itemsSlice.actions;
export default itemsSlice.reducer;
