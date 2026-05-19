import { useNavigate } from "react-router-dom";

function EmployerDashboard() {

  const navigate = useNavigate();

  return (

    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-5xl font-bold mb-4">
        Employer Dashboard
      </h1>

      <p className="text-gray-600 mb-10 text-lg">
        Manage jobs, review applicants, and hire local talent.
      </p>

      <div className="grid md:grid-cols-3 gap-8">

        {/* Post Job Card */}

        <div className="bg-white p-8 rounded-3xl shadow-xl">

          <h2 className="text-3xl font-bold mb-4">
            Post New Job
          </h2>

          <p className="text-gray-600 mb-6">
            Create new job opportunities for local candidates.
          </p>

          <button
            onClick={() => navigate("/post-job")}
            className="bg-black text-white px-6 py-3 rounded-xl hover:bg-gray-800 transition duration-300"
          >
            Post Job
          </button>

        </div>

        {/* View Applicants */}

        <div className="bg-white p-8 rounded-3xl shadow-xl">

          <h2 className="text-3xl font-bold mb-4">
            View Applicants
          </h2>

          <p className="text-gray-600 mb-6">
            Review resumes and candidate applications.
          </p>

          <button
            onClick={() => navigate("/view-applicants")}
            className="bg-black text-white px-6 py-3 rounded-xl hover:bg-gray-800 transition duration-300"
          >
            View Candidates
          </button>

        </div>

        {/* Manage Jobs */}

        <div className="bg-white p-8 rounded-3xl shadow-xl">

          <h2 className="text-3xl font-bold mb-4">
            Manage Jobs
          </h2>

          <p className="text-gray-600 mb-6">
            Edit, update, or remove posted jobs.
          </p>

          <button
            onClick={() => navigate("/manage-jobs")}
            className="bg-black text-white px-6 py-3 rounded-xl hover:bg-gray-800 transition duration-300"
          >
            Manage Jobs
          </button>

        </div>

      </div>

    </div>
  );
}

export default EmployerDashboard;