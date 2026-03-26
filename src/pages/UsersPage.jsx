import { useState, useContext } from 'react';
import { UserContext } from '../context/UserContext';
import { useDebounce } from '../hooks/useDebounce';
import { UserCard } from '../components/UserCard/UserCard';

export const UsersPage = () => {
    const { users, loading, error } = useContext(UserContext);
    const [query, setQuery] = useState('');
    const debouncedQuery = useDebounce(query, 500);
    const normalizedQuery = debouncedQuery.trim().toLowerCase();

    if (loading) {
        return <h2 className="users-page__state">Loading...</h2>;
    }

    if (error) {
        return <h2 className="users-page__state users-page__state--error">Error: {error}</h2>;
    }

    const results = users.filter(user =>
        user.firstName.toLowerCase().includes(normalizedQuery) ||
        user.lastName.toLowerCase().includes(normalizedQuery)
    );

    return (
        <section className="users-page">
            <h1 className="users-page__title">Users</h1>

            <input
                className="users-page__search"
                type="text"
                placeholder="Search..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />

            {results.length === 0 ? (
                <h3 className="users-page__state">No users found</h3>
            ) : (
                <div className="users-page__list">
                    {results.map(user => <UserCard key={user.id} user={user} />)}
                </div>
            )}
        </section>
    );
};
