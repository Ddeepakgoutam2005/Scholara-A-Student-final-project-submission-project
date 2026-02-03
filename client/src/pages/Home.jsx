import { Link } from 'react-router-dom';
import heroImg from '../images/student-using-online-portal-illustration-svg-download-png-12113451.webp';
import studentImg from '../images/4202860.webp';
import facultyImg from '../images/6858e41194a80371cee0288d_Top Campus Management Software Features for Higher Education (1).jpg';
import featureImg from '../images/weekly-ui_007-feature.png';
import aiImg from '../images/BGJxd9YhMsff45m5OCqfXoF7qy8dIrfI_ZOwOKY058GGsne7JsgK8dzYQL6Fx_FHd2Xgx1s36C0tIM8DUGxeuuJmowNnAnUvU3FscJa6FRw.jpeg'; // Assuming abstract/tech

const Home = () => {
  return (
    <div className="bg-gray-50 min-h-screen font-sans">
      {/* Hero Section */}
      <section className="bg-white">
        <div className="container mx-auto px-6 py-16 flex flex-col-reverse md:flex-row items-center">
          <div className="w-full md:w-1/2">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6 leading-tight">
              Welcome to <span className="text-blue-600">Scholara</span>
            </h1>
            <p className="text-gray-600 text-lg mb-8">
              "Turning Ideas into Reality. Where Innovation Meets Execution."
            </p>
            <p className="text-gray-500 mb-8">
              Streamline your final year projects with our AI-powered submission and review platform. 
              Connect with faculty, get instant feedback, and showcase your innovation.
            </p>
            <div className="flex gap-4">
              <Link to="/register" className="bg-blue-600 text-white px-8 py-3 rounded-full hover:bg-blue-700 transition shadow-lg font-semibold">
                Get Started
              </Link>
              <Link to="/login" className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-full hover:bg-blue-50 transition font-semibold">
                Login
              </Link>
            </div>
          </div>
          <div className="w-full md:w-1/2 mb-10 md:mb-0 flex justify-center">
            <img src={heroImg} alt="Student Portal" className="w-4/5 max-w-md drop-shadow-2xl rounded-lg" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-16">Why Choose Scholara?</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Feature 1 */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300">
            <div className="h-48 overflow-hidden">
                <img src={studentImg} alt="Student Workflow" className="w-full h-full object-cover" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2 text-blue-800">For Students</h3>
              <p className="text-gray-600">
                Submit proposals seamlessly, track approval status in real-time, and manage versioned PDF reports with ease.
              </p>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300">
            <div className="h-48 overflow-hidden">
                <img src={facultyImg} alt="Faculty Management" className="w-full h-full object-cover" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2 text-blue-800">For Faculty</h3>
              <p className="text-gray-600">
                Create project requests, review submissions efficiently, and provide structured feedback to guide students.
              </p>
            </div>
          </div>

          {/* Feature 3 */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300">
            <div className="h-48 overflow-hidden">
                <img src={aiImg} alt="AI Analysis" className="w-full h-full object-cover" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2 text-blue-800">AI-Powered Insights</h3>
              <p className="text-gray-600">
                Get instant, automated analysis of your project reports. Check for completeness, quality, and alignment with your proposal.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="bg-blue-900 text-white py-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-serif italic mb-4">"Education is the passport to the future, for tomorrow belongs to those who prepare for it today."</h2>
          <p className="text-blue-200">- Malcolm X</p>
        </div>
      </section>

      {/* Tech Stack / Dashboard Preview */}
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center">
            <div className="w-full md:w-1/2 mb-8 md:mb-0">
                <img src={featureImg} alt="Dashboard Preview" className="rounded-lg shadow-2xl" />
            </div>
            <div className="w-full md:w-1/2 md:pl-12">
                <h2 className="text-3xl font-bold mb-6 text-gray-800">Modern Interface, Powerful Tools</h2>
                <ul className="space-y-4 text-gray-700">
                    <li className="flex items-center">
                        <span className="bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center mr-3">✓</span>
                        Intuitive Dashboard
                    </li>
                    <li className="flex items-center">
                        <span className="bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center mr-3">✓</span>
                        Real-time Notifications
                    </li>
                    <li className="flex items-center">
                        <span className="bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center mr-3">✓</span>
                        Secure Document Handling
                    </li>
                    <li className="flex items-center">
                        <span className="bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center mr-3">✓</span>
                        Automated Grading Assistance
                    </li>
                </ul>
            </div>
        </div>
      </section>

      <footer className="bg-gray-800 text-white py-8 text-center">
        <p>&copy; 2024 Scholara Project System. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home;
