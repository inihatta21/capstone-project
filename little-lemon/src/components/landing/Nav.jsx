import { useNavigate } from "react-router";
import logo from "../../assets/little-lemon-logo.jpg";

function Nav() {
  const navigate = useNavigate();

  return (
    <nav
      className="navbar navbar-expand-lg bg-white rounded-pill shadow-sm px-4 py-2"
      style={{ maxWidth: '1114px', width: '100%', margin: '0 auto' }}
    >
      <div className="container-fluid">
        <a className="navbar-brand d-flex align-items-center" href="/">
          <img
            style={{ width: "180px", height: "40px", objectFit: 'contain' }}
            src={logo}
            alt="logo little-lemon"
          />
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav align-items-center mt-3 mt-lg-0" style={{ gap: '20px' }}>
            <li className="nav-item">
              <a className="nav-link" href="/">Home</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#about">About</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#menu">Menu</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/reservations">Reservations</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/order">Order Online</a>
            </li>
            <li className="nav-item mt-2 mt-lg-0">
              <button
                className="btn btn-warning rounded-pill px-4"
                style={{ cursor: 'pointer', fontWeight: '500' }}
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/form/login');
                }}
              >
                Login
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
export default Nav;
