import React, { useState, useEffect } from 'react';
import { LayoutDashboard, Users, PenTool, GraduationCap } from 'lucide-react';
import { StudentRegistration, GradingTask, ViewState, ClassType, GradingContentType } from './types';
import RegistrationModule from './components/RegistrationModule';
import GradingModule from './components/GradingModule';
import Dashboard from './components/Dashboard';

// Demo Data to start with (so the app isn't empty)
const DEMO_REGISTRATIONS: StudentRegistration[] = [
  { id: '1', studentId: 'STU001', name: '张伟', classType: ClassType.FULL, targetSchool: '北京大学', amount: 12800, registrationDate: '2023-09-01' },
  { id: '2', studentId: 'STU002', name: '李娜', classType: ClassType.QA, targetSchool: '清华大学', amount: 6800, registrationDate: '2023-09-05' },
];

const DEMO_TASKS: GradingTask[] = [
  { id: '1', graderId: 'T001', studentId: 'STU001', contentType: GradingContentType.ESSAY, isCompleted: false, createdAt: '2023-09-10' }
];

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewState>('registration');
  
  // Initialize state from local storage or defaults
  const [registrations, setRegistrations] = useState<StudentRegistration[]>(() => {
    const saved = localStorage.getItem('registrations');
    return saved ? JSON.parse(saved) : DEMO_REGISTRATIONS;
  });

  const [gradingTasks, setGradingTasks] = useState<GradingTask[]>(() => {
    const saved = localStorage.getItem('gradingTasks');
    return saved ? JSON.parse(saved) : DEMO_TASKS;
  });

  // Persist to local storage
  useEffect(() => {
    localStorage.setItem('registrations', JSON.stringify(registrations));
  }, [registrations]);

  useEffect(() => {
    localStorage.setItem('gradingTasks', JSON.stringify(gradingTasks));
  }, [gradingTasks]);

  const renderContent = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard registrations={registrations} gradingTasks={gradingTasks} />;
      case 'registration':
        return <RegistrationModule registrations={registrations} setRegistrations={setRegistrations} />;
      case 'grading':
        return <GradingModule gradingTasks={gradingTasks} setGradingTasks={setGradingTasks} />;
      default:
        return <RegistrationModule registrations={registrations} setRegistrations={setRegistrations} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F3F4F6] flex font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 fixed h-full z-10 hidden md:flex flex-col">
        <div className="h-16 flex items-center px-8 border-b border-gray-100">
          <GraduationCap className="w-8 h-8 text-indigo-600 mr-2" />
          <h1 className="text-xl font-bold text-gray-800 tracking-tight">KaoyanMaster</h1>
        </div>
        
        <nav className="p-4 space-y-1">
           <button
            onClick={() => setActiveView('dashboard')}
            className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors duration-200 ${
              activeView === 'dashboard' 
                ? 'bg-indigo-50 text-indigo-700' 
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
            }`}
          >
            <LayoutDashboard className="w-5 h-5 mr-3" />
            仪表盘
          </button>
          <button
            onClick={() => setActiveView('registration')}
            className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors duration-200 ${
              activeView === 'registration' 
                ? 'bg-indigo-50 text-indigo-700' 
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
            }`}
          >
            <Users className="w-5 h-5 mr-3" />
            报名登记
          </button>
          <button
            onClick={() => setActiveView('grading')}
            className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors duration-200 ${
              activeView === 'grading' 
                ? 'bg-indigo-50 text-indigo-700' 
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
            }`}
          >
            <PenTool className="w-5 h-5 mr-3" />
            批改管理
          </button>
        </nav>

        <div className="mt-auto p-4 border-t border-gray-100">
          <div className="bg-indigo-50 rounded-lg p-4">
            <h4 className="text-xs font-semibold text-indigo-800 uppercase mb-2">系统状态</h4>
            <div className="flex items-center text-xs text-indigo-600">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
              API 连接正常 (Simulated)
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-8">
        <header className="mb-8 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              {activeView === 'dashboard' && '数据概览'}
              {activeView === 'registration' && '学员报名管理'}
              {activeView === 'grading' && '作业批改中心'}
            </h2>
            <p className="text-gray-500 text-sm mt-1">欢迎回来，教务管理员。</p>
          </div>
          
          {/* Mobile Menu Toggle (Simplified for this demo) */}
          <div className="md:hidden flex space-x-4">
             <button onClick={() => setActiveView('registration')} className="p-2 bg-white rounded shadow text-indigo-600"><Users/></button>
             <button onClick={() => setActiveView('grading')} className="p-2 bg-white rounded shadow text-indigo-600"><PenTool/></button>
          </div>
        </header>

        {renderContent()}
      </main>
    </div>
  );
};

export default App;