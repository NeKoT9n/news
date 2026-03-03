import React, { useEffect, useReducer } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import newsApi from '../api/newsApi';
import '../styles/newsDetail.css'; 

const initialState = {
  newsItem: null,
  loading: true,
};

const reducer = (state, action) => {
  switch (action.type) {
    case 'SET_NEWS_ITEM':
      return { ...state, newsItem: action.payload };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    default:
      return state;
  }
};

const NewsDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    newsApi.getById(id)
      .then((data) => dispatch({ type: 'SET_NEWS_ITEM', payload: data }))
      .catch((err) => console.error(err))
      .finally(() => dispatch({ type: 'SET_LOADING', payload: false }));
  }, [id]);

  if (state.loading) return <div className="loading">Загрузка статьи...</div>;
  if (!state.newsItem) return <div className="error-message">Новость не найдена</div>;

  return (
    <div className="news-detail-page">
      <div className="news-detail-container">
        <button className="back-button" onClick={() => navigate(-1)}>
          ← Назад к новостям
        </button>

        <article className="news-article">
          <header className="article-header">
            <span className="article-category">{state.newsItem.category || ''}</span>
            <h1>{state.newsItem.title}</h1>
          </header>

          <div className="article-content">
            <div dangerouslySetInnerHTML={{ __html: state.newsItem.content }} />
          </div>
        </article>
      </div>
    </div>
  );
};

export default NewsDetail;