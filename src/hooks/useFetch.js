import { useState, useEffect } from 'react';

export const useFetch = (url) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetch(url)
            .then(res => res.json())
            .then(json => {
                setError('');
                setData(json);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setError('Failed to fetch data');
                setLoading(false);
            });
    }, [url]);

    return { data, loading, error };
};