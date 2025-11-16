import { useState, useEffect } from 'react';
import VideoCard from '../components/VideoCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

function Playlist({ subjectId, onNavigateToHome }) {
  const [videos, setVideos] = useState([]);
  const [subject, setSubject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPlaylistData();
  }, [subjectId]);

  const fetchPlaylistData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const [videosResponse, subjectResponse] = await Promise.all([
        fetch(`http://localhost:5000/api/playlists/${subjectId}`),
        fetch(`http://localhost:5000/api/subjects/${subjectId}`)
      ]);

      if (!videosResponse.ok || !subjectResponse.ok) {
        throw new Error('Failed to fetch playlist data');
      }

      const videosData = await videosResponse.json();
      const subjectData = await subjectResponse.json();

      setVideos(videosData);
      setSubject(subjectData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} onRetry={fetchPlaylistData} />;

  return (
    <div className="container">
      <button 
        className="btn btn-secondary" 
        onClick={onNavigateToHome}
        style={{ marginBottom: '2rem' }}
      >
        ← Back to Subjects
      </button>

      {subject && (
        <div style={{ marginBottom: '2rem' }}>
          <h1>{subject.name}</h1>
          <p style={{ color: '#666', fontSize: '1.1rem' }}>{subject.description}</p>
          <p style={{ color: '#7f8c8d', marginTop: '0.5rem' }}>
            {videos.length} video{videos.length !== 1 ? 's' : ''} available
          </p>
        </div>
      )}

      <div>
        {videos.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: '#666' }}>
            <h3>No videos available for this subject yet</h3>
            <p>Check back later for new content!</p>
          </div>
        ) : (
          videos.map(video => (
            <VideoCard key={video.id} video={video} />
          ))
        )}
      </div>
    </div>
  );
}

export default Playlist;