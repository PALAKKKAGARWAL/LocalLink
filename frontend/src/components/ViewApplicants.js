import { useEffect, useState } from "react";

function ViewApplicants() {

  const [applications, setApplications] = useState([]);

  useEffect(() => {

    fetch("https://locallink-byf2.onrender.com/applications")
      .then((response) => response.json())
      .then((data) => {

        console.log(data);

        setApplications(data);
      });

  }, []);

  return (

    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-5xl font-bold mb-10">
        Applicants
      </h1>

      {applications.length === 0 ? (

        <p>No applications found.</p>

      ) : (

        <div className="grid md:grid-cols-2 gap-8">

          {applications.map((application) => (

            <div
              key={application.application_id}
              className="bg-white shadow-xl rounded-3xl p-8"
            >

              <h2 className="text-3xl font-bold mb-4">
                {application.applicant_name}
              </h2>

              <p className="mb-2">
                <strong>Email:</strong> {application.email}
              </p>

              <p className="mb-2">
                <strong>Job:</strong> {application.job_title}
              </p>

              <p className="mb-2">
                <strong>Company:</strong> {application.company}
              </p>

              <p className="mb-4">
                <strong>Status:</strong> {application.status}
              </p>

              <div className="mb-4">

                <h3 className="font-bold text-xl mb-2">
                  About Candidate
                </h3>

                <p className="text-gray-600">
                  {application.about_me}
                </p>

              </div>

              <div className="mb-6">

                <h3 className="font-bold text-xl mb-2">
                  Why Join?
                </h3>

                <p className="text-gray-600">
                  {application.why_join}
                </p>

              </div>

              <a
                href={`https://locallink-byf2.onrender.com/uploads/${application.resume}`}
                target="_blank"
                rel="noreferrer"
                className="bg-black text-white px-6 py-3 rounded-xl inline-block hover:bg-gray-800 transition duration-300"
              >

                View Resume

              </a>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default ViewApplicants;