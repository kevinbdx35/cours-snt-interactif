import React, { useState } from 'react';
import { Typography, Card, CardContent, Box, Alert, Chip, Divider, Link } from '@mui/material';
import { Language, Code, Info, School, Public, Security } from '@mui/icons-material';
import Quiz from '../components/Quiz';
import InteractiveSchema from '../components/InteractiveSchema';
import ChapterHeader from '../components/ChapterHeader';
import UnsplashImage from '../components/UnsplashImage';

/**
 * Chapitre 2: Web - Version enrichie
 * Comprendre le World Wide Web, les technologies web et l'architecture client-serveur
 * Conforme au programme officiel SNT - Éducation Nationale française
 */
const Web: React.FC = () => {
  const [htmlCode] = useState(`<!DOCTYPE html>
<html>
<head>
    <title>Ma première page</title>
</head>
<body>
    <h1>Bonjour le Web !</h1>
    <p>Ceci est un paragraphe.</p>
</body>
</html>`);

  const [cssCode] = useState(`h1 {
    color: blue;
    font-size: 24px;
}

p {
    color: green;
    font-family: Arial;
}`);

  // Questions du quiz sur le Web (enrichies)
  const quizQuestions = [
    {
      id: 1,
      question: "Que signifie l'acronyme HTML et quel est son rôle ?",
      options: [
        "HyperText Markup Language - Langage de balisage pour structurer le contenu web",
        "High Tech Modern Language - Langage de programmation moderne", 
        "Home Tool Management Language - Langage de gestion domestique",
        "Hyperlink and Text Markup Language - Langage pour les liens hypertexte"
      ],
      correctAnswer: 0,
      explanation: "HTML signifie HyperText Markup Language. C'est le langage de balisage standardisé qui structure le contenu des pages web à l'aide de balises sémantiques. Développé par Tim Berners-Lee en 1990, il définit la hiérarchie et le sens du contenu (titres, paragraphes, listes, liens, etc.)."
    },
    {
      id: 2,
      question: "Quel protocole HTTP utilise le port 443 par défaut ?",
      options: [
        "HTTP standard",
        "HTTPS (HTTP sécurisé avec TLS/SSL)",
        "FTP",
        "WebSocket"
      ],
      correctAnswer: 1,
      explanation: "HTTPS utilise le port 443 par défaut. HTTPS est la version sécurisée de HTTP qui encapsule les communications dans une couche TLS/SSL pour garantir confidentialité, intégrité et authenticité des données échangées entre client et serveur."
    },
    {
      id: 3,
      question: "Qu'est-ce qui caractérise le modèle client-serveur du Web ?",
      options: [
        "Communication bidirectionnelle permanente",
        "Communication unidirectionnelle du serveur vers le client",
        "Communication à la demande : requête du client, réponse du serveur",
        "Communication peer-to-peer entre navigateurs"
      ],
      correctAnswer: 2,
      explanation: "Le modèle client-serveur du Web fonctionne sur le principe requête-réponse : le client (navigateur) initie une requête HTTP vers un serveur, qui traite la demande et renvoie une réponse HTTP contenant les ressources demandées. Cette architecture stateless garantit la simplicité et la scalabilité du Web."
    },
    {
      id: 4,
      question: "Que signifie DOM (Document Object Model) en développement web ?",
      options: [
        "Un protocole de transfert de fichiers",
        "Une représentation en arbre des éléments HTML manipulable par JavaScript",
        "Un langage de styles pour les pages web",
        "Un serveur web haute performance"
      ],
      correctAnswer: 1,
      explanation: "Le DOM (Document Object Model) est une interface de programmation qui représente la structure d'un document HTML comme un arbre d'objets. Il permet à JavaScript de manipuler dynamiquement le contenu, la structure et les styles d'une page web en temps réel, rendant possible l'interactivité moderne."
    }
  ];

  // Éléments pour le schéma du fonctionnement du Web
  const webElements = [
    {
      id: 'navigateur',
      label: 'Navigateur Web',
      x: 50,
      y: 100,
      width: 100,
      height: 50,
      color: '#e3f2fd',
      description: 'Client qui interprète et affiche les pages web (Chrome, Firefox, Safari...)'
    },
    {
      id: 'requete',
      label: 'Requête HTTP',
      x: 200,
      y: 50,
      width: 120,
      height: 40,
      color: '#fff3e0',
      description: 'Demande envoyée par le navigateur pour obtenir une ressource'
    },
    {
      id: 'serveur-web',
      label: 'Serveur Web',
      x: 400,
      y: 100,
      width: 100,
      height: 50,
      color: '#e8f5e8',
      description: 'Programme qui stocke et sert les pages web (Apache, Nginx...)'
    },
    {
      id: 'reponse',
      label: 'Réponse HTTP',
      x: 200,
      y: 150,
      width: 120,
      height: 40,
      color: '#fce4ec',
      description: 'Réponse contenant la page web demandée (HTML, CSS, JS, images...)'
    }
  ];

  const webConnections = [
    { from: 'navigateur', to: 'requete', label: 'GET /page.html' },
    { from: 'requete', to: 'serveur-web' },
    { from: 'serveur-web', to: 'reponse', label: 'Page HTML + CSS' },
    { from: 'reponse', to: 'navigateur' }
  ];

  return (
    <Box>
      {/* En-tête du chapitre avec image */}
      <ChapterHeader
        title="Le Web"
        subtitle="Technologies web et HTTP"
        theme="web"
        icon={<Language />}
        height={250}
      />

      {/* Introduction enrichie */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            <Info sx={{ verticalAlign: 'middle', mr: 1, color: 'primary.main' }} />
            Qu'est-ce que le World Wide Web ?
          </Typography>
          <Typography variant="body1" paragraph>
            Le <strong>World Wide Web</strong> (WWW ou simplement "Web") est un <strong>système d'information distribué</strong> 
            qui utilise Internet comme infrastructure de transport. Inventé par <strong>Tim Berners-Lee</strong> au CERN 
            en 1989-1990, il permet l'accès à des milliards de <strong>documents hyperliés</strong> via des 
            <strong>navigateurs web</strong>.
          </Typography>
          
          <Typography variant="body1" paragraph>
            Le Web repose sur trois technologies fondamentales créées par Tim Berners-Lee :
          </Typography>
          <Box sx={{ ml: 2, mb: 2 }}>
            <Typography variant="body2" paragraph>
              • <strong>HTML</strong> (HyperText Markup Language) : langage de balisage pour structurer les documents
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>HTTP</strong> (HyperText Transfer Protocol) : protocole de communication client-serveur
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>URL</strong> (Uniform Resource Locator) : système d'adressage universel des ressources
            </Typography>
          </Box>

          <Alert severity="info" sx={{ mt: 2 }}>
            <Typography variant="body2">
              💡 <strong>Distinction fondamentale :</strong> Internet est l'infrastructure réseau mondiale, 
              le Web est une <strong>application</strong> qui utilise Internet. Autres applications : 
              email (SMTP), transfert de fichiers (FTP), messagerie instantanée (XMPP).
            </Typography>
          </Alert>

          <Box sx={{ mt: 3, p: 2, backgroundColor: 'grey.50', borderRadius: 2 }}>
            <Typography variant="h6" sx={{ color: 'primary.main', mb: 1 }}>
              <School sx={{ verticalAlign: 'middle', mr: 1 }} />
              Le saviez-vous ?
            </Typography>
            <Typography variant="body2">
              Tim Berners-Lee a écrit la première page web de l'histoire en 1990 à l'adresse 
              http://info.cern.ch/hypertext/WWW/TheProject.html - elle expliquait ce qu'était 
              le World Wide Web ! Il a aussi créé le premier navigateur web appelé "WorldWideWeb" 
              (renommé plus tard "Nexus").
            </Typography>
          </Box>
        </CardContent>
      </Card>

      {/* Schéma interactif */}
      <InteractiveSchema
        title="Fonctionnement du Web : Client-Serveur"
        elements={webElements}
        connections={webConnections}
        width={600}
        height={250}
      />

      {/* Section: Les technologies fondamentales du Web enrichie */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            <Code sx={{ verticalAlign: 'middle', mr: 1 }} />
            Les Technologies Fondamentales du Web
          </Typography>

          {/* Image illustrative */}
          <Box sx={{ mb: 3, maxWidth: 500, mx: 'auto' }}>
            <UnsplashImage
              theme="web development coding html css javascript programming"
              width={500}
              height={250}
              alt="Développement web - code HTML, CSS et JavaScript"
              fallbackHeight={250}
            />
          </Box>
          
          <Typography variant="h6" gutterBottom sx={{ mt: 3, color: 'primary.main' }}>
            1. HTML : Le Langage de Balisage Structural
          </Typography>
          <Typography variant="body1" paragraph>
            <strong>HTML</strong> (HyperText Markup Language) est un <strong>langage de balisage sémantique</strong> 
            qui décrit la structure et le sens du contenu web. Il utilise un système de <strong>balises</strong> 
            (tags) pour définir les éléments : &lt;h1&gt; pour les titres principaux, &lt;p&gt; pour les 
            paragraphes, &lt;a&gt; pour les liens hypertexte, etc.
          </Typography>
          
          <Typography variant="body1" paragraph>
            <strong>Principe fondamental :</strong> HTML sépare le <em>contenu</em> de la <em>présentation</em>. 
            Les balises indiquent la <strong>sémantique</strong> (sens) des éléments, pas leur apparence visuelle.
          </Typography>

          <Box sx={{ mb: 3, p: 2, backgroundColor: 'grey.100', borderRadius: 1, fontFamily: 'monospace' }}>
            <pre style={{ margin: 0, fontSize: '0.85rem', whiteSpace: 'pre-wrap' }}>
              {htmlCode}
            </pre>
          </Box>

          <Alert severity="info" sx={{ mb: 3 }}>
            <Typography variant="body2">
              📝 <strong>Évolution HTML :</strong> HTML5 (2014) introduit des balises sémantiques comme 
              &lt;header&gt;, &lt;nav&gt;, &lt;article&gt;, &lt;section&gt; pour améliorer l'accessibilité 
              et le référencement (SEO).
            </Typography>
          </Alert>

          <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
            2. CSS : Les Feuilles de Style en Cascade
          </Typography>
          <Typography variant="body1" paragraph>
            <strong>CSS</strong> (Cascading Style Sheets) est un <strong>langage de description de présentation</strong> 
            qui contrôle l'apparence visuelle des éléments HTML. Le terme "cascade" fait référence au 
            <strong>mécanisme d'héritage et de priorité</strong> des règles de style.
          </Typography>

          <Typography variant="body1" paragraph>
            CSS permet de :
          </Typography>
          <Box sx={{ ml: 2, mb: 2 }}>
            <Typography variant="body2" paragraph>
              • Définir couleurs, polices, tailles, espacements
            </Typography>
            <Typography variant="body2" paragraph>
              • Créer des mises en page complexes (Grid, Flexbox)
            </Typography>
            <Typography variant="body2" paragraph>
              • Réaliser des animations et transitions
            </Typography>
            <Typography variant="body2" paragraph>
              • Adapter l'affichage aux différents appareils (Responsive Design)
            </Typography>
          </Box>

          <Box sx={{ mb: 3, p: 2, backgroundColor: 'grey.100', borderRadius: 1, fontFamily: 'monospace' }}>
            <pre style={{ margin: 0, fontSize: '0.85rem' }}>
              {cssCode}
            </pre>
          </Box>

          <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
            3. JavaScript : Le Langage de Programmation du Web
          </Typography>
          <Typography variant="body1" paragraph>
            <strong>JavaScript</strong> (JS) est un <strong>langage de programmation interprété</strong> qui s'exécute 
            dans le navigateur. Il permet de manipuler le <strong>DOM</strong> (Document Object Model) pour 
            créer des pages web <strong>dynamiques et interactives</strong>.
          </Typography>

          <Typography variant="body1" paragraph>
            <strong>Capacités de JavaScript :</strong>
          </Typography>
          <Box sx={{ ml: 2, mb: 2 }}>
            <Typography variant="body2" paragraph>
              • Manipulation du DOM (ajout, suppression, modification d'éléments)
            </Typography>
            <Typography variant="body2" paragraph>
              • Gestion des événements (clics, saisie, défilement)
            </Typography>
            <Typography variant="body2" paragraph>
              • Communication avec les serveurs (AJAX, fetch API)
            </Typography>
            <Typography variant="body2" paragraph>
              • Stockage local dans le navigateur (localStorage, sessionStorage)
            </Typography>
            <Typography variant="body2" paragraph>
              • APIs modernes (géolocalisation, notifications, caméra, etc.)
            </Typography>
          </Box>

          <Box sx={{ mt: 3, p: 2, backgroundColor: 'grey.50', borderRadius: 2 }}>
            <Typography variant="h6" sx={{ color: 'primary.main', mb: 1 }}>
              <School sx={{ verticalAlign: 'middle', mr: 1 }} />
              Analogie pédagogique : Construction d'une maison
            </Typography>
            <Typography variant="body2">
              • <strong>HTML</strong> = Structure (fondations, murs, pièces)
              <br />
              • <strong>CSS</strong> = Décoration (peinture, mobilier, éclairage)
              <br />
              • <strong>JavaScript</strong> = Électricité et domotique (interrupteurs, automatismes)
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2, mt: 3 }}>
            <Chip label="HTML = Contenu & Structure" color="primary" variant="outlined" />
            <Chip label="CSS = Présentation & Style" color="secondary" variant="outlined" />
            <Chip label="JavaScript = Comportement & Logique" color="success" variant="outlined" />
            <Chip label="Séparation des préoccupations" color="info" variant="outlined" />
          </Box>
        </CardContent>
      </Card>

      {/* Section: Les URL */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            Les URL : adresses du Web
          </Typography>
          
          <Typography variant="body1" paragraph>
            Une <strong>URL</strong> (Uniform Resource Locator) identifie de manière unique 
            une ressource sur le Web. Elle se compose de plusieurs parties :
          </Typography>

          <Box sx={{ p: 2, backgroundColor: 'primary.light', borderRadius: 1, mb: 2 }}>
            <Typography variant="body2" sx={{ fontFamily: 'monospace', color: 'white' }}>
              https://www.exemple.com:443/dossier/page.html?param=valeur#section
            </Typography>
          </Box>

          <Box sx={{ ml: 2 }}>
            <Typography variant="body2" paragraph>
              • <strong>https://</strong> : protocole (HTTP sécurisé)
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>www.exemple.com</strong> : nom de domaine
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>:443</strong> : port (optionnel, 443 par défaut pour HTTPS)
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>/dossier/page.html</strong> : chemin vers la ressource
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>?param=valeur</strong> : paramètres (optionnel)
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>#section</strong> : ancre dans la page (optionnel)
            </Typography>
          </Box>
        </CardContent>
      </Card>

      {/* Section: Protocole HTTP enrichie */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            <Public sx={{ verticalAlign: 'middle', mr: 1 }} />
            Le Protocole HTTP : Fondement des Communications Web
          </Typography>
          
          <Typography variant="body1" paragraph>
            <strong>HTTP</strong> (HyperText Transfer Protocol) est le <strong>protocole de communication</strong> 
            standardisé qui régit les échanges entre clients (navigateurs) et serveurs web. 
            Créé par Tim Berners-Lee, il définit la syntaxe et la sémantique des messages échangés.
          </Typography>

          <Typography variant="body1" paragraph>
            HTTP fonctionne selon le modèle <strong>requête-réponse</strong> :
          </Typography>
          <Box component="ol" sx={{ ml: 2, mb: 3 }}>
            <Box component="li" sx={{ mb: 1 }}>
              <Typography variant="body1">
                Le client envoie une <strong>requête HTTP</strong> au serveur
              </Typography>
            </Box>
            <Box component="li" sx={{ mb: 1 }}>
              <Typography variant="body1">
                Le serveur traite la requête et génère une <strong>réponse HTTP</strong>
              </Typography>
            </Box>
            <Box component="li" sx={{ mb: 1 }}>
              <Typography variant="body1">
                La connexion se ferme (protocole <strong>sans état</strong>)
              </Typography>
            </Box>
          </Box>

          <Typography variant="h6" gutterBottom sx={{ mt: 3, color: 'primary.main' }}>
            Méthodes HTTP et leur Sémantique
          </Typography>

          <Box sx={{ ml: 2, mb: 3 }}>
            <Typography variant="body1" paragraph>
              <strong>GET :</strong> Récupération d'une ressource (idempotente et safe)
            </Typography>
            <Typography variant="body2" sx={{ ml: 2, mb: 2, fontStyle: 'italic' }}>
              Exemple : GET /articles/123.html - Récupère l'article avec l'ID 123
            </Typography>
            
            <Typography variant="body1" paragraph>
              <strong>POST :</strong> Soumission de données pour traitement (non-idempotente)
            </Typography>
            <Typography variant="body2" sx={{ ml: 2, mb: 2, fontStyle: 'italic' }}>
              Exemple : POST /formulaires/contact - Envoi d'un formulaire de contact
            </Typography>
            
            <Typography variant="body1" paragraph>
              <strong>PUT :</strong> Création ou remplacement complet d'une ressource (idempotente)
            </Typography>
            <Typography variant="body2" sx={{ ml: 2, mb: 2, fontStyle: 'italic' }}>
              Exemple : PUT /articles/123 - Remplace complètement l'article 123
            </Typography>
            
            <Typography variant="body1" paragraph>
              <strong>DELETE :</strong> Suppression d'une ressource (idempotente)
            </Typography>
            <Typography variant="body2" sx={{ ml: 2, mb: 2, fontStyle: 'italic' }}>
              Exemple : DELETE /articles/123 - Supprime l'article 123
            </Typography>
          </Box>

          <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
            Codes de Statut HTTP
          </Typography>
          <Box sx={{ ml: 2, mb: 3 }}>
            <Typography variant="body2" paragraph>
              • <strong>200 OK :</strong> Requête traitée avec succès
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>404 Not Found :</strong> Ressource non trouvée
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>500 Internal Server Error :</strong> Erreur serveur
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>301 Moved Permanently :</strong> Redirection permanente
            </Typography>
          </Box>

          <Typography variant="h6" gutterBottom sx={{ color: 'error.main' }}>
            HTTPS : Sécurisation des Communications
          </Typography>
          <Typography variant="body1" paragraph>
            <strong>HTTPS</strong> (HTTP Secure) encapsule HTTP dans une couche <strong>TLS/SSL</strong> 
            (Transport Layer Security) qui garantit :
          </Typography>
          <Box sx={{ ml: 2, mb: 2 }}>
            <Typography variant="body2" paragraph>
              • <strong>Confidentialité :</strong> Chiffrement des données (AES, ChaCha20)
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Intégrité :</strong> Détection d'altération des messages (HMAC)
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Authenticité :</strong> Vérification de l'identité du serveur (certificats X.509)
            </Typography>
          </Box>

          <Alert severity="warning" sx={{ mt: 2 }}>
            <Typography variant="body2">
              🔒 <strong>Sécurité moderne :</strong> Les navigateurs marquent les sites HTTP comme 
              "non sécurisés". HTTPS est devenu le standard : 95% des sites web l'utilisent en 2023.
              Reconnaissable au cadenas vert dans la barre d'adresse.
            </Typography>
          </Alert>

          <Box sx={{ mt: 3, p: 2, backgroundColor: 'grey.50', borderRadius: 2 }}>
            <Typography variant="h6" sx={{ color: 'primary.main', mb: 1 }}>
              <School sx={{ verticalAlign: 'middle', mr: 1 }} />
              Le saviez-vous ?
            </Typography>
            <Typography variant="body2">
              HTTP/2 (2015) et HTTP/3 (2022) améliorent les performances : multiplexage des requêtes, 
              compression des en-têtes, push serveur. HTTP/3 utilise QUIC (protocole basé sur UDP) 
              au lieu de TCP pour réduire la latence.
            </Typography>
          </Box>
        </CardContent>
      </Card>

      {/* Section: Évolution du Web enrichie */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            <Security sx={{ verticalAlign: 'middle', mr: 1 }} />
            L'Évolution du Web : Trois Générations
          </Typography>
          
          <Typography variant="h6" gutterBottom sx={{ mt: 3, color: 'primary.main' }}>
            Web 1.0 (1990-2000) : Le Web Documentaire
          </Typography>
          <Typography variant="body1" paragraph>
            Le <strong>Web 1.0</strong> était un web <strong>statique et unidirectionnel</strong>. 
            Les pages étaient des <strong>documents HTML fixes</strong> créés par des webmasters. 
            Les utilisateurs ne pouvaient que <strong>consulter</strong> le contenu.
          </Typography>
          <Box sx={{ ml: 2, mb: 2 }}>
            <Typography variant="body2" paragraph>
              • <strong>Caractéristiques :</strong> Pages statiques, HTML simple, peu d'interactivité
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Technologies :</strong> HTML, CSS basique, quelques images GIF
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Paradigme :</strong> "Read-only Web" - consommation passive d'information
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Exemples :</strong> Premiers sites institutionnels, pages personnelles
            </Typography>
          </Box>

          <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
            Web 2.0 (2000-2010) : Le Web Social et Participatif
          </Typography>
          <Typography variant="body1" paragraph>
            Le <strong>Web 2.0</strong> introduit la <strong>participation des utilisateurs</strong>. 
            Les internautes deviennent <strong>créateurs de contenu</strong> grâce aux blogs, 
            wikis, réseaux sociaux et plateformes de partage.
          </Typography>
          <Box sx={{ ml: 2, mb: 2 }}>
            <Typography variant="body2" paragraph>
              • <strong>Technologies :</strong> AJAX, JavaScript avancé, CSS dynamique, APIs
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Paradigme :</strong> "Read-Write Web" - création collaborative de contenu
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Innovations :</strong> Blogs (WordPress), Wikis (Wikipédia), Réseaux sociaux (Facebook)
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Concepts :</strong> UGC (User Generated Content), folksonomie, mashups
            </Typography>
          </Box>

          <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
            Web 3.0 (2010-aujourd'hui) : Le Web Sémantique et Intelligent
          </Typography>
          <Typography variant="body1" paragraph>
            Le <strong>Web 3.0</strong> vise un web <strong>intelligent et sémantique</strong> où 
            les machines comprennent le sens des données. Il intègre <strong>IA</strong>, 
            <strong>big data</strong>, <strong>IoT</strong> et technologies <strong>blockchain</strong>.
          </Typography>
          <Box sx={{ ml: 2, mb: 3 }}>
            <Typography variant="body2" paragraph>
              • <strong>Technologies :</strong> RDF, OWL, JSON-LD, GraphQL, WebAssembly
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Paradigme :</strong> "Semantic Web" - compréhension automatique du contenu
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Tendances :</strong> IA conversationnelle, Web décentralisé (DWeb), métavers
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Exemples :</strong> Assistants IA (ChatGPT), recherche sémantique (Google), DApps
            </Typography>
          </Box>

          <Alert severity="info" sx={{ mt: 2 }}>
            <Typography variant="body2">
              🚀 <strong>Web actuel :</strong> Nous vivons une transition entre Web 2.0 et 3.0. 
              Les applications web modernes combinent interactivité sociale, intelligence artificielle 
              et données sémantiques.
            </Typography>
          </Alert>

          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 3 }}>
            <Chip label="Statique → Dynamique → Intelligent" variant="outlined" color="primary" />
            <Chip label="Consultation → Participation → Collaboration" variant="outlined" color="secondary" />
            <Chip label="Documents → Applications → Services" variant="outlined" color="success" />
            <Chip label="Humain-Machine → Humain-Humain → Machine-Machine" variant="outlined" color="info" />
          </Box>
        </CardContent>
      </Card>

      {/* Quiz interactif */}
      <Quiz title="Quiz : Le Web" questions={quizQuestions} />

      {/* Section à retenir enrichie */}
      <Card sx={{ backgroundColor: 'success.light', mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom sx={{ color: 'success.contrastText' }}>
            📝 À retenir - Points essentiels
          </Typography>
          
          <Box sx={{ color: 'success.contrastText' }}>
            <Typography variant="body1" paragraph>
              • Le <strong>World Wide Web</strong> est un système d'information distribué utilisant Internet
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>Tim Berners-Lee</strong> a inventé les trois technologies fondamentales : HTML, HTTP, URL
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>Séparation des préoccupations</strong> : HTML (structure), CSS (présentation), JS (comportement)
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>HTTP</strong> est un protocole requête-réponse sans état, <strong>HTTPS</strong> ajoute la sécurité TLS/SSL
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>Évolution</strong> : Web 1.0 (statique) → Web 2.0 (social) → Web 3.0 (sémantique/IA)
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>Architecture client-serveur</strong> avec navigateurs comme clients universels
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
            Ressources Officielles
          </Typography>
          <Box sx={{ ml: 2, mb: 2 }}>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.w3.org/" target="_blank" rel="noopener">W3C</Link> - World Wide Web Consortium, standards web officiels
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.w3.org/History.html" target="_blank" rel="noopener">Histoire du Web</Link> - Chronologie officielle par Tim Berners-Lee
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://html.spec.whatwg.org/" target="_blank" rel="noopener">Spécification HTML</Link> - Standard HTML vivant (WHATWG)
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://httpwg.org/" target="_blank" rel="noopener">HTTP Working Group</Link> - Groupe de travail IETF pour HTTP
            </Typography>
          </Box>

          <Typography variant="h6" gutterBottom>
            Documentation Technique
          </Typography>
          <Box sx={{ ml: 2, mb: 2 }}>
            <Typography variant="body2" paragraph>
              • <Link href="https://developer.mozilla.org/" target="_blank" rel="noopener">MDN Web Docs</Link> - Documentation de référence pour les technologies web
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.rfc-editor.org/rfc/rfc2616.html" target="_blank" rel="noopener">RFC 2616</Link> - Spécification HTTP/1.1
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://tools.ietf.org/html/rfc7540" target="_blank" rel="noopener">RFC 7540</Link> - Spécification HTTP/2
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
              • <Link href="https://openclassrooms.com/" target="_blank" rel="noopener">OpenClassrooms</Link> - Cours en ligne sur les technologies web
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.codecademy.com/" target="_blank" rel="noopener">Codecademy</Link> - Apprentissage interactif du développement web
            </Typography>
          </Box>

          <Typography variant="h6" gutterBottom>
            Références Historiques
          </Typography>
          <Box sx={{ ml: 2, mb: 2 }}>
            <Typography variant="body2" paragraph>
              • Berners-Lee, T. (1989). Information Management: A Proposal. CERN.
            </Typography>
            <Typography variant="body2" paragraph>
              • Berners-Lee, T., Hendler, J., & Lassila, O. (2001). The Semantic Web. Scientific American.
            </Typography>
            <Typography variant="body2" paragraph>
              • O'Reilly, T. (2005). What Is Web 2.0: Design Patterns and Business Models.
            </Typography>
          </Box>

          <Typography variant="h6" gutterBottom>
            Standards et Organismes
          </Typography>
          <Box sx={{ ml: 2 }}>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.ecma-international.org/" target="_blank" rel="noopener">ECMA International</Link> - Standards ECMAScript (JavaScript)
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.iso.org/" target="_blank" rel="noopener">ISO</Link> - Organisation internationale de normalisation
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.unicode.org/" target="_blank" rel="noopener">Unicode Consortium</Link> - Standard Unicode pour l'encodage des caractères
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

export default Web;