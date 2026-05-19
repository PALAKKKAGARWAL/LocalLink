import { Link } from "react-router-dom";

function Navbar() {

  return (

    <div className="bg-black text-white p-4 flex gap-6 items-center">

      <h1 className="font-bold text-2xl">
        LocalLink
      </h1>

      <Link
        to="/signup"
        className="hover:text-gray-300"
      >
        Signup
      </Link>

      <Link
        to="/login"
        className="hover:text-gray-300"
      >
        Login
      </Link>

      <Link
        to="/jobs"
        className="hover:text-gray-300"
      >
        Jobs
      </Link>

      
    </div>
  );
}

export default Navbar;