import { Link } from 'react-router-dom';
import { ArrowRight, Code, Briefcase, BookOpen } from 'lucide-react';

const Home = () => {
  return (
    <div className="container-custom py-16 md:py-24">
      {/* Hero Section */}
      <section className="text-center mb-20">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary-600 to-blue-600 bg-clip-text text-transparent">
          Senior Software Engineer
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
          Building scalable solutions and crafting exceptional digital experiences
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/projects" className="btn-primary inline-flex items-center justify-center">
            View Projects <ArrowRight className="ml-2" size={20} />
          </Link>
          <Link to="/contact" className="btn-secondary inline-flex items-center justify-center">
            Get In Touch
          </Link>
        </div>
      </section>

      {/* Features Grid */}
      <section className="grid md:grid-cols-3 gap-8 mb-20">
        <div className="card text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 dark:bg-primary-900/20 rounded-full mb-4">
            <Code className="text-primary-600 dark:text-primary-400" size={32} />
          </div>
          <h3 className="text-xl font-bold mb-3">Clean Code</h3>
          <p className="text-gray-600 dark:text-gray-300">
            Writing maintainable, scalable, and well-documented code following best practices
          </p>
        </div>

        <div className="card text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 dark:bg-primary-900/20 rounded-full mb-4">
            <Briefcase className="text-primary-600 dark:text-primary-400" size={32} />
          </div>
          <h3 className="text-xl font-bold mb-3">Experience</h3>
          <p className="text-gray-600 dark:text-gray-300">
            Years of experience building enterprise-level applications and leading technical teams
          </p>
        </div>

        <div className="card text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 dark:bg-primary-900/20 rounded-full mb-4">
            <BookOpen className="text-primary-600 dark:text-primary-400" size={32} />
          </div>
          <h3 className="text-xl font-bold mb-3">Knowledge Sharing</h3>
          <p className="text-gray-600 dark:text-gray-300">
            Writing technical articles and sharing insights from real-world development experiences
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary-50 dark:bg-primary-900/10 rounded-2xl p-8 md:p-12 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Let's Build Something Great</h2>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
          I'm always interested in hearing about new projects and opportunities
        </p>
        <Link to="/contact" className="btn-primary">
          Start a Conversation
        </Link>
      </section>
    </div>
  );
};

export default Home;
