import { createContext } from 'react';
import { useFetch } from '../hooks/useFetch';

// eslint-disable-next-line react-refresh/only-export-components
export const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const { data, loading, error } = useFetch('https://dummyjson.com/users');
    const users = data ? data.users : [];

    return (
        <UserContext.Provider value={{ users, loading, error }}>
            {children}
        </UserContext.Provider>
    );
};