import { Link, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="layout">
      <header className="header">
        <h1 className="title">Заказы на доставку</h1>
        <nav className="nav">
          <Link className="nav-link" to="/">
            Список заказов
          </Link>
          <Link className="nav-link" to="/new">
            Новый заказ
          </Link>
        </nav>
      </header>
      <Outlet />
    </div>
  );
}
