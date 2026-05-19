import { useEffect, useState } from "react";

function Jobs() {

  const [jobs, setJobs] = useState([]);

  useEffect(() => {

    fetch("https://locallink-byf2.onrender.com/jobs")
      .then((response) => response.json())
      .then((data) => {
        setJobs(data);
      });

  }, []);

  return (
    <div style={{ padding: "30px" }}>

      <h1>Available Jobs</h1>

      {
        jobs.map((job) => (
          <div
            key={job.id}
            style={{
              border: "1px solid black",
              padding: "15px",
              marginBottom: "15px"
            }}
          >

            <h2>{job.title}</h2>

            <p><strong>Company:</strong> {job.company}</p>

            <p><strong>Location:</strong> {job.location}</p>

            <p><strong>Skills:</strong> {job.skills}</p>

          </div>
        ))
      }

    </div>
  );
}

export default Jobs;