import React from 'react';
import NewsCard from './NewsCard';

const NewsList = ({ news }) => {
    return (
        <div className="news-container">
            {news.map(item => (
                <NewsCard key={item.id} news={item} />
            ))}
        </div>
    );
};

export default NewsList;