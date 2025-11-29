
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



import React from 'react';
import { useAuthStore } from '../store/authStore';
import LoginForm from '../components/LoginForm';
import FAQList from '../components/FAQlist'; 

const Home = () => {
  const { isAuthenticated } = useAuthStore();


  if (!isAuthenticated) {
    return <LoginForm />;
  }


  return <FAQList />;
};

export default Home;
