import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BiMoon, BiSun, BiStar, BiTrendingUp } from 'react-icons/bi';
import PathwayCard from '../../components/courses/PathwayCard';
import DashboardPanels from '../../components/courses/DashboardPanels';
import ResourceGrid from '../../components/courses/ResourceGrid';
import RoadmapPanel from '../../components/courses/RoadmapPanel';
import { UserData } from '../../context/UserContext';
import { useDarkMode } from '../../context/DarkModeContext';

const Courses = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activePathway, setActivePathway] = useState('python-dev');
  const { user } = UserData();
  const { darkMode, toggleDarkMode } = useDarkMode();

  const pathways = [
    {
      id: 'python-dev',
      title: 'Python Development',
      accent: 'from-cyan-500 to-blue-600',
      level: 'Beginner to Advanced',
      description: 'Code smarter with Python, build web apps, automate workflows, and solve real programming problems.',
      completion: 78,
      modules: 18,
      duration: '7 months',
      features: ['OOP', 'Flask/Django', 'APIs', 'DSA', 'Projects'],
      roadmap: [
        {
          title: 'Python Basics',
          description: 'Core syntax, data types, and scripting fundamentals.',
          locked: false,
          topics: ['Variables', 'Control Flow', 'Functions', 'Data Structures'],
          resources: [
            { name: 'GeeksforGeeks Python', url: 'https://www.geeksforgeeks.org/python-programming-language/' },
            { name: 'freeCodeCamp Python', url: 'https://www.freecodecamp.org/learn/' }
          ]
        },
        {
          title: 'OOP & Modular Design',
          description: 'Build reusable code with classes, inheritance, and modules.',
          locked: false,
          topics: ['Classes', 'Inheritance', 'Encapsulation', 'Design Patterns'],
          resources: [
            { name: 'HackerRank Python', url: 'https://www.hackerrank.com/domains/python' },
            { name: 'W3Schools Python', url: 'https://www.w3schools.com/python/' }
          ]
        },
        {
          title: 'File Handling',
          description: 'Read and write files, process datasets and logs.',
          locked: false,
          topics: ['File I/O', 'CSV', 'JSON', 'Serialization'],
          resources: []
        },
        {
          title: 'Flask / Django',
          description: 'Develop production-ready web apps and APIs.',
          locked: true,
          topics: ['Routing', 'Templates', 'Middlewares', 'Authentication'],
          resources: []
        },
        {
          title: 'APIs & Integrations',
          description: 'Build REST APIs and connect with third-party services.',
          locked: true,
          topics: ['REST', 'Auth', 'Webhooks', 'Microservices'],
          resources: []
        },
        {
          title: 'Projects & DSA',
          description: 'Solve coding problems and ship portfolio-ready apps.',
          locked: true,
          topics: ['Algorithms', 'Deployments', 'Testing', 'Projects'],
          resources: []
        }
      ]
    },
    {
      id: 'web-dev',
      title: 'Web Development',
      accent: 'from-cyan-500 to-sky-600',
      level: 'Beginner to Advanced',
      description: 'Build stunning responsive websites and full-stack applications with modern web tools.',
      completion: 53,
      modules: 22,
      duration: '9 months',
      features: ['HTML/CSS', 'React', 'Node.js', 'MongoDB', 'Deployment'],
      roadmap: [
        {
          title: 'HTML & CSS',
          description: 'Structure beautiful interfaces with responsive design.',
          locked: false,
          topics: ['Flexbox', 'Grid', 'Accessibility', 'Animations'],
          resources: [
            { name: 'MDN Docs', url: 'https://developer.mozilla.org/' },
            { name: 'freeCodeCamp Web Dev', url: 'https://www.freecodecamp.org/learn/' }
          ]
        },
        {
          title: 'Modern JavaScript',
          description: 'Write expressive and productive JavaScript applications.',
          locked: false,
          topics: ['ES6+', 'Async', 'DOM', 'Fetch API'],
          resources: [
            { name: 'GeeksforGeeks Web Dev', url: 'https://www.geeksforgeeks.org/web-development/' },
            { name: 'Roadmap.sh', url: 'https://roadmap.sh/' }
          ]
        },
        {
          title: 'React & SPA Architecture',
          description: 'Create fast client-side experiences with React.',
          locked: true,
          topics: ['Hooks', 'State', 'Routing', 'API Integration'],
          resources: []
        },
        {
          title: 'Backend with Node.js',
          description: 'Implement secure backend services and REST APIs.',
          locked: true,
          topics: ['Express', 'Authentication', 'Database', 'Security'],
          resources: []
        },
        {
          title: 'Database & Deployment',
          description: 'Ship full-stack apps and scale them in the cloud.',
          locked: true,
          topics: ['MongoDB', 'Deployment', 'CI/CD', 'Monitoring'],
          resources: []
        }
      ]
    },
    {
      id: 'data-science',
      title: 'Data Science',
      accent: 'from-emerald-500 to-cyan-500',
      level: 'Beginner to Advanced',
      description: 'Analyze data, visualize insights, and build ML models that deliver impact.',
      completion: 34,
      modules: 20,
      duration: '8 months',
      features: ['NumPy', 'Pandas', 'ML', 'Deep Learning', 'Kaggle'],
      roadmap: [
        {
          title: 'Python for Data Science',
          description: 'Use Python to manipulate and explore data.',
          locked: false,
          topics: ['NumPy', 'Pandas', 'Data Cleaning', 'Exploration'],
          resources: [
            { name: 'Kaggle', url: 'https://www.kaggle.com/' },
            { name: 'GeeksforGeeks Data Science', url: 'https://www.geeksforgeeks.org/data-science-tutorial/' }
          ]
        },
        {
          title: 'Data Visualization',
          description: 'Create meaningful charts and dashboards.',
          locked: false,
          topics: ['Matplotlib', 'Seaborn', 'Plotly', 'Dashboards'],
          resources: [
            { name: 'freeCodeCamp ML', url: 'https://www.freecodecamp.org/learn/' }
          ]
        },
        {
          title: 'Machine Learning',
          description: 'Train and evaluate predictive models.',
          locked: true,
          topics: ['Regression', 'Classification', 'Validation', 'Features'],
          resources: []
        },
        {
          title: 'Deep Learning',
          description: 'Build neural networks for advanced tasks.',
          locked: true,
          topics: ['TensorFlow', 'Keras', 'CNNs', 'RNNs'],
          resources: []
        },
        {
          title: 'Projects & Datasets',
          description: 'Deliver data stories with real datasets.',
          locked: true,
          topics: ['Kaggle', 'Portfolio', 'Deployment', 'Storytelling'],
          resources: []
        }
      ]
    },
    {
      id: 'ai-ml',
      title: 'AI & Machine Learning',
      accent: 'from-cyan-500 to-blue-500',
      level: 'Intermediate to Advanced',
      description: 'Create intelligent systems, neural networks, and NLP solutions.',
      completion: 21,
      modules: 18,
      duration: '10 months',
      features: ['Neural Networks', 'TensorFlow', 'NLP', 'AI Projects'],
      roadmap: [
        {
          title: 'ML Fundamentals',
          description: 'Understand machine learning theory and workflows.',
          locked: false,
          topics: ['Supervised', 'Unsupervised', 'Evaluation', 'Bias'],
          resources: [
            { name: 'Coursera AI', url: 'https://www.coursera.org/' },
            { name: 'Google AI', url: 'https://ai.google/' }
          ]
        },
        {
          title: 'Neural Networks',
          description: 'Build deep learning models from scratch.',
          locked: true,
          topics: ['Perceptrons', 'Backpropagation', 'CNNs', 'Regularization'],
          resources: []
        },
        {
          title: 'NLP & Transformers',
          description: 'Work with language models and text pipelines.',
          locked: true,
          topics: ['Tokenization', 'Embeddings', 'Transformers', 'Chatbots'],
          resources: []
        },
        {
          title: 'AI Product Projects',
          description: 'Build end-to-end AI applications with impact.',
          locked: true,
          topics: ['Deployment', 'Monitoring', 'Ethics', 'MLOps'],
          resources: []
        }
      ]
    },
    {
      id: 'cybersecurity',
      title: 'Cybersecurity',
      accent: 'from-slate-700 to-cyan-500',
      level: 'Beginner to Advanced',
      description: 'Secure applications, hack ethically, and master defensive operations.',
      completion: 48,
      modules: 16,
      duration: '6 months',
      features: ['Networking', 'Linux', 'Ethical Hacking', 'Labs'],
      roadmap: [
        {
          title: 'Networking Basics',
          description: 'Learn network architecture, protocols, and secure configuration.',
          locked: false,
          topics: ['TCP/IP', 'DNS', 'Firewalls', 'VPNs'],
          resources: [
            { name: 'Cisco Skills For All', url: 'https://skillsforall.com/' },
            { name: 'TryHackMe', url: 'https://tryhackme.com/' }
          ]
        },
        {
          title: 'Linux & Terminal',
          description: 'Master command-line tools for security workflows.',
          locked: false,
          topics: ['Shell', 'Permissions', 'Network Tools', 'Scripting'],
          resources: []
        },
        {
          title: 'Web Application Security',
          description: 'Defend against common web threats and vulnerabilities.',
          locked: true,
          topics: ['OWASP', 'XSS', 'SQLi', 'CSRF'],
          resources: [
            { name: 'OWASP', url: 'https://owasp.org/' },
            { name: 'PortSwigger', url: 'https://portswigger.net/web-security' }
          ]
        },
        {
          title: 'Ethical Hacking Labs',
          description: 'Practice in real lab environments and capture the flag challenges.',
          locked: true,
          topics: ['Burp Suite', 'Recon', 'Exploitation', 'Report Writing'],
          resources: [
            { name: 'Hack The Box', url: 'https://www.hackthebox.com/' }
          ]
        }
      ]
    },
    {
      id: 'java-dev',
      title: 'Java Development',
      accent: 'from-amber-500 to-orange-600',
      level: 'Beginner to Advanced',
      description: 'Build scalable Java applications for enterprise and backend systems.',
      completion: 32,
      modules: 14,
      duration: '8 months',
      features: ['Core Java', 'Collections', 'Spring Boot', 'JDBC'],
      roadmap: [
        {
          title: 'Core Java',
          description: 'Learn Java fundamentals and object-oriented design.',
          locked: false,
          topics: ['Syntax', 'OOP', 'Exceptions', 'Collections'],
          resources: [
            { name: 'GeeksforGeeks Java', url: 'https://www.geeksforgeeks.org/java/' },
            { name: 'W3Schools Java', url: 'https://www.w3schools.com/java/' }
          ]
        },
        {
          title: 'JDBC & Databases',
          description: 'Connect Java apps with relational databases.',
          locked: false,
          topics: ['JDBC', 'SQL', 'Transactions', 'ORM'],
          resources: []
        },
        {
          title: 'Spring Boot',
          description: 'Build enterprise APIs and microservices with Spring.',
          locked: true,
          topics: ['Spring Core', 'REST', 'Security', 'Deployment'],
          resources: [
            { name: 'HackerRank Java', url: 'https://www.hackerrank.com/domains/java' }
          ]
        },
        {
          title: 'Java Projects',
          description: 'Ship backend systems and complete Java applications.',
          locked: true,
          topics: ['Project Planning', 'Testing', 'CI/CD', 'Deployment'],
          resources: []
        }
      ]
    },
    {
      id: 'ui-ux',
      title: 'UI/UX Design',
      accent: 'from-cyan-500 to-sky-600',
      level: 'Beginner to Intermediate',
      description: 'Design beautiful digital experiences with user-first thinking and visual polish.',
      completion: 62,
      modules: 10,
      duration: '5 months',
      features: ['Design Systems', 'Prototyping', 'Research', 'Portfolio'],
      roadmap: [
        {
          title: 'Design Fundamentals',
          description: 'Learn visual hierarchy, color, and layout best practices.',
          locked: false,
          topics: ['Typography', 'Spacing', 'Contrast', 'Layouts'],
          resources: []
        },
        {
          title: 'Prototyping & Tools',
          description: 'Create interactive screens and flows with modern tools.',
          locked: false,
          topics: ['Figma', 'Prototyping', 'Wireframes', 'Design Systems'],
          resources: []
        },
        {
          title: 'User Research',
          description: 'Collect feedback and validate design decisions.',
          locked: true,
          topics: ['Interviews', 'Surveys', 'Testing', 'Iterations'],
          resources: []
        }
      ]
    }
  ];

  const resources = [
    { name: 'GeeksforGeeks', url: 'https://www.geeksforgeeks.org/', icon: '??', description: 'CS fundamentals and coding practice' },
    { name: 'freeCodeCamp', url: 'https://www.freecodecamp.org/', icon: '??', description: 'Free coding bootcamps and certifications' },
    { name: 'HackerRank', url: 'https://www.hackerrank.com/', icon: '??', description: 'Coding challenges and interviews' },
    { name: 'LeetCode', url: 'https://leetcode.com/', icon: '??', description: 'Algorithm and data structure problems' },
    { name: 'Codecademy', url: 'https://www.codecademy.com/', icon: '??', description: 'Interactive coding lessons' },
    { name: 'Coursera', url: 'https://www.coursera.org/', icon: '??', description: 'University-level courses online' },
    { name: 'W3Schools', url: 'https://www.w3schools.com/', icon: '??', description: 'Web development tutorials' },
    { name: 'TryHackMe', url: 'https://tryhackme.com/', icon: '??', description: 'Cybersecurity learning platform' },
    { name: 'Hack The Box', url: 'https://www.hackthebox.com/', icon: '??', description: 'Penetration testing labs' },
    { name: 'Kaggle', url: 'https://www.kaggle.com/', icon: '??', description: 'Data science competitions' },
    { name: 'MDN Web Docs', url: 'https://developer.mozilla.org/', icon: '??', description: 'Web standards documentation' },
    { name: 'Roadmap.sh', url: 'https://roadmap.sh/', icon: '???', description: 'Developer learning roadmaps' },
    { name: 'Cisco Skills For All', url: 'https://skillsforall.com/', icon: '??', description: 'Networking and IT skills' },
    { name: 'AWS Skill Builder', url: 'https://explore.skillbuilder.aws/', icon: '??', description: 'AWS cloud training' },
    { name: 'Google Developers', url: 'https://developers.google.com/', icon: '??', description: 'Google developer resources' }
  ];

  const userProgress = [
    { course: 'Python Basics', percentage: 75 },
    { course: 'Web Development', percentage: 45 },
    { course: 'Data Science', percentage: 20 }
  ];

  const dailyChallenge = {
    title: 'Two Sum Problem',
    description: 'Solve the classic Two Sum algorithm challenge on LeetCode'
  };

  const upcomingEvents = [
    { title: 'React Conference 2024', date: '2024-06-15', platform: 'Online' },
    { title: 'AI Summit', date: '2024-07-20', platform: 'Virtual' },
    { title: 'Cybersecurity Workshop', date: '2024-08-10', platform: 'In-person' }
  ];

  const trendingTech = ['React 18', 'TypeScript', 'Next.js', 'AI/ML', 'Web3', 'Cloud Native', 'DevOps'];

  const filteredPathways = pathways.filter((pathway) => {
    const matchesSearch = pathway.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pathway.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || pathway.level.toLowerCase().includes(selectedCategory.toLowerCase());
    return matchesSearch && matchesCategory;
  });

  const selectedPathway = pathways.find((pathway) => pathway.id === activePathway) || pathways[0];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-8 shadow-2xl shadow-cyan-500/10 mb-10"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.24),_transparent_35%)] pointer-events-none" />
          <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl" />
          <div className="relative grid gap-6 lg:grid-cols-[1.5fr_1fr] items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-400/80 mb-4">Premium Learning Hub</p>
              <h1 className="text-5xl font-semibold tracking-tight text-white mb-5 leading-tight">Learning Pathways for Modern Tech Careers</h1>
              <p className="max-w-2xl text-lg text-slate-300 mb-8">Explore curated pathways with step-by-step roadmaps, locked milestone progression, live challenges, and growth metrics inspired by premium SaaS dashboards.</p>
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <p className="text-sm uppercase text-slate-400">Active pathways</p>
                  <p className="mt-3 text-3xl font-semibold text-white">8</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <p className="text-sm uppercase text-slate-400">Avg completion</p>
                  <p className="mt-3 text-3xl font-semibold text-white">47%</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <p className="text-sm uppercase text-slate-400">Expert resources</p>
                  <p className="mt-3 text-3xl font-semibold text-white">15+</p>
                </div>
              </div>
            </div>
            <div className="rounded-[1.75rem] border border-white/10 bg-slate-950/90 p-6 shadow-2xl shadow-cyan-500/5">
              <p className="text-sm text-cyan-300 uppercase tracking-[0.3em] mb-3">Pathway spotlight</p>
              <p className="text-lg font-semibold text-white mb-4">{selectedPathway.title}</p>
              <div className="grid gap-3">
                <div className="rounded-3xl bg-slate-900/90 p-4 border border-white/5">
                  <p className="text-xs uppercase text-slate-500">Completion</p>
                  <div className="mt-3 h-3 rounded-full bg-slate-800 overflow-hidden">
                    <div className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500" style={{ width: `${selectedPathway.completion}%` }} />
                  </div>
                  <p className="mt-2 text-sm text-slate-300">{selectedPathway.completion}% finished</p>
                </div>
                <div className="rounded-3xl bg-slate-900/90 p-4 border border-white/5">
                  <p className="text-xs uppercase text-slate-500">Core focus</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {selectedPathway.features.map((feature) => (
                      <span key={feature} className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">{feature}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="flex flex-col xl:flex-row gap-6 mb-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="grid flex-1 gap-6 lg:grid-cols-2"
          >
            {filteredPathways.slice(0, 4).map((pathway) => (
              <PathwayCard key={pathway.id} pathway={pathway} progress={pathway.completion || 0} onSelect={() => setActivePathway(pathway.id)} active={activePathway === pathway.id} />
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex-1 rounded-[2rem] border border-white/10 bg-slate-950/95 p-6 shadow-2xl shadow-indigo-500/10"
          >
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Selected Pathway</p>
                <h2 className="text-3xl font-semibold text-white">{selectedPathway.title}</h2>
              </div>
              <button
                type="button"
                onClick={toggleDarkMode}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-900/80 px-4 py-2 text-sm text-slate-100 transition hover:border-cyan-400/40 hover:bg-slate-800"
              >
                {darkMode ? <BiSun size={18} /> : <BiMoon size={18} />} {darkMode ? 'Light' : 'Dark'}
              </button>
            </div>
            <p className="text-slate-300 mb-6">{selectedPathway.description}</p>
            <div className="grid gap-4 sm:grid-cols-2 mb-6">
              <div className="rounded-3xl border border-white/10 bg-white/5 px-4 py-5">
                <p className="text-sm uppercase text-slate-500">Progress</p>
                <p className="mt-2 text-2xl font-semibold text-white">{selectedPathway.completion}%</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 px-4 py-5">
                <p className="text-sm uppercase text-slate-500">Duration</p>
                <p className="mt-2 text-2xl font-semibold text-white">{selectedPathway.duration}</p>
              </div>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">
              <div className="mb-4 flex items-center gap-3 text-slate-200">
                <BiStar size={20} className="text-cyan-400" />
                <span className="font-semibold">Roadmap Insights</span>
              </div>
              <RoadmapPanel pathway={selectedPathway} />
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-[1fr_420px] gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="rounded-[2rem] border border-white/10 bg-slate-950/95 p-6 shadow-2xl shadow-cyan-500/10">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Track your growth</p>
                  <h2 className="text-2xl font-semibold text-white">Designed for career momentum</h2>
                </div>
                <span className="rounded-full bg-white/5 px-4 py-2 text-sm text-slate-300">Premium</span>
              </div>
              <p className="text-slate-400 mb-6">From beginner foundations to advanced projects, these pathways were designed to help learners progress with clarity and structure.</p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-slate-900/80 p-5 border border-white/10">
                  <p className="text-sm uppercase text-slate-500">Certification Ready</p>
                  <p className="mt-3 text-xl font-semibold text-white">Badge & certificate journeys</p>
                </div>
                <div className="rounded-3xl bg-slate-900/80 p-5 border border-white/10">
                  <p className="text-sm uppercase text-slate-500">Daily Practice</p>
                  <p className="mt-3 text-xl font-semibold text-white">Quizzes, labs, and coding exercises</p>
                </div>
              </div>
            </div>

            <ResourceGrid resources={resources} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="rounded-[2rem] border border-white/10 bg-slate-950/95 p-6 shadow-2xl shadow-cyan-500/10"
          >
            <div className="mb-4 flex items-center gap-3 text-slate-100">
              <BiTrendingUp size={22} className="text-cyan-400" />
              <h2 className="text-2xl font-semibold">Weekly Impact</h2>
            </div>
            <div className="space-y-4">
              <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">
                <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Live goal</p>
                <p className="mt-3 text-lg font-semibold text-white">Finish 3 pathway milestones this week</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">
                <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Trending skills</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {['React', 'Python', 'ML', 'Cybersecurity', 'UX'].map((item) => (
                    <span key={item} className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-300">{item}</span>
                  ))}
                </div>
              </div>
              <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">
                <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Next milestone</p>
                <p className="mt-3 text-lg font-semibold text-white">Launch a Python API project</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Courses;
