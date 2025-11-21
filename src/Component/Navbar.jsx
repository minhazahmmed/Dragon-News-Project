import { Link, NavLink } from "react-router";
import userIcon from "../assets/user.png";
import { use } from "react";
import { AuthContext } from "../provider/AuthProvider";

const Navbar = () => {
  const { user, logOut } = use(AuthContext);

  const handleLogOut = () => {
    logOut().then(() => {
  alert("Sign Out Succesfull")
}).catch((error) => {
  console.log(error)
});
  }

  return (
    <div className="max-w-[1200px] mx-auto py-5 flex items-center justify-between ">
      <section className="section-left">{user && user.email}</section>
      <section className="section-middle flex gap-5 text-accent">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/career">Career</NavLink>
      </section>
      <section className="section-right flex items-center gap-3">
        <img className="w-12 rounded-full" src={`${user ? user.photoURL  : userIcon }`} alt="" />
        {user ? (
          <button onClick={handleLogOut} className="btn btn-primary px-10 font-semibold">
            Log Out
          </button>
        ) : (
          <Link
            to="/auth/login"
            className="btn btn-primary px-10 font-semibold"
          >
            Login
          </Link>
        )}
      </section>
    </div>
  );
};

export default Navbar;
