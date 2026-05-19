import { useState } from "react";

function ApplyJob() {

  const [formData, setFormData] = useState({
    about_me: "",
    why_join: ""
  });

  const [resume, setResume] = useState(null);

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFileChange = (e) => {

    setResume(e.target.files[0]);
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    setLoading(true);

    const data = new FormData();

    data.append("about_me", formData.about_me);
    data.append("why_join", formData.why_join);

    data.append("resume", resume);

    data.append("user_id", 1);

    data.append("job_id", 1);

    try {

      const response = await fetch(
        "https://locallink-byf2.onrender.com/apply-job",
        {
          method: "POST",
          body: data
        }
      );

      const result = await response.json();

      alert(result.message);

    } catch (error) {

      alert("Something went wrong");

    }

    setLoading(false);
  };

  return (

    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">

      <div className="bg-white shadow-2xl rounded-3xl p-10 w-full max-w-2xl">

        <h1 className="text-4xl font-bold mb-8 text-center">
          Apply for Job
        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >

          <textarea
            name="about_me"
            placeholder="Tell us about yourself..."
            rows="5"
            onChange={handleChange}
            className="w-full border p-4 rounded-2xl"
          />

          <textarea
            name="why_join"
            placeholder="Why do you want this job?"
            rows="5"
            onChange={handleChange}
            className="w-full border p-4 rounded-2xl"
          />

          <div>

            <label className="block mb-3 font-semibold">
              Upload Resume
            </label>

            <input
              type="file"
              onChange={handleFileChange}
              className="w-full"
            />

          </div>

          <button
            type="submit"
            className="w-full bg-black text-white py-4 rounded-2xl hover:bg-gray-800 transition duration-300"
          >

            {loading ? "Submitting..." : "Submit Application"}

          </button>

        </form>

      </div>

    </div>
  );
}

export default ApplyJob;