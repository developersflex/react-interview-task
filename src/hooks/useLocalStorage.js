import { useState, useEffect } from 'react';

// Usage: const [value, setValue] = useLocalStorage(key, initialValue);
export default function useLocalStorage(key, initialValue) {
	const [value, setValue] = useState(() => {
		try {
			const item = window.localStorage.getItem(key);
			return item ? JSON.parse(item) : initialValue;
		} catch (error) {
			return initialValue;
		}
	});

	useEffect(() => {
		try {
			window.localStorage.setItem(key, JSON.stringify(value));
		} catch (error) {
			// Ignore write errors
		}
	}, [key, value]);

	return [value, setValue];
}
