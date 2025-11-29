// import axios from 'axios';

// const FAQ_API_BASE = 'https://faq-crud.onrender.com/api/faqs';
// const AUTH_API_BASE = 'https://dummyjson.com/auth';

// // Auth API calls
// export const authAPI = {
//   login: async (credentials) => {
//     const response = await axios.post(`${AUTH_API_BASE}/login`, credentials);
//     return response.data;
//   },
  
//   getProfile: async (token) => {
//     const response = await axios.get(`${AUTH_API_BASE}/me`, {
//       headers: {
//         'Authorization': `Bearer ${token}`,
//       },
//     });
//     return response.data;
//   }
// };

// // FAQ API calls
// export const faqAPI = {
//   getAll: async () => {
//     const response = await axios.get(FAQ_API_BASE);
//     return response.data;
//   },
  
//   getById: async (id) => {
//     const response = await axios.get(`${FAQ_API_BASE}/${id}`);
//     return response.data;
//   },
  
//   create: async (faqData) => {
//     const response = await axios.post(FAQ_API_BASE, faqData);
//     return response.data;
//   },
  
//   update: async (id, faqData) => {
//     const response = await axios.put(`${FAQ_API_BASE}/${id}`, faqData);
//     return response.data;
//   },
  
//   delete: async (id) => {
//     await axios.delete(`${FAQ_API_BASE}/${id}`);
//     return { id };
//   }
// };



// src/api/Api.js
import axios from 'axios';

// API manzillari
// const FAQ_API_BASE = 'https://faq-crud.onrender.com/api/faqs';
const AUTH_API_BASE = 'https://dummyjson.com/auth';
const FAQ_API_BASE = 'https://68a6b3c3639c6a54e99f8b80.mockapi.io/dustim/Ruyhatdanutish';

// ===== Auth (foydalanuvchi kirish) API =====
export const authAPI = {
  // Login qilish
  login: async (credentials) => {
    try {
      const response = await axios.post(`${AUTH_API_BASE}/login`, credentials);
      return response.data; // login muvaffaqiyatli bo'lsa, token va foydalanuvchi ma'lumotlari qaytadi
    } catch (error) {
      throw new Error(error.response?.data?.message || "Login qilishda xatolik yuz berdi");
    }
  },

  // Profil ma'lumotlarini olish
  getProfile: async (token) => {
    try {
      const response = await axios.get(`${AUTH_API_BASE}/me`, {
        headers: { 'Authorization': `Bearer ${token}` }, // token yuboriladi
      });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || "Profilni olishda xatolik yuz berdi");
    }
  }
};

// ===== FAQ (Savol-Javob) API =====
export const faqAPI = {
  // Barcha FAQ larni olish
  getAll: async () => {
    try {
      const response = await axios.get(FAQ_API_BASE);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || "FAQ larni olishda xatolik yuz berdi");
    }
  },

  // ID bo‘yicha FAQ olish
  getById: async (id) => {
    try {
      const response = await axios.get(`${FAQ_API_BASE}/${id}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || "FAQ ni olishda xatolik yuz berdi");
    }
  },

  // Yangi FAQ yaratish
  create: async (faqData) => {
    try {
      const response = await axios.post(FAQ_API_BASE, faqData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || "FAQ yaratishda xatolik yuz berdi");
    }
  },

  // Mavjud FAQ ni yangilash
  update: async (id, faqData) => {
    try {
      const response = await axios.put(`${FAQ_API_BASE}/${id}`, faqData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || "FAQ yangilashda xatolik yuz berdi");
    }
  },

  // FAQ ni o‘chirish
  delete: async (id) => {
    try {
      await axios.delete(`${FAQ_API_BASE}/${id}`);
      return { id }; // o‘chirildi deb ID qaytadi
    } catch (error) {
      throw new Error(error.response?.data?.message || "FAQ o‘chirishda xatolik yuz berdi");
    }
  }
};
