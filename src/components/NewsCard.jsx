import React from 'react'
import { useNavigate } from 'react-router-dom';
import '../styles/newsCard.css'

const NewsCard = ({news}) => {

  const navigate = useNavigate();

  return (
    <div className="news-card" onClick={() => navigate(`/news/${news.id}`)}>
      <h2>{news.title}</h2>
      <p>{news.content}</p>
      {news.category && (
        <span className="category">{news.category}</span>
      )}
      <hr />
    </div>
  )
}

export default NewsCard;