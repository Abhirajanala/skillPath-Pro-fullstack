import { useState } from 'react';

function VideoCard({ video, showSubject = false }) {
  const [showVideo, setShowVideo] = useState(false);

  const getDifficultyBadge = (difficulty) => {
    const className = `badge badge-${difficulty?.toLowerCase() || 'beginner'}`;
    return <span className={className}>{difficulty || 'Beginner'}</span>;
  };

  // Extract YouTube video ID from URL
  const getYouTubeId = (url) => {
    if (!url) return null;
    const match = url.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/);
    return match ? match[1] : null;
  };

  const youtubeId = getYouTubeId(video.video_url);
  const embedUrl = youtubeId ? `https://www.youtube.com/embed/${youtubeId}` : null;
  const thumbnailUrl = youtubeId ? `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg` : null;

  const handleWatchVideo = () => {
    setShowVideo(true);
  };

  const handleCloseVideo = () => {
    setShowVideo(false);
  };

  return (
    <div className="card video-card">
      {/* Video Modal */}
      {showVideo && embedUrl && (
        <div className="video-modal-overlay" onClick={handleCloseVideo}>
          <div className="video-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="video-modal-header">
              <h3 className="video-modal-title">{video.title}</h3>
              <button className="video-modal-close" onClick={handleCloseVideo}>×</button>
            </div>
            <div className="video-container">
              <iframe
                className="video-iframe"
                src={embedUrl}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
            <div className="video-meta">
              {showSubject && video.subject_name && (
                <p style={{ color: '#3498db', fontWeight: '600', marginBottom: '0.5rem' }}>
                  Subject: {video.subject_name}
                </p>
              )}
              {video.duration && (
                <p style={{ color: '#7f8c8d', marginBottom: '0.5rem' }}>
                  Duration: {video.duration}
                </p>
              )}
              <div className="video-actions">
                <button 
                  className="btn btn-secondary"
                  onClick={() => window.open(video.notes_url, '_blank')}
                >
                  📚 View Notes
                </button>
                <button 
                  className="btn btn-primary"
                  onClick={() => window.open(video.video_url, '_blank')}
                >
                  ↗️ Open on YouTube
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Thumbnail Section */}
      {thumbnailUrl && (
        <div className="thumbnail-container">
          <img 
            src={thumbnailUrl} 
            alt={video.title}
            className="video-thumbnail"
          />
          <button className="play-button-overlay" onClick={handleWatchVideo}>
            ▶
          </button>
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
        <h4 style={{ flex: 1, marginRight: '1rem', marginTop: thumbnailUrl ? '0' : '1rem' }}>
          {video.title}
        </h4>
        {getDifficultyBadge(video.difficulty)}
      </div>
      
      {showSubject && video.subject_name && (
        <p style={{ color: '#3498db', fontWeight: '600', marginBottom: '0.5rem' }}>
          Subject: {video.subject_name}
        </p>
      )}
      
      {video.duration && (
        <p style={{ color: '#7f8c8d', fontSize: '0.9rem', marginBottom: '1rem' }}>
          Duration: {video.duration}
        </p>
      )}
      
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <button 
          className="btn btn-primary"
          onClick={handleWatchVideo}
          disabled={!youtubeId}
        >
          {thumbnailUrl ? '🎬 Watch Video' : '📺 Watch Video'}
        </button>
        <button 
          className="btn btn-secondary"
          onClick={() => window.open(video.notes_url, '_blank')}
        >
          📚 View Notes
        </button>
        {!youtubeId && (
          <button 
            className="btn btn-secondary"
            onClick={() => window.open(video.video_url, '_blank')}
          >
            🔗 Open Link
          </button>
        )}
      </div>

      {!youtubeId && (
        <p style={{ color: '#e74c3c', fontSize: '0.8rem', marginTop: '0.5rem' }}>
          Note: This video cannot be embedded. Click "Open Link" to watch externally.
        </p>
      )}
    </div>
  );
}

export default VideoCard;