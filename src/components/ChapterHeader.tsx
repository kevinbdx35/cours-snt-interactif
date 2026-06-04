import React from 'react';
import { Box, Typography, Container } from '@mui/material';
import { getChapterCoverImage, PREDEFINED_IMAGES } from '../utils/unsplashService';

type ChapterKey = keyof typeof PREDEFINED_IMAGES;

interface ChapterHeaderProps {
  title: string;
  subtitle?: string;
  theme: string;
  icon?: React.ReactElement;
  height?: number;
}

/**
 * Composant d'en-tête de chapitre avec image de couverture Unsplash
 * Affiche le titre du chapitre avec une image de fond thématique
 */
const ChapterHeader: React.FC<ChapterHeaderProps> = ({
  title,
  subtitle,
  theme,
  icon,
  height = 300,
}) => {
  const imageUrl = getChapterCoverImage(theme as ChapterKey, 1200, height);

  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        height: height,
        backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${imageUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        mb: 4,
        borderRadius: 2,
        overflow: 'hidden',
      }}
    >
      <Container maxWidth="md">
        <Box
          sx={{
            textAlign: 'center',
            zIndex: 2,
            position: 'relative',
          }}
        >
          {icon && (
            <Box sx={{ mb: 2, display: 'flex', justifyContent: 'center' }}>
              {React.cloneElement(icon, {
                sx: { fontSize: 64, color: 'white', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))' }
              })}
            </Box>
          )}
          
          <Typography
            variant="h2"
            component="h1"
            gutterBottom
            sx={{
              fontWeight: 600,
              textShadow: '2px 2px 4px rgba(0,0,0,0.7)',
              mb: subtitle ? 1 : 0,
            }}
          >
            {title}
          </Typography>
          
          {subtitle && (
            <Typography
              variant="h5"
              component="h2"
              sx={{
                fontWeight: 400,
                textShadow: '1px 1px 2px rgba(0,0,0,0.7)',
                opacity: 0.95,
              }}
            >
              {subtitle}
            </Typography>
          )}
        </Box>
      </Container>

      {/* Overlay de dégradé pour améliorer la lisibilité */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(135deg, rgba(25,118,210,0.2), rgba(76,175,80,0.2))',
          zIndex: 1,
        }}
      />
    </Box>
  );
};

export default ChapterHeader;