// import { Route, Routes } from "react-router-dom";
// import Home from "./peges/home";
// import Loyout from "./components/layout";
// import { Layout } from "antd";

// const App =() => {
//   return (
//     <Routes>
//       <Route path="/" element={<Layout />}>
//       <Route path="/" element={<Home />} />
//       </Route>
//     </Routes>
//   );
// };

// export default App;

import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import Layout from "./components/layout";
import Home from "./pages/home";
import './index.css';

const queryClient = new QueryClient();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
          </Route>
        </Routes>
      </Router>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
};

export default App;
