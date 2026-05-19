// import { useState } from "react";

// function Login() {

//   const [loginData, setLoginData] = useState({
//     email: "",
//     password: ""
//   });

//   const handleChange = (e) => {
//     setLoginData({
//       ...loginData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const response = await fetch("http://127.0.0.1:5000/login", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json"
//       },
//       body: JSON.stringify(loginData)
//     });

//     const data = await response.json();

//     alert(data.message);

//     console.log(data);
//   };

//   return (
//     <div
//       style={{
//         padding: "30px",
//         display: "flex",
//         justifyContent: "center"
//       }}
//     >

//       <div
//         style={{
//           border: "1px solid #ccc",
//           padding: "25px",
//           borderRadius: "10px",
//           width: "350px",
//           boxShadow: "0px 0px 10px rgba(0,0,0,0.1)"
//         }}
//       >

//         <h1>LocalLink Login</h1>

//         <form onSubmit={handleSubmit}>

//           <input
//             type="email"
//             name="email"
//             placeholder="Email"
//             onChange={handleChange}
//             style={{ width: "100%", padding: "10px" }}
//           />

//           <br /><br />

//           <input
//             type="password"
//             name="password"
//             placeholder="Password"
//             onChange={handleChange}
//             style={{ width: "100%", padding: "10px" }}
//           />

//           <br /><br />

//           <button
//             type="submit"
//             style={{
//               backgroundColor: "black",
//               color: "white",
//               padding: "10px 20px",
//               border: "none",
//               borderRadius: "5px",
//               cursor: "pointer",
//               width: "100%"
//             }}
//           >
//             Login
//           </button>

//         </form>

//       </div>

//     </div>
//   );
// }

// export default Login;
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    email: "",
    password: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    setLoading(true);

    try {

      const response = await fetch(
        "https://locallink-byf2.onrender.com/login",
       
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(loginData)
        }
      );

      const data = await response.json();

      alert(data.message);

      if (data.role === "Employer") {

        navigate("/employer-dashboard");

      } else {

        navigate("/job-seeker-dashboard");

      }

    } catch (error) {

      alert("Something went wrong");

    }

    setLoading(false);
  };

  return (

    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-gray-800 px-4">

      <div className="w-full max-w-md bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl shadow-2xl p-10">

        <h1 className="text-4xl font-bold text-white text-center mb-3">
          Welcome Back
        </h1>

        <p className="text-gray-300 text-center mb-8">
          Login to continue your LocalLink journey
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            onChange={handleChange}
            className="w-full p-4 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/20 focus:outline-none focus:ring-2 focus:ring-white transition duration-300"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            className="w-full p-4 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/20 focus:outline-none focus:ring-2 focus:ring-white transition duration-300"
          />

          <button
            type="submit"
            className="w-full bg-white text-black font-semibold py-4 rounded-xl hover:scale-105 hover:bg-gray-200 transition duration-300"
          >

            {loading ? "Logging in..." : "Login"}

          </button>

        </form>

      </div>

    </div>
  );
}

export default Login;