import { createSlice } from '@reduxjs/toolkit';

const initialState = [
    { id: 1, name: 'Product A', price: 100, category: 'Electronics' },
    { id: 2, name: 'Product B', price: 200, category: 'Furniture' },
    { id: 3, name: 'Product C', price: 50, category: 'Stationery' },
];

const productsSlice = createSlice({
    name: 'products',
    initialState,
    reducers: {
        addProduct: (state, action) => {
            state.push(action.payload);
        },
    },
});

export const { addProduct } = productsSlice.actions;
export default productsSlice.reducer;
