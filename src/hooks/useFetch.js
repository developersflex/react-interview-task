import { useState, useEffect } from 'react';

// Usage: const { data, loading, error } = useFetch(url, options);
export default function useFetch(url, options) {
	const [data, setData] = useState(null);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(null);

	useEffect(() => {
		if (!url) return;
		setLoading(true);
		setError(null);
		fetch(url, options)
			.then(res => {
				if (!res.ok) throw new Error('Network response was not ok');
				return res.json();
			})
			.then(setData)
			.catch(setError)
			.finally(() => setLoading(false));
		// eslint-disable-next-line
	}, [url, JSON.stringify(options)]);

	return { data, loading, error };
}
