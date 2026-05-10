import React from 'react';
import { useParams } from 'react-router-dom';
import RoadmapPanel from '../../components/courses/RoadmapPanel';

const PathwayDetail = () => {
  const { id } = useParams();

  // Same pathways data as in Courses.jsx
  const pathways = [
    {
      id: 'data-science',
      title: 'Data Science',
      icon: '📊',
      level: 'Beginner to Advanced',
      description: 'Master data analysis, machine learning, and AI with Python, statistics, and visualization tools.',
      modules: [
        {
          title: 'Python Fundamentals',
          description: 'Learn Python basics for data science',
          topics: ['Variables', 'Data Types', 'Control Flow', 'Functions'],
          resources: [
            { name: 'GeeksforGeeks', url: 'https://www.geeksforgeeks.org/' },
            { name: 'freeCodeCamp', url: 'https://www.freecodecamp.org/' }
          ]
        },
        {
          title: 'Data Analysis with Pandas',
          description: 'Manipulate and analyze data using Pandas',
          topics: ['DataFrames', 'Series', 'Data Cleaning', 'Grouping'],
          resources: [
            { name: 'Kaggle', url: 'https://www.kaggle.com/' },
            { name: 'Codecademy', url: 'https://www.codecademy.com/' }
          ]
        }
      ]
    },
    // Add other pathways with their modules...
    {
      id: 'cybersecurity',
      title: 'Cybersecurity',
      icon: '🔒',
      level: 'Beginner to Advanced',
      description: 'Learn ethical hacking, network security, and cyber defense strategies.',
      modules: [
        {
          title: 'Network Fundamentals',
          description: 'Understand networking basics and protocols',
          topics: ['TCP/IP', 'Firewalls', 'VPNs', 'Network Security'],
          resources: [
            { name: 'TryHackMe', url: 'https://tryhackme.com/' },
            { name: 'Hack The Box', url: 'https://www.hackthebox.com/' }
          ]
        }
      ]
    },
    {
      id: 'python-dev',
      title: 'Python Development',
      icon: '🐍',
      level: 'Beginner to Advanced',
      description: 'Build web apps, automate tasks, and develop software with Python.',
      modules: [
        {
          title: 'Python Basics',
          description: 'Core Python programming concepts',
          topics: ['Syntax', 'OOP', 'File Handling', 'Error Handling'],
          resources: [
            { name: 'GeeksforGeeks', url: 'https://www.geeksforgeeks.org/' },
            { name: 'HackerRank', url: 'https://www.hackerrank.com/' }
          ]
        }
      ]
    }
    // Add more as needed
  ];

  const pathway = pathways.find(p => p.id === id);

  if (!pathway) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Pathway Not Found</h1>
          <p className="text-gray-600 dark:text-gray-300">The learning pathway you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-sky-500 rounded-lg flex items-center justify-center text-white text-3xl mr-4">
              {pathway.icon}
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{pathway.title}</h1>
              <p className="text-lg text-gray-600 dark:text-gray-300">{pathway.level}</p>
            </div>
          </div>
          <p className="text-gray-700 dark:text-gray-300 text-lg">{pathway.description}</p>
        </div>

        <RoadmapPanel pathway={pathway} />
      </div>
    </div>
  );
};

export default PathwayDetail;