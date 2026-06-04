import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Box, Skeleton, IconButton, Typography, Link } from '@mui/material';
import { Refresh, Image as ImageIcon } from '@mui/icons-material';
import { getUnsplashImage, getRandomUnsplashImage, type UnsplashImage as UnsplashImageType } from '../utils/unsplashService';

interface UnsplashImageProps {
  theme: string;
  width?: number;
  height?: number;
  alt?: string;
  borderRadius?: number;
  objectFit?: 'cover' | 'contain' | 'fill';
  showRefresh?: boolean;
  fallbackHeight?: number;
  lazy?: boolean;
  useApi?: boolean;
  showAttribution?: boolean;
}

const UnsplashImage: React.FC<UnsplashImageProps> = ({
  theme,
  width = 800,
  height = 600,
  alt,
  borderRadius = 8,
  objectFit = 'cover',
  showRefresh = false,
  fallbackHeight = 200,
  lazy = true,
  useApi = false,
  showAttribution = true,
}) => {
  const [imageData, setImageData] = useState<UnsplashImageType | null>(null);
  const [imageUrl, setImageUrl] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [isInView, setIsInView] = useState(!lazy);
  const containerRef = useRef<HTMLDivElement>(null);

  const loadImage = useCallback(async () => {
    setLoading(true);
    setError(false);

    try {
      if (useApi) {
        const data = await getRandomUnsplashImage(theme, width, height);
        setImageData(data);
        setImageUrl(data.urls.regular);
      } else {
        const url = getUnsplashImage(theme, width, height);
        setImageUrl(url);
        setImageData(null);
      }
    } catch {
      const fallbackUrl = getUnsplashImage(theme, width, height);
      setImageUrl(fallbackUrl);
      setImageData(null);
      setError(true);
    }
  }, [theme, width, height, refreshKey, useApi]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!lazy || isInView) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [lazy, isInView]);

  useEffect(() => {
    if (isInView) loadImage();
  }, [isInView, loadImage]);

  const handleImageLoad = () => {
    setLoading(false);
    setError(false);
  };

  const handleImageError = () => {
    setLoading(false);
    setError(true);
  };

  const containerStyle = {
    position: 'relative' as const,
    width: '100%',
    height: fallbackHeight,
    borderRadius: borderRadius / 8,
    overflow: 'hidden',
  };

  if (!isInView) {
    return (
      <Box ref={containerRef} sx={containerStyle}>
        <Skeleton variant="rectangular" width="100%" height="100%" animation="wave" />
      </Box>
    );
  }

  if (error && !imageUrl) {
    return (
      <Box sx={{ ...containerStyle, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: 'grey.100', color: 'text.secondary' }}>
        <ImageIcon sx={{ fontSize: 48, mb: 1, opacity: 0.5 }} />
        <Typography variant="body2" align="center">Image non disponible</Typography>
        {showRefresh && (
          <IconButton onClick={() => setRefreshKey(k => k + 1)} size="small" color="primary" sx={{ mt: 1 }}>
            <Refresh fontSize="small" />
          </IconButton>
        )}
      </Box>
    );
  }

  return (
    <Box ref={containerRef} sx={containerStyle}>
      {loading && (
        <Skeleton variant="rectangular" width="100%" height="100%" animation="wave" sx={{ position: 'absolute', top: 0, left: 0, zIndex: 1 }} />
      )}

      {imageUrl && (
        <img
          src={imageUrl}
          alt={alt || `Image illustrant ${theme}`}
          onLoad={handleImageLoad}
          onError={handleImageError}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit,
            borderRadius,
            transition: 'opacity 0.3s ease-in-out',
            opacity: loading ? 0 : 1,
          }}
        />
      )}

      {showRefresh && (
        <IconButton
          onClick={() => setRefreshKey(k => k + 1)}
          sx={{ position: 'absolute', top: 8, right: 8, zIndex: 2, backgroundColor: 'rgba(255,255,255,0.8)', '&:hover': { backgroundColor: 'rgba(255,255,255,0.9)' } }}
          size="small"
        >
          <Refresh fontSize="small" />
        </IconButton>
      )}

      {showAttribution && imageData && !loading && (
        <Box sx={{ position: 'absolute', bottom: 4, right: 4, zIndex: 2, backgroundColor: 'rgba(0,0,0,0.7)', borderRadius: 1, px: 1, py: 0.5 }}>
          <Typography variant="caption" sx={{ color: 'white', fontSize: '0.7rem', display: 'flex', alignItems: 'center', gap: 0.5 }}>
            Photo par{' '}
            <Link href={`${imageData.user.links.html}?utm_source=snt-interactif&utm_medium=referral`} target="_blank" rel="noopener" sx={{ color: 'white', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
              {imageData.user.name}
            </Link>
            {' sur '}
            <Link href="https://unsplash.com/?utm_source=snt-interactif&utm_medium=referral" target="_blank" rel="noopener" sx={{ color: 'white', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
              Unsplash
            </Link>
          </Typography>
        </Box>
      )}
    </Box>
  );
};

export default UnsplashImage;
