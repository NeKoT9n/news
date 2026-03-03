import React from 'react';

const Pagination = ({ current, total, onNext, onPrev }) => {
    if (total <= 1) return null; // Зачем кнопки, если страница одна?

    return (
        <div className="pagination">
            <button onClick={onPrev} disabled={current === 1}>Назад</button>
            <span>Страница {current} из {total}</span>
            <button onClick={onNext} disabled={current === total}>Вперед</button>
        </div>
    );
};

export default Pagination;