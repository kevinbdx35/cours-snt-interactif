import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { theme } from './theme/theme';
import Layout from './components/Layout';

// Import des pages
import Home from './pages/Home';
import Internet from './pages/Internet';
import Web from './pages/Web';
import ReseauxSociaux from './pages/ReseauxSociaux';
import Geolocalisation from './pages/Geolocalisation';
import ObjetsConnectes from './pages/ObjetsConnectes';
import Cartographie from './pages/Cartographie';
import PhotoNumerique from './pages/PhotoNumerique';

/**
 * Composant principal de l'application SNT
 * Configure le routage, le thème Material UI et la structure générale
 */
function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="internet" element={<Internet />} />
            <Route path="web" element={<Web />} />
            <Route path="reseaux-sociaux" element={<ReseauxSociaux />} />
            <Route path="geolocalisation" element={<Geolocalisation />} />
            <Route path="objets-connectes" element={<ObjetsConnectes />} />
            <Route path="cartographie" element={<Cartographie />} />
            <Route path="photo-numerique" element={<PhotoNumerique />} />
          </Route>
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;