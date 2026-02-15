import { useNavigate } from 'react-router-dom';
import { Code, Video, TrendingUp } from 'lucide-react';

function LandingPage() {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Code className="w-12 h-12 text-primary" />,
      title: 'Practice Problems',
      description: 'Solve coding challenges tailored to placement interviews'
    },
    {
      icon: <Video className="w-12 h-12 text-primary" />,
      title: 'Mock Interviews',
      description: 'Simulate real interview scenarios with AI-powered feedback'
    },
    {
      icon: <TrendingUp className="w-12 h-12 text-primary" />,
      title: 'Track Progress',
      description: 'Monitor your improvement with detailed analytics and insights'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white">
      <section className="container mx-auto px-6 py-20 text-center">
        <h1 className="text-6xl font-bold text-gray-900 mb-6">
          Ace Your Placement
        </h1>
        <p className="text-2xl text-gray-600 mb-10 max-w-2xl mx-auto">
          Practice, assess, and prepare for your dream job
        </p>
        <button
          onClick={() => navigate('/dashboard')}
          className="bg-primary hover:bg-indigo-700 text-white font-semibold px-8 py-4 rounded-lg text-lg transition-colors"
        >
          Get Started
        </button>
      </section>

      <section className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="bg-gray-100 py-8 mt-20">
        <div className="container mx-auto px-6 text-center text-gray-600">
          <p>&copy; 2026 Placement Readiness Platform. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;
