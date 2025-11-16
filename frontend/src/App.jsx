import { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Playlist from './pages/Playlist';
import SearchResults from './pages/SearchResults';
import './styles/global.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [currentSubjectId, setCurrentSubjectId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const navigateToHome = () => {
    setCurrentPage('home');
    setCurrentSubjectId(null);
    setSearchQuery('');
  };

  const navigateToPlaylist = (subjectId) => {
    setCurrentPage('playlist');
    setCurrentSubjectId(subjectId);
  };

  const navigateToSearch = (query) => {
    setCurrentPage('search');
    setSearchQuery(query);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigateToPlaylist={navigateToPlaylist} onNavigateToSearch={navigateToSearch} />;
      case 'playlist':
        return <Playlist subjectId={currentSubjectId} onNavigateToHome={navigateToHome} />;
      case 'search':
        return <SearchResults query={searchQuery} onNavigateToHome={navigateToHome} onNavigateToPlaylist={navigateToPlaylist} />;
      default:
        return <Home onNavigateToPlaylist={navigateToPlaylist} onNavigateToSearch={navigateToSearch} />;
    }
  };

  return (
    <div className="app">
      <Navbar onNavigateToHome={navigateToHome} />
      {renderPage()}
    </div>
  );
}

export default App;
