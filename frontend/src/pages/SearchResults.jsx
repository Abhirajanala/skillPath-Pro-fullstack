import { useState, useEffect } from 'react';
import SubjectCard from '../components/SubjectCard';
import VideoCard from '../components/VideoCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

function SearchResults({ query, onNavigateToHome, onNavigateToPlaylist }) {
  const [subjects, setSubjects] = useState([]);
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (query) {
      performSearch();
    }
  }, [query]);

  const performSearch = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const [subjectsResponse, videosResponse] = await Promise.all([
        fetch(`http://localhost:5000/api/subjects/search/${query}`),
        fetch(`http://localhost:5000/api/playlists/search/${query}`)
      ]);

      if (!subjectsResponse.ok || !videosResponse.ok) {
        throw new Error('Search failed');
      }

      const subjectsData = await subjectsResponse.json();
      const videosData = await videosResponse.json();

      setSubjects(subjectsData);
      setVideos(videosData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubjectClick = (subjectId) => {
    onNavigateToPlaylist(subjectId);
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} onRetry={performSearch} />;

  return (
    <div className="container">
      <button 
        className="btn btn-secondary" 
        onClick={onNavigateToHome}
        style={{ marginBottom: '2rem' }}
      >
        ← Back to Home
      </button>

      <h1 style={{ marginBottom: '2rem' }}>
        Search Results for "{query}"
      </h1>

      {subjects.length > 0 && (
        <div style={{ marginBottom: '3rem' }}>
          <h2 style={{ marginBottom: '1rem' }}>Subjects ({subjects.length})</h2>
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
      )}

      {videos.length > 0 && (
        <div>
          <h2 style={{ marginBottom: '1rem' }}>Videos ({videos.length})</h2>
          <div>
            {videos.map(video => (
              <VideoCard key={video.id} video={video} showSubject={true} />
            ))}
          </div>
        </div>
      )}

      {subjects.length === 0 && videos.length === 0 && (
        <div style={{ textAlign: 'center', padding: '3rem', color: '#666' }}>
          <h3>No results found for "{query}"</h3>
          <p>Try different keywords or browse all subjects</p>
        </div>
      )}
    </div>
  );
}

export default SearchResults;