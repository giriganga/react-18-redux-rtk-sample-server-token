import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { store } from '../app/store';
import BranchesList from '../features/branches/BranchesList';

test('renders branches list', () => {
    render(
        <Provider store={store}>
            <BranchesList />
        </Provider>
    );
    expect(screen.getByLabelText(/Branches list/i)).toBeInTheDocument();
});
