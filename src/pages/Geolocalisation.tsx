import React, { useState } from 'react';
import { Typography, Card, CardContent, Box, Alert, Chip, Switch, FormControlLabel, Divider, Link } from '@mui/material';
import { LocationOn, Satellite, Smartphone, Security, Info, School, Engineering } from '@mui/icons-material';
import Quiz from '../components/Quiz';
import InteractiveSchema from '../components/InteractiveSchema';
import ChapterHeader from '../components/ChapterHeader';
import ImageGallery from '../components/ImageGallery';
import UnsplashImage from '../components/UnsplashImage';

/**
 * Chapitre 4: Géolocalisation - Version enrichie
 * Comprendre les technologies de positionnement, leurs principes mathématiques et leurs enjeux éthiques
 * Conforme au programme officiel SNT - Éducation Nationale française
 */
const Geolocalisation: React.FC = () => {
  const [gpsEnabled, setGpsEnabled] = useState(false);
  const [wifiEnabled, setWifiEnabled] = useState(false);
  const [cellularEnabled, setCellularEnabled] = useState(false);

  // Questions du quiz sur la géolocalisation (enrichies)
  const quizQuestions = [
    {
      id: 1,
      question: "Pourquoi faut-il exactement 4 satellites GPS pour déterminer une position 3D précise ?",
      options: [
        "Pour la redondance en cas de panne d'un satellite",
        "Pour résoudre le système d'équations à 4 inconnues (x, y, z, t)", 
        "Pour améliorer la précision par moyennage",
        "C'est une contrainte technique des récepteurs"
      ],
      correctAnswer: 1,
      explanation: "Mathématiquement, il faut résoudre un système de 4 équations à 4 inconnues : les 3 coordonnées spatiales (x, y, z) et le décalage temporel (t) dû à l'imprécision de l'horloge du récepteur. Chaque satellite fournit une équation de distance, d'où la nécessité minimale de 4 satellites."
    },
    {
      id: 2,
      question: "Quelle est la différence fondamentale entre trilatération et triangulation ?",
      options: [
        "La trilatération utilise des distances, la triangulation utilise des angles",
        "La trilatération est pour le GPS, la triangulation pour les cartes",
        "La trilatération est plus précise que la triangulation",
        "Il n'y a pas de différence, c'est synonyme"
      ],
      correctAnswer: 0,
      explanation: "La trilatération calcule une position en mesurant les distances à partir de points connus (principe GPS). La triangulation utilise des angles mesurés depuis des points connus (principe topographique traditionnel). Le GPS utilise la trilatération car il mesure le temps de trajet des signaux, qu'il convertit en distances."
    },
    {
      id: 3,
      question: "Qu'est-ce que le phénomène de 'multipath' en géolocalisation ?",
      options: [
        "L'utilisation de plusieurs technologies simultanément",
        "La réflexion des signaux sur les obstacles avant d'atteindre le récepteur",
        "La réception de signaux de plusieurs constellations satellites",
        "L'utilisation de plusieurs antennes sur le récepteur"
      ],
      correctAnswer: 1,
      explanation: "Le multipath est un phénomène où les signaux satellites se réfléchissent sur des bâtiments, montagnes ou autres obstacles avant d'atteindre le récepteur. Cela crée des trajets multiples avec des temps de propagation différents, dégradant la précision. C'est pourquoi le GPS fonctionne mal en milieu urbain dense."
    },
    {
      id: 4,
      question: "Quel est l'enjeu principal du passage au système Galileo européen ?",
      options: [
        "Améliorer la précision technique par rapport au GPS",
        "Réduire la dépendance stratégique envers les États-Unis",
        "Couvrir des zones non couvertes par le GPS",
        "Proposer un service gratuit contrairement au GPS payant"
      ],
      correctAnswer: 1,
      explanation: "Galileo vise principalement à assurer l'autonomie stratégique européenne. Le GPS américain peut être dégradé ou coupé pour des raisons militaires (Selective Availability). Galileo garantit un contrôle civil et une continuité de service pour les applications critiques européennes (transport, agriculture de précision, services d'urgence)."
    }
  ];

  // Éléments pour le schéma GPS
  const gpsElements = [
    {
      id: 'satellite1',
      label: 'Satellite 1',
      x: 100,
      y: 30,
      width: 80,
      height: 30,
      color: '#e3f2fd',
      description: 'Satellite GPS en orbite à 20 200 km d\'altitude'
    },
    {
      id: 'satellite2',
      label: 'Satellite 2',
      x: 300,
      y: 30,
      width: 80,
      height: 30,
      color: '#e3f2fd',
      description: 'Deuxième satellite GPS pour la triangulation'
    },
    {
      id: 'satellite3',
      label: 'Satellite 3',
      x: 500,
      y: 30,
      width: 80,
      height: 30,
      color: '#e3f2fd',
      description: 'Troisième satellite GPS'
    },
    {
      id: 'satellite4',
      label: 'Satellite 4',
      x: 400,
      y: 80,
      width: 80,
      height: 30,
      color: '#e3f2fd',
      description: 'Quatrième satellite pour la précision 3D et temporelle'
    },
    {
      id: 'recepteur',
      label: 'Récepteur GPS',
      x: 300,
      y: 150,
      width: 100,
      height: 40,
      color: '#e8f5e8',
      description: 'Smartphone ou GPS qui reçoit les signaux des satellites'
    }
  ];

  const gpsConnections = [
    { from: 'satellite1', to: 'recepteur', label: 'Signal 1' },
    { from: 'satellite2', to: 'recepteur', label: 'Signal 2' },
    { from: 'satellite3', to: 'recepteur', label: 'Signal 3' },
    { from: 'satellite4', to: 'recepteur', label: 'Signal 4' }
  ];

  const getPrecision = () => {
    const technologies = [];
    let precision = 'Aucune géolocalisation';
    
    if (gpsEnabled) {
      technologies.push('GPS');
      precision = '3-5 mètres';
    }
    if (wifiEnabled) {
      technologies.push('Wi-Fi');
      precision = gpsEnabled ? '1-3 mètres' : '10-20 mètres';
    }
    if (cellularEnabled) {
      technologies.push('Cellulaire');
      if (!gpsEnabled && !wifiEnabled) precision = '100-1000 mètres';
    }
    
    return { technologies, precision };
  };

  const { technologies, precision } = getPrecision();

  // Images pour la galerie géolocalisation
  const geolocationImages = [
    {
      theme: 'GPS satellite navigation space',
      title: 'Satellites GPS',
      description: 'Constellation de satellites en orbite pour la géolocalisation'
    },
    {
      theme: 'smartphone map navigation location',
      title: 'Navigation mobile',
      description: 'Applications de géolocalisation sur smartphone'
    },
    {
      theme: 'car navigation dashboard GPS',
      title: 'GPS automobile',
      description: 'Systèmes de navigation embarqués dans les véhicules'
    },
    {
      theme: 'drone mapping cartography aerial',
      title: 'Cartographie par drone',
      description: 'Utilisation de drones pour la géolocalisation de précision'
    }
  ];

  return (
    <Box>
      {/* En-tête du chapitre avec image */}
      <ChapterHeader
        title="Géolocalisation"
        subtitle="GPS et technologies de positionnement"
        theme="geolocalisation"
        icon={<LocationOn />}
        height={250}
      />

      {/* Introduction enrichie */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            <Info sx={{ verticalAlign: 'middle', mr: 1, color: 'primary.main' }} />
            Qu'est-ce que la Géolocalisation ?
          </Typography>
          <Typography variant="body1" paragraph>
            La <strong>géolocalisation</strong> est un <strong>processus technologique</strong> permettant 
            de déterminer la <strong>position géographique</strong> d'un objet, d'une personne ou d'un appareil 
            dans un <strong>système de référence spatiale</strong>. Elle combine des <strong>méthodes de mesure physique</strong> 
            (temps de propagation, intensité de signal) et des <strong>algorithmes mathématiques</strong> 
            (trilatération, estimation probabiliste).
          </Typography>
          
          <Typography variant="body1" paragraph>
            <strong>Définition technique :</strong> La géolocalisation consiste à résoudre un <strong>problème géométrique inverse</strong> : 
            à partir de mesures de <strong>distances</strong> ou d'<strong>angles</strong> vers des <strong>points de référence connus</strong> 
            (satellites, antennes, bornes), calculer les <strong>coordonnées cartésiennes</strong> ou <strong>géodésiques</strong> 
            de l'objet à localiser.
          </Typography>

          <Typography variant="body1" paragraph>
            Les systèmes modernes intègrent plusieurs technologies complémentaires :
          </Typography>

          {/* Image illustrative */}
          <Box sx={{ mb: 3, maxWidth: 500, mx: 'auto' }}>
            <UnsplashImage
              theme="GPS satellite navigation system space earth orbit technology"
              width={500}
              height={250}
              alt="Système GPS - satellites de géolocalisation en orbite"
              fallbackHeight={250}
            />
          </Box>
          <Box sx={{ ml: 2, mb: 2 }}>
            <Typography variant="body2" paragraph>
              • <strong>GNSS</strong> (Global Navigation Satellite Systems) : GPS, GLONASS, Galileo, BeiDou
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Technologies terrestres</strong> : Wi-Fi, Bluetooth, réseaux cellulaires (2G à 5G)
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Capteurs inertiels</strong> : accéléromètres, gyroscopes, magnétomètres
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Technologies hybrides</strong> : A-GPS, RTK, DGPS pour la précision centimétrique
            </Typography>
          </Box>
          
          <Alert severity="info" sx={{ mt: 2 }}>
            <Typography variant="body2">
              💡 <strong>Systèmes de coordonnées :</strong> La position est exprimée dans différents référentiels : 
              <strong>géodésiques</strong> (latitude/longitude sur ellipsoïde WGS84), <strong>cartésiens</strong> (x, y, z), 
              ou <strong>locaux</strong> (UTM, Lambert). La précision dépend du système de référence et des corrections appliquées.
            </Typography>
          </Alert>

          <Box sx={{ mt: 3, p: 2, backgroundColor: 'grey.50', borderRadius: 2 }}>
            <Typography variant="h6" sx={{ color: 'primary.main', mb: 1 }}>
              <School sx={{ verticalAlign: 'middle', mr: 1 }} />
              Le saviez-vous ?
            </Typography>
            <Typography variant="body2">
              Le GPS fut développé par le Département de la Défense américain dans les années 1970-80. 
              Initialement militaire, il fut ouvert aux civils en 1983 après que l'URSS ait abattu le vol Korean Air 007 
              qui avait dévié de sa route. La précision civile était volontairement dégradée (Selective Availability) 
              jusqu'en 2000 pour préserver l'avantage militaire.
            </Typography>
          </Box>
        </CardContent>
      </Card>

      {/* Schéma interactif GPS */}
      <InteractiveSchema
        title="Fonctionnement du système GPS"
        elements={gpsElements}
        connections={gpsConnections}
        width={650}
        height={220}
      />

      {/* Section: Technologies de géolocalisation enrichie */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            <Satellite sx={{ verticalAlign: 'middle', mr: 1 }} />
            Technologies de Géolocalisation : Principes et Performances
          </Typography>

          {/* Image illustrative */}
          <Box sx={{ mb: 3, maxWidth: 500, mx: 'auto' }}>
            <UnsplashImage
              theme="GPS satellite constellation navigation space technology"
              width={500}
              height={250}
              alt="Constellation de satellites GPS en orbite"
              fallbackHeight={250}
            />
          </Box>
          
          <Typography variant="h6" gutterBottom sx={{ mt: 3, color: 'primary.main' }}>
            1. Systèmes GNSS (Global Navigation Satellite Systems)
          </Typography>
          
          <Box sx={{ ml: 2, mb: 3 }}>
            <Typography variant="body1" paragraph>
              <strong>GPS (Global Positioning System) - États-Unis</strong>
            </Typography>
            <Box sx={{ ml: 2, mb: 2 }}>
              <Typography variant="body2" paragraph>
                • <strong>Constellation :</strong> 31 satellites opérationnels à 20 200 km d'altitude
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Principe :</strong> Mesure du temps de propagation des signaux L1 (1575,42 MHz) et L2 (1227,60 MHz)
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Précision :</strong> 3-5m (SPS Standard), &lt;1m (PPS militaire avec corrections)
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Couverture :</strong> Mondiale, 4-12 satellites visibles selon l'heure et lieu
              </Typography>
            </Box>

            <Typography variant="body1" paragraph>
              <strong>Galileo - Union Européenne</strong>
            </Typography>
            <Box sx={{ ml: 2, mb: 2 }}>
              <Typography variant="body2" paragraph>
                • <strong>Statut :</strong> Opérationnel depuis 2016, 28 satellites déployés sur 30 prévus
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Avantage :</strong> Contrôle civil, précision améliorée (~1m), signal d'intégrité
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Interopérabilité :</strong> Compatible GPS, améliore la disponibilité en milieu urbain
              </Typography>
            </Box>

            <Typography variant="body1" paragraph>
              <strong>GLONASS - Russie</strong>
            </Typography>
            <Box sx={{ ml: 2, mb: 2 }}>
              <Typography variant="body2" paragraph>
                • <strong>Spécificité :</strong> Meilleure couverture aux hautes latitudes (Arctique)
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Fréquences :</strong> FDMA (division fréquentielle) vs CDMA pour GPS
              </Typography>
            </Box>

            <Typography variant="body1" paragraph>
              <strong>BeiDou - Chine</strong>
            </Typography>
            <Box sx={{ ml: 2, mb: 2 }}>
              <Typography variant="body2" paragraph>
                • <strong>Evolution :</strong> BDS-1 régional (2000) → BDS-3 global (2020)
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Innovation :</strong> Communication bidirectionnelle, services de messagerie
              </Typography>
            </Box>
          </Box>

          <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
            2. Technologies Terrestres
          </Typography>

          {/* Image illustrative */}
          <Box sx={{ mb: 3, maxWidth: 500, mx: 'auto' }}>
            <UnsplashImage
              theme="cell tower antenna wireless network geolocation technology"
              width={500}
              height={250}
              alt="Technologies terrestres - antennes et réseaux de géolocalisation"
              fallbackHeight={250}
            />
          </Box>
          
          <Box sx={{ ml: 2, mb: 3 }}>
            <Typography variant="body1" paragraph>
              <strong>Géolocalisation Wi-Fi (WPS - WiFi Positioning System)</strong>
            </Typography>
            <Box sx={{ ml: 2, mb: 2 }}>
              <Typography variant="body2" paragraph>
                • <strong>Principe :</strong> Base de données géoréférencées des points d'accès Wi-Fi (Google, Apple, Microsoft)
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Méthode :</strong> Mesure RSSI (Received Signal Strength Indication) + empreinte radio
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Précision :</strong> 10-50m en extérieur, 3-5m en intérieur avec dense déploiement
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Avantage :</strong> Fonctionne en intérieur, consommation énergétique réduite
              </Typography>
            </Box>

            <Typography variant="body1" paragraph>
              <strong>Géolocalisation Cellulaire (Cell ID + TA)</strong>
            </Typography>
            <Box sx={{ ml: 2, mb: 2 }}>
              <Typography variant="body2" paragraph>
                • <strong>Cell ID :</strong> Identification de la cellule/secteur, précision du rayon de couverture
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Timing Advance (2G/3G) :</strong> Mesure du délai de propagation, précision ~500m
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>OTDOA (LTE) :</strong> Observed Time Difference of Arrival, précision ~50-100m
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>5G NR :</strong> Beamforming et massive MIMO permettent précision &lt;10m
              </Typography>
            </Box>

            <Typography variant="body1" paragraph>
              <strong>Bluetooth Low Energy (BLE) / iBeacon</strong>
            </Typography>
            <Box sx={{ ml: 2, mb: 2 }}>
              <Typography variant="body2" paragraph>
                • <strong>Usage :</strong> Géolocalisation de proximité, navigation en intérieur
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Précision :</strong> 1-3m avec trilatération, &lt;1m avec techniques avancées
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Applications :</strong> Retail (marketing de proximité), navigation musées/aéroports
              </Typography>
            </Box>
          </Box>

          <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
            3. Technologies de Haute Précision
          </Typography>
          
          <Box sx={{ ml: 2, mb: 3 }}>
            <Typography variant="body1" paragraph>
              <strong>RTK (Real-Time Kinematic)</strong>
            </Typography>
            <Box sx={{ ml: 2, mb: 2 }}>
              <Typography variant="body2" paragraph>
                • <strong>Principe :</strong> Corrections en temps réel depuis station de base fixe
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Précision :</strong> Centimétrique (1-2 cm) dans rayon de 10-20 km
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Applications :</strong> Agriculture de précision, topographie, cadastre
              </Typography>
            </Box>

            <Typography variant="body1" paragraph>
              <strong>PPP (Precise Point Positioning)</strong>
            </Typography>
            <Box sx={{ ml: 2, mb: 2 }}>
              <Typography variant="body2" paragraph>
                • <strong>Avantage :</strong> Précision décimétrique sans station de base locale
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Limites :</strong> Temps de convergence long (15-30 min), coût des corrections
              </Typography>
            </Box>
          </Box>

          <Alert severity="warning" sx={{ mt: 2 }}>
            <Typography variant="body2">
              ⚠️ <strong>Limitations techniques :</strong> Tous les systèmes GNSS souffrent du <strong>multipath</strong> 
              (réflexions), de l'<strong>effet de masque</strong> (obstacles), des <strong>perturbations ionosphériques</strong> 
              et des <strong>interférences</strong>. La <strong>fusion de données</strong> multi-capteurs devient essentielle.
            </Typography>
          </Alert>
        </CardContent>
      </Card>

      {/* Section interactive: Simulation de précision */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            <Smartphone sx={{ verticalAlign: 'middle', mr: 1 }} />
            Simulation : Précision de la géolocalisation
          </Typography>
          
          <Typography variant="body1" paragraph>
            Activez différentes technologies pour voir leur impact sur la précision :
          </Typography>

          <Box sx={{ mt: 3, mb: 3 }}>
            <FormControlLabel
              control={
                <Switch
                  checked={gpsEnabled}
                  onChange={(e) => setGpsEnabled(e.target.checked)}
                />
              }
              label="GPS / GNSS"
            />
            <br />
            <FormControlLabel
              control={
                <Switch
                  checked={wifiEnabled}
                  onChange={(e) => setWifiEnabled(e.target.checked)}
                />
              }
              label="Wi-Fi"
            />
            <br />
            <FormControlLabel
              control={
                <Switch
                  checked={cellularEnabled}
                  onChange={(e) => setCellularEnabled(e.target.checked)}
                />
              }
              label="Réseau cellulaire"
            />
          </Box>

          <Alert severity={technologies.length > 0 ? "success" : "warning"}>
            <Typography variant="body2">
              <strong>Technologies actives :</strong> {technologies.length > 0 ? technologies.join(', ') : 'Aucune'}
            </Typography>
            <Typography variant="body2" sx={{ mt: 1 }}>
              <strong>Précision estimée :</strong> {precision}
            </Typography>
          </Alert>

          <Typography variant="body2" sx={{ mt: 2, fontStyle: 'italic' }}>
            La combinaison de plusieurs technologies améliore la précision et la disponibilité.
          </Typography>
        </CardContent>
      </Card>

      {/* Galerie d'images thématiques */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            Technologies de géolocalisation en images
          </Typography>
          <Typography variant="body1" paragraph sx={{ mb: 3 }}>
            Découvrez les différents aspects de la géolocalisation à travers ces illustrations :
          </Typography>
          
          <ImageGallery 
            images={geolocationImages} 
            columns={2}
            height={200}
          />
        </CardContent>
      </Card>

      {/* Section: Applications */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            Applications de la géolocalisation
          </Typography>
          
          <Box sx={{ mb: 3 }}>
            <Typography variant="h6" gutterBottom>
              Navigation et transport
            </Typography>
            <Typography variant="body1" paragraph>
              GPS routier, applications de navigation (Google Maps, Waze), transport public, 
              covoiturage (Uber, BlaBlaCar).
            </Typography>

            <Typography variant="h6" gutterBottom>
              Services géolocalisés
            </Typography>
            <Typography variant="body1" paragraph>
              Recherche de commerces proches, livraison à domicile, réseaux sociaux 
              (check-in), applications de rencontre.
            </Typography>

            <Typography variant="h6" gutterBottom>
              Sécurité et secours
            </Typography>
            <Typography variant="body1" paragraph>
              Localisation d'urgence (appel 112/15/18), suivi d'objets volés, 
              géofencing (alertes par zone).
            </Typography>

            <Typography variant="h6" gutterBottom>
              Marketing et publicité
            </Typography>
            <Typography variant="body1" paragraph>
              Publicité géolocalisée, analyse des déplacements, études de fréquentation.
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            <Chip label="Navigation" color="primary" variant="outlined" />
            <Chip label="Commerce" color="secondary" variant="outlined" />
            <Chip label="Sécurité" color="error" variant="outlined" />
            <Chip label="Social" color="success" variant="outlined" />
          </Box>
        </CardContent>
      </Card>

      {/* Section: Enjeux et vie privée */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            <Security sx={{ verticalAlign: 'middle', mr: 1 }} />
            Enjeux de la géolocalisation
          </Typography>
          
          <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>
            Avantages
          </Typography>
          <Box sx={{ ml: 2 }}>
            <Typography variant="body2" paragraph>
              • Services personnalisés et contextualisés
            </Typography>
            <Typography variant="body2" paragraph>
              • Sécurité et assistance d'urgence
            </Typography>
            <Typography variant="body2" paragraph>
              • Optimisation des déplacements
            </Typography>
            <Typography variant="body2" paragraph>
              • Nouvelles opportunités économiques
            </Typography>
          </Box>

          <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>
            Risques et défis
          </Typography>
          <Box sx={{ ml: 2 }}>
            <Typography variant="body2" paragraph>
              • <strong>Vie privée :</strong> traçage permanent des déplacements
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Sécurité :</strong> risque de piratage et de harcèlement
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Discrimination :</strong> redlining numérique par zone
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Dépendance :</strong> perte de sens de l'orientation
            </Typography>
          </Box>

          <Alert severity="warning" sx={{ mt: 2 }}>
            <Typography variant="body2">
              🔒 <strong>Protection :</strong> Vérifiez les paramètres de géolocalisation 
              de vos applications. Désactivez-la quand elle n'est pas nécessaire.
            </Typography>
          </Alert>
        </CardContent>
      </Card>

      {/* Section: Principes mathématiques enrichie */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            <Engineering sx={{ verticalAlign: 'middle', mr: 1 }} />
            Principes Mathématiques de la Géolocalisation
          </Typography>
          
          <Typography variant="h6" gutterBottom sx={{ color: 'primary.main', mt: 3 }}>
            Trilatération : Fondements Géométriques
          </Typography>
          
          <Typography variant="body1" paragraph>
            La <strong>trilatération</strong> résout un <strong>système d'équations non-linéaires</strong> 
            où chaque satellite i fournit une contrainte de distance :
          </Typography>

          <Box sx={{ p: 2, backgroundColor: 'grey.100', borderRadius: 1, mb: 3, fontFamily: 'monospace' }}>
            <Typography variant="body2">
              √[(x - xi)² + (y - yi)² + (z - zi)²] = c × (ti - t0)
              <br/><br/>
              Où :
              <br/>• (x, y, z) : position inconnue du récepteur
              <br/>• (xi, yi, zi) : position connue du satellite i
              <br/>• c : vitesse de la lumière (299 792 458 m/s)
              <br/>• ti : temps d'émission du signal
              <br/>• t0 : temps de réception + biais d'horloge
            </Typography>
          </Box>

          <Typography variant="body1" paragraph>
            <strong>Processus de résolution :</strong>
          </Typography>
          <Box component="ol" sx={{ ml: 2, mb: 3 }}>
            <Box component="li" sx={{ mb: 1 }}>
              <Typography variant="body1">
                <strong>Mesure de pseudo-distances :</strong> c × Δt (incluant erreurs d'horloge)
              </Typography>
            </Box>
            <Box component="li" sx={{ mb: 1 }}>
              <Typography variant="body1">
                <strong>Système de 4 équations :</strong> 3 coordonnées + 1 biais temporel
              </Typography>
            </Box>
            <Box component="li" sx={{ mb: 1 }}>
              <Typography variant="body1">
                <strong>Linéarisation :</strong> Méthode de Newton-Raphson ou moindres carrés
              </Typography>
            </Box>
            <Box component="li" sx={{ mb: 1 }}>
              <Typography variant="body1">
                <strong>Itération :</strong> Convergence vers solution optimale
              </Typography>
            </Box>
          </Box>

          <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
            Facteurs de Précision
          </Typography>
          
          <Box sx={{ ml: 2, mb: 3 }}>
            <Typography variant="body1" paragraph>
              <strong>1. Géométrie Satellitaire (DOP - Dilution of Precision)</strong>
            </Typography>
            <Box sx={{ ml: 2, mb: 2 }}>
              <Typography variant="body2" paragraph>
                • <strong>GDOP :</strong> Geometric DOP (précision globale 3D + temps)
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>PDOP :</strong> Position DOP (précision 3D), valeur &lt;4 excellente
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>HDOP :</strong> Horizontal DOP (précision planaire)
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>VDOP :</strong> Vertical DOP (précision altimétrique, moins bonne)
              </Typography>
            </Box>

            <Typography variant="body1" paragraph>
              <strong>2. Sources d'Erreur et Corrections</strong>
            </Typography>
            <Box sx={{ ml: 2, mb: 2 }}>
              <Typography variant="body2" paragraph>
                • <strong>Délai ionosphérique :</strong> ~5m d'erreur, variable selon activité solaire
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Délai troposphérique :</strong> ~2m, dépend de l'humidité et pression
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Erreur d'horloge satellite :</strong> ~1m, corrigée par éphémérides
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Multipath :</strong> 1-5m, réflexions sur bâtiments/relief
              </Typography>
            </Box>

            <Typography variant="body1" paragraph>
              <strong>3. Techniques d'Amélioration</strong>
            </Typography>
            <Box sx={{ ml: 2, mb: 2 }}>
              <Typography variant="body2" paragraph>
                • <strong>DGPS :</strong> Corrections différentielles depuis stations fixes
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>WAAS/EGNOS :</strong> Corrections géostationnaires pour aviation
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Dual-frequency :</strong> Élimination erreur ionosphérique
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Multi-GNSS :</strong> GPS+Galileo+GLONASS améliore disponibilité
              </Typography>
            </Box>
          </Box>

          <Box sx={{ mt: 3, p: 2, backgroundColor: 'grey.50', borderRadius: 2 }}>
            <Typography variant="h6" sx={{ color: 'primary.main', mb: 1 }}>
              <School sx={{ verticalAlign: 'middle', mr: 1 }} />
              Analogie pédagogique : Les cercles de position
            </Typography>
            <Typography variant="body2">
              Imaginez que vous entendez le son d'une cloche. Si vous connaissez le moment exact 
              où elle a sonné, vous pouvez calculer votre distance à la cloche (son = 343 m/s). 
              Cette distance définit un cercle autour de la cloche. Avec 3 cloches, vous êtes 
              à l'intersection des 3 cercles. Le GPS fait pareil avec des "cloches électromagnétiques" 
              dans l'espace !
            </Typography>
          </Box>
        </CardContent>
      </Card>

      {/* Quiz interactif */}
      <Quiz title="Quiz : Géolocalisation" questions={quizQuestions} />

      {/* Section à retenir enrichie */}
      <Card sx={{ backgroundColor: 'success.light', mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom sx={{ color: 'success.contrastText' }}>
            📝 À retenir - Points essentiels
          </Typography>
          
          <Box sx={{ color: 'success.contrastText' }}>
            <Typography variant="body1" paragraph>
              • La <strong>géolocalisation</strong> résout un problème géométrique par trilatération/triangulation
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>4 satellites minimum</strong> pour résoudre le système d'équations (x, y, z, t)
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>Technologies complémentaires</strong> : GNSS, Wi-Fi, cellulaire, capteurs inertiels
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>Précision variable</strong> : cm (RTK) à km (Cell ID) selon technologie et conditions
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>Enjeux géopolitiques</strong> : souveraineté technologique (Galileo vs GPS)
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>Défis éthiques</strong> : surveillance, vie privée, géofencing, fracture numérique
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
            Organismes Officiels
          </Typography>
          <Box sx={{ ml: 2, mb: 2 }}>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.gps.gov/" target="_blank" rel="noopener">GPS.gov</Link> - Site officiel du GPS américain
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.gsa.europa.eu/galileo" target="_blank" rel="noopener">GSA Galileo</Link> - Agence Spatiale Européenne, programme Galileo
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.ign.fr/" target="_blank" rel="noopener">IGN</Link> - Institut National de l'Information Géographique et forestière
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.cnes.fr/" target="_blank" rel="noopener">CNES</Link> - Centre National d'Études Spatiales
            </Typography>
          </Box>

          <Typography variant="h6" gutterBottom>
            Documentation Technique
          </Typography>
          <Box sx={{ ml: 2, mb: 2 }}>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.navcen.uscg.gov/" target="_blank" rel="noopener">NAVCEN</Link> - Centre de Navigation USCG, spécifications techniques
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.iers.org/" target="_blank" rel="noopener">IERS</Link> - Service International de la Rotation Terrestre
            </Typography>
            <Typography variant="body2" paragraph>
              • Interface Control Documents (ICD) - Spécifications satellites GPS, Galileo, GLONASS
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
              • <Link href="https://www.canal-u.tv/" target="_blank" rel="noopener">Canal-U</Link> - Vidéothèque numérique de l'enseignement supérieur
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.fun-mooc.fr/" target="_blank" rel="noopener">FUN</Link> - MOOC géomatique et systèmes d'information géographique
            </Typography>
          </Box>

          <Typography variant="h6" gutterBottom>
            Références Académiques
          </Typography>
          <Box sx={{ ml: 2, mb: 2 }}>
            <Typography variant="body2" paragraph>
              • Hofmann-Wellenhof, B., Lichtenegger, H., & Wasle, E. (2008). <em>GNSS – Global Navigation Satellite Systems</em>. Springer.
            </Typography>
            <Typography variant="body2" paragraph>
              • Kaplan, E. D., & Hegarty, C. J. (2017). <em>Understanding GPS/GNSS: Principles and Applications</em>. Artech House.
            </Typography>
            <Typography variant="body2" paragraph>
              • Strang, G., & Borre, K. (1997). <em>Linear Algebra, Geodesy, and GPS</em>. Wellesley-Cambridge Press.
            </Typography>
          </Box>

          <Typography variant="h6" gutterBottom>
            Enjeux Sociétaux et Éthiques
          </Typography>
          <Box sx={{ ml: 2 }}>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.cnil.fr/fr/geolocalisaton-des-conseils-pour-un-usage-respectueux-de-la-vie-privee" target="_blank" rel="noopener">CNIL</Link> - Géolocalisation et vie privée
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.arcep.fr/" target="_blank" rel="noopener">ARCEP</Link> - Régulation des communications électroniques
            </Typography>
            <Typography variant="body2" paragraph>
              • Monmonier, M. (2002). <em>Spying with Maps: Surveillance Technologies and the Future of Privacy</em>. University of Chicago Press.
            </Typography>
          </Box>

          <Alert severity="info" sx={{ mt: 3 }}>
            <Typography variant="body2">
              <strong>Conformité pédagogique :</strong> Ce contenu respecte le programme officiel SNT de Seconde 
              (Bulletin officiel spécial n°1 du 22 janvier 2019) en abordant les aspects techniques, 
              mathématiques et sociétaux de la géolocalisation.
            </Typography>
          </Alert>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Geolocalisation;