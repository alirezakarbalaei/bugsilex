import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface SliceTypes {
    designType: string,
    collapsed: boolean;
};

const initialState = {
    designType:'a',
    collapsed: true,
} as SliceTypes;

export const sidebarManager = createSlice({
    name: 'sidebarManager',
    initialState,
    reducers: {
        setCollapsed: state => {
            state.collapsed = !state.collapsed;
        }
    }
});

export const {
    setCollapsed
} = sidebarManager.actions;

export const selectSidebarStates = (state: {sidebarManager: SliceTypes}) => state.sidebarManager;

export default sidebarManager.reducer;