import React, { useState, useEffect } from 'react';
import { User, Brain, Target, TrendingUp, BookOpen, MapPin, Star, ChevronRight, Award, Briefcase, Users, Clock, DollarSign, GraduationCap, Lightbulb } from 'lucide-react';

const CareerAdvisor = () => {
  const [currentStep, setCurrentStep] = useState('profile');
  const [userProfile, setUserProfile] = useState({
    name: '',
    age: '',
    location: '',
    education: '',
    interests: [],
    skills: [],
    workStyle: '',
    careerStage: '',
    salaryExpectation: '',
    preferredIndustries: []
  });
  const [recommendations, setRecommendations] = useState([]);
  const [selectedCareer, setSelectedCareer] = useState(null);

  // Sample data for Indian job market
  const interests = [
    'Technology & Programming', 'Healthcare & Medicine', 'Finance & Banking', 
    'Creative Arts & Design', 'Education & Training', 'Business & Management',
    'Engineering & Manufacturing', 'Digital Marketing', 'Data & Analytics',
    'Environmental Science', 'Media & Entertainment', 'Agriculture & Food Tech'
  ];

  const skills = [
    'Python Programming', 'Data Analysis', 'Communication', 'Leadership',
    'Project Management', 'Digital Marketing', 'Financial Analysis', 'UI/UX Design',
    'Machine Learning', 'Sales', 'Problem Solving', 'Team Collaboration',
    'Content Writing', 'Cloud Computing', 'Research', 'Customer Service'
  ];

  const locations = [
    'Bangalore', 'Mumbai', 'Delhi NCR', 'Hyderabad', 'Chennai', 'Pune',
    'Kolkata', 'Ahmedabad', 'Kochi', 'Chandigarh', 'Remote Work', 'Any Location'
  ];

  const careerDatabase = {
    'Data Scientist': {
      match: 95,
      growth: 'High',
      salary: '₹8-25 LPA',
      description: 'Analyze complex data to help organizations make informed decisions',
      requiredSkills: ['Python Programming', 'Data Analysis', 'Machine Learning', 'Statistics'],
      emergingSkills: ['MLOps', 'Deep Learning', 'Cloud Platforms', 'Data Visualization'],
      careerPath: ['Junior Data Analyst', 'Data Scientist', 'Senior Data Scientist', 'Data Science Manager'],
      industries: ['Technology', 'Finance', 'Healthcare', 'E-commerce'],
      locations: ['Bangalore', 'Mumbai', 'Hyderabad', 'Delhi NCR'],
      futureOutlook: 'Exceptional growth expected with AI/ML adoption across industries',
      certifications: ['Google Cloud ML Engineer', 'AWS ML Specialty', 'Microsoft Azure AI'],
      companies: ['Google', 'Microsoft', 'Flipkart', 'Zomato', 'Paytm']
    },
    'Product Manager': {
      match: 88,
      growth: 'High',
      salary: '₹12-35 LPA',
      description: 'Lead product development from conception to launch',
      requiredSkills: ['Project Management', 'Communication', 'Data Analysis', 'Leadership'],
      emergingSkills: ['AI Product Strategy', 'Growth Hacking', 'User Research', 'Agile Methodologies'],
      careerPath: ['Associate PM', 'Product Manager', 'Senior PM', 'VP of Product'],
      industries: ['Technology', 'Fintech', 'E-commerce', 'Healthcare Tech'],
      locations: ['Bangalore', 'Mumbai', 'Delhi NCR', 'Pune'],
      futureOutlook: 'Strong demand as companies focus on digital transformation',
      certifications: ['Google PM Certificate', 'Scrum Master', 'Product School Certification'],
      companies: ['Amazon', 'Flipkart', 'Uber', 'Ola', 'Swiggy']
    },
    'Digital Marketing Specialist': {
      match: 82,
      growth: 'Very High',
      salary: '₹4-15 LPA',
      description: 'Create and execute online marketing strategies to reach target audiences',
      requiredSkills: ['Digital Marketing', 'Content Writing', 'Data Analysis', 'Communication'],
      emergingSkills: ['AI Marketing Tools', 'Voice Search Optimization', 'Influencer Marketing', 'Marketing Automation'],
      careerPath: ['Marketing Executive', 'Digital Marketing Specialist', 'Marketing Manager', 'CMO'],
      industries: ['E-commerce', 'Technology', 'Media', 'Consumer Goods'],
      locations: ['Mumbai', 'Delhi NCR', 'Bangalore', 'Pune'],
      futureOutlook: 'Explosive growth with increasing digital adoption',
      certifications: ['Google Ads', 'Facebook Blueprint', 'HubSpot Certification'],
      companies: ['Unilever', 'Tata Digital', 'Byju\'s', 'Zomato', 'Myntra']
    }
  };

  const generateRecommendations = () => {
    // Simulate AI recommendation engine
    const careers = Object.entries(careerDatabase).map(([career, data]) => {
      let matchScore = 70; // Base score
      
      // Boost score based on interests and skills alignment
      if (userProfile.interests.some(interest => data.industries.some(ind => 
        interest.toLowerCase().includes(ind.toLowerCase())))) {
        matchScore += 15;
      }
      
      if (userProfile.skills.some(skill => data.requiredSkills.includes(skill))) {
        matchScore += 10;
      }
      
      if (data.locations.includes(userProfile.location)) {
        matchScore += 5;
      }
      
      return { career, ...data, match: Math.min(matchScore, 98) };
    });
    
    setRecommendations(careers.sort((a, b) => b.match - a.match));
  };

  const ProgressBar = ({ currentStep, totalSteps }) => (
    <div className="w-full bg-gray-200 rounded-full h-2 mb-8">
      <div 
        className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-300"
        style={{ width: `${(currentStep / totalSteps) * 100}%` }}
      ></div>
    </div>
  );

  const ProfileStep = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Let's Get to Know You</h2>
        <p className="text-gray-600">Tell us about yourself to get personalized career recommendations</p>
      </div>
      
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
          <input
            type="text"
            className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
            value={userProfile.name}
            onChange={(e) => setUserProfile({...userProfile, name: e.target.value})}
            placeholder="Enter your full name"
          />
        </div>
        
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Age</label>
          <input
            type="number"
            className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
            value={userProfile.age}
            onChange={(e) => setUserProfile({...userProfile, age: e.target.value})}
            placeholder="Enter your age"
          />
        </div>
        
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Preferred Location</label>
          <select
            className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
            value={userProfile.location}
            onChange={(e) => setUserProfile({...userProfile, location: e.target.value})}
          >
            <option value="">Select Location</option>
            {locations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Education Level</label>
          <select
            className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
            value={userProfile.education}
            onChange={(e) => setUserProfile({...userProfile, education: e.target.value})}
          >
            <option value="">Select Education</option>
            <option value="12th Grade">12th Grade</option>
            <option value="Bachelor's Pursuing">Bachelor's Pursuing</option>
            <option value="Bachelor's Completed">Bachelor's Completed</option>
            <option value="Master's Pursuing">Master's Pursuing</option>
            <option value="Master's Completed">Master's Completed</option>
          </select>
        </div>
      </div>
      
      <div className="text-center">
        <button
          onClick={() => setCurrentStep('interests')}
          className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-all"
          disabled={!userProfile.name || !userProfile.age}
        >
          Continue <ChevronRight className="inline ml-2" size={20} />
        </button>
      </div>
    </div>
  );

  const InterestsStep = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">What Interests You?</h2>
        <p className="text-gray-600">Select areas that genuinely excite you (choose 3-5)</p>
      </div>
      
      <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-4">
        {interests.map(interest => (
          <div
            key={interest}
            onClick={() => {
              const newInterests = userProfile.interests.includes(interest)
                ? userProfile.interests.filter(i => i !== interest)
                : [...userProfile.interests, interest];
              setUserProfile({...userProfile, interests: newInterests});
            }}
            className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
              userProfile.interests.includes(interest)
                ? 'border-blue-500 bg-blue-50 text-blue-700'
                : 'border-gray-300 hover:border-blue-300'
            }`}
          >
            <div className="font-medium">{interest}</div>
          </div>
        ))}
      </div>
      
      <div className="flex justify-between">
        <button
          onClick={() => setCurrentStep('profile')}
          className="px-6 py-3 border-2 border-gray-300 rounded-lg font-semibold hover:bg-gray-50"
        >
          Back
        </button>
        <button
          onClick={() => setCurrentStep('skills')}
          className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90"
          disabled={userProfile.interests.length < 2}
        >
          Continue <ChevronRight className="inline ml-2" size={20} />
        </button>
      </div>
    </div>
  );

  const SkillsStep = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Your Skills & Strengths</h2>
        <p className="text-gray-600">Select skills you have or are confident learning (choose 4-8)</p>
      </div>
      
      <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-4">
        {skills.map(skill => (
          <div
            key={skill}
            onClick={() => {
              const newSkills = userProfile.skills.includes(skill)
                ? userProfile.skills.filter(s => s !== skill)
                : [...userProfile.skills, skill];
              setUserProfile({...userProfile, skills: newSkills});
            }}
            className={`p-3 border-2 rounded-lg cursor-pointer transition-all text-center ${
              userProfile.skills.includes(skill)
                ? 'border-green-500 bg-green-50 text-green-700'
                : 'border-gray-300 hover:border-green-300'
            }`}
          >
            <div className="font-medium text-sm">{skill}</div>
          </div>
        ))}
      </div>
      
      <div className="flex justify-between">
        <button
          onClick={() => setCurrentStep('interests')}
          className="px-6 py-3 border-2 border-gray-300 rounded-lg font-semibold hover:bg-gray-50"
        >
          Back
        </button>
        <button
          onClick={() => {
            generateRecommendations();
            setCurrentStep('recommendations');
          }}
          className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90"
          disabled={userProfile.skills.length < 3}
        >
          Get My Recommendations <Star className="inline ml-2" size={20} />
        </button>
      </div>
    </div>
  );

  const RecommendationsStep = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Your Personalized Career Paths</h2>
        <p className="text-gray-600">Based on your profile, here are the top career recommendations</p>
      </div>
      
      <div className="grid gap-6">
        {recommendations.map((career, index) => (
          <div key={career.career} className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-blue-300 transition-all">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{career.career}</h3>
                <p className="text-gray-600 mb-2">{career.description}</p>
              </div>
              <div className="text-right">
                <div className="bg-gradient-to-r from-green-400 to-blue-500 text-white px-3 py-1 rounded-full font-bold text-sm">
                  {career.match}% Match
                </div>
              </div>
            </div>
            
            <div className="grid md:grid-cols-4 gap-4 mb-4">
              <div className="flex items-center">
                <TrendingUp className="text-green-500 mr-2" size={20} />
                <div>
                  <div className="font-semibold text-sm">Growth</div>
                  <div className="text-gray-600 text-sm">{career.growth}</div>
                </div>
              </div>
              
              <div className="flex items-center">
                <DollarSign className="text-blue-500 mr-2" size={20} />
                <div>
                  <div className="font-semibold text-sm">Salary Range</div>
                  <div className="text-gray-600 text-sm">{career.salary}</div>
                </div>
              </div>
              
              <div className="flex items-center">
                <MapPin className="text-purple-500 mr-2" size={20} />
                <div>
                  <div className="font-semibold text-sm">Top Locations</div>
                  <div className="text-gray-600 text-sm">{career.locations.slice(0, 2).join(', ')}</div>
                </div>
              </div>
              
              <div className="flex items-center">
                <Briefcase className="text-orange-500 mr-2" size={20} />
                <div>
                  <div className="font-semibold text-sm">Industries</div>
                  <div className="text-gray-600 text-sm">{career.industries.slice(0, 2).join(', ')}</div>
                </div>
              </div>
            </div>
            
            <button
              onClick={() => setSelectedCareer(career)}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-lg font-semibold hover:opacity-90 transition-all"
            >
              Explore Detailed Path <ChevronRight className="inline ml-2" size={20} />
            </button>
          </div>
        ))}
      </div>
      
      <div className="text-center">
        <button
          onClick={() => setCurrentStep('profile')}
          className="px-6 py-3 border-2 border-gray-300 rounded-lg font-semibold hover:bg-gray-50"
        >
          Start Over
        </button>
      </div>
    </div>
  );

  const CareerDetailModal = () => {
    if (!selectedCareer) return null;
    
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">{selectedCareer.career}</h2>
            <button
              onClick={() => setSelectedCareer(null)}
              className="text-gray-500 hover:text-gray-700 text-2xl"
            >
              ×
            </button>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-3 flex items-center">
                  <Target className="mr-2 text-blue-500" size={20} />
                  Required Skills
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedCareer.requiredSkills.map(skill => (
                    <span key={skill} className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold mb-3 flex items-center">
                  <Lightbulb className="mr-2 text-yellow-500" size={20} />
                  Emerging Skills (2024-2025)
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedCareer.emergingSkills.map(skill => (
                    <span key={skill} className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold mb-3 flex items-center">
                  <Award className="mr-2 text-green-500" size={20} />
                  Recommended Certifications
                </h3>
                <ul className="list-disc pl-5 space-y-1">
                  {selectedCareer.certifications.map(cert => (
                    <li key={cert} className="text-gray-700">{cert}</li>
                  ))}
                </ul>
              </div>
            </div>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-3 flex items-center">
                  <GraduationCap className="mr-2 text-purple-500" size={20} />
                  Career Progression Path
                </h3>
                <div className="space-y-3">
                  {selectedCareer.careerPath.map((level, index) => (
                    <div key={level} className="flex items-center">
                      <div className="w-8 h-8 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center text-sm font-bold mr-3">
                        {index + 1}
                      </div>
                      <span className="text-gray-700 font-medium">{level}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold mb-3 flex items-center">
                  <Users className="mr-2 text-indigo-500" size={20} />
                  Top Hiring Companies
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedCareer.companies.map(company => (
                    <span key={company} className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-medium">
                      {company}
                    </span>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold mb-3 flex items-center">
                  <Clock className="mr-2 text-red-500" size={20} />
                  Future Outlook
                </h3>
                <p className="text-gray-700 bg-gray-50 p-3 rounded-lg">
                  {selectedCareer.futureOutlook}
                </p>
              </div>
            </div>
          </div>
          
          <div className="mt-8 text-center">
            <button
              onClick={() => setSelectedCareer(null)}
              className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-all"
            >
              Start Your Journey
            </button>
          </div>
        </div>
      </div>
    );
  };

  const steps = ['profile', 'interests', 'skills', 'recommendations'];
  const stepIndex = steps.indexOf(currentStep);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Brain className="text-blue-500 mr-3" size={40} />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              AI Career Advisor
            </h1>
          </div>
          <p className="text-gray-600 text-lg">Discover Your Perfect Career Path with AI-Powered Insights</p>
        </div>
        
        <ProgressBar currentStep={stepIndex + 1} totalSteps={4} />
        
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {currentStep === 'profile' && <ProfileStep />}
          {currentStep === 'interests' && <InterestsStep />}
          {currentStep === 'skills' && <SkillsStep />}
          {currentStep === 'recommendations' && <RecommendationsStep />}
        </div>
        
        <CareerDetailModal />
        
        <div className="text-center mt-8 text-gray-500 text-sm">
          <p>Powered by AI • Updated with latest Indian job market trends • Personalized for you</p>
        </div>
      </div>
    </div>
  );
};

export default CareerAdvisor;