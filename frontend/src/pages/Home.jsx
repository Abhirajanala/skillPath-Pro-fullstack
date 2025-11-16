import { useState, useEffect } from 'react';
import SubjectCard from '../components/SubjectCard';
import SearchBar from '../components/SearchBar';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

function Home({ onNavigateToPlaylist, onNavigateToSearch }) {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchSubjects();
  }, []);

  const fetchSubjects = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch('http://localhost:5000/api/subjects');
      
      if (!response.ok) {
        throw new Error('Failed to fetch subjects');
      }
      
      const data = await response.json();
      setSubjects(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubjectClick = (subjectId) => {
    onNavigateToPlaylist(subjectId);
  };

  const handleSearch = (query) => {
    onNavigateToSearch(query);
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} onRetry={fetchSubjects} />;

  return (
    <div className="container">
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', background: 'linear-gradient(135deg, #667eea, #764ba2)', 
                    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Welcome to SkillPath Pro
        </h1>
        <p style={{ fontSize: '1.2rem', color: '#666' }}>
          Master new skills with curated learning paths and video tutorials
        </p>
      </div>

      <SearchBar onSearch={handleSearch} />

      <div>
        <h2 style={{ marginBottom: '1rem' }}>Available Subjects</h2>
        <div className="grid">
          {subjects.map(subject => (
            <SubjectCard 
              key={subject.id} 
              subject={subject} 
              onSubjectClick={handleSubjectClick}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;