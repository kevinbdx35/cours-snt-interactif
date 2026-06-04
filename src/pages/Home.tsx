import React from 'react';
import {
  Typography,
  Card,
  CardContent,
  Grid,
  Box,
  Button,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import UnsplashImage from '../components/UnsplashImage';
import {
  Computer,
  Language,
  Share,
  LocationOn,
  DevicesOther,
  Map,
  CameraAlt,
  School,
  Quiz,
  PlayArrow,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

/**
 * Page d'accueil du cours SNT
 * Présente le programme et guide l'utilisateur
 */
const Home: React.FC = () => {
  const navigate = useNavigate();

  const chapters = [
    {
      title: 'Internet',
      icon: <Computer />,
      description: 'Comprendre le fonctionnement d\'Internet, les protocoles et l\'architecture du réseau.',
      path: '/internet',
      color: '#1976d2',
      imageTheme: 'network servers data center',
    },
    {
      title: 'Web',
      icon: <Language />,
      description: 'Découvrir le World Wide Web, HTML, CSS et les technologies web.',
      path: '/web',
      color: '#388e3c',
      imageTheme: 'web development coding html',
    },
    {
      title: 'Réseaux sociaux',
      icon: <Share />,
      description: 'Analyser l\'impact des réseaux sociaux et comprendre leur fonctionnement.',
      path: '/reseaux-sociaux',
      color: '#f57c00',
      imageTheme: 'social media communication smartphone',
    },
    {
      title: 'Géolocalisation',
      icon: <LocationOn />,
      description: 'Explorer les technologies de géolocalisation et leurs applications.',
      path: '/geolocalisation',
      color: '#d32f2f',
      imageTheme: 'gps satellite navigation map',
    },
    {
      title: 'Objets connectés',
      icon: <DevicesOther />,
      description: 'Comprendre l\'Internet des objets et ses enjeux.',
      path: '/objets-connectes',
      color: '#7b1fa2',
      imageTheme: 'iot smart home connected devices',
    },
    {
      title: 'Cartographie numérique',
      icon: <Map />,
      description: 'Découvrir les cartes numériques et les systèmes d\'information géographique.',
      path: '/cartographie',
      color: '#455a64',
      imageTheme: 'maps geography cartography gis',
    },
    {
      title: 'Photo numérique',
      icon: <CameraAlt />,
      description: 'Comprendre la photographie numérique et le traitement d\'images.',
      path: '/photo-numerique',
      color: '#00796b',
      imageTheme: 'photography camera digital pixels',
    },
  ];

  const features = [
    {
      icon: <School />,
      title: 'Cours interactifs',
      description: 'Contenus théoriques illustrés avec schémas animés',
    },
    {
      icon: <Quiz />,
      title: 'Quiz en temps réel',
      description: 'Évaluations immédiates avec corrections détaillées',
    },
    {
      icon: <PlayArrow />,
      title: 'Activités pratiques',
      description: 'Exercices interactifs pour mettre en pratique',
    },
  ];

  return (
    <Box>
      {/* Hero Section avec image de fond */}
      <Box 
        sx={{ 
          position: 'relative',
          borderRadius: 3,
          overflow: 'hidden',
          mb: 5,
        }}
      >
        <Box sx={{ height: 400, position: 'relative' }}>
          <UnsplashImage
            theme="technology education digital learning computer science"
            width={1200}
            height={400}
            alt="Sciences Numériques et Technologie"
            fallbackHeight={400}
          />
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'linear-gradient(135deg, rgba(25,118,210,0.8), rgba(76,175,80,0.6))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Box textAlign="center" sx={{ color: 'white', px: 3 }}>
              <Typography 
                variant="h2" 
                component="h1" 
                gutterBottom
                sx={{ 
                  fontWeight: 600,
                  textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
                  mb: 2,
                }}
              >
                Sciences Numériques et Technologie
              </Typography>
              <Typography 
                variant="h5" 
                gutterBottom
                sx={{ 
                  textShadow: '1px 1px 2px rgba(0,0,0,0.5)',
                  mb: 3,
                }}
              >
                Cours interactif - Programme officiel Seconde
              </Typography>
              <Typography 
                variant="body1" 
                sx={{ 
                  maxWidth: '700px', 
                  mx: 'auto',
                  textShadow: '1px 1px 2px rgba(0,0,0,0.5)',
                  fontSize: '1.1rem',
                }}
              >
                Découvrez les enjeux du numérique à travers 7 thématiques du programme officiel.
                Chaque chapitre propose des cours illustrés, des quiz interactifs et des activités pratiques.
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* Fonctionnalités principales */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {features.map((feature, index) => (
          <Grid item xs={12} md={4} key={index}>
            <Card sx={{ height: '100%', textAlign: 'center' }}>
              <CardContent>
                <Box sx={{ color: 'primary.main', mb: 2 }}>
                  {React.cloneElement(feature.icon, { sx: { fontSize: 48 } })}
                </Box>
                <Typography variant="h6" gutterBottom>
                  {feature.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {feature.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Chapitres du programme */}
      <Typography variant="h4" gutterBottom sx={{ mt: 4, mb: 3 }}>
        Programme du cours
      </Typography>

      <Grid container spacing={3}>
        {chapters.map((chapter, index) => (
          <Grid item xs={12} sm={6} lg={4} key={index}>
            <Card
              sx={{
                height: '100%',
                cursor: 'pointer',
                transition: 'transform 0.2s, box-shadow 0.2s',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
                },
                overflow: 'hidden',
              }}
              onClick={() => navigate(chapter.path)}
            >
              {/* Image de couverture */}
              <Box sx={{ height: 160, position: 'relative' }}>
                <UnsplashImage
                  theme={chapter.imageTheme}
                  width={400}
                  height={160}
                  alt={`Illustration pour ${chapter.title}`}
                  fallbackHeight={160}
                />
                {/* Overlay avec icône */}
                <Box
                  sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'linear-gradient(135deg, rgba(0,0,0,0.3), rgba(0,0,0,0.1))',
                    display: 'flex',
                    alignItems: 'flex-end',
                    justifyContent: 'flex-start',
                    p: 2,
                  }}
                >
                  <Box sx={{ color: 'white' }}>
                    {React.cloneElement(chapter.icon, { 
                      sx: { 
                        fontSize: 32, 
                        filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.5))'
                      } 
                    })}
                  </Box>
                </Box>
              </Box>

              <CardContent>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                  {chapter.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  {chapter.description}
                </Typography>
                <Button
                  variant="contained"
                  fullWidth
                  sx={{ backgroundColor: chapter.color }}
                >
                  Commencer le chapitre
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>



      {/* Informations pour les enseignants */}
      <Card sx={{ mt: 4, backgroundColor: 'primary.light' }}>
        <CardContent>
          <Typography variant="h5" sx={{ color: 'white', mb: 2 }}>
            👩‍🏫 Pour les enseignants
          </Typography>
          <Typography variant="body1" sx={{ color: 'white', mb: 2 }}>
            Cette application suit rigoureusement le programme officiel SNT. 
            Chaque chapitre propose différents niveaux d'interactivité adaptés à tous les profils d'élèves.
          </Typography>
          <List>
            <ListItem sx={{ color: 'white' }}>
              <ListItemIcon sx={{ color: 'white' }}>•</ListItemIcon>
              <ListItemText primary="Contenus conformes aux attendus du programme" />
            </ListItem>
            <ListItem sx={{ color: 'white' }}>
              <ListItemIcon sx={{ color: 'white' }}>•</ListItemIcon>
              <ListItemText primary="Quiz avec corrections automatiques" />
            </ListItem>
            <ListItem sx={{ color: 'white' }}>
              <ListItemIcon sx={{ color: 'white' }}>•</ListItemIcon>
              <ListItemText primary="Schémas interactifs pour faciliter la compréhension" />
            </ListItem>
            <ListItem sx={{ color: 'white' }}>
              <ListItemIcon sx={{ color: 'white' }}>•</ListItemIcon>
              <ListItemText primary="Interface responsive (ordinateur, tablette, mobile)" />
            </ListItem>
          </List>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Home;