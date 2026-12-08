import { BrowserRouter, Route, Routes } from 'react-router-dom';
import MyList from './pages/MyList';
import AuthPage from './pages/AuthPage';
import Home from './pages/Home';
import Layout from './Layout';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<AuthPage key="login" mode="login" />} />
        <Route path="/my-list" element={<MyList />} />
        <Route path="/register" element={<AuthPage key="register" mode="register" />} />
        <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/my-list" element={<MyList />} />
       </Route>
      </Routes>
    </BrowserRouter>
  );
}