function SubjectCard({ subject, onSubjectClick }) {
  const handleClick = () => {
    onSubjectClick(subject.id);
  };

  return (
    <div className="card" onClick={handleClick}>
      <h3>{subject.name}</h3>
      <p style={{ color: '#666', margin: '0.5rem 0' }}>{subject.description}</p>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
        <span style={{ fontSize: '0.9rem', color: '#7f8c8d' }}>
          {subject.video_count || 0} videos
        </span>
        <button className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>
          View Playlist
        </button>
      </div>
    </div>
  );
}

export default SubjectCard;