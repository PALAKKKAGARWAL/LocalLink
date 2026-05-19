import { BrowserRouter, Routes, Route } from "react-router-dom";
import ManageJobs from "./components/ManageJobs";
import PostJob from "./components/PostJob";
import ViewApplicants from "./components/ViewApplicants";
import ApplyJob from "./components/ApplyJob";
import JobSeekerDashboard from "./components/JobSeekerDashboard";
import EmployerDashboard from "./components/EmployerDashboard";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Signup from "./components/Signup";
import Login from "./components/Login";
import Jobs from "./components/Jobs";

function App() {

  return (

    <BrowserRouter>

      <div className="bg-gray-100 min-h-screen">

        <Navbar />

        <Routes>
          
          <Route path="/" element={<Hero />} />

          <Route path="/signup" element={<Signup />} />

          <Route path="/login" element={<Login />} />

          <Route path="/jobs" element={<Jobs />} />

          <Route path="/employer-dashboard" element={<EmployerDashboard />} />
          <Route path="/job-seeker-dashboard" element={<JobSeekerDashboard />} />
          <Route path="/apply-job" element={<ApplyJob />} />
          <Route path="/view-applicants" element={<ViewApplicants />} />
          <Route path="/post-job" element={<PostJob />} />
          <Route path="/manage-jobs" element={<ManageJobs />} />

        </Routes>

      </div>

    </BrowserRouter>
  );
}

export default App;