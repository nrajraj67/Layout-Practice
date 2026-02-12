import { Link } from "react-router-dom";
import "./NavBar.css";

const NavBar = () => {
  return (
    <nav className="navbar">
      <div className="logo">
        <img
          src="https://img.freepik.com/free-vector/bird-colorful-gradient-design-vector_343694-2506.jpg"
          alt="logo"
        />
      </div>

      <ul className="nav-links">
        <Link to="/"><li>Home</li></Link>
        <Link to="/about"><li>About Us</li></Link>
        <Link to="/contact"><li>Contact</li></Link>
        <Link to="/carrer"><li>Carrer</li></Link>
        <Link to="/signin"><li>Sign In</li></Link>
      </ul>
    </nav>
  );
};

export default NavBar;
