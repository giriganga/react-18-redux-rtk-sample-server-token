import { configureStore } from '@reduxjs/toolkit';
import { api } from './api';
import branchesReducer from '../features/branches/branchesSlice';
import productsReducer from '../features/products/productsSlice';
import factoryReducer from '../features/factory/factorySlice';

export const store = configureStore({
    reducer: {
        [api.reducerPath]: api.reducer,
        branches: branchesReducer,
        products: productsReducer,
        factory: factoryReducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(api.middleware),
});
