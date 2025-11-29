// // src/pages/home.jsx
// import React from 'react';
// import { useAuthStore } from '../store/authStore';
// import LoginForm from '../components/LoginForm';
// import FAQList from '../components/FAQlist';

// const Home = () => {
//   const { isAuthenticated } = useAuthStore();

//   if (!isAuthenticated) {
//     return <LoginForm />;
//   }

//   return <FAQList />;
// };

// export default Home;


// src/pages/Home.jsx
import React from 'react';
import { useAuthStore } from '../store/authStore';
import LoginForm from '../components/LoginForm';
import FAQList from '../components/FAQlist'; // eslatma: fayl nomi "FAQList.jsx"

const Home = () => {
  const { isAuthenticated } = useAuthStore();

  // Agar foydalanuvchi login qilmagan bo'lsa, login formni ko'rsatamiz
  if (!isAuthenticated) {
    return <LoginForm />;
  }

  // Agar foydalanuvchi login qilgan bo'lsa, FAQ CRUD listini ko'rsatamiz
  return <FAQList />;
};

export default Home;
