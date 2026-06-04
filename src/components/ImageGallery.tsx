import React, { useState } from 'react';
import { Box, Grid, Card, Dialog, DialogContent, IconButton, Typography } from '@mui/material';
import { Close, ZoomIn } from '@mui/icons-material';
import UnsplashImage from './UnsplashImage';

interface GalleryImage {
  theme: string;
  title: string;
  description?: string;
}

interface ImageGalleryProps {
  images: GalleryImage[];
  columns?: number;
  spacing?: number;
  height?: number;
}

/**
 * Galerie d'images thématiques avec modal de zoom
 * Parfait pour illustrer les concepts avec des images Unsplash
 */
const ImageGallery: React.FC<ImageGalleryProps> = ({
  images,
  columns = 3,
  spacing = 2,
  height = 200,
}) => {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  const handleImageClick = (image: GalleryImage) => {
    setSelectedImage(image);
  };

  const handleClose = () => {
    setSelectedImage(null);
  };

  return (
    <>
      <Grid container spacing={spacing}>
        {images.map((image, index) => (
          <Grid item xs={12} sm={6} md={12 / columns} key={index}>
            <Card
              sx={{
                cursor: 'pointer',
                transition: 'transform 0.2s, box-shadow 0.2s',
                '&:hover': {
                  transform: 'scale(1.02)',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                },
                position: 'relative',
                overflow: 'hidden',
              }}
              onClick={() => handleImageClick(image)}
            >
              <Box sx={{ height: height, position: 'relative' }}>
                <UnsplashImage
                  theme={image.theme}
                  width={400}
                  height={height}
                  alt={image.title}
                  fallbackHeight={height}
                  borderRadius={0}
                />
                
                {/* Overlay avec zoom icon */}
                <Box
                  sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'rgba(0,0,0,0.4)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: 0,
                    transition: 'opacity 0.3s',
                    '&:hover': {
                      opacity: 1,
                    },
                  }}
                >
                  <ZoomIn sx={{ color: 'white', fontSize: 48 }} />
                </Box>

                {/* Titre en overlay */}
                <Box
                  sx={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
                    p: 2,
                    pt: 4,
                  }}
                >
                  <Typography
                    variant="subtitle1"
                    sx={{
                      color: 'white',
                      fontWeight: 600,
                      textShadow: '1px 1px 2px rgba(0,0,0,0.8)',
                    }}
                  >
                    {image.title}
                  </Typography>
                </Box>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Modal pour zoom */}
      <Dialog
        open={!!selectedImage}
        onClose={handleClose}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            backgroundColor: 'transparent',
            boxShadow: 'none',
          },
        }}
      >
        <DialogContent sx={{ p: 0, position: 'relative' }}>
          {selectedImage && (
            <Box sx={{ position: 'relative' }}>
              <UnsplashImage
                theme={selectedImage.theme}
                width={800}
                height={600}
                alt={selectedImage.title}
                fallbackHeight={400}
                borderRadius={8}
                lazy={false}
              />
              
              {/* Informations sur l'image */}
              <Box
                sx={{
                  position: 'absolute',
                  bottom: 16,
                  left: 16,
                  right: 16,
                  background: 'rgba(0,0,0,0.8)',
                  borderRadius: 2,
                  p: 2,
                }}
              >
                <Typography variant="h6" sx={{ color: 'white', mb: 1 }}>
                  {selectedImage.title}
                </Typography>
                {selectedImage.description && (
                  <Typography variant="body2" sx={{ color: 'white', opacity: 0.9 }}>
                    {selectedImage.description}
                  </Typography>
                )}
              </Box>

              {/* Bouton fermer */}
              <IconButton
                onClick={handleClose}
                sx={{
                  position: 'absolute',
                  top: 8,
                  right: 8,
                  backgroundColor: 'rgba(0,0,0,0.5)',
                  color: 'white',
                  '&:hover': {
                    backgroundColor: 'rgba(0,0,0,0.7)',
                  },
                }}
              >
                <Close />
              </IconButton>
            </Box>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ImageGallery;