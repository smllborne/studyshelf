import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from './Layout';
import AuthPage from './pages/AuthPage';
import Home from './pages/Home';
import MyList from './pages/MyList';
import AddResource from './pages/AddResource';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/my-list" element={<MyList />} />
          <Route path="/add" element={<AddResource />} />
        </Route>
        <Route path="/login" element={<AuthPage key="login" mode="login" />} />
        <Route path="/register" element={<AuthPage key="register" mode="register" />} />
      </Routes>
    </BrowserRouter>
  );
}