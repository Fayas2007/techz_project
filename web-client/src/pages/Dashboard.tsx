import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');

  const handleLogout = () => {
    // Handle logout logic here
    navigate('/');
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 hero-gradient -z-10"></div>
      
      {/* Diagonal Shape */}
      <div className="absolute top-0 right-0 w-1/2 h-full polygon-shape -z-10"></div>
      {/* Sidebar */}
      <div className="fixed left-0 top-0 h-full w-64 bg-white shadow-lg">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-teal-800">TEXTIZER</h1>
        </div>
        <nav className="mt-8">
          <div 
            className={`flex items-center px-6 py-3 cursor-pointer ${activeTab === 'dashboard' ? 'bg-teal-50 text-teal-700 border-r-4 border-teal-500' : 'text-gray-600 hover:bg-gray-50'}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
            Dashboard
          </div>
          <div 
            className={`flex items-center px-6 py-3 cursor-pointer ${activeTab === 'history' ? 'bg-teal-50 text-teal-700 border-r-4 border-teal-500' : 'text-gray-600 hover:bg-gray-50'}`}
            onClick={() => setActiveTab('history')}
          >
            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            History
          </div>
          <div 
            className="flex items-center px-6 py-3 text-gray-600 hover:bg-gray-50 cursor-pointer mt-auto absolute bottom-0 w-full border-t"
            onClick={handleLogout}
          >
            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Logout
          </div>
        </nav>
      </div>

      {/* Main Content */}
      <div className="ml-64 p-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-teal-700 to-teal-600 text-white px-8 py-4 rounded-t-xl flex justify-between items-center">
          <h1 className="text-xl font-semibold tracking-wider">WELCOME TO DASHBOARD</h1>
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-teal-700 font-bold">
              U
            </div>
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="flex flex-col md:flex-row gap-8 mt-8">
          {/* Left Panel */}
          <div className="bg-white rounded-xl shadow-lg p-6 flex-1">
            <div className="bg-teal-50 text-teal-700 text-sm font-medium px-4 py-2 rounded-full inline-block mb-6">
              GET STARTED WITH LOG CONVERSION
            </div>
            
            <div className="space-y-6">
              <button className="w-full flex items-center justify-between bg-gradient-to-r from-teal-600 to-teal-500 text-white px-6 py-4 rounded-xl shadow-md hover:shadow-lg transform hover:-translate-y-1 transition-all duration-200">
                <span>Create New Entry</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
              
              <button className="w-full flex items-center justify-between bg-gradient-to-r from-teal-600 to-teal-500 text-white px-6 py-4 rounded-xl shadow-md hover:shadow-lg transform hover:-translate-y-1 transition-all duration-200">
                <span>Edit Entry</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
              
              <button className="w-full flex items-center justify-between bg-gradient-to-r from-teal-600 to-teal-500 text-white px-6 py-4 rounded-xl shadow-md hover:shadow-lg transform hover:-translate-y-1 transition-all duration-200">
                <span>Edit Question Template</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>
          </div>

          {/* Right Panel */}
          <div className="bg-white rounded-xl shadow-lg p-6 flex-1">
            <div className="bg-gray-100 text-gray-700 text-sm font-medium px-4 py-2 rounded-full inline-block mb-6">
              CURRENT PROJECTS
            </div>
            
            <div className="flex items-center justify-center h-64 border-2 border-dashed border-gray-200 rounded-xl">
              <p className="text-gray-400">No projects yet. Create your first project to get started.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
