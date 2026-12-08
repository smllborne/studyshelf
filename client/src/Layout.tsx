import { NavLink, Outlet, useNavigate } from 'react-router-dom';

export default function Layout() {
  const navigate = useNavigate();
  const loggedIn = Boolean(localStorage.getItem('token'));

  function logout() {
    localStorage.removeItem('token');
    navigate('/login');
  }

  return (
    <div className="shell">
      <aside className="sidebar">
        <strong>StudyShelf</strong>
        <NavLink to="/">Browse</NavLink>
        <NavLink to="/my-list">My list</NavLink>
<NavLink to="/add">Add resource</NavLink>
        {loggedIn ? (
          <button onClick={logout}>Log out</button>
        ) : (
          <NavLink to="/login">Log in</NavLink>
        )}
      </aside>
      <Outlet />
    </div>
  );
}