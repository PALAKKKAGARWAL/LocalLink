// import { useEffect, useState } from "react";

// function ManageJobs() {

//   const [jobs, setJobs] = useState([]);

//   const fetchJobs = () => {

//     fetch("http://127.0.0.1:5000/jobs")
//       .then((response) => response.json())
//       .then((data) => {
//         setJobs(data);
//       });

//   };

//   useEffect(() => {

//     fetchJobs();

//   }, []);

//   const deleteJob = async (id) => {

//     try {

//       const response = await fetch(
//         `http://127.0.0.1:5000/delete-job/${id}`,
//         {
//           method: "DELETE"
//         }
//       );

//       const data = await response.json();

//       alert(data.message);

//       fetchJobs();

//     } catch (error) {

//       alert("Error deleting job");

//     }

//   };

//   return (

//     <div className="min-h-screen bg-gray-100 p-8">

//       <h1 className="text-5xl font-bold mb-10">
//         Manage Jobs
//       </h1>

//       <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

//         {jobs.map((job) => (

//           <div
//             key={job.id}
//             className="bg-white shadow-xl rounded-3xl p-8"
//           >

//             <h2 className="text-3xl font-bold mb-4">
//               {job.title}
//             </h2>

//             <p className="mb-2">
//               <strong>Company:</strong> {job.company}
//             </p>

//             <p className="mb-2">
//               <strong>Location:</strong> {job.location}
//             </p>

//             <p className="mb-6">
//               <strong>Skills:</strong> {job.skills}
//             </p>

//             <button
//               onClick={() => deleteJob(job.id)}
//               className="w-full bg-red-500 text-white py-3 rounded-2xl hover:bg-red-600 transition duration-300"
//             >

//               Delete Job

//             </button>

//           </div>

//         ))}

//       </div>

//     </div>
//   );
// }

// export default ManageJobs;
import { useEffect, useState } from "react";

function ManageJobs() {

  const [jobs, setJobs] = useState([]);

  const [loading, setLoading] = useState(true);

  const fetchJobs = async () => {

    try {

      const response = await fetch(
        "https://locallink-byf2.onrender.com/jobs"
      );

      const data = await response.json();

      setJobs(data);

    } catch (error) {

      console.log(error);

      alert("Failed to fetch jobs");

    }

    setLoading(false);
  };

  useEffect(() => {

    fetchJobs();

  }, []);

  const deleteJob = async (id) => {

    try {

      const response = await fetch(
        `https://locallink-byf2.onrender.com/delete-job/${id}`,
        {
          method: "DELETE"
        }
      );

      const data = await response.json();

      alert(data.message);

      fetchJobs();

    } catch (error) {

      alert("Error deleting job");

    }

  };

  if (loading) {

    return (
      <h1 className="text-4xl p-10">
        Loading...
      </h1>
    );
  }

  return (

    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-5xl font-bold mb-10">
        Manage Jobs
      </h1>

      {jobs.length === 0 ? (

        <p>No jobs found.</p>

      ) : (

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {jobs.map((job) => (

            <div
              key={job.id}
              className="bg-white shadow-xl rounded-3xl p-8"
            >

              <h2 className="text-3xl font-bold mb-4">
                {job.title}
              </h2>

              <p className="mb-2">
                <strong>Company:</strong> {job.company}
              </p>

              <p className="mb-2">
                <strong>Location:</strong> {job.location}
              </p>

              <p className="mb-6">
                <strong>Skills:</strong> {job.skills}
              </p>

              <button
                onClick={() => deleteJob(job.id)}
                className="w-full bg-red-500 text-white py-3 rounded-2xl hover:bg-red-600 transition duration-300"
              >

                Delete Job

              </button>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default ManageJobs;