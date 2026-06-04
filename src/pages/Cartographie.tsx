import React, { useState } from 'react';
import { Typography, Card, CardContent, Box, Alert, Chip, Button, ToggleButton, ToggleButtonGroup, Divider, Link } from '@mui/material';
import { Map, Satellite, Layers, Navigation, Info, School, Public } from '@mui/icons-material';
import Quiz from '../components/Quiz';
import InteractiveSchema from '../components/InteractiveSchema';
import ChapterHeader from '../components/ChapterHeader';
import UnsplashImage from '../components/UnsplashImage';

/**
 * Chapitre 6: Cartographie numérique - Version enrichie
 * Comprendre les systèmes d'information géographique, projections et analyses spatiales
 * Conforme au programme officiel SNT - Éducation Nationale française
 */
const Cartographie: React.FC = () => {
  const [mapType, setMapType] = useState('raster');
  const [selectedProjection, setSelectedProjection] = useState<string | null>(null);

  // Questions du quiz sur la cartographie (enrichies)
  const quizQuestions = [
    {
      id: 1,
      question: "Qu'est-ce qu'un SIG (Système d'Information Géographique) et quelles sont ses composantes principales ?",
      options: [
        "Un satellite de géolocalisation avec antennes",
        "Un système intégrant données, logiciels, matériel, méthodes et utilisateurs pour l'analyse spatiale", 
        "Une simple application de navigation GPS",
        "Un scanner pour numériser les cartes papier"
      ],
      correctAnswer: 1,
      explanation: "Un SIG est un système complexe comprenant 5 composantes : les données géospatiales, les logiciels d'analyse, le matériel informatique, les méthodes d'analyse et les utilisateurs qualifiés. Il permet de capturer, stocker, analyser, gérer et présenter tous les types de données géographiques selon la définition de l'ESRI et de l'OGC."
    },
    {
      id: 2,
      question: "Quelle est la différence fondamentale entre données raster et vectorielles en termes de modélisation spatiale ?",
      options: [
        "Raster modélise l'espace en champs continus, vectoriel en objets géométriques discrets",
        "Raster utilise des couleurs, vectoriel utilise des formes",
        "Raster est en 2D, vectoriel est en 3D uniquement",
        "Aucune différence, ce sont des synonymes"
      ],
      correctAnswer: 0,
      explanation: "Le modèle raster représente l'espace géographique comme un ensemble de cellules (pixels) formant un champ continu avec des valeurs d'attributs. Le modèle vectoriel représente les entités géographiques comme des objets géométriques discrets (points, lignes, polygones) avec leurs attributs associés. Cette différence conceptuelle influence tous les traitements et analyses possibles."
    },
    {
      id: 3,
      question: "Pourquoi la projection de Mercator déforme-t-elle autant les surfaces polaires ?",
      options: [
        "C'est une erreur de calcul des cartographes anciens",
        "Elle préserve les angles locaux, ce qui impose mathématiquement une dilatation croissante vers les pôles",
        "Les satellites ne peuvent pas voir les pôles correctement",
        "C'est un choix politique pour valoriser l'Europe"
      ],
      correctAnswer: 1,
      explanation: "La projection de Mercator est une projection conforme (préservant les angles locaux). Mathématiquement, pour conserver cette propriété lors du passage de la sphère au plan, il faut appliquer un facteur d'échelle qui tend vers l'infini aux pôles. C'est pourquoi le Groenland apparaît plus grand que l'Afrique alors qu'il est 14 fois plus petit en réalité."
    },
    {
      id: 4,
      question: "Que permet l'analyse de superposition (overlay) en SIG ?",
      options: [
        "Afficher plusieurs couches simultanément à l'écran",
        "Combiner géométriquement et attributairement plusieurs couches pour créer de nouvelles informations",
        "Changer la transparence des cartes",
        "Zoomer sur plusieurs zones en même temps"
      ],
      correctAnswer: 1,
      explanation: "L'analyse de superposition (overlay analysis) est une fonction fondamentale des SIG qui combine la géométrie et les attributs de plusieurs couches spatiales pour produire une nouvelle couche contenant des informations dérivées. Par exemple, croiser une couche de zones inondables avec une couche d'occupation du sol pour identifier les surfaces agricoles menacées. C'est l'une des capacités analytiques qui distingue les SIG de la simple cartographie."
    }
  ];

  // Éléments pour le schéma SIG
  const sigElements = [
    {
      id: 'donnees-raster',
      label: 'Données Raster',
      x: 50,
      y: 50,
      width: 100,
      height: 40,
      color: '#e3f2fd',
      description: 'Images satellite, photos aériennes, cartes scannées composées de pixels'
    },
    {
      id: 'donnees-vector',
      label: 'Données Vectorielles',
      x: 50,
      y: 110,
      width: 100,
      height: 40,
      color: '#e8f5e8',
      description: 'Points, lignes, polygones définis par coordonnées géographiques'
    },
    {
      id: 'sgbd',
      label: 'Base de données',
      x: 250,
      y: 80,
      width: 100,
      height: 50,
      color: '#fff3e0',
      description: 'Système de gestion de base de données spatiales (ex: PostGIS)'
    },
    {
      id: 'analyse',
      label: 'Outils d\'analyse',
      x: 450,
      y: 50,
      width: 100,
      height: 40,
      color: '#f3e5f5',
      description: 'Calculs spatiaux, géostatistiques, modélisation'
    },
    {
      id: 'visualisation',
      label: 'Visualisation',
      x: 450,
      y: 110,
      width: 100,
      height: 40,
      color: '#fce4ec',
      description: 'Cartes interactives, rapports, tableaux de bord'
    }
  ];

  const sigConnections = [
    { from: 'donnees-raster', to: 'sgbd' },
    { from: 'donnees-vector', to: 'sgbd' },
    { from: 'sgbd', to: 'analyse' },
    { from: 'sgbd', to: 'visualisation' },
    { from: 'analyse', to: 'visualisation' }
  ];

  // Projections cartographiques (enrichies)
  const projections = [
    {
      id: 'mercator',
      name: 'Mercator (1569)',
      description: 'Projection cylindrique conforme créée par Gerardus Mercator. Mathématiquement, elle préserve les angles locaux mais déforme exponentiellement les surfaces vers les pôles (facteur k = sec(φ) où φ = latitude).',
      usage: 'Navigation maritime (loxodromies = lignes droites), cartes web (Web Mercator EPSG:3857), systèmes GPS',
      avantages: 'Angles locaux conservés, rhumb lines droites, calculations de cap simplifiées, adaptation à la navigation',
      inconvenients: 'Déformation de surface extrême aux pôles (Groenland = 14x trop grand), impossible de représenter les pôles, biais cognitif sur les tailles relatives'
    },
    {
      id: 'robinson',
      name: 'Robinson (1963)',
      description: 'Projection pseudocylindrique créée par Arthur Robinson pour le National Geographic. Utilise des tables empiriques pour minimiser l\'aspect visuel des déformations globales.',
      usage: 'Cartes du monde dans les atlas, représentations généralistes, communication grand public',
      avantages: 'Aspect visuel agréable, déformations relativement uniformément réparties, compromis acceptable pour usage général',
      inconvenients: 'Aucune propriété métrique parfaitement conservée, base empirique plutôt que mathématique, mesures imprécises'
    },
    {
      id: 'lambert',
      name: 'Lambert Conforme Conique',
      description: 'Projection conique conforme développée par Johann Lambert (1772). Utilise deux parallèles standard pour minimiser les déformations sur une zone de latitude moyenne.',
      usage: 'Cartographie nationale (Lambert 93 en France EPSG:2154), cartes topographiques, SIG nationaux',
      avantages: 'Excellente précision locale, angles conservés, idéale pour pays de latitude moyenne, calculs géodésiques précis',
      inconvenients: 'Dégradation loin de la zone d\'intérêt, inadaptée aux régions équatoriales ou polaires, complexité paramétrique'
    },
    {
      id: 'utm',
      name: 'Universal Transverse Mercator',
      description: 'Système de 60 fuseaux de 6° de longitude utilisant une projection Mercator Transverse. Chaque fuseau minimise les déformations pour sa zone.',
      usage: 'Référence mondiale pour SIG, coordonnées militaires et civiles, cartes topographiques détaillées',
      avantages: 'Précision métrique excellente localement, standardisation mondiale, coordonnées cartésiennes simples',
      inconvenients: 'Discontinuités entre fuseaux, déformations aux bords de fuseau, complexité des calculs inter-fuseaux'
    }
  ];

  const selectedProj = projections.find(p => p.id === selectedProjection);

  return (
    <Box>
      {/* En-tête du chapitre avec image */}
      <ChapterHeader
        title="Cartographie Numérique"
        subtitle="SIG et analyse spatiale"
        theme="cartography"
        icon={<Map />}
        height={250}
      />

      {/* Introduction enrichie */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            <Info sx={{ verticalAlign: 'middle', mr: 1, color: 'primary.main' }} />
            Qu'est-ce que la Cartographie Numérique ?
          </Typography>
          <Typography variant="body1" paragraph>
            La <strong>cartographie numérique</strong> est la discipline qui traite de la conception, 
            production et utilisation de cartes à l'aide d'<strong>outils informatiques</strong>. 
            Elle s'appuie sur les <strong>Systèmes d'Information Géographique (SIG)</strong> qui permettent 
            de capturer, stocker, analyser, gérer et présenter des <strong>données géospatiales</strong>.
          </Typography>
          
          <Typography variant="body1" paragraph>
            Cette révolution technologique transforme la cartographie d'un art de représentation 
            en une <strong>science de l'analyse spatiale</strong>. Les cartes ne sont plus statiques 
            mais deviennent des <strong>interfaces dynamiques</strong> pour explorer et comprendre 
            les phénomènes géographiques.
          </Typography>

          {/* Image illustrative */}
          <Box sx={{ mb: 3, maxWidth: 500, mx: 'auto' }}>
            <UnsplashImage
              theme="GIS mapping digital cartography geographic information system"
              width={500}
              height={250}
              alt="Cartographie numérique - SIG et analyse spatiale"
              fallbackHeight={250}
            />
          </Box>

          <Alert severity="info" sx={{ mt: 2 }}>
            <Typography variant="body2">
              💡 <strong>Révolution paradigmatique :</strong> Passage de la cartographie descriptive 
              ("où sont les choses ?") à l'analyse prédictive ("que va-t-il se passer si ?"). 
              Les SIG permettent la modélisation spatiale et la simulation de scénarios.
            </Typography>
          </Alert>

          <Box sx={{ mt: 3, p: 2, backgroundColor: 'grey.50', borderRadius: 2 }}>
            <Typography variant="h6" sx={{ color: 'primary.main', mb: 1 }}>
              <School sx={{ verticalAlign: 'middle', mr: 1 }} />
              Le saviez-vous ?
            </Typography>
            <Typography variant="body2">
              Le premier SIG de l'histoire fut créé en 1962 au Canada par Roger Tomlinson 
              pour l'Inventaire des terres du Canada. Il a inventé le terme "Système d'Information 
              Géographique" et est considéré comme le "père des SIG". Ce système permettait déjà 
              de superposer différentes couches d'information géographique !
            </Typography>
          </Box>
        </CardContent>
      </Card>

      {/* Schéma interactif SIG */}
      <InteractiveSchema
        title="Architecture d'un Système d'Information Géographique"
        elements={sigElements}
        connections={sigConnections}
        width={650}
        height={200}
      />

      {/* Section: Types de données géographiques enrichie */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            <Layers sx={{ verticalAlign: 'middle', mr: 1 }} />
            Modèles de Données Géospatiales
          </Typography>

          {/* Image illustrative */}
          <Box sx={{ mb: 3, maxWidth: 500, mx: 'auto' }}>
            <UnsplashImage
              theme="GIS mapping satellite imagery geographic data layers"
              width={500}
              height={250}
              alt="Systèmes d'information géographique - couches de données"
              fallbackHeight={250}
            />
          </Box>
          
          <Box sx={{ mb: 3 }}>
            <ToggleButtonGroup
              value={mapType}
              exclusive
              onChange={(_, newType) => newType && setMapType(newType)}
              sx={{ mb: 2 }}
            >
              <ToggleButton value="raster">Raster</ToggleButton>
              <ToggleButton value="vectoriel">Vectoriel</ToggleButton>
            </ToggleButtonGroup>

            {mapType === 'raster' && (
              <Box>
                <Typography variant="h6" gutterBottom>
                  Modèle Raster : Champs Continus
                </Typography>
                <Typography variant="body1" paragraph>
                  Le modèle raster représente l'espace géographique comme une <strong>matrice de cellules</strong> 
                  (pixels) régulièrement espacées. Chaque cellule stocke une ou plusieurs valeurs 
                  d'attributs représentant des <strong>phénomènes spatialement continus</strong>.
                </Typography>
                
                <Typography variant="body1" paragraph>
                  <strong>Principe mathématique :</strong> Discrétisation de l'espace continu par 
                  échantillonnage spatial régulier. La résolution (taille du pixel) détermine 
                  le niveau de détail et la précision géométrique.
                </Typography>
                
                <Box sx={{ ml: 2, mb: 2 }}>
                  <Typography variant="body2" paragraph>
                    <strong>Sources principales :</strong>
                  </Typography>
                  <Typography variant="body2" paragraph>
                    • <strong>Images satellite :</strong> Landsat (30m), Sentinel-2 (10m), SPOT (1,5m)
                  </Typography>
                  <Typography variant="body2" paragraph>
                    • <strong>Modèles Numériques de Terrain (MNT) :</strong> SRTM, ASTER GDEM
                  </Typography>
                  <Typography variant="body2" paragraph>
                    • <strong>Données climatiques :</strong> Température, précipitations, vent
                  </Typography>
                  <Typography variant="body2" paragraph>
                    • <strong>Photographies aériennes :</strong> Orthophotos géoréférencées
                  </Typography>
                </Box>
                
                <Typography variant="body2" paragraph>
                  <strong>Avantages :</strong> Excellente modélisation des phénomènes continus, 
                  analyses de surface efficaces (pente, exposition, bassin versant), 
                  traitement d'image performant
                </Typography>
                <Typography variant="body2" paragraph>
                  <strong>Inconvénients :</strong> Volumes de données importants, 
                  imprécision géométrique des contours, dégradation par généralisation
                </Typography>
              </Box>
            )}

            {mapType === 'vectoriel' && (
              <Box>
                <Typography variant="h6" gutterBottom>
                  Modèle Vectoriel : Objets Géométriques Discrets
                </Typography>
                <Typography variant="body1" paragraph>
                  Le modèle vectoriel représente les entités géographiques comme des 
                  <strong>objets géométriques discrets</strong> définis par des coordonnées 
                  dans un système de référence spatial. Chaque objet possède une 
                  <strong>géométrie</strong> et des <strong>attributs thématiques</strong>.
                </Typography>
                
                <Typography variant="body1" paragraph>
                  <strong>Principe topologique :</strong> Relations spatiales explicites entre 
                  objets (adjacence, inclusion, intersection) permettant des analyses 
                  relationnelles complexes.
                </Typography>
                
                <Box sx={{ ml: 2, mb: 2 }}>
                  <Typography variant="body2" paragraph>
                    <strong>Types géométriques :</strong>
                  </Typography>
                  <Typography variant="body2" paragraph>
                    • <strong>Points (0D) :</strong> Coordonnées (x,y,z) - Villes, stations météo, accidents
                  </Typography>
                  <Typography variant="body2" paragraph>
                    • <strong>Lignes (1D) :</strong> Séquences de coordonnées - Routes, rivières, réseaux, courbes de niveau
                  </Typography>
                  <Typography variant="body2" paragraph>
                    • <strong>Polygones (2D) :</strong> Surfaces fermées - Communes, parcelles, zones protégées
                  </Typography>
                  <Typography variant="body2" paragraph>
                    • <strong>Multipatch (3D) :</strong> Volumes - Bâtiments, relief 3D
                  </Typography>
                </Box>
                
                <Typography variant="body2" paragraph>
                  <strong>Avantages :</strong> Précision géométrique maximale, compacité des données, 
                  facilité d'édition et mise à jour, analyses topologiques sophistiquées
                </Typography>
                <Typography variant="body2" paragraph>
                  <strong>Inconvénients :</strong> Inadapté aux phénomènes continus, 
                  complexité des structures de données, coût de digitalisation élevé
                </Typography>
              </Box>
            )}
          </Box>

          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            <Chip label="Pixels" color={mapType === 'raster' ? 'primary' : 'default'} />
            <Chip label="Géométrie" color={mapType === 'vectoriel' ? 'primary' : 'default'} />
            <Chip label="Continu" color={mapType === 'raster' ? 'secondary' : 'default'} />
            <Chip label="Discret" color={mapType === 'vectoriel' ? 'secondary' : 'default'} />
          </Box>
        </CardContent>
      </Card>

      {/* Section: Projections cartographiques enrichie */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            <Navigation sx={{ verticalAlign: 'middle', mr: 1 }} />
            Projections Cartographiques : Défi Mathématique Fondamental
          </Typography>
          
          <Typography variant="body1" paragraph>
            Les <strong>projections cartographiques</strong> constituent l'un des défis mathématiques 
            fondamentaux de la cartographie : <strong>représenter une surface sphérique 
            sur un plan</strong>. Selon le <em>Theorema Egregium</em> de Gauss (1827), 
            il est mathématiquement impossible de représenter une sphère sur un plan 
            sans déformations.
          </Typography>

          <Typography variant="body1" paragraph>
            Chaque projection est donc un <strong>compromis mathématique</strong> qui choisit 
            quelles propriétés géométriques préserver (angles, surfaces, distances) 
            et lesquelles sacrifier selon l'usage prévu.
          </Typography>

          {/* Image illustrative */}
          <Box sx={{ mb: 3, maxWidth: 500, mx: 'auto' }}>
            <UnsplashImage
              theme="map projections globe cartographic projection mercator"
              width={500}
              height={250}
              alt="Projections cartographiques - déformations géographiques"
              fallbackHeight={250}
            />
          </Box>
          
          <Typography variant="h6" gutterBottom sx={{ mt: 3, color: 'primary.main' }}>
            Classification des Projections
          </Typography>
          <Box sx={{ ml: 2, mb: 3 }}>
            <Typography variant="body1" paragraph>
              <strong>Projections Conformes :</strong> Préservent les angles locaux (Mercator, Lambert Conforme)
            </Typography>
            <Typography variant="body1" paragraph>
              <strong>Projections Equivalentes :</strong> Préservent les surfaces (Albers, Lambert Azimutale)
            </Typography>
            <Typography variant="body1" paragraph>
              <strong>Projections Equidistantes :</strong> Préservent les distances depuis un point (Azimutale Equidistante)
            </Typography>
            <Typography variant="body1" paragraph>
              <strong>Projections de Compromis :</strong> Optimisent globalement les déformations (Robinson, Winkel Tripel)
            </Typography>
          </Box>

          <Box sx={{ mb: 3 }}>
            <Typography variant="h6" gutterBottom>
              Choisissez une projection pour en savoir plus :
            </Typography>
            {projections.map((proj) => (
              <Button
                key={proj.id}
                variant={selectedProjection === proj.id ? 'contained' : 'outlined'}
                onClick={() => setSelectedProjection(proj.id)}
                sx={{ mr: 1, mb: 1 }}
              >
                {proj.name}
              </Button>
            ))}
          </Box>

          {selectedProj && (
            <Card sx={{ backgroundColor: 'primary.light' }}>
              <CardContent>
                <Typography variant="h6" sx={{ color: 'white' }} gutterBottom>
                  Projection {selectedProj.name}
                </Typography>
                <Typography variant="body2" sx={{ color: 'white' }} paragraph>
                  {selectedProj.description}
                </Typography>
                <Typography variant="body2" sx={{ color: 'white' }} paragraph>
                  <strong>Usage :</strong> {selectedProj.usage}
                </Typography>
                <Typography variant="body2" sx={{ color: 'white' }} paragraph>
                  <strong>Avantages :</strong> {selectedProj.avantages}
                </Typography>
                <Typography variant="body2" sx={{ color: 'white' }}>
                  <strong>Inconvénients :</strong> {selectedProj.inconvenients}
                </Typography>
              </CardContent>
            </Card>
          )}

          <Alert severity="warning" sx={{ mt: 2 }}>
            <Typography variant="body2">
              ⚠️ <strong>Theorema Egregium de Gauss :</strong> Il est mathématiquement impossible 
              de préserver simultanément angles, surfaces et distances lors de la projection 
              d'une sphère sur un plan. Chaque projection doit choisir ses priorités selon l'usage.
            </Typography>
          </Alert>
          
          <Box sx={{ mt: 3, p: 2, backgroundColor: 'grey.50', borderRadius: 2 }}>
            <Typography variant="h6" sx={{ color: 'primary.main', mb: 1 }}>
              <School sx={{ verticalAlign: 'middle', mr: 1 }} />
              Impact cognitif des projections
            </Typography>
            <Typography variant="body2">
              La projection de Mercator, omniprésente sur le web, déforme notre perception du monde : 
              l'Afrique (30M km²) apparaît plus petite que le Groenland (2,2M km²) ! Cette distorsion 
              influence notre vision géopolitique et renforce involontairement certains stéréotypes 
              Nord-Sud. C'est pourquoi le choix d'une projection n'est jamais neutre.
            </Typography>
          </Box>
        </CardContent>
      </Card>

      {/* Section: Applications et analyses SIG enrichies */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            <Public sx={{ verticalAlign: 'middle', mr: 1 }} />
            Applications et Méthodes d'Analyse Spatiale
          </Typography>
          
          <Typography variant="body1" paragraph>
            Les SIG ne sont pas de simples outils de cartographie mais des <strong>plateformes 
            d'analyse spatiale</strong> qui révèlent des patterns invisibles, modélisent des 
            processus complexes et supportent la <strong>décision basée sur la localisation</strong>.
          </Typography>
          
          <Box sx={{ mb: 3 }}>
            <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
              1. Aménagement et Planification Territoriale
            </Typography>
            <Typography variant="body1" paragraph>
              <strong>Analyses spatiales :</strong> Modèles d'accessibilité, optimisation de localisation 
              (p-médiane, maximum covering), analyse de centralité, études d'impact environnemental, 
              simulations de croissance urbaine (automates cellulaires).
            </Typography>
            <Typography variant="body2" sx={{ ml: 2, fontStyle: 'italic' }}>
              Exemple : Optimisation de l'implantation d'écoles en minimisant les distances 
              d'accès tout en respectant les contraintes démographiques et budgétaires.
            </Typography>

            <Typography variant="h6" gutterBottom sx={{ color: 'primary.main', mt: 2 }}>
              2. Gestion Environnementale et Risques
            </Typography>
            <Typography variant="body1" paragraph>
              <strong>Modélisation hydro-climatique :</strong> Bassins versants, modèles de ruissellement, 
              prévision d'inondations. <strong>Analyse de biodiversité :</strong> Corridors écologiques, 
              fragmentation d'habitats, modèles de distribution d'espèces (MaxEnt).
            </Typography>
            <Typography variant="body2" sx={{ ml: 2, fontStyle: 'italic' }}>
              Exemple : Cartographie des zones inondables par modélisation hydraulique 2D, 
              croisement avec l'occupation du sol pour estimer les enjeux exposés.
            </Typography>

            <Typography variant="h6" gutterBottom sx={{ color: 'primary.main', mt: 2 }}>
              3. Santé Publique et Épidémiologie Spatiale
            </Typography>
            <Typography variant="body1" paragraph>
              <strong>Analyses de clustering :</strong> Détection d'agrégats spatiaux de maladies, 
              tests de Moran et Getis-Ord. <strong>Accessibilité aux soins :</strong> Modèles 
              gravitaires, aires de desserte, inégalités territoriales de santé.
            </Typography>
            <Typography variant="body2" sx={{ ml: 2, fontStyle: 'italic' }}>
              Exemple : Analyse de l'épidémie de COVID-19 par détection de hot spots 
              spatio-temporels et modélisation de la diffusion par mobilité.
            </Typography>

            <Typography variant="h6" gutterBottom sx={{ color: 'primary.main', mt: 2 }}>
              4. Agriculture de Précision et Ressources
            </Typography>
            <Typography variant="body1" paragraph>
              <strong>Télédétection agricole :</strong> Indices de végétation (NDVI), estimation de rendements, 
              détection de stress hydrique. <strong>Gestion différenciée :</strong> Zonage intra-parcellaire, 
              optimisation des intrants, agriculture basée sur les données.
            </Typography>
            <Typography variant="body2" sx={{ ml: 2, fontStyle: 'italic' }}>
              Exemple : Cartographie de la variabilité des sols par électrorésistivité, 
              modulation automatique des doses d'engrais selon les besoins.
            </Typography>

            <Typography variant="h6" gutterBottom sx={{ color: 'primary.main', mt: 2 }}>
              5. Transport et Optimisation Logistique
            </Typography>
            <Typography variant="body1" paragraph>
              <strong>Analyse de réseaux :</strong> Plus courts chemins (Dijkstra), tournees de véhicules, 
              analyse de centralité, détection de goulots d'étranglement. <strong>Mobilité :</strong> 
              Matrices origine-destination, modèles gravitaires, accessibilité multimodale.
            </Typography>
            <Typography variant="body2" sx={{ ml: 2, fontStyle: 'italic' }}>
              Exemple : Optimisation des itinéraires de collecte de déchets en temps réel 
              selon le trafic, réduisant les coûts et les émissions de CO2.
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 3 }}>
            <Chip label="Analyse Spatiale" color="primary" variant="outlined" />
            <Chip label="Modélisation" color="secondary" variant="outlined" />
            <Chip label="Prévision" color="success" variant="outlined" />
            <Chip label="Optimisation" color="warning" variant="outlined" />
            <Chip label="Décision" color="error" variant="outlined" />
          </Box>
        </CardContent>
      </Card>

      {/* Section: Technologies et outils enrichie */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            <Satellite sx={{ verticalAlign: 'middle', mr: 1 }} />
            Écosystème Technologique de la Géomatique
          </Typography>
          
          <Box sx={{ mb: 3 }}>
            <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
              Acquisition de Données Géospatiales
            </Typography>
            <Typography variant="body1" paragraph>
              <strong>Satellites d'observation :</strong> Constellation Sentinel (Copernicus), 
              Landsat (USGS/NASA), SPOT (Airbus), Planet Labs (3m quotidien global).
              <br />
              <strong>Drones et UAV :</strong> Cartographie haute résolution (&lt;5cm), photogrammétrie, 
              LiDAR embarqué, missions automatisées.
              <br />
              <strong>LiDAR terrestre et aérien :</strong> Nuages de points 3D ultra-précis, 
              pénétration du couvert forestier, modélisation architecturale.
              <br />
              <strong>Levés GNSS RTK :</strong> Précision centimétrique temps réel, 
              géodésie de précision, établissement de réseaux géodésiques.
            </Typography>

            <Typography variant="h6" gutterBottom sx={{ color: 'primary.main', mt: 2 }}>
              Plateformes et Logiciels SIG
            </Typography>
            <Typography variant="body1" paragraph>
              <strong>Solutions Cloud :</strong> Google Earth Engine (analyse planétaire), 
              Microsoft Planetary Computer, Amazon Web Services (AWS Ground Station).
              <br />
              <strong>SIG de bureau :</strong> QGIS (libre, extensible), ArcGIS Pro (commercial), 
              GRASS GIS (recherche), MapInfo (entreprise).
              <br />
              <strong>Bases de données spatiales :</strong> PostGIS/PostgreSQL, Oracle Spatial, 
              SQL Server Spatial, MongoDB (géospatial).
              <br />
              <strong>Développement web :</strong> OpenLayers, Leaflet, Mapbox GL JS, 
              CesiumJS (3D), deck.gl (visualisation massive).
            </Typography>

            <Typography variant="h6" gutterBottom sx={{ color: 'primary.main', mt: 2 }}>
              Standards et Interopérabilité
            </Typography>
            <Typography variant="body1" paragraph>
              <strong>OGC Standards :</strong> WMS/WMTS (visualisation), WFS (données vectorielles), 
              WCS (données raster), CSW (métadonnées), SensorML (capteurs).
              <br />
              <strong>Formats de données :</strong> GeoJSON, Shapefile, GeoTIFF, NetCDF, 
              Cloud Optimized GeoTIFF (COG), GeoPackage.
              <br />
              <strong>APIs modernes :</strong> OGC API Features/Maps/Tiles, STAC (SpatioTemporal Asset Catalog), 
              GraphQL spatial, REST géospatial.
            </Typography>
          </Box>
        </CardContent>
      </Card>

      {/* Section: Enjeux contemporains enrichie */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            Enjeux Contemporains de la Géomatique
          </Typography>
          
          <Typography variant="h6" gutterBottom sx={{ mt: 2, color: 'success.main' }}>
            Démocratisation et Participation Citoyenne
          </Typography>
          <Box sx={{ ml: 2 }}>
            <Typography variant="body1" paragraph>
              La <strong>néogéographie</strong> permet à chacun de créer et partager des cartes. 
              <strong>OpenStreetMap</strong>, avec ses 9 millions de contributeurs, illustre cette 
              révolution participative qui défie le monopole cartographique traditionnel.
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Science citoyenne :</strong> Cartographie collaborative de crises (HOT - Humanitarian OpenStreetMap)
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Outils accessibles :</strong> QGIS, Leaflet, applications mobiles de terrain
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Open Data :</strong> Libération progressive des données publiques géographiques
            </Typography>
          </Box>

          <Typography variant="h6" gutterBottom sx={{ mt: 2, color: 'warning.main' }}>
            Défis Technologiques du Big Data Géospatial
          </Typography>
          <Box sx={{ ml: 2 }}>
            <Typography variant="body1" paragraph>
              L'explosion des données géospatiales (satellites, IoT, mobiles) crée des défis 
              inédits : <strong>volume</strong> (pétaoctets de Copernicus), <strong>vélocité</strong> 
              (temps réel), <strong>variété</strong> (multi-capteurs) et <strong>véracité</strong> (qualité).
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Cloud Computing :</strong> Google Earth Engine, Amazon Web Services, Microsoft Planetary Computer
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>IA et Machine Learning :</strong> Classification automatique, détection d'objets, deep learning
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Streaming spatial :</strong> Kafka, Apache Spark pour flux temps réel
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Standards d'interopérabilité :</strong> OGC API, STAC (SpatioTemporal Asset Catalog)
            </Typography>
          </Box>

          <Typography variant="h6" gutterBottom sx={{ mt: 2, color: 'error.main' }}>
            Questions Éthiques et Sociétales
          </Typography>
          <Box sx={{ ml: 2 }}>
            <Typography variant="body1" paragraph>
              La cartographie numérique soulève des questions éthiques majeures sur la 
              <strong>surveillance</strong>, les <strong>biais</strong> et le <strong>pouvoir</strong> 
              de représentation du territoire.
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Géosurveillance :</strong> Traçabilité des individus, reconnaissance faciale géolocalisée
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Biais algorithmiques :</strong> Sous-représentation des zones défavorisées, discrimination spatiale
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Souveraineté cartographique :</strong> Dépendance aux GAFAM, enjeux géopolitiques des données
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Fracture numérique spatiale :</strong> Inégalités d'accès aux technologies géospatiales
            </Typography>
          </Box>

          <Alert severity="warning" sx={{ mt: 2 }}>
            <Typography variant="body2">
              ⚠️ <strong>Responsabilité cartographique :</strong> "La carte n'est pas le territoire" 
              (Alfred Korzybski). Toute représentation cartographique est une interprétation qui 
              influence la perception et les décisions. Les cartographes ont une responsabilité 
              éthique dans leurs choix de représentation.
            </Typography>
          </Alert>
        </CardContent>
      </Card>

      {/* Quiz interactif */}
      <Quiz title="Quiz : Cartographie numérique et SIG" questions={quizQuestions} />

      {/* Section à retenir enrichie */}
      <Card sx={{ backgroundColor: 'success.light', mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom sx={{ color: 'success.contrastText' }}>
            📝 À retenir - Points essentiels
          </Typography>
          
          <Box sx={{ color: 'success.contrastText' }}>
            <Typography variant="body1" paragraph>
              • Les <strong>SIG</strong> sont des systèmes complexes intégrant données, logiciels, méthodes et utilisateurs
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>Modèles de données :</strong> Raster (champs continus) vs Vectoriel (objets discrets)
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>Projections cartographiques :</strong> Compromis mathématiques inévitables selon le Theorema Egregium
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>Analyses spatiales :</strong> Superposition, proximité, réseaux, statistiques spatiales
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>Applications transversales :</strong> Aménagement, environnement, santé, agriculture, transport
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>Enjeux contemporains :</strong> Big Data géospatial, temps réel, vie privée, démocratisation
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
            Organismes de Standardisation
          </Typography>
          <Box sx={{ ml: 2, mb: 2 }}>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.ogc.org/" target="_blank" rel="noopener">OGC (Open Geospatial Consortium)</Link> - Standards géospatiaux internationaux
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.iso.org/committee/54904.html" target="_blank" rel="noopener">ISO/TC 211</Link> - Normalisation de l'information géographique
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://epsg.org/" target="_blank" rel="noopener">EPSG Registry</Link> - Référentiel des systèmes de coordonnées
            </Typography>
          </Box>

          <Typography variant="h6" gutterBottom>
            Logiciels et Plateformes
          </Typography>
          <Box sx={{ ml: 2, mb: 2 }}>
            <Typography variant="body2" paragraph>
              • <Link href="https://qgis.org/" target="_blank" rel="noopener">QGIS</Link> - SIG libre et open source
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.esri.com/" target="_blank" rel="noopener">Esri ArcGIS</Link> - Suite SIG commerciale de référence
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://earthengine.google.com/" target="_blank" rel="noopener">Google Earth Engine</Link> - Plateforme d'analyse géospatiale cloud
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://postgis.net/" target="_blank" rel="noopener">PostGIS</Link> - Extension spatiale PostgreSQL
            </Typography>
          </Box>

          <Typography variant="h6" gutterBottom>
            Données et Services
          </Typography>
          <Box sx={{ ml: 2, mb: 2 }}>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.geoportail.gouv.fr/" target="_blank" rel="noopener">Géoportail</Link> - Données géographiques officielles françaises
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.openstreetmap.org/" target="_blank" rel="noopener">OpenStreetMap</Link> - Cartographie collaborative mondiale
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://scihub.copernicus.eu/" target="_blank" rel="noopener">Copernicus Open Access Hub</Link> - Données satellites Sentinel
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://earthexplorer.usgs.gov/" target="_blank" rel="noopener">USGS Earth Explorer</Link> - Images Landsat et autres données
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
              • <Link href="https://www.geoinformations.developpement-durable.gouv.fr/" target="_blank" rel="noopener">Géoinformations</Link> - Portail de l'information géographique publique
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.cnig.gouv.fr/" target="_blank" rel="noopener">CNIG</Link> - Conseil National de l'Information Géographique
            </Typography>
          </Box>

          <Typography variant="h6" gutterBottom>
            Références Académiques
          </Typography>
          <Box sx={{ ml: 2, mb: 2 }}>
            <Typography variant="body2" paragraph>
              • Longley, P., Goodchild, M., Maguire, D., & Rhind, D. (2015). <em>Geographic Information Science and Systems</em>. Wiley.
            </Typography>
            <Typography variant="body2" paragraph>
              • Burrough, P., McDonnell, R., & Lloyd, C. (2015). <em>Principles of Geographical Information Systems</em>. Oxford University Press.
            </Typography>
            <Typography variant="body2" paragraph>
              • Tobler, W. (1970). A computer movie simulating urban growth. <em>Economic Geography</em>, 46, 234-240.
            </Typography>
            <Typography variant="body2" paragraph>
              • Goodchild, M. F. (1992). Geographical information science. <em>International Journal of GIS</em>, 6(1), 31-45.
            </Typography>
          </Box>

          <Typography variant="h6" gutterBottom>
            Revues Scientifiques
          </Typography>
          <Box sx={{ ml: 2 }}>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.tandfonline.com/toc/tgis20/current" target="_blank" rel="noopener">International Journal of GIS</Link> - Recherche en science de l'information géographique
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.journals.elsevier.com/computers-environment-and-urban-systems" target="_blank" rel="noopener">Computers, Environment and Urban Systems</Link> - Applications urbaines
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.cybergeo.eu/" target="_blank" rel="noopener">Cybergeo</Link> - Revue européenne de géographie
            </Typography>
          </Box>

          <Alert severity="info" sx={{ mt: 3 }}>
            <Typography variant="body2">
              <strong>Conformité pédagogique :</strong> Ce contenu respecte le programme officiel SNT de Seconde 
              (Bulletin officiel spécial n°1 du 22 janvier 2019) et les recommandations d'Éduscol pour l'enseignement 
              des Sciences Numériques et Technologie.
            </Typography>
          </Alert>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Cartographie;