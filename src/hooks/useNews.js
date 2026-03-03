import { useState, useEffect, useCallback } from 'react'; 
import newsApi from '../api/newsApi.js';

export const useNews = (initialPage = 1) => {
    const [news, setNews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(initialPage);
    const [totalPages, setTotalPages] = useState(1);

    const fetchNews = useCallback(async () => {
        setLoading(true);
        try {
            const data = await newsApi.getAll(currentPage);
            setNews(data.items || []);
            setTotalPages(data.totalPages || 1);
        } catch (err) {
            console.error("Ошибка загрузки:", err);
        } finally {
            setLoading(false);
        }
    }, [currentPage]); 

    useEffect(() => {
        fetchNews();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [fetchNews]);

    return {
        news,
        loading,
        currentPage,
        totalPages,
        nextPage: () => setCurrentPage(prev => Math.min(prev + 1, totalPages)),
        prevPage: () => setCurrentPage(prev => Math.max(prev - 1, 1)),
    };
};