import { createSlice } from '@reduxjs/toolkit';

const initialState = [
    { id: 1, name: 'Factory A', capacity: 500, location: 'Hyderabad' },
    { id: 2, name: 'Factory B', capacity: 1000, location: 'Bangalore' },
    { id: 3, name: 'Factory C', capacity: 750, location: 'Chennai' },
];

const factorySlice = createSlice({
    name: 'factory',
    initialState,
    reducers: {
        addFactory: (state, action) => {
            state.push(action.payload);
        },
    },
});

export const { addFactory } = factorySlice.actions;
export default factorySlice.reducer;   // ✅ default export
