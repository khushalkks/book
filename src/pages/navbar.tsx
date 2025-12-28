import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav style={{display:"flex", gap:"20px", padding:"20px", background:"#111", color:"white"}}>
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
    </nav>
  );
};

export default Navbar;
