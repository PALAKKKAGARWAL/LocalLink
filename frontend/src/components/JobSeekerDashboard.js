import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function JobSeekerDashboard() {

  const navigate = useNavigate();

  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {

    fetch("https://locallink-byf2.onrender.com/jobs")
      .then((response) => response.json())
      .then((data) => {
        setJobs(data);
      });

  }, []);

  const filteredJobs = jobs.filter((job) =>
    job.title.toLowerCase().includes(search.toLowerCase())
  );

  return (

    <div className="min-h-screen bg-gray-100 p-8">

      {/* Welcome Banner */}

      <div className="bg-gradient-to-r from-black to-gray-800 text-white p-10 rounded-3xl mb-10 shadow-xl">

        <h1 className="text-5xl font-bold mb-4">
          Welcome to LocalLink
        </h1>

        <p className="text-xl text-gray-300">
          Explore local opportunities and apply for jobs near you.
        </p>

      </div>

      {/* Search Bar */}

      <div className="mb-10">

        <input
          type="text"
          placeholder="Search jobs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-4 rounded-2xl border border-gray-300 shadow-md focus:outline-none focus:ring-2 focus:ring-black"
        />

      </div>

      {/* Jobs Grid */}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

        {filteredJobs.map((job) => (

          <div
            key={job.id}
            className="bg-white rounded-3xl shadow-xl p-8 hover:scale-105 transition duration-300"
          >

            <h2 className="text-3xl font-bold mb-4">
              {job.title}
            </h2>

            <p className="text-gray-600 mb-2">
              <strong>Company:</strong> {job.company}
            </p>

            <p className="text-gray-600 mb-2">
              <strong>Location:</strong> {job.location}
            </p>

            <p className="text-gray-600 mb-6">
              <strong>Skills:</strong> {job.skills}
            </p>

            {job.local_only && (

              <div className="bg-green-100 text-green-700 px-4 py-2 rounded-full inline-block mb-6">

                Local Residents Only

              </div>

            )}

            <button
              onClick={() => navigate("/apply-job")}
              className="w-full bg-black text-white py-4 rounded-2xl hover:bg-gray-800 transition duration-300"
            >

              Apply Now

            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default JobSeekerDashboard;