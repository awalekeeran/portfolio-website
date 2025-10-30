const About = () => {
  const skills = {
    'Languages': ['TypeScript', 'JavaScript', 'Python', 'Java', 'Go'],
    'Frontend': ['React', 'Next.js', 'Vue.js', 'Tailwind CSS', 'Redux'],
    'Backend': ['Node.js', 'Express', 'FastAPI', 'Django', 'Spring Boot'],
    'Databases': ['PostgreSQL', 'MongoDB', 'Redis', 'MySQL', 'Elasticsearch'],
    'DevOps': ['Docker', 'Kubernetes', 'AWS', 'GitHub Actions', 'Terraform'],
    'Tools': ['Git', 'VS Code', 'Jira', 'Figma', 'Postman'],
  };

  return (
    <div className="container-custom py-16">
      <div className="max-w-4xl mx-auto">
        {/* Introduction */}
        <section className="mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About Me</h1>
          <div className="prose-custom">
            <p className="text-lg">
              I'm a Senior Software Engineer with a passion for building scalable, 
              user-centric applications. With years of experience in full-stack development, 
              I specialize in creating robust solutions that solve real-world problems.
            </p>
            <p className="text-lg">
              My journey in software engineering has taken me through various domains, 
              from e-commerce platforms to enterprise SaaS applications. I believe in 
              writing clean, maintainable code and following best practices that stand 
              the test of time.
            </p>
            <p className="text-lg">
              When I'm not coding, I enjoy contributing to open-source projects, 
              mentoring junior developers, and staying up-to-date with the latest 
              technology trends.
            </p>
          </div>
        </section>

        {/* Skills */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8">Technical Skills</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className="card">
                <h3 className="text-xl font-bold mb-4 text-primary-600 dark:text-primary-400">
                  {category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {items.map(skill => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Experience Timeline */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8">Experience</h2>
          <div className="space-y-8">
            <div className="border-l-2 border-primary-600 pl-6">
              <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                2020 - Present
              </div>
              <h3 className="text-xl font-bold mb-2">Senior Software Engineer</h3>
              <p className="text-primary-600 dark:text-primary-400 mb-3">
                Tech Company Inc.
              </p>
              <p className="text-gray-600 dark:text-gray-300">
                Leading development of enterprise-level applications, mentoring team members, 
                and architecting scalable solutions using modern technologies.
              </p>
            </div>

            <div className="border-l-2 border-primary-600 pl-6">
              <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                2018 - 2020
              </div>
              <h3 className="text-xl font-bold mb-2">Software Engineer</h3>
              <p className="text-primary-600 dark:text-primary-400 mb-3">
                StartUp Solutions
              </p>
              <p className="text-gray-600 dark:text-gray-300">
                Developed full-stack applications, implemented CI/CD pipelines, 
                and collaborated with cross-functional teams to deliver high-quality products.
              </p>
            </div>

            <div className="border-l-2 border-primary-600 pl-6">
              <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                2016 - 2018
              </div>
              <h3 className="text-xl font-bold mb-2">Junior Software Engineer</h3>
              <p className="text-primary-600 dark:text-primary-400 mb-3">
                Web Agency Co.
              </p>
              <p className="text-gray-600 dark:text-gray-300">
                Built responsive web applications, worked with various client projects, 
                and gained experience in modern web development practices.
              </p>
            </div>
          </div>
        </section>

        {/* Education */}
        <section>
          <h2 className="text-3xl font-bold mb-8">Education</h2>
          <div className="card">
            <h3 className="text-xl font-bold mb-2">Bachelor of Science in Computer Science</h3>
            <p className="text-primary-600 dark:text-primary-400 mb-2">University Name</p>
            <p className="text-gray-600 dark:text-gray-400">2012 - 2016</p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
