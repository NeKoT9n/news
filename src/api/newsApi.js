const API_URL = 'http://localhost:5000/api/news';

const newsApi = {
  getAll: async (page = 1) => {
    try {
      const response = await fetch(`${API_URL}?pageNumber=${page}&pageSize=12`);

      if (!response.ok) throw new Error('Ошибка сервера');

      return await response.json();
    } catch (error) {
      
      console.error("API Error:", error);
      throw error;
    }
  },

  getById: async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`);

      if (!response.ok) {
        if (response.status === 404) throw new Error('Новость не найдена');
        throw new Error('Ошибка сервера при получении новости');
      }

      return await response.json();
    } catch (error) {
      console.error("API Error (getById):", error);
      throw error;
    }
  }

};

export default newsApi