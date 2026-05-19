import { useNavigate } from "react-router-dom";

function Hero() {

  const navigate = useNavigate();

  return (

    <div>

      {/* Hero Section */}

      <div className="bg-gradient-to-r from-black to-gray-900 text-white py-32 px-10 text-center">

        <h1 className="text-6xl font-bold mb-6">
          LocalLink
        </h1>

        <p className="text-2xl mb-8 text-gray-300 max-w-3xl mx-auto">

          Empowering Local Communities Through
          Verified Employment Opportunities
          and Community Contribution Recognition.

        </p>

        <button
          onClick={() => navigate("/signup")}
          className="bg-white text-black px-8 py-4 rounded-full font-semibold hover:bg-gray-300 transition duration-300"
        >

          Get Started

        </button>

      </div>

      {/* About Section */}

      <div className="py-20 px-10 bg-white text-center">

        <h2 className="text-4xl font-bold mb-6">
          What is LocalLink?
        </h2>

        <p className="text-gray-600 text-lg max-w-4xl mx-auto leading-8">

          LocalLink is a smart employment and community
          platform designed to prioritize opportunities
          for verified local citizens.

          Employers can hire trusted nearby talent while
          contributors and volunteers gain recognition
          through verified community participation.

        </p>

      </div>

      {/* Features Section */}

      <div className="py-20 px-10 bg-gray-100">

        <h2 className="text-4xl font-bold text-center mb-16">
          Our Features
        </h2>

        <div className="grid md:grid-cols-3 gap-10">

          <div className="bg-white p-8 rounded-2xl shadow-lg">

            <h3 className="text-2xl font-bold mb-4">
              Local Verification
            </h3>

            <p className="text-gray-600">

              Verify users through district and
              residency-based authentication.

            </p>

          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg">

            <h3 className="text-2xl font-bold mb-4">
              Local Hiring
            </h3>

            <p className="text-gray-600">

              Employers can prioritize trusted
              nearby candidates for jobs.

            </p>

          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg">

            <h3 className="text-2xl font-bold mb-4">
              Contributor Registry
            </h3>

            <p className="text-gray-600">

              Recognize volunteers and contributors
              helping local communities grow.

            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Hero;