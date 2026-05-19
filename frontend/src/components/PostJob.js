// import { useState } from "react";

// function PostJob() {

//   const [jobData, setJobData] = useState({
//     title: "",
//     company: "",
//     location: "",
//     skills: "",
//     local_only: false
//   });

//   const [loading, setLoading] = useState(false);

//   const handleChange = (e) => {

//     const { name, value, type, checked } = e.target;

//     setJobData({
//       ...jobData,
//       [name]: type === "checkbox" ? checked : value
//     });
//   };

//   const handleSubmit = async (e) => {

//     e.preventDefault();

//     setLoading(true);

//     try {

//       const response = await fetch(
//         "http://127.0.0.1:5000/post-job",
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json"
//           },
//           body: JSON.stringify(jobData)
//         }
//       );

//       const data = await response.json();

//       alert(data.message);

//     } catch (error) {

//       alert("Something went wrong");

//     }

//     setLoading(false);
//   };

//   return (

//     <div className="min-h-screen flex justify-center items-center bg-gray-100 p-6">

//       <div className="bg-white shadow-2xl rounded-3xl p-10 w-full max-w-xl">

//         <h1 className="text-4xl font-bold mb-8 text-center">
//           Post a New Job
//         </h1>

//         <form
//           onSubmit={handleSubmit}
//           className="space-y-5"
//         >

//           <input
//             type="text"
//             name="title"
//             placeholder="Job Title"
//             onChange={handleChange}
//             className="w-full border p-4 rounded-xl"
//           />

//           <input
//             type="text"
//             name="company"
//             placeholder="Company Name"
//             onChange={handleChange}
//             className="w-full border p-4 rounded-xl"
//           />

//           <input
//             type="text"
//             name="location"
//             placeholder="Location"
//             onChange={handleChange}
//             className="w-full border p-4 rounded-xl"
//           />

//           <input
//             type="text"
//             name="skills"
//             placeholder="Required Skills"
//             onChange={handleChange}
//             className="w-full border p-4 rounded-xl"
//           />

//           <div className="flex items-center gap-3">

//             <input
//               type="checkbox"
//               name="local_only"
//               onChange={handleChange}
//             />

//             <label>
//               Local Residents Only
//             </label>

//           </div>

//           <button
//             type="submit"
//             className="w-full bg-black text-white py-4 rounded-xl hover:bg-gray-800 transition duration-300"
//           >

//             {loading ? "Posting..." : "Post Job"}

//           </button>

//         </form>

//       </div>

//     </div>
//   );
// }

// export default PostJob;
import { useState } from "react";

function PostJob() {

  const [jobData, setJobData] = useState({

    title: "",

    company: "",

    location: "",

    skills: "",

    local_only: false

  });

  const handleChange = (e) => {

    const { name, value, type, checked } = e.target;

    setJobData({

      ...jobData,

      [name]: type === "checkbox"
        ? checked
        : value

    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const response = await fetch(
        "https://locallink-byf2.onrender.com/post-job",
        {

          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify(jobData)

        }
      );

      const data = await response.json();

      alert(data.message);

    } catch (error) {

      alert("Error posting job");

    }
  };

  return (

    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">

      <div className="bg-white shadow-2xl rounded-3xl p-10 w-full max-w-2xl">

        <h1 className="text-4xl font-bold mb-8 text-center">
          Post a New Job
        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >

          <input
            type="text"
            name="title"
            placeholder="Job Title"
            onChange={handleChange}
            className="w-full border p-4 rounded-2xl"
          />

          <input
            type="text"
            name="company"
            placeholder="Company Name"
            onChange={handleChange}
            className="w-full border p-4 rounded-2xl"
          />

          <input
            type="text"
            name="location"
            placeholder="Location"
            onChange={handleChange}
            className="w-full border p-4 rounded-2xl"
          />

          <input
            type="text"
            name="skills"
            placeholder="Required Skills"
            onChange={handleChange}
            className="w-full border p-4 rounded-2xl"
          />

          <div className="flex items-center gap-3">

            <input
              type="checkbox"
              name="local_only"
              onChange={handleChange}
            />

            <label>
              Local Residents Only
            </label>

          </div>

          <button
            type="submit"
            className="w-full bg-black text-white py-4 rounded-2xl hover:bg-gray-800 transition duration-300"
          >

            Post Job

          </button>

        </form>

      </div>

    </div>
  );
}

export default PostJob;