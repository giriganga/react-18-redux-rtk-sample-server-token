import { createSlice } from '@reduxjs/toolkit';

const initialState = [
    { id: 1, name: 'Branch A', location: 'Hyderabad' },
    { id: 2, name: 'Branch B', location: 'Bangalore' },
];

const branchesSlice = createSlice({
    name: 'branches',
    initialState,
    reducers: {
        addBranch: (state, action) => {
            state.push(action.payload);
        },
    },
});

export const { addBranch } = branchesSlice.actions;
export default branchesSlice.reducer;   // ✅ default export
