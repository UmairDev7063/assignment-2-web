import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar">
      <h2>UMT</h2>
      <div>
        <Link to="/">Home</Link>
        <Link to="/programs">Programs</Link>
        <Link to="/admission">Admission</Link>
        <Link to="/faculty">Faculty</Link>
      </div>
    </nav>
  );
};

export default Navbar;