import React, { useState } from 'react';
import { Typography, Card, CardContent, Box, Alert, Chip, Slider, Grid, Divider, Link } from '@mui/material';
import { CameraAlt, PhotoLibrary, Palette, Security, Info, School, Code } from '@mui/icons-material';
import Quiz from '../components/Quiz';
import InteractiveSchema from '../components/InteractiveSchema';
import ChapterHeader from '../components/ChapterHeader';
import UnsplashImage from '../components/UnsplashImage';

/**
 * Chapitre 7: Photo numérique - Version enrichie
 * Comprendre la photographie numérique, capteurs, compression et traitement d'images
 * Conforme au programme officiel SNT - Éducation Nationale française
 */
const PhotoNumerique: React.FC = () => {
  const [resolution, setResolution] = useState(8);
  const [compressionLevel, setCompressionLevel] = useState(80);

  // Questions du quiz sur la photo numérique (enrichies)
  const quizQuestions = [
    {
      id: 1,
      question: "Comment fonctionne la conversion photoélectrique dans un capteur numérique ?",
      options: [
        "Les photons créent un champ magnétique détecté par des antennes",
        "Les photons libèrent des électrons dans les photosites grâce à l'effet photoélectrique", 
        "Les photons chauffent le capteur qui génère un signal thermique",
        "Les photons sont directement convertis en bits par une puce quantique"
      ],
      correctAnswer: 1,
      explanation: "Dans un capteur numérique (CCD ou CMOS), les photons frappent les photosites (éléments photosensibles) et libèrent des électrons par effet photoélectrique. Ces électrons s'accumulent et forment une charge proportionnelle à l'intensité lumineuse reçue. Cette charge analogique est ensuite convertie en signal numérique par un convertisseur analogique-numérique (ADC)."
    },
    {
      id: 2,
      question: "Pourquoi la matrice de Bayer utilise-t-elle 50% de filtres verts ?",
      options: [
        "Le vert est la couleur la plus facile à fabriquer industriellement",
        "L'œil humain est plus sensible au vert (vision photopique) selon la courbe de sensibilité CIE",
        "Le vert occupe la moitié du spectre visible",
        "C'est un choix arbitraire pour simplifier les calculs"
      ],
      correctAnswer: 1,
      explanation: "La matrice de Bayer utilise 50% de filtres verts car l'œil humain possède une sensibilité maximale autour de 555 nm (vert-jaune) selon la fonction de luminosité photopique CIE V(λ). Cette sensibilité accrue au vert permet d'obtenir une meilleure perception de la luminance et du contraste avec plus de détails dans cette bande spectrale, d'où l'allocation de deux fois plus de photosites verts que rouges ou bleus."
    },
    {
      id: 3,
      question: "Comment fonctionne l'algorithme de compression JPEG dans le domaine fréquentiel ?",
      options: [
        "Il supprime aléatoirement des pixels pour réduire la taille",
        "Il applique une DCT, quantifie les coefficients fréquentiels puis utilise un codage entropique",
        "Il convertit l'image en noir et blanc puis ajoute la couleur séparément",
        "Il divise l'image en zones et garde seulement les plus importantes"
      ],
      correctAnswer: 1,
      explanation: "JPEG utilise une compression avec perte basée sur la Transformée en Cosinus Discrète (DCT). L'image est divisée en blocs 8x8, chaque bloc subit une DCT qui décompose les informations spatiales en fréquences. Les hautes fréquences (détails fins) sont quantifiées plus grossièrement que les basses fréquences selon la sensibilité de l'œil humain. Enfin, un codage entropique (Huffman) compresse les coefficients quantifiés."
    },
    {
      id: 4,
      question: "Que révèlent les métadonnées EXIF en termes de forensique numérique ?",
      options: [
        "Seulement la date et l'heure de prise de vue",
        "L'empreinte unique du capteur, géolocalisation, paramètres techniques et historique de modification",
        "Uniquement les réglages de l'appareil photo",
        "Le nom du photographe et ses contacts"
      ],
      correctAnswer: 1,
      explanation: "Les métadonnées EXIF contiennent des informations cruciales pour la forensique : l'empreinte unique du capteur (pattern de bruit thermique), les coordonnées GPS précises, les paramètres techniques complets, l'historique des logiciels utilisés, et parfois des traces de manipulation. Ces données permettent d'authentifier une image, détecter des falsifications et reconstituer les conditions de prise de vue, essentielles dans les enquêtes judiciaires."
    }
  ];

  // Éléments pour le schéma de la chaîne photo numérique (enrichi)
  const photoElements = [
    {
      id: 'scene',
      label: 'Scène réelle',
      x: 50,
      y: 100,
      width: 80,
      height: 40,
      color: '#e3f2fd',
      description: 'Réalité physique avec rayonnement électromagnétique continu (380-700nm)'
    },
    {
      id: 'objectif',
      label: 'Système optique',
      x: 180,
      y: 100,
      width: 80,
      height: 40,
      color: '#fff3e0',
      description: 'Lentilles convergentes formant une image réelle inversée sur le plan focal'
    },
    {
      id: 'capteur',
      label: 'Capteur CCD/CMOS',
      x: 320,
      y: 100,
      width: 100,
      height: 40,
      color: '#f3e5f5',
      description: 'Matrice de photosites convertissant photons en électrons (effet photoélectrique)'
    },
    {
      id: 'adc',
      label: 'Convertisseur A/N',
      x: 480,
      y: 100,
      width: 90,
      height: 40,
      color: '#e8f5e8',
      description: 'Quantification du signal analogique en valeurs numériques (8, 12 ou 14 bits)'
    },
    {
      id: 'processeur',
      label: 'Processeur ISP',
      x: 620,
      y: 100,
      width: 90,
      height: 40,
      color: '#fce4ec',
      description: 'Image Signal Processor : démosaïquage, correction couleur, réduction bruit'
    },
    {
      id: 'image',
      label: 'Image numérique',
      x: 760,
      y: 100,
      width: 80,
      height: 40,
      color: '#f3e5f5',
      description: 'Matrice de pixels RGB/YUV stockée en mémoire ou compressée'
    }
  ];

  const photoConnections = [
    { from: 'scene', to: 'objectif', label: 'Photons' },
    { from: 'objectif', to: 'capteur', label: 'Image focalisée' },
    { from: 'capteur', to: 'adc', label: 'Signal électrique' },
    { from: 'adc', to: 'processeur', label: 'Données brutes' },
    { from: 'processeur', to: 'image', label: 'Pipeline de traitement' }
  ];

  // Calcul de la taille d'image (enrichi)
  const calculateImageSize = (megapixels: number, compression: number) => {
    const pixels = megapixels * 1000000;
    const uncompressedSize = (pixels * 3) / 1024 / 1024; // 3 bytes par pixel (RGB 8 bits)
    const rawSize = (pixels * 1.5) / 1024 / 1024; // RAW approximatif (12 bits par pixel avec matrice Bayer)
    const compressedSize = uncompressedSize * (compression / 100);
    
    // Calcul de la dimension approximative (ratio 4:3)
    const width = Math.round(Math.sqrt(pixels * 4/3));
    const height = Math.round(pixels / width);
    
    return {
      pixels: pixels.toLocaleString(),
      width: width.toLocaleString(),
      height: height.toLocaleString(),
      uncompressed: Math.round(uncompressedSize * 10) / 10,
      raw: Math.round(rawSize * 10) / 10,
      compressed: Math.round(compressedSize * 10) / 10
    };
  };

  const imageSize = calculateImageSize(resolution, compressionLevel);

  return (
    <Box>
      {/* En-tête du chapitre avec image */}
      <ChapterHeader
        title="Photographie Numérique"
        subtitle="Capteurs, compression et traitement"
        theme="digital photography"
        icon={<CameraAlt />}
        height={250}
      />

      {/* Introduction enrichie */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            <Info sx={{ verticalAlign: 'middle', mr: 1, color: 'primary.main' }} />
            Qu'est-ce que la Photographie Numérique ?
          </Typography>
          <Typography variant="body1" paragraph>
            La <strong>photographie numérique</strong> est un processus technologique qui capture 
            la lumière à l'aide de <strong>capteurs électroniques</strong> (CCD ou CMOS) et convertit 
            l'information lumineuse en <strong>données numériques</strong>. Cette révolution technologique 
            remplace l'enregistrement chimique sur pellicule argentique par une acquisition numérique directe.
          </Typography>
          
          <Typography variant="body1" paragraph>
            Le processus repose sur l'<strong>effet photoélectrique</strong> découvert par Einstein (Prix Nobel 1921) : 
            les photons libèrent des électrons dans les <strong>photosites</strong> du capteur, générant 
            un signal électrique proportionnel à l'intensité lumineuse reçue.
          </Typography>

          <Alert severity="info" sx={{ mt: 2 }}>
            <Typography variant="body2">
              💡 <strong>Révolution paradigmatique :</strong> La photo numérique transforme la lumière 
              (phénomène physique continu) en données discrètes (bits), permettant traitement, stockage 
              et transmission informatiques. Cette dématérialisation révolutionne la création, diffusion 
              et archivage de l'image.
            </Typography>
          </Alert>

          <Box sx={{ mt: 3, p: 2, backgroundColor: 'grey.50', borderRadius: 2 }}>
            <Typography variant="h6" sx={{ color: 'primary.main', mb: 1 }}>
              <School sx={{ verticalAlign: 'middle', mr: 1 }} />
              Le saviez-vous ?
            </Typography>
            <Typography variant="body2">
              Le premier capteur CCD fut inventé en 1969 aux laboratoires Bell par Willard Boyle et 
              George Smith (Prix Nobel de physique 2009). Initialement conçu pour la mémoire informatique, 
              il révolutionna l'imagerie numérique. Le premier appareil photo numérique grand public 
              (Kodak DCS-100, 1991) coûtait 13 000$ pour 1,3 mégapixels !
            </Typography>
          </Box>
        </CardContent>
      </Card>

      {/* Schéma interactif de la chaîne photo enrichi */}
      <InteractiveSchema
        title="Chaîne d'acquisition photographique numérique"
        elements={photoElements}
        connections={photoConnections}
        width={900}
        height={240}
      />

      {/* Section: Physique de l'acquisition numérique */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            <Code sx={{ verticalAlign: 'middle', mr: 1 }} />
            Physique de l'Acquisition Numérique
          </Typography>

          {/* Image illustrative */}
          <Box sx={{ mb: 3, maxWidth: 500, mx: 'auto' }}>
            <UnsplashImage
              theme="camera sensor digital photography electronics microscope"
              width={500}
              height={250}
              alt="Capteur photographique numérique - vue microscopique"
              fallbackHeight={250}
            />
          </Box>
          
          <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
            1. Effet Photoélectrique et Photosites
          </Typography>
          <Typography variant="body1" paragraph>
            Chaque <strong>photosite</strong> du capteur fonctionne comme une photodiode à jonction PN 
            en silicium. Les photons incidents d'énergie E = hf (h = constante de Planck, f = fréquence) 
            libèrent des électrons si E &gt; Eg (gap énergétique du silicium ≈ 1,1 eV). 
            Le nombre d'électrons généré est proportionnel au flux photonique.
          </Typography>

          <Typography variant="body1" paragraph>
            <strong>Efficacité quantique :</strong> Pourcentage de photons convertis en électrons. 
            Les capteurs modernes atteignent 90% dans le vert (550nm) contre 60% dans le bleu/rouge.
          </Typography>

          <Typography variant="h6" gutterBottom sx={{ color: 'primary.main', mt: 2 }}>
            2. Technologies de Capteurs
          </Typography>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Typography variant="h6" gutterBottom sx={{ color: 'secondary.main' }}>
                Capteurs CCD (Charge-Coupled Device)
              </Typography>
              <Typography variant="body1" paragraph>
                Architecture à <strong>transfert de charges séquentiel</strong>. Les électrons sont 
                transférés de photosite en photosite vers des amplificateurs de sortie. 
                Excellente uniformité et faible bruit mais consommation élevée.
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Avantages :</strong> Faible bruit temporel, excellente linéarité
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Inconvénients :</strong> Consommation, vitesse limitée, coût élevé
              </Typography>
            </Grid>

            <Grid item xs={12} md={6}>
              <Typography variant="h6" gutterBottom sx={{ color: 'secondary.main' }}>
                Capteurs CMOS (Complementary Metal-Oxide-Semiconductor)
              </Typography>
              <Typography variant="body1" paragraph>
                Chaque photosite intègre son propre <strong>amplificateur et circuits de lecture</strong>. 
                Architecture parallèle permettant lecture partielle et intégration de fonctions de traitement.
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Avantages :</strong> Faible consommation, haute vitesse, intégration fonctionnelle
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Inconvénients :</strong> Bruit spatial plus élevé, uniformité moindre
              </Typography>
            </Grid>
          </Grid>

          <Typography variant="h6" gutterBottom sx={{ color: 'primary.main', mt: 3 }}>
            3. Matrice de Bayer et Démosaïquage
          </Typography>
          <Typography variant="body1" paragraph>
            La <strong>matrice de Bayer</strong> (brevets Kodak 1976) est un filtre coloré placé devant 
            chaque photosite. Le pattern RGGB (50% vert, 25% rouge, 25% bleu) reflète la sensibilité 
            spectrale de l'œil humain selon la courbe de luminance CIE V(λ).
          </Typography>

          <Typography variant="body1" paragraph>
            Le <strong>démosaïquage</strong> (debayering) reconstruit les couleurs manquantes par interpolation. 
            Algorithmes principaux : bilinéaire, bicubique, edge-preserving (AHD, VNG), basés sur IA.
          </Typography>

          <Alert severity="warning" sx={{ mt: 2 }}>
            <Typography variant="body2">
              ⚠️ <strong>Compromis fondamental :</strong> La matrice de Bayer sacrifie la résolution 
              spatiale pour l'information colorimétrique. Chaque pixel final résulte de l'interpolation 
              de 3-4 photosites adjacents, introduisant des artefacts (moiré, fausses couleurs).
            </Typography>
          </Alert>
        </CardContent>
      </Card>

      {/* Section: Pixel et résolution enrichie */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            <PhotoLibrary sx={{ verticalAlign: 'middle', mr: 1 }} />
            Pixel et Résolution : Fondements Mathématiques
          </Typography>
          
          <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
            Définition et Codage du Pixel
          </Typography>
          <Typography variant="body1" paragraph>
            Un <strong>pixel</strong> (picture element) est l'unité d'information élémentaire d'une image numérique. 
            Il encode une information colorimétrique selon différents espaces : <strong>RGB, YUV, Lab, XYZ</strong>. 
            Le codage RGB classique utilise 3 canaux de 8 bits (256 niveaux) soit 16,7 millions de couleurs possibles.
          </Typography>

          <Typography variant="body1" paragraph>
            <strong>Profondeur colorimétrique :</strong> 8 bits (256 niveaux), 10 bits (1024 niveaux), 
            12 bits (4096 niveaux) ou 16 bits (65536 niveaux) par canal. Les formats professionnels 
            utilisent 12-16 bits pour éviter la postérisation lors du traitement.
          </Typography>

          <Typography variant="h6" gutterBottom sx={{ color: 'primary.main', mt: 2 }}>
            Résolution et Échantillonnage Spatial
          </Typography>
          <Typography variant="body1" paragraph>
            La <strong>résolution spatiale</strong> détermine la capacité à distinguer des détails fins. 
            Selon le théorème d'échantillonnage de Nyquist-Shannon, pour éviter l'aliasing spatial, 
            la fréquence d'échantillonnage doit être au moins deux fois supérieure à la fréquence 
            maximale du signal (critère de Nyquist).
          </Typography>

          <Box sx={{ mt: 3, mb: 3 }}>
            <Typography variant="body2" gutterBottom>
              Résolution : {resolution} mégapixels
            </Typography>
            <Slider
              value={resolution}
              onChange={(_, newValue) => setResolution(newValue as number)}
              min={1}
              max={100}
              marks={[
                { value: 1, label: '1MP' },
                { value: 12, label: '12MP' },
                { value: 24, label: '24MP' },
                { value: 50, label: '50MP' },
                { value: 100, label: '100MP' },
              ]}
              sx={{ mb: 2 }}
            />
            
            <Alert severity="info">
              <Typography variant="body2">
                <strong>{resolution} MP :</strong> {imageSize.pixels} pixels ({imageSize.width} × {imageSize.height})
              </Typography>
              <Typography variant="body2">
                Taille RAW : <strong>{imageSize.raw} MB</strong> | RGB non compressé : <strong>{imageSize.uncompressed} MB</strong>
              </Typography>
            </Alert>
          </Box>

          <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
            Standards de Résolution et Applications
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 2 }}>
            <Chip label="VGA: 0,3 MP (640×480)" variant="outlined" />
            <Chip label="Full HD: 2 MP (1920×1080)" variant="outlined" />
            <Chip label="4K UHD: 8 MP (3840×2160)" variant="outlined" />
            <Chip label="Smartphone: 12-108 MP" variant="outlined" color="primary" />
            <Chip label="DSLR Pro: 24-61 MP" variant="outlined" color="secondary" />
            <Chip label="Moyen format: 50-150 MP" variant="outlined" color="success" />
          </Box>

          <Alert severity="warning" sx={{ mt: 2 }}>
            <Typography variant="body2">
              📊 <strong>Loi des rendements décroissants :</strong> Au-delà de 20-30 MP pour le grand public, 
              l'amélioration de qualité devient marginale face aux contraintes de stockage, traitement 
              et optique. La qualité dépend autant de la taille du capteur que du nombre de pixels.
            </Typography>
          </Alert>
        </CardContent>
      </Card>

      {/* Section: Compression et formats enrichie */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            Compression d'Images : Théorie de l'Information Appliquée
          </Typography>
          
          <Typography variant="body1" paragraph>
            La compression d'images applique la <strong>théorie de l'information de Shannon</strong> 
            pour réduire la redondance des données. Deux approches : compression <strong>sans perte</strong> 
            (entropie préservée) et <strong>avec perte</strong> (élimination d'informations perceptuellement 
            non-critiques).
          </Typography>

          <Typography variant="h6" gutterBottom sx={{ color: 'primary.main', mt: 2 }}>
            Formats Sans Compression / Sans Perte
          </Typography>
          <Box sx={{ ml: 2, mb: 2 }}>
            <Typography variant="body1" paragraph>
              <strong>RAW :</strong> Données brutes du capteur, linearité préservée, 12-16 bits par canal. 
              Format propriétaire (CR2/Canon, NEF/Nikon, ARW/Sony). Fichiers 25-80 MB.
            </Typography>
            <Typography variant="body1" paragraph>
              <strong>TIFF :</strong> Tagged Image File Format, compression LZW optionnelle. 
              Support multicouche, métadonnées étendues, archivage professionnel.
            </Typography>
            <Typography variant="body1" paragraph>
              <strong>PNG :</strong> Compression DEFLATE (LZ77 + codage Huffman), transparence alpha, 
              palette optimisée. Idéal pour graphiques avec zones uniformes.
            </Typography>
          </Box>

          <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
            Format JPEG : Compression avec Perte Optimisée
          </Typography>
          <Typography variant="body1" paragraph>
            JPEG (Joint Photographic Experts Group, 1992) utilise une compression sophistiquée 
            basée sur l'analyse fréquentielle et la psychovisuel humaine :
          </Typography>

          <Box sx={{ ml: 2, mb: 3 }}>
            <Typography variant="body2" paragraph>
              <strong>1. Conversion YUV :</strong> Séparation luminance (Y) et chrominances (U,V) 
              pour sous-échantillonnage chromatique (4:2:2 ou 4:2:0)
            </Typography>
            <Typography variant="body2" paragraph>
              <strong>2. DCT (Discrete Cosine Transform) :</strong> Décomposition en blocs 8×8 
              puis transformation en coefficients fréquentiels
            </Typography>
            <Typography variant="body2" paragraph>
              <strong>3. Quantification :</strong> Division par matrice de quantification privilégiant 
              les basses fréquences (sensibilité oculaire)
            </Typography>
            <Typography variant="body2" paragraph>
              <strong>4. Codage entropique :</strong> Compression sans perte finale (RLE + Huffman)
            </Typography>
          </Box>

          <Box sx={{ mt: 3, mb: 3 }}>
            <Typography variant="body2" gutterBottom>
              Qualité JPEG : {compressionLevel}% (facteur de compression: {Math.round(100/compressionLevel * 10)/10}:1)
            </Typography>
            <Slider
              value={compressionLevel}
              onChange={(_, newValue) => setCompressionLevel(newValue as number)}
              min={5}
              max={100}
              marks={[
                { value: 5, label: '5%' },
                { value: 25, label: '25%' },
                { value: 50, label: '50%' },
                { value: 75, label: '75%' },
                { value: 95, label: '95%' },
              ]}
              sx={{ mb: 2 }}
            />
            
            <Alert severity={compressionLevel < 30 ? "error" : compressionLevel < 60 ? "warning" : compressionLevel < 85 ? "info" : "success"}>
              <Typography variant="body2">
                <strong>Qualité :</strong> {compressionLevel < 20 ? 'Très faible (artefacts visibles)' : 
                compressionLevel < 40 ? 'Faible (compression évidente)' : 
                compressionLevel < 70 ? 'Correcte (usage web)' : 
                compressionLevel < 90 ? 'Bonne (usage général)' : 'Très bonne (quasi-transparente)'}
              </Typography>
              <Typography variant="body2">
                Taille estimée : <strong>{imageSize.compressed} MB</strong> | 
                Gain : <strong>{Math.round((1 - imageSize.compressed/imageSize.uncompressed) * 100)}%</strong>
              </Typography>
            </Alert>
          </Box>

          <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
            Formats Émergents et Avenir
          </Typography>
          <Box sx={{ ml: 2 }}>
            <Typography variant="body1" paragraph>
              <strong>HEIF/HEIC :</strong> High Efficiency Image Format basé sur HEVC, 50% plus efficace que JPEG. 
              Support HDR, profondeur, animations.
            </Typography>
            <Typography variant="body1" paragraph>
              <strong>AVIF :</strong> Basé sur AV1, compression supérieure à JPEG et WebP. 
              Support par Chrome, Firefox (2021+).
            </Typography>
            <Typography variant="body1" paragraph>
              <strong>JPEG XL :</strong> Successeur officiel de JPEG, rétrocompatible, 
              compression 40% supérieure avec qualité préservée.
            </Typography>
          </Box>
        </CardContent>
      </Card>

      {/* Section: Traitement d'image enrichie */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            <Palette sx={{ verticalAlign: 'middle', mr: 1 }} />
            Traitement d'Image : Algorithmes et Applications
          </Typography>
          
          <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
            1. Corrections Radiométriques Fondamentales
          </Typography>
          <Typography variant="body1" paragraph>
            <strong>Fonction de transfert gamma :</strong> Compensation de la réponse non-linéaire 
            des écrans CRT (γ ≈ 2,2). Formule : Vout = Vin^(1/γ) pour linéariser la perception.
          </Typography>
          <Box sx={{ ml: 2, mb: 2 }}>
            <Typography variant="body2" paragraph>
              • <strong>Exposition :</strong> Correction multiplicative : I' = I × k (k = facteur d'exposition)
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Contraste :</strong> Transformation linéaire : I' = a × I + b (a &gt; 1 augmente le contraste)
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Balance des blancs :</strong> Correction chromatique : [R',G',B'] = [kR×R, kG×G, kB×B]
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Correction gamma :</strong> I' = I^(1/γ) où γ = gamma du dispositif d'affichage
            </Typography>
          </Box>

          <Typography variant="h6" gutterBottom sx={{ color: 'primary.main', mt: 2 }}>
            2. Filtrage Spatial : Convolution et Morphologie
          </Typography>
          <Typography variant="body1" paragraph>
            Le filtrage spatial applique des <strong>noyaux de convolution</strong> pour modifier 
            localement l'image. Opération mathématique : (f * g)(x,y) = ΣΣ f(m,n)g(x-m,y-n).
          </Typography>
          <Box sx={{ ml: 2, mb: 2 }}>
            <Typography variant="body2" paragraph>
              • <strong>Lissage (Gaussien) :</strong> Réduction de bruit, noyau G(x,y) = e^(-(x²+y²)/2σ²)
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Netteté (Laplacien) :</strong> Accentuation des contours, détection d'arêtes
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Détection de contours :</strong> Sobel, Canny, gradients directionnels
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Morphologie mathématique :</strong> Érosion, dilatation, ouverture, fermeture
            </Typography>
          </Box>

          <Typography variant="h6" gutterBottom sx={{ color: 'primary.main', mt: 2 }}>
            3. Traitement Fréquentiel et Transformées
          </Typography>
          <Typography variant="body1" paragraph>
            <strong>Transformée de Fourier 2D :</strong> Décomposition en composantes fréquentielles. 
            Permet filtrage passe-haut/passe-bas, déconvolution, analyse spectrale des textures.
          </Typography>
          <Box sx={{ ml: 2, mb: 2 }}>
            <Typography variant="body2" paragraph>
              • <strong>Filtre passe-bas :</strong> Élimination des hautes fréquences (lissage)
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Filtre passe-haut :</strong> Conservation des détails fins (netteté)
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Déconvolution :</strong> Restauration d'images floutées (défloutage)
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Compression spectrale :</strong> Base des codecs JPEG, HEVC
            </Typography>
          </Box>

          <Typography variant="h6" gutterBottom sx={{ color: 'primary.main', mt: 2 }}>
            4. Techniques Avancées et Intelligence Artificielle
          </Typography>
          <Box sx={{ ml: 2, mb: 3 }}>
            <Typography variant="body1" paragraph>
              <strong>Super-résolution :</strong> Reconstruction de détails par réseaux convolutionnels (SRCNN, ESRGAN)
            </Typography>
            <Typography variant="body1" paragraph>
              <strong>Débruitage adaptatif :</strong> BM3D, NLM (Non-Local Means), réseaux de neurones (DnCNN)
            </Typography>
            <Typography variant="body1" paragraph>
              <strong>HDR (High Dynamic Range) :</strong> Fusion multi-exposition, tone mapping
            </Typography>
            <Typography variant="body1" paragraph>
              <strong>Inpainting :</strong> Reconstruction de zones manquantes par diffusion/texture synthesis
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 2 }}>
            <Chip label="Adobe Photoshop" color="primary" variant="outlined" />
            <Chip label="GIMP (Open Source)" color="success" variant="outlined" />
            <Chip label="Adobe Lightroom" color="secondary" variant="outlined" />
            <Chip label="DxO PhotoLab" color="warning" variant="outlined" />
            <Chip label="Affinity Photo" color="info" variant="outlined" />
            <Chip label="Python/OpenCV" color="error" variant="outlined" />
          </Box>
        </CardContent>
      </Card>

      {/* Section: Métadonnées et forensique enrichie */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            <Security sx={{ verticalAlign: 'middle', mr: 1 }} />
            Métadonnées EXIF et Forensique Numérique
          </Typography>
          
          <Typography variant="body1" paragraph>
            Les <strong>métadonnées EXIF</strong> (Exchangeable Image File Format, norme CIPA-DC-008) 
            constituent l'« ADN numérique » d'une image, contenant jusqu'à 400 champs d'information 
            technique, contextuelle et forensique.
          </Typography>

          <Typography variant="h6" gutterBottom sx={{ color: 'primary.main', mt: 2 }}>
            Architecture des Métadonnées
          </Typography>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Typography variant="h6" gutterBottom sx={{ color: 'secondary.main' }}>
                Informations Techniques (IFD0/IFD1)
              </Typography>
              <Box sx={{ ml: 1 }}>
                <Typography variant="body2" paragraph>
                  • <strong>Capteur :</strong> Make, Model, Serial Number, Firmware
                </Typography>
                <Typography variant="body2" paragraph>
                  • <strong>Optique :</strong> Focal Length, F-Number, Lens Model
                </Typography>
                <Typography variant="body2" paragraph>
                  • <strong>Exposition :</strong> ISO, Shutter Speed, Exposure Program
                </Typography>
                <Typography variant="body2" paragraph>
                  • <strong>Image :</strong> Resolution, Color Space, Compression
                </Typography>
              </Box>
            </Grid>

            <Grid item xs={12} md={6}>
              <Typography variant="h6" gutterBottom sx={{ color: 'secondary.main' }}>
                Informations Contextuelles
              </Typography>
              <Box sx={{ ml: 1 }}>
                <Typography variant="body2" paragraph>
                  • <strong>Temporel :</strong> DateTime, DateTimeOriginal, SubSecTime
                </Typography>
                <Typography variant="body2" paragraph>
                  • <strong>Géospatial :</strong> GPS Lat/Long, Altitude, Direction
                </Typography>
                <Typography variant="body2" paragraph>
                  • <strong>Environnemental :</strong> Light Source, Scene Type, White Balance
                </Typography>
                <Typography variant="body2" paragraph>
                  • <strong>Logiciel :</strong> Software, Processing Pipeline, Modifications
                </Typography>
              </Box>
            </Grid>
          </Grid>

          <Typography variant="h6" gutterBottom sx={{ color: 'primary.main', mt: 3 }}>
            Forensique et Authentification d'Images
          </Typography>
          <Typography variant="body1" paragraph>
            La <strong>forensique numérique</strong> exploite les métadonnées et artefacts techniques 
            pour authentifier, dater et tracer l'origine des images numériques. Techniques principales :
          </Typography>

          <Box sx={{ ml: 2, mb: 3 }}>
            <Typography variant="body1" paragraph>
              <strong>1. Analyse de cohérence EXIF :</strong> Vérification des corrélations entre 
              paramètres techniques et détection d'incohérences temporelles/techniques.
            </Typography>
            <Typography variant="body1" paragraph>
              <strong>2. Photo Response Non-Uniformity (PRNU) :</strong> Empreinte unique du capteur 
              basée sur les défauts de fabrication des photosites, impossible à falsifier.
            </Typography>
            <Typography variant="body1" paragraph>
              <strong>3. Analyse statistique du bruit :</strong> Détection de zones retouchées 
              par analyse de la distribution du bruit thermique et de quantification.
            </Typography>
            <Typography variant="body1" paragraph>
              <strong>4. Détection de compression multiple :</strong> Artefacts JPEG révélant 
              un historique de sauvegardes/modifications successives.
            </Typography>
          </Box>

          <Alert severity="error" sx={{ mt: 2 }}>
            <Typography variant="body2">
              🔒 <strong>Enjeux de vie privée :</strong> Les métadonnées révèlent données personnelles 
              sensibles : géolocalisation précise, habitudes photographiques, matériel possédé. 
              Les réseaux sociaux conservent souvent ces données malgré l'affichage « nettoyé ». 
              Utiliser des outils de suppression (ExifTool, métadonnées système) avant publication.
            </Typography>
          </Alert>

          <Alert severity="info" sx={{ mt: 2 }}>
            <Typography variant="body2">
              ⚖️ <strong>Validité juridique :</strong> Les métadonnées EXIF constituent des preuves 
              recevables en justice (droit français, art. 1366 Code Civil). Leur analyse forensique 
              permet d'établir l'authenticité, la datation et la traçabilité des images dans les 
              procédures judiciaires.
            </Typography>
          </Alert>
        </CardContent>
      </Card>

      {/* Section: Enjeux sociétaux enrichie */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            Enjeux Sociétaux de la Photographie Numérique
          </Typography>
          
          <Typography variant="h6" gutterBottom sx={{ mt: 2, color: 'success.main' }}>
            Démocratisation et Transformation Culturelle
          </Typography>
          <Box sx={{ ml: 2 }}>
            <Typography variant="body1" paragraph>
              La photographie numérique révolutionne la <strong>création visuelle</strong> : 
              coût marginal nul, expérimentation libre, post-traitement accessible. 
              4,7 milliards de photos partagées quotidiennement sur les réseaux sociaux (2023).
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Accessibilité universelle :</strong> 6,8 milliards de smartphones équipés en 2023
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Nouvelles esthétiques :</strong> Filtres Instagram, HDR automatique, mode portrait IA
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Évolution des pratiques :</strong> Du tirage papier au partage numérique instantané
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Économie créative :</strong> Influenceurs, stock photography, NFT artistiques
            </Typography>
          </Box>

          <Typography variant="h6" gutterBottom sx={{ mt: 3, color: 'error.main' }}>
            Menaces et Vulnérabilités Numériques
          </Typography>
          <Box sx={{ ml: 2 }}>
            <Typography variant="body1" paragraph>
              L'ère numérique introduit des <strong>risques inédits</strong> : manipulation facilitée, 
              surveillance de masse, désinformation visuelle. L'authenticité devient un défi majeur.
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Deepfakes et FaceSwap :</strong> Synthèse faciale par GAN, détection complexe
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Géolocalisation massive :</strong> Traçage par métadonnées GPS, analyses comportementales
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Reconnaissance faciale :</strong> Surveillance automatisée, bases de données biométriques
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Violation du droit à l'image :</strong> Publication non-consensuelle, usages commerciaux
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Impact psychologique :</strong> Dysmorphie corporelle, addiction aux selfies, comparaison sociale
            </Typography>
          </Box>

          <Typography variant="h6" gutterBottom sx={{ mt: 3, color: 'warning.main' }}>
            Défis Environnementaux et Durabilité
          </Typography>
          <Box sx={{ ml: 2 }}>
            <Typography variant="body1" paragraph>
              L'explosion du volume photographique génère un <strong>impact environnemental</strong> 
              significatif souvent sous-estimé.
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Stockage cloud :</strong> 2,3 zettaoctets de données visuelles/an, data centers énergivores
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Renouvellement matériel :</strong> Obsolescence programmée, extraction terres rares
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Transmission réseau :</strong> 4G/5G gourmandes, infrastructure énergétique
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Surconsommation visuelle :</strong> 95 millions photos/jour sur Instagram
            </Typography>
          </Box>

          <Typography variant="h6" gutterBottom sx={{ mt: 3, color: 'info.main' }}>
            Solutions Technologiques et Régulation
          </Typography>
          <Box sx={{ ml: 2 }}>
            <Typography variant="body1" paragraph>
              Face à ces défis, émergent des <strong>solutions techniques et juridiques</strong> 
              pour préserver authenticité, vie privée et durabilité.
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Blockchain d'authenticité :</strong> Horodatage cryptographique, traçabilité inviolable
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Détection IA de manipulations :</strong> Algorithmes forensiques, analyse spectrale
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Chiffrement de bout en bout :</strong> Signal, apps sécurisées, métadonnées protégées
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>RGPD et privacy by design :</strong> Minimisation données, consentement éclairé
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Compression avancée :</strong> Réduction empreinte carbone par efficacité algorithmique
            </Typography>
          </Box>

          <Alert severity="warning" sx={{ mt: 2 }}>
            <Typography variant="body2">
              🔍 <strong>Responsabilité citoyenne :</strong> Chaque utilisateur doit développer une 
              <em>littératie visuelle numérique</em> : comprendre les enjeux techniques, adopter 
              des pratiques responsables, exercer un esprit critique face aux images. 
              L'éducation aux médias devient essentielle à l'ère de la post-vérité.
            </Typography>
          </Alert>
        </CardContent>
      </Card>

      {/* Quiz interactif */}
      <Quiz title="Quiz : Photographie Numérique Avancée" questions={quizQuestions} />

      {/* Section à retenir enrichie */}
      <Card sx={{ backgroundColor: 'success.light', mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom sx={{ color: 'success.contrastText' }}>
            📝 À retenir - Points essentiels
          </Typography>
          
          <Box sx={{ color: 'success.contrastText' }}>
            <Typography variant="body1" paragraph>
              • La photo numérique repose sur l'<strong>effet photoélectrique</strong> dans les capteurs CCD/CMOS
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>Matrice de Bayer</strong> et démosaïquage reconstruisent les couleurs par interpolation
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>Compression JPEG</strong> utilise DCT et quantification psychovisuelle pour optimiser taille/qualité
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>Métadonnées EXIF</strong> constituent l'empreinte forensique permettant authentification et traçage
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>Traitement d'image</strong> combine filtrage spatial, transformation fréquentielle et IA
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>Enjeux sociétaux</strong> : démocratisation, manipulation, vie privée, impact environnemental
            </Typography>
          </Box>
        </CardContent>
      </Card>

      {/* Sources et références */}
      <Card sx={{ backgroundColor: 'grey.50', mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom sx={{ color: 'primary.main' }}>
            📚 Sources et Références
          </Typography>
          
          <Divider sx={{ mb: 2 }} />
          
          <Typography variant="h6" gutterBottom>
            Standards et Spécifications
          </Typography>
          <Box sx={{ ml: 2, mb: 2 }}>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.cipa.jp/std/std-sec_e.html" target="_blank" rel="noopener">CIPA-DC-008 EXIF</Link> - Standard métadonnées image numérique
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.itu.int/rec/T-REC-T.81" target="_blank" rel="noopener">ITU-T T.81 (JPEG)</Link> - Spécification compression JPEG
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.iso.org/standard/54989.html" target="_blank" rel="noopener">ISO 12234-2 EXIF</Link> - Norme internationale métadonnées
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://tools.ietf.org/html/rfc2046" target="_blank" rel="noopener">RFC 2046 MIME</Link> - Types de média pour images
            </Typography>
          </Box>

          <Typography variant="h6" gutterBottom>
            Ressources Techniques et Scientifiques
          </Typography>
          <Box sx={{ ml: 2, mb: 2 }}>
            <Typography variant="body2" paragraph>
              • <Link href="https://opencv.org/" target="_blank" rel="noopener">OpenCV</Link> - Bibliothèque vision par ordinateur open source
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://imageio.readthedocs.io/" target="_blank" rel="noopener">ImageIO</Link> - Formats et codecs images scientifiques
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://dcraw.ets.org/" target="_blank" rel="noopener">DCRaw</Link> - Décodeur RAW universel et documentation
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://exiftool.org/" target="_blank" rel="noopener">ExifTool</Link> - Application forensique métadonnées
            </Typography>
          </Box>

          <Typography variant="h6" gutterBottom>
            Ressources Pédagogiques
          </Typography>
          <Box sx={{ ml: 2, mb: 2 }}>
            <Typography variant="body2" paragraph>
              • <Link href="https://eduscol.education.fr/1670/programmes-et-ressources-en-sciences-numeriques-et-technologie-voie-gt" target="_blank" rel="noopener">Éduscol SNT</Link> - Programme officiel Éducation Nationale
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.cnam.fr/" target="_blank" rel="noopener">CNAM - Traitement d'image</Link> - Formations techniques supérieures
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.coursera.org/learn/digital" target="_blank" rel="noopener">Coursera Digital Photography</Link> - MOOC photographie numérique
            </Typography>
          </Box>

          <Typography variant="h6" gutterBottom>
            Références Académiques
          </Typography>
          <Box sx={{ ml: 2, mb: 2 }}>
            <Typography variant="body2" paragraph>
              • Gonzalez, R. C., & Woods, R. E. (2018). <em>Digital Image Processing</em> (4th ed.). Pearson.
            </Typography>
            <Typography variant="body2" paragraph>
              • Petrou, M., & Petrou, C. (2010). <em>Image Processing: The Fundamentals</em> (2nd ed.). Wiley.
            </Typography>
            <Typography variant="body2" paragraph>
              • Jain, A. K. (1989). <em>Fundamentals of Digital Image Processing</em>. Prentice Hall.
            </Typography>
            <Typography variant="body2" paragraph>
              • Wallace, G. K. (1991). The JPEG Still Picture Compression Standard. <em>Communications of the ACM</em>, 34(4), 30-44.
            </Typography>
          </Box>

          <Typography variant="h6" gutterBottom>
            Revues et Conférences Spécialisées
          </Typography>
          <Box sx={{ ml: 2, mb: 2 }}>
            <Typography variant="body2" paragraph>
              • <Link href="https://ieeexplore.ieee.org/xpl/RecentIssue.jsp?punumber=83" target="_blank" rel="noopener">IEEE Transactions on Image Processing</Link> - Recherche traitement d'image
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.spiedigitallibrary.org/journals/journal-of-electronic-imaging" target="_blank" rel="noopener">Journal of Electronic Imaging</Link> - Imagerie numérique appliquée
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.imaging.org/" target="_blank" rel="noopener">Society for Imaging Science and Technology</Link> - Conférences scientifiques
            </Typography>
          </Box>

          <Typography variant="h6" gutterBottom>
            Forensique et Sécurité
          </Typography>
          <Box sx={{ ml: 2 }}>
            <Typography variant="body2" paragraph>
              • <Link href="https://forensicswiki.xyz/" target="_blank" rel="noopener">Digital Forensics Wiki</Link> - Techniques forensiques numériques
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.nist.gov/itl/ssd/software-quality-group/computer-forensics-tool-testing-cftt" target="_blank" rel="noopener">NIST Computer Forensics</Link> - Standards forensiques US
            </Typography>
            <Typography variant="body2" paragraph>
              • Farid, H. (2009). Image forgery detection. <em>IEEE Signal Processing Magazine</em>, 26(2), 16-25.
            </Typography>
            <Typography variant="body2" paragraph>
              • Fridrich, J., et al. (2012). Rich models for steganalysis of digital images. <em>IEEE Transactions on Information Forensics and Security</em>, 7(3), 868-882.
            </Typography>
          </Box>

          <Alert severity="info" sx={{ mt: 3 }}>
            <Typography variant="body2">
              <strong>Conformité pédagogique :</strong> Ce contenu respecte le programme officiel SNT de Seconde 
              (Bulletin officiel spécial n°1 du 22 janvier 2019) et les recommandations d'Éduscol pour l'enseignement 
              des Sciences Numériques et Technologie, en intégrant les dimensions technique, sociétale et éthique.
            </Typography>
          </Alert>
        </CardContent>
      </Card>
    </Box>
  );
};

export default PhotoNumerique;