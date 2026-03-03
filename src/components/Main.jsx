import React from 'react';
import { useNews } from '../hooks/useNews';
import NewsList from './NewsList';
import Pagination from './Pagination';
import '../styles/main.css'

const Main = () => {
    const { news, loading, currentPage, totalPages, nextPage, prevPage } = useNews();

    return (
        <main className="news-page-wrapper">
            <h1>Последние Новости</h1>
            
            {loading ? (
                <div className='loading'>Загрузка...</div>
            ) : (
                <>
                    <NewsList news={news} />
                    <Pagination 
                        current={currentPage} 
                        total={totalPages} 
                        onNext={nextPage} 
                        onPrev={prevPage} 
                    />
                </>
            )}
        </main>
    );
};

export default Main