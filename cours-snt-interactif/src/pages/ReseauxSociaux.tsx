import React, { useState } from 'react';
import { Typography, Card, CardContent, Box, Alert, Chip, Slider, Divider, Link } from '@mui/material';
import { Share, Group, TrendingUp, Warning, Info, School, Psychology, Security } from '@mui/icons-material';
import Quiz from '../components/Quiz';
import InteractiveSchema from '../components/InteractiveSchema';
import ChapterHeader from '../components/ChapterHeader';
import UnsplashImage from '../components/UnsplashImage';

/**
 * Chapitre 3: Réseaux sociaux - Version enrichie
 * Comprendre l'architecture, l'économie et l'impact sociétal des réseaux sociaux numériques
 * Conforme au programme officiel SNT - Éducation Nationale française
 */
const ReseauxSociaux: React.FC = () => {
  const [viraliteLevel, setViraliteLevel] = useState(1);

  // Questions du quiz sur les réseaux sociaux (enrichies)
  const quizQuestions = [
    {
      id: 1,
      question: "Qu'est-ce que l'effet de réseau (network effect) et pourquoi favorise-t-il les monopoles ?",
      options: [
        "Plus il y a d'utilisateurs, plus le service devient utile, créant une barrière à l'entrée",
        "Les réseaux sociaux consomment plus d'énergie avec plus d'utilisateurs", 
        "Les données circulent automatiquement plus vite avec plus d'utilisateurs",
        "Les réseaux sociaux remplacent progressivement Internet"
      ],
      correctAnswer: 0,
      explanation: "L'effet de réseau (ou externalité de réseau) signifie que la valeur d'un service augmente avec le nombre d'utilisateurs. Plus Facebook a d'utilisateurs, plus il devient attractif car on y trouve ses amis. Cela crée une barrière à l'entrée quasi-insurmontable pour les concurrents, expliquant la domination de quelques plateformes majeures."
    },
    {
      id: 2,
      question: "Comment fonctionnent les algorithmes de recommandation des réseaux sociaux ?",
      options: [
        "Ils affichent le contenu par ordre chronologique uniquement",
        "Ils utilisent l'apprentissage automatique pour prédire ce qui retiendra l'attention",
        "Ils sélectionnent aléatoirement le contenu à afficher",
        "Ils priorisent uniquement le contenu des amis proches"
      ],
      correctAnswer: 1,
      explanation: "Les algorithmes de recommandation (comme l'EdgeRank de Facebook ou l'algorithme de TikTok) utilisent l'intelligence artificielle et l'apprentissage automatique. Ils analysent des centaines de signaux : temps passé sur un post, interactions passées, similarités entre utilisateurs, etc. Objectif : maximiser le temps d'engagement pour augmenter les revenus publicitaires."
    },
    {
      id: 3,
      question: "Qu'est-ce qu'une 'bulle de filtre' (filter bubble) ?",
      options: [
        "Un système de sécurité pour protéger les données",
        "L'isolement informationnel créé par la personnalisation algorithmique",
        "Une technique de compression des images",
        "Un type de publicité ciblée"
      ],
      correctAnswer: 1,
      explanation: "La 'bulle de filtre' (terme d'Eli Pariser, 2011) désigne l'isolement intellectuel résultant de la personnalisation algorithmique. En ne montrant que du contenu similaire aux préférences passées, les algorithmes enferment les utilisateurs dans leur propre univers informationnel, limitant l'exposition à la diversité d'opinions et favorisant la polarisation."
    },
    {
      id: 4,
      question: "Quel est le modèle économique principal des réseaux sociaux 'gratuits' ?",
      options: [
        "Vente directe d'abonnements premium uniquement",
        "Capitalisme de surveillance : monétisation des données personnelles",
        "Commissions sur les ventes entre utilisateurs",
        "Subventions gouvernementales pour service public"
      ],
      correctAnswer: 1,
      explanation: "Les réseaux sociaux pratiquent le 'capitalisme de surveillance' (Shoshana Zuboff) : collecte massive de données comportementales pour créer des profils prédictifs vendus aux annonceurs. Le produit n'est pas le service gratuit, mais l'attention et les données des utilisateurs. Facebook génère 97% de ses revenus via la publicité ciblée."
    }
  ];

  // Éléments pour le schéma des réseaux sociaux (enrichi)
  const socialElements = [
    {
      id: 'utilisateur',
      label: 'Utilisateur',
      x: 100,
      y: 50,
      width: 80,
      height: 40,
      color: '#e3f2fd',
      description: 'Individu qui crée du contenu, interagit et génère des données comportementales'
    },
    {
      id: 'plateforme',
      label: 'Plateforme',
      x: 300,
      y: 100,
      width: 100,
      height: 60,
      color: '#fff3e0',
      description: 'Infrastructure technique qui héberge le réseau social et collecte les données'
    },
    {
      id: 'algorithme',
      label: 'Algorithme ML',
      x: 300,
      y: 200,
      width: 100,
      height: 40,
      color: '#f3e5f5',
      description: 'Intelligence artificielle qui optimise l\'engagement via la personnalisation'
    },
    {
      id: 'donnees',
      label: 'Big Data',
      x: 500,
      y: 50,
      width: 80,
      height: 40,
      color: '#e8f5e8',
      description: 'Masses de données comportementales analysées en temps réel'
    },
    {
      id: 'publicite',
      label: 'AdTech',
      x: 500,
      y: 150,
      width: 80,
      height: 40,
      color: '#fce4ec',
      description: 'Écosystème publicitaire alimenté par les profils utilisateurs'
    }
  ];

  const socialConnections = [
    { from: 'utilisateur', to: 'plateforme', label: 'Contenu + Data' },
    { from: 'plateforme', to: 'algorithme', label: 'Analyse' },
    { from: 'algorithme', to: 'utilisateur', label: 'Feed personnalisé' },
    { from: 'plateforme', to: 'donnees', label: 'Extraction' },
    { from: 'donnees', to: 'publicite', label: 'Profilage' },
    { from: 'publicite', to: 'plateforme', label: 'Revenus' }
  ];

  const getViralityDescription = (level: number) => {
    const descriptions = [
      "Contenu vu par quelques amis proches (10-50 personnes)",
      "Partage dans le cercle élargi (100-500 personnes)",
      "Diffusion communautaire et inter-réseaux (1K-10K personnes)",
      "Propagation massive avec médias (10K-1M personnes)",
      "Phénomène viral global avec impact sociétal (1M+ personnes)"
    ];
    return descriptions[level - 1];
  };

  return (
    <Box>
      {/* En-tête du chapitre avec image */}
      <ChapterHeader
        title="Réseaux Sociaux"
        subtitle="Architecture, économie et impact sociétal"
        theme="reseauxsociaux"
        icon={<Share />}
        height={250}
      />

      {/* Introduction enrichie */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            <Info sx={{ verticalAlign: 'middle', mr: 1, color: 'primary.main' }} />
            Qu'est-ce qu'un Réseau Social Numérique ?
          </Typography>
          <Typography variant="body1" paragraph>
            Un <strong>réseau social numérique</strong> (RSN) est une <strong>plateforme technologique</strong> 
            qui digitalise et amplifie les relations sociales humaines. Il permet aux utilisateurs de créer des 
            <strong>profils numériques</strong>, d'établir des <strong>connexions sociales</strong>, 
            de <strong>partager du contenu multimédia</strong> et d'interagir à travers des <strong>interfaces 
            programmées</strong>.
          </Typography>
          
          <Typography variant="body1" paragraph>
            <strong>Définition sociologique :</strong> Un réseau social est un ensemble d'<strong>acteurs sociaux</strong> 
            (individus, groupes, organisations) reliés par des <strong>liens sociaux</strong> (relations, interactions, 
            échanges). Le numérique <strong>médiatise</strong> ces relations par des algorithmes qui modifient 
            leur nature et leur portée.
          </Typography>

          <Typography variant="body1" paragraph>
            <strong>Architecture technique :</strong> Les RSN reposent sur des <strong>bases de données relationnelles</strong> 
            qui modélisent les graphes sociaux, des <strong>algorithmes de recommandation</strong> qui filtrent 
            l'information, et des <strong>interfaces utilisateur</strong> conçues pour maximiser l'engagement.
          </Typography>

          {/* Image illustrative */}
          <Box sx={{ mb: 3, maxWidth: 500, mx: 'auto' }}>
            <UnsplashImage
              theme="social media network connection people smartphones technology"
              width={500}
              height={250}
              alt="Réseaux sociaux - connexions numériques et interactions"
              fallbackHeight={250}
            />
          </Box>
          
          <Alert severity="info" sx={{ mt: 2 }}>
            <Typography variant="body2">
              💡 <strong>Perspective historique :</strong> Les réseaux sociaux existent depuis toujours 
              (famille, amis, collègues). Internet les a <strong>dématérialisés</strong>, 
              <strong>algorithmisés</strong> et <strong>monétisés</strong> à l'échelle planétaire. 
              Le passage du social au numérique transforme fondamentalement les relations humaines.
            </Typography>
          </Alert>

          <Box sx={{ mt: 3, p: 2, backgroundColor: 'grey.50', borderRadius: 2 }}>
            <Typography variant="h6" sx={{ color: 'primary.main', mb: 1 }}>
              <School sx={{ verticalAlign: 'middle', mr: 1 }} />
              Le saviez-vous ?
            </Typography>
            <Typography variant="body2">
              Le premier réseau social informatique était <strong>PLATO</strong> (1973), un système éducatif 
              qui permettait aux étudiants de discuter en ligne. Six Degrees (1997) fut le premier 
              à permettre la création de profils et la connexion avec des amis, posant les bases 
              conceptuelles des réseaux modernes.
            </Typography>
          </Box>
        </CardContent>
      </Card>

      {/* Schéma interactif enrichi */}
      <InteractiveSchema
        title="Écosystème d'un réseau social : du contenu à la monétisation"
        elements={socialElements}
        connections={socialConnections}
        width={650}
        height={280}
      />

      {/* Section: Typologie des réseaux sociaux enrichie */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            <Group sx={{ verticalAlign: 'middle', mr: 1 }} />
            Typologie des Réseaux Sociaux Numériques
          </Typography>

          {/* Image illustrative */}
          <Box sx={{ mb: 3, maxWidth: 500, mx: 'auto' }}>
            <UnsplashImage
              theme="social media apps smartphone facebook instagram twitter"
              width={500}
              height={250}
              alt="Applications de réseaux sociaux sur smartphone"
              fallbackHeight={250}
            />
          </Box>
          
          <Typography variant="body1" paragraph>
            Les réseaux sociaux se différencient par leur <strong>architecture sociale</strong>, 
            leur <strong>modèle économique</strong> et leur <strong>fonction communicationnelle</strong>. 
            Cette typologie influence les comportements utilisateurs et les enjeux sociétaux.
          </Typography>

          <Box sx={{ mb: 3 }}>
            <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
              1. Réseaux Sociaux Généralistes
            </Typography>
            <Typography variant="body1" paragraph>
              <strong>Facebook, X (Twitter)</strong> : Plateformes multiformats permettant diverses 
              interactions sociales. Architecture en "mur" (timeline) avec algorithmes de priorisation. 
              Modèle publicitaire basé sur la collecte massive de données comportementales.
            </Typography>
            <Box sx={{ ml: 2, mb: 2 }}>
              <Typography variant="body2" paragraph>
                • <strong>Facebook :</strong> 2,96 milliards d'utilisateurs actifs mensuels (2023)
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>X (Twitter) :</strong> 450 millions d'utilisateurs, focus sur l'information temps réel
              </Typography>
            </Box>

            <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
              2. Réseaux Sociaux Spécialisés par Média
            </Typography>
            <Typography variant="body1" paragraph>
              Plateformes centrées sur un <strong>format de contenu spécifique</strong> :
            </Typography>
            <Box sx={{ ml: 2, mb: 2 }}>
              <Typography variant="body2" paragraph>
                • <strong>Instagram :</strong> Partage photo/vidéo, esthétique, influence marketing
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>TikTok :</strong> Vidéos courtes, algorithme de découverte, viralité
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>YouTube :</strong> Plateforme vidéo longue, monétisation créateurs
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Snapchat :</strong> Messages éphémères, réalité augmentée
              </Typography>
            </Box>

            <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
              3. Réseaux Sociaux Professionnels
            </Typography>
            <Typography variant="body1" paragraph>
              <strong>LinkedIn</strong> : Réseau centré sur les relations professionnelles, 
              le recrutement et le développement de carrière. Modèle freemium avec services payants.
            </Typography>

            <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
              4. Plateformes de Messagerie Sociale
            </Typography>
            <Typography variant="body1" paragraph>
              Communication privée et semi-privée avec fonctionnalités sociales :
            </Typography>
            <Box sx={{ ml: 2, mb: 2 }}>
              <Typography variant="body2" paragraph>
                • <strong>WhatsApp :</strong> 2,78 milliards d'utilisateurs, chiffrement end-to-end
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Discord :</strong> Communities gaming, serveurs thématiques
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Telegram :</strong> Focus sur la confidentialité et les grandes communautés
              </Typography>
            </Box>

            <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
              5. Réseaux Sociaux Émergents et Alternatifs
            </Typography>
            <Typography variant="body1" paragraph>
              <strong>Mastodon, BeReal, Clubhouse</strong> : Nouveaux paradigmes (décentralisation, 
              authenticité, audio) qui questionnent les modèles dominants.
            </Typography>
          </Box>

          <Alert severity="warning" sx={{ mt: 2 }}>
            <Typography variant="body2">
              ⚠️ <strong>Concentration du marché :</strong> Malgré la diversité apparente, 
              Meta (Facebook, Instagram, WhatsApp) et Google (YouTube) contrôlent une large 
              partie de l'écosystème social numérique mondial.
            </Typography>
          </Alert>

          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 3 }}>
            <Chip label="Généraliste" color="primary" variant="outlined" />
            <Chip label="Spécialisé par média" color="secondary" variant="outlined" />
            <Chip label="Professionnel" color="success" variant="outlined" />
            <Chip label="Messagerie" color="info" variant="outlined" />
            <Chip label="Émergent" color="warning" variant="outlined" />
          </Box>
        </CardContent>
      </Card>

      {/* Section: Effet de réseau et économie numérique enrichie */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            <Psychology sx={{ verticalAlign: 'middle', mr: 1 }} />
            L'Effet de Réseau : Mécanique des Monopoles Numériques
          </Typography>
          
          <Typography variant="body1" paragraph>
            L'<strong>effet de réseau</strong> (network effect) est un phénomène économique où 
            la <strong>valeur d'un service augmente exponentiellement</strong> avec le nombre d'utilisateurs. 
            Cette externalité positive crée une <strong>barrière à l'entrée quasi-insurmontable</strong> 
            pour les concurrents.
          </Typography>

          <Typography variant="h6" gutterBottom sx={{ color: 'primary.main', mt: 3 }}>
            Modélisation Mathématique
          </Typography>
          <Typography variant="body1" paragraph>
            Si un réseau a <strong>n</strong> utilisateurs, le nombre de connexions possibles est 
            <strong>n(n-1)/2</strong>. Cette croissance <strong>quadratique</strong> explique pourquoi 
            les réseaux sociaux deviennent exponentiellement plus utiles avec la taille.
          </Typography>

          <Box sx={{ p: 2, backgroundColor: 'grey.100', borderRadius: 1, mb: 3, fontFamily: 'monospace' }}>
            <Typography variant="body2">
              Réseau à 100 utilisateurs : 4 950 connexions possibles<br/>
              Réseau à 1 000 utilisateurs : 499 500 connexions possibles<br/>
              Réseau à 10 000 utilisateurs : ~50 millions de connexions
            </Typography>
          </Box>

          <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
            Types d'Effets de Réseau
          </Typography>
          <Box sx={{ ml: 2, mb: 3 }}>
            <Typography variant="body1" paragraph>
              <strong>1. Effet de réseau direct :</strong> Plus d'utilisateurs = plus de personnes à contacter 
              (WhatsApp, Facebook)
            </Typography>
            <Typography variant="body1" paragraph>
              <strong>2. Effet de réseau indirect :</strong> Plus d'utilisateurs = plus de contenu/services 
              (YouTube, TikTok)
            </Typography>
            <Typography variant="body1" paragraph>
              <strong>3. Effet de réseau de données :</strong> Plus d'utilisateurs = algorithmes plus performants 
              (recommandations personnalisées)
            </Typography>
          </Box>

          <Typography variant="h6" gutterBottom sx={{ color: 'error.main' }}>
            Conséquences Économiques et Sociales
          </Typography>
          <Box sx={{ ml: 2, mb: 3 }}>
            <Typography variant="body2" paragraph>
              • <strong>Winner-takes-all :</strong> Tendance au monopole naturel dans chaque segment
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Lock-in effect :</strong> Coût de changement prohibitif (perte du réseau social)
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Barrières à l'entrée :</strong> Nouveaux entrants doivent offrir une valeur 10x supérieure
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Stratégies d'acquisition :</strong> Rachats préventifs de concurrents potentiels
            </Typography>
          </Box>

          <Alert severity="warning" sx={{ mt: 2 }}>
            <Typography variant="body2">
              ⚠️ <strong>Stratégies monopolistiques :</strong> Facebook a dépensé 23 milliards $ 
              pour racheter Instagram (2012) et WhatsApp (2014), éliminant deux concurrents 
              majeurs avant qu'ils ne deviennent incontrôlables. Cette stratégie d'"acquisition 
              préventive" est désormais scrutée par les régulateurs antitrust.
            </Typography>
          </Alert>

          <Box sx={{ mt: 3, p: 2, backgroundColor: 'grey.50', borderRadius: 2 }}>
            <Typography variant="h6" sx={{ color: 'primary.main', mb: 1 }}>
              <School sx={{ verticalAlign: 'middle', mr: 1 }} />
              Analogie pédagogique : Le téléphone
            </Typography>
            <Typography variant="body2">
              Imaginez que vous soyez le seul à avoir un téléphone : il ne sert à rien ! 
              Plus il y a de personnes équipées, plus votre téléphone devient utile. 
              C'est exactement le même principe avec Facebook : plus vos amis y sont, 
              plus la plateforme vous devient indispensable.
            </Typography>
          </Box>
        </CardContent>
      </Card>

      {/* Section interactive: Simulation de viralité enrichie */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            <TrendingUp sx={{ verticalAlign: 'middle', mr: 1 }} />
            Simulation : Mécanique de la Viralité
          </Typography>
          
          <Typography variant="body1" paragraph>
            La <strong>viralité</strong> est un phénomène de <strong>propagation exponentielle</strong> 
            d'un contenu à travers les réseaux sociaux. Elle dépend de facteurs algorithmiques, 
            psychologiques et sociologiques complexes.
          </Typography>

          <Box sx={{ mt: 3, mb: 3 }}>
            <Typography variant="body2" gutterBottom>
              Niveau de viralité : {viraliteLevel}
            </Typography>
            <Slider
              value={viraliteLevel}
              onChange={(_, newValue) => setViraliteLevel(newValue as number)}
              min={1}
              max={5}
              marks={[
                { value: 1, label: '1' },
                { value: 2, label: '2' },
                { value: 3, label: '3' },
                { value: 4, label: '4' },
                { value: 5, label: '5' },
              ]}
              sx={{ mb: 2 }}
            />
            
            <Alert severity="info">
              <Typography variant="body2">
                <strong>Niveau {viraliteLevel} :</strong> {getViralityDescription(viraliteLevel)}
              </Typography>
              <Typography variant="body2" sx={{ mt: 1 }}>
                Portée estimée : {Math.pow(10, viraliteLevel).toLocaleString()} personnes
              </Typography>
            </Alert>
          </Box>

          <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
            Facteurs de Viralité
          </Typography>
          <Box sx={{ ml: 2, mb: 2 }}>
            <Typography variant="body2" paragraph>
              • <strong>Charge émotionnelle :</strong> Surprise, colère, joie favorisent le partage
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Simplicité cognitive :</strong> Messages faciles à comprendre et retransmettre
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Utilité sociale :</strong> Contenu qui valorise ou divertit le partageur
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Timing algorithmique :</strong> Publication aux heures d'activité maximale
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Effet de réseau :</strong> Amplification par des comptes influents
            </Typography>
          </Box>
        </CardContent>
      </Card>

      {/* Section: Capitalisme de surveillance enrichie */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            <Security sx={{ verticalAlign: 'middle', mr: 1 }} />
            Le Capitalisme de Surveillance : Économie de la Donnée
          </Typography>
          
          <Typography variant="body1" paragraph>
            Les réseaux sociaux "gratuits" pratiquent le <strong>capitalisme de surveillance</strong> 
            (terme de Shoshana Zuboff) : extraction systématique de <strong>données comportementales</strong> 
            pour créer des <strong>produits prédictifs</strong> vendus aux annonceurs. L'utilisateur 
            n'est pas le client mais la <strong>matière première</strong>.
          </Typography>

          {/* Image illustrative */}
          <Box sx={{ mb: 3, maxWidth: 500, mx: 'auto' }}>
            <UnsplashImage
              theme="data privacy surveillance capitalism technology analytics dashboard"
              width={500}
              height={250}
              alt="Capitalisme de surveillance - collecte de données et analytics"
              fallbackHeight={250}
            />
          </Box>

          <Typography variant="h6" gutterBottom sx={{ color: 'primary.main', mt: 3 }}>
            Architecture Économique des Plateformes
          </Typography>
          
          <Box sx={{ ml: 2, mb: 3 }}>
            <Typography variant="body1" paragraph>
              <strong>1. Collecte de Données (Data Mining)</strong>
            </Typography>
            <Box sx={{ ml: 2, mb: 2 }}>
              <Typography variant="body2" paragraph>
                • <strong>Données explicites :</strong> profil, publications, likes, partages
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Données implicites :</strong> temps de lecture, scroll, pauses, clics
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Données inférées :</strong> état émotionnel, intentions d'achat, opinions politiques
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Données externes :</strong> géolocalisation, historique web, achats offline
              </Typography>
            </Box>

            <Typography variant="body1" paragraph>
              <strong>2. Modélisation Prédictive (Machine Learning)</strong>
            </Typography>
            <Box sx={{ ml: 2, mb: 2 }}>
              <Typography variant="body2" paragraph>
                • <strong>Profils comportementaux :</strong> algorithmes de clustering et classification
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Prédiction d'engagement :</strong> probabilité d'interaction avec du contenu
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Lookalike audiences :</strong> identification d'utilisateurs similaires
              </Typography>
            </Box>

            <Typography variant="body1" paragraph>
              <strong>3. Monétisation Publicitaire</strong>
            </Typography>
            <Box sx={{ ml: 2, mb: 2 }}>
              <Typography variant="body2" paragraph>
                • <strong>Real-Time Bidding :</strong> enchères automatisées en temps réel (&lt; 100ms)
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Ciblage granulaire :</strong> 52 000 attributs différents sur Facebook
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Attribution marketing :</strong> mesure de l'impact publicitaire sur les ventes
              </Typography>
            </Box>
          </Box>

          <Typography variant="h6" gutterBottom sx={{ color: 'error.main' }}>
            Chiffres Clés de l'Économie Numérique (2023)
          </Typography>
          <Box sx={{ p: 2, backgroundColor: 'grey.100', borderRadius: 1, mb: 3 }}>
            <Typography variant="body2" paragraph>
              • <strong>Meta (Facebook) :</strong> 117,9 milliards $ de revenus, 97% publicitaires
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Google :</strong> 224,5 milliards $ de revenus publicitaires (YouTube : 29,2 milliards $)
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Valeur par utilisateur :</strong> ~150$ par utilisateur/an en moyenne
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Données collectées :</strong> Facebook stocke en moyenne 1,2 GB par utilisateur
            </Typography>
          </Box>

          <Alert severity="error" sx={{ mt: 2 }}>
            <Typography variant="body2">
              🚨 <strong>Paradoxe de la gratuité :</strong> "Si c'est gratuit, c'est vous le produit" 
              (Andrew Lewis). Les utilisateurs paient avec leurs données, leur attention et leur vie privée. 
              Le coût réel est externalisé et invisible, créant l'illusion de la gratuité.
            </Typography>
          </Alert>
        </CardContent>
      </Card>

      {/* Section: Enjeux sociétaux et défis démocratiques enrichie */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            <Warning sx={{ verticalAlign: 'middle', mr: 1 }} />
            Enjeux Sociétaux et Défis Démocratiques
          </Typography>
          
          <Typography variant="body1" paragraph>
            Les réseaux sociaux transforment profondément les <strong>relations sociales</strong>, 
            <strong>l'espace public</strong> et les <strong>processus démocratiques</strong>. 
            Leurs effets ambivalents nécessitent une analyse nuancée des <strong>opportunités</strong> 
            et des <strong>risques</strong> pour nos sociétés.
          </Typography>

          <Typography variant="h6" gutterBottom sx={{ mt: 3, color: 'success.main' }}>
            Potentialités Démocratiques et Sociales
          </Typography>
          <Box sx={{ ml: 2, mb: 3 }}>
            <Typography variant="body1" paragraph>
              <strong>1. Démocratisation de la Parole Publique</strong>
            </Typography>
            <Box sx={{ ml: 2, mb: 2 }}>
              <Typography variant="body2" paragraph>
                • <strong>Accès direct :</strong> Contournement des médias traditionnels (gatekeepers)
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Voix marginalisées :</strong> Expression des minorités et groupes opprimés
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Contre-pouvoirs :</strong> Surveillance citoyenne et fact-checking collaboratif
              </Typography>
            </Box>

            <Typography variant="body1" paragraph>
              <strong>2. Mobilisation Citoyenne et Mouvements Sociaux</strong>
            </Typography>
            <Box sx={{ ml: 2, mb: 2 }}>
              <Typography variant="body2" paragraph>
                • <strong>Organisation collective :</strong> #MeToo, Printemps arabes, Gilets jaunes
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Coordination rapide :</strong> Mobilisation en temps réel à grande échelle
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Sensibilisation :</strong> Diffusion de causes et conscientisation sociale
              </Typography>
            </Box>
          </Box>

          <Typography variant="h6" gutterBottom sx={{ color: 'error.main' }}>
            Pathologies de l'Espace Public Numérique
          </Typography>
          <Box sx={{ ml: 2, mb: 3 }}>
            <Typography variant="body1" paragraph>
              <strong>1. Désinformation et Infox (Fake News)</strong>
            </Typography>
            <Box sx={{ ml: 2, mb: 2 }}>
              <Typography variant="body2" paragraph>
                • <strong>Propagation virale :</strong> Fausses nouvelles 6x plus rapides que vraies informations (MIT, 2018)
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Manipulation cognitive :</strong> Exploitation des biais psychologiques
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Ingérence étrangère :</strong> Déstabilisation démocratique (Cambridge Analytica)
              </Typography>
            </Box>

            <Typography variant="body1" paragraph>
              <strong>2. Polarisation et Fragmentation Sociale</strong>
            </Typography>
            <Box sx={{ ml: 2, mb: 2 }}>
              <Typography variant="body2" paragraph>
                • <strong>Bulles de filtres :</strong> Isolement informationnel algorithmique
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Chambres d'écho :</strong> Renforcement des croyances existantes
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Radicalisation :</strong> Algorithmes poussant vers contenus extrêmes
              </Typography>
            </Box>

            <Typography variant="body1" paragraph>
              <strong>3. Pathologies Individuelles</strong>
            </Typography>
            <Box sx={{ ml: 2, mb: 2 }}>
              <Typography variant="body2" paragraph>
                • <strong>Addiction comportementale :</strong> Design persuasif et dopamine loops
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Anxiété sociale :</strong> FOMO (Fear of Missing Out), comparaison sociale
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Cyberharcèlement :</strong> Harcèlement amplifié par l'anonymat relatif
              </Typography>
            </Box>
          </Box>

          <Alert severity="error" sx={{ mt: 2 }}>
            <Typography variant="body2">
              🚨 <strong>Crise démocratique :</strong> Selon le "Democracy Index 2023", 
              la désinformation sur les réseaux sociaux contribue au recul démocratique mondial. 
              Les algorithmes d'engagement privilégient le sensationnalisme sur la véracité, 
              fragilisant le débat public rationnel.
            </Typography>
          </Alert>

          <Box sx={{ mt: 3, p: 2, backgroundColor: 'grey.50', borderRadius: 2 }}>
            <Typography variant="h6" sx={{ color: 'primary.main', mb: 1 }}>
              <School sx={{ verticalAlign: 'middle', mr: 1 }} />
              Réflexion critique
            </Typography>
            <Typography variant="body2">
              Les réseaux sociaux sont des <strong>"technologies ambivalentes"</strong> : 
              mêmes outils peuvent libérer ou asservir selon leur usage et régulation. 
              L'enjeu n'est pas de les diaboliser mais de développer une <strong>"littératie numérique"</strong> 
              pour naviguer consciemment dans l'écosystème informationnel.
            </Typography>
          </Box>
        </CardContent>
      </Card>

      {/* Quiz interactif enrichi */}
      <Quiz title="Quiz : Réseaux Sociaux et Société Numérique" questions={quizQuestions} />

      {/* Section à retenir enrichie */}
      <Card sx={{ backgroundColor: 'success.light', mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom sx={{ color: 'success.contrastText' }}>
            📝 À retenir - Points essentiels
          </Typography>
          
          <Box sx={{ color: 'success.contrastText' }}>
            <Typography variant="body1" paragraph>
              • Les <strong>réseaux sociaux numériques</strong> médiatisent et algorithment les relations sociales
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>L'effet de réseau</strong> crée des monopoles naturels par croissance quadratique de la valeur
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>Capitalisme de surveillance</strong> : extraction de données comportementales pour publicité ciblée
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>Algorithmes de recommandation</strong> façonnent l'information et peuvent créer des bulles de filtres
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>Ambivalence démocratique</strong> : émancipation vs. désinformation, mobilisation vs. polarisation
            </Typography>
            <Typography variant="body1" paragraph>
              • Nécessité d'une <strong>littératie numérique</strong> pour un usage critique et conscient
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
            Ouvrages de Référence
          </Typography>
          <Box sx={{ ml: 2, mb: 2 }}>
            <Typography variant="body2" paragraph>
              • Zuboff, S. (2019). <em>L'âge du capitalisme de surveillance</em>. Zulma.
            </Typography>
            <Typography variant="body2" paragraph>
              • Cardon, D. (2019). <em>Culture numérique</em>. Presses de Sciences Po.
            </Typography>
            <Typography variant="body2" paragraph>
              • Casilli, A. A. (2019). <em>En attendant les robots : enquête sur le travail du clic</em>. Seuil.
            </Typography>
            <Typography variant="body2" paragraph>
              • Pariser, E. (2011). <em>The Filter Bubble: What the Internet Is Hiding from You</em>. Penguin Press.
            </Typography>
          </Box>

          <Typography variant="h6" gutterBottom>
            Études et Rapports Scientifiques
          </Typography>
          <Box sx={{ ml: 2, mb: 2 }}>
            <Typography variant="body2" paragraph>
              • Vosoughi, S., Roy, D., & Aral, S. (2018). The spread of true and false news online. <em>Science</em>, 359(6380).
            </Typography>
            <Typography variant="body2" paragraph>
              • Tufekci, Z. (2017). <em>Twitter and Tear Gas: The Power and Fragility of Networked Protest</em>. Yale University Press.
            </Typography>
            <Typography variant="body2" paragraph>
              • Algorithmic Amplification of Politics on Twitter. (2021). <em>Twitter Transparency Report</em>.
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
              • <Link href="https://www.cnil.fr/" target="_blank" rel="noopener">CNIL</Link> - Commission Nationale de l'Informatique et des Libertés
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.arcom.fr/" target="_blank" rel="noopener">ARCOM</Link> - Autorité de régulation de la communication audiovisuelle et numérique
            </Typography>
          </Box>

          <Typography variant="h6" gutterBottom>
            Observatoires et Données
          </Typography>
          <Box sx={{ ml: 2, mb: 2 }}>
            <Typography variant="body2" paragraph>
              • <Link href="https://datareportal.com/" target="_blank" rel="noopener">Digital 2024 Global Overview Report</Link> - Statistiques mondiales réseaux sociaux
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.pewresearch.org/internet/" target="_blank" rel="noopener">Pew Research Center</Link> - Études sur l'impact social des technologies
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.ofcom.org.uk/" target="_blank" rel="noopener">Ofcom</Link> - Régulateur britannique des communications
            </Typography>
          </Box>

          <Typography variant="h6" gutterBottom>
            Ressources Critiques et Alternatives
          </Typography>
          <Box sx={{ ml: 2 }}>
            <Typography variant="body2" paragraph>
              • <Link href="https://humanetech.com/" target="_blank" rel="noopener">Center for Humane Technology</Link> - Réforme éthique des plateformes
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://algorithmwatch.org/" target="_blank" rel="noopener">AlgorithmWatch</Link> - Surveillance des algorithmes
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.thesocialdilemma.com/" target="_blank" rel="noopener">The Social Dilemma</Link> - Documentaire sur les dangers des réseaux sociaux
            </Typography>
          </Box>

          <Alert severity="info" sx={{ mt: 3 }}>
            <Typography variant="body2">
              <strong>Conformité pédagogique :</strong> Ce contenu respecte le programme officiel SNT de Seconde 
              (Bulletin officiel spécial n°1 du 22 janvier 2019) et intègre les enjeux contemporains 
              de l'éducation aux médias et à l'information (EMI).
            </Typography>
          </Alert>
        </CardContent>
      </Card>
    </Box>
  );
};

export default ReseauxSociaux;