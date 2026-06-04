import React from 'react';
import { Typography, Card, CardContent, Box, Alert, Chip, Divider, Link } from '@mui/material';
import { Computer, Router, Info, School, Warning } from '@mui/icons-material';
import Quiz from '../components/Quiz';
import InteractiveSchema from '../components/InteractiveSchema';
import ChapterHeader from '../components/ChapterHeader';
import UnsplashImage from '../components/UnsplashImage';

/**
 * Chapitre 1: Internet - Version enrichie
 * Comprendre le fonctionnement d'Internet, les protocoles et l'architecture du réseau
 * Conforme au programme officiel SNT - Éducation Nationale française
 */
const Internet: React.FC = () => {
  // Questions du quiz sur Internet (enrichies)
  const quizQuestions = [
    {
      id: 1,
      question: "Que signifie l'acronyme TCP/IP ?",
      options: [
        "Transfer Control Protocol / Internet Protocol",
        "Transmission Control Protocol / Internet Protocol", 
        "Technical Computer Protocol / Internal Protocol",
        "Time Control Protocol / Integrated Protocol"
      ],
      correctAnswer: 1,
      explanation: "TCP/IP signifie Transmission Control Protocol / Internet Protocol. C'est la suite de protocoles fondamentaux qui permet la communication sur Internet. TCP gère la fiabilité des transmissions tandis qu'IP s'occupe de l'adressage et du routage."
    },
    {
      id: 2,
      question: "Qui est considéré comme l'inventeur du World Wide Web ?",
      options: [
        "Vint Cerf",
        "Tim Berners-Lee",
        "Robert Kahn",
        "Leonard Kleinrock"
      ],
      correctAnswer: 1,
      explanation: "Tim Berners-Lee, informaticien britannique travaillant au CERN, a inventé le World Wide Web en 1989-1990. Il a créé les protocoles HTTP, HTML et les URL qui sont encore utilisés aujourd'hui."
    },
    {
      id: 3,
      question: "Combien d'adresses IPv4 sont théoriquement possibles ?",
      options: [
        "Environ 4 millions",
        "Environ 40 millions", 
        "Environ 4 milliards",
        "Environ 40 milliards"
      ],
      correctAnswer: 2,
      explanation: "IPv4 utilise des adresses sur 32 bits, ce qui permet 2³² = 4 294 967 296 adresses théoriques, soit environ 4,3 milliards. Cette limitation a conduit au développement d'IPv6."
    },
    {
      id: 4,
      question: "Qu'est-ce qu'un FAI (Fournisseur d'Accès Internet) ?",
      options: [
        "Un fabricant de matériel réseau",
        "Une organisation qui fournit l'accès à Internet",
        "Un protocole de communication",
        "Un type de câble réseau"
      ],
      correctAnswer: 1,
      explanation: "Un FAI (ISP en anglais) est une entreprise ou organisation qui fournit l'accès à Internet aux particuliers et entreprises. Exemples en France : Orange, SFR, Free, Bouygues Telecom."
    }
  ];

  // Éléments pour le schéma interactif du réseau Internet (enrichi)
  const networkElements = [
    {
      id: 'ordinateur1',
      label: 'Ordinateur A',
      x: 50,
      y: 50,
      width: 80,
      height: 40,
      color: '#e3f2fd',
      description: 'Ordinateur client avec adresse IP 192.168.1.10 qui initie une requête HTTP vers un serveur distant'
    },
    {
      id: 'routeur1',
      label: 'Routeur FAI',
      x: 200,
      y: 50,
      width: 80,
      height: 40,
      color: '#fff3e0',
      description: 'Routeur du Fournisseur d\'Accès Internet (FAI) qui achemine le paquet vers les réseaux de transit'
    },
    {
      id: 'internet',
      label: 'Internet',
      x: 150,
      y: 150,
      width: 100,
      height: 60,
      color: '#f3e5f5',
      description: 'Réseau des réseaux composé de milliers de systèmes autonomes (AS) interconnectés par des points d\'échange'
    },
    {
      id: 'routeur2',
      label: 'Routeur Dest.',
      x: 350,
      y: 50,
      width: 80,
      height: 40,
      color: '#fff3e0',
      description: 'Routeur du réseau de destination qui livre le paquet au serveur final'
    },
    {
      id: 'serveur',
      label: 'Serveur Web',
      x: 500,
      y: 50,
      width: 80,
      height: 40,
      color: '#e8f5e8',
      description: 'Serveur web avec adresse IP 93.184.216.34 hébergeant le site web demandé'
    }
  ];

  const networkConnections = [
    { from: 'ordinateur1', to: 'routeur1', label: 'Requête HTTP' },
    { from: 'routeur1', to: 'internet', label: 'Routage BGP' },
    { from: 'internet', to: 'routeur2', label: 'Transit' },
    { from: 'routeur2', to: 'serveur', label: 'Livraison' },
    { from: 'serveur', to: 'routeur2', label: 'Réponse HTTP' },
    { from: 'routeur2', to: 'internet', label: 'Retour' },
    { from: 'internet', to: 'routeur1', label: 'Transit' },
    { from: 'routeur1', to: 'ordinateur1', label: 'Réception' }
  ];

  return (
    <Box>
      {/* En-tête du chapitre avec image */}
      <ChapterHeader
        title="Internet"
        subtitle="Architecture et protocoles réseau"
        theme="internet"
        icon={<Computer />}
        height={250}
      />

      {/* Introduction enrichie */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            <Info sx={{ verticalAlign: 'middle', mr: 1, color: 'primary.main' }} />
            Qu'est-ce qu'Internet ?
          </Typography>
          <Typography variant="body1" paragraph>
            Internet est un <strong>réseau mondial d'ordinateurs interconnectés</strong> qui communiquent 
            grâce à une <strong>suite de protocoles standardisés</strong> appelée TCP/IP. Contrairement au Web, 
            Internet est l'infrastructure physique et logique qui permet l'échange de données entre milliards d'appareils.
          </Typography>
          
          <Typography variant="body1" paragraph>
            Le terme "Internet" provient de l'anglais <em>"interconnected networks"</em> (réseaux interconnectés). 
            Il s'agit d'un <strong>réseau de réseaux</strong> : chaque réseau local (entreprise, université, FAI) 
            est connecté à d'autres réseaux via des routeurs spécialisés.
          </Typography>

          {/* Image illustrative */}
          <Box sx={{ mb: 3, maxWidth: 500, mx: 'auto' }}>
            <UnsplashImage
              theme="network cables fiber optic internet infrastructure servers data center"
              width={500}
              height={250}
              alt="Infrastructure Internet - câbles réseau et centre de données"
              fallbackHeight={250}
            />
          </Box>

          <Alert severity="info" sx={{ mt: 2 }}>
            <Typography variant="body2">
              💡 <strong>À ne pas confondre :</strong> Internet est l'infrastructure réseau, le Web est un service 
              qui utilise Internet ! D'autres services utilisent aussi Internet : email, FTP, streaming, jeux en ligne...
            </Typography>
          </Alert>

          <Box sx={{ mt: 3, p: 2, backgroundColor: 'grey.50', borderRadius: 2 }}>
            <Typography variant="h6" sx={{ color: 'primary.main', mb: 1 }}>
              <School sx={{ verticalAlign: 'middle', mr: 1 }} />
              Le saviez-vous ?
            </Typography>
            <Typography variant="body2">
              Internet est né du projet ARPANET lancé en 1969 par l'agence américaine DARPA. 
              Le premier message transmis était "LO" (tentative d'envoyer "LOGIN" entre UCLA et Stanford) - 
              le système planta après les deux premières lettres !
            </Typography>
          </Box>
        </CardContent>
      </Card>

      {/* Section: Architecture d'Internet enrichie */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            <Router sx={{ verticalAlign: 'middle', mr: 1 }} />
            Architecture d'Internet
          </Typography>

          {/* Image illustrative */}
          <Box sx={{ mb: 3, maxWidth: 500, mx: 'auto' }}>
            <UnsplashImage
              theme="data center servers network cables internet infrastructure"
              width={500}
              height={250}
              alt="Infrastructure Internet - serveurs et câbles réseau"
              fallbackHeight={250}
            />
          </Box>
          
          <Typography variant="body1" paragraph>
            Internet fonctionne selon une architecture <strong>décentralisée et hiérarchique</strong> basée sur :
          </Typography>

          <Box sx={{ ml: 2, mb: 3 }}>
            <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
              1. Les Systèmes Autonomes (AS)
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>Définition :</strong> Un AS est un ensemble de réseaux IP sous une même administration technique
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>Numérotation :</strong> Chaque AS possède un numéro unique (ASN) attribué par les registres Internet régionaux
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>Exemples :</strong> AS3215 (Orange), AS12322 (Free), AS15557 (SFR)
            </Typography>

            <Typography variant="h6" gutterBottom sx={{ color: 'primary.main', mt: 2 }}>
              2. Les Routeurs et le Routage
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>Routeurs de cœur :</strong> équipements haute performance qui acheminent des millions de paquets/seconde
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>Protocole BGP :</strong> Border Gateway Protocol, protocole de routage inter-AS
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>Tables de routage :</strong> contiennent plus de 900 000 routes vers tous les réseaux Internet
            </Typography>

            <Typography variant="h6" gutterBottom sx={{ color: 'primary.main', mt: 2 }}>
              3. Les Points d'Échange Internet (IXP)
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>Rôle :</strong> Infrastructures où les FAI échangent directement leur trafic
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>Avantages :</strong> Réduction des coûts, amélioration des performances, résilience
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>Exemples :</strong> France-IX (Paris), DE-CIX (Francfort), AMS-IX (Amsterdam)
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
            <Chip label="Décentralisé" color="primary" variant="outlined" />
            <Chip label="Redondant" color="primary" variant="outlined" />
            <Chip label="Évolutif" color="primary" variant="outlined" />
            <Chip label="Ouvert" color="primary" variant="outlined" />
            <Chip label="Interopérable" color="success" variant="outlined" />
          </Box>
        </CardContent>
      </Card>

      {/* Schéma interactif enrichi */}
      <InteractiveSchema
        title="Fonctionnement d'Internet : du client au serveur"
        elements={networkElements}
        connections={networkConnections}
        width={650}
        height={250}
      />

      {/* Section: Les protocoles TCP/IP enrichie */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            La Suite de Protocoles TCP/IP
          </Typography>
          
          <Typography variant="body1" paragraph>
            La suite TCP/IP (Transmission Control Protocol / Internet Protocol) est l'ensemble des 
            protocoles de communication qui régissent Internet. Elle est organisée en <strong>4 couches</strong> :
          </Typography>

          {/* Image illustrative */}
          <Box sx={{ mb: 3, maxWidth: 500, mx: 'auto' }}>
            <UnsplashImage
              theme="network protocols TCP IP layers communication technology diagram"
              width={500}
              height={250}
              alt="Protocoles TCP/IP - couches de communication réseau"
              fallbackHeight={250}
            />
          </Box>

          <Box sx={{ ml: 2, mb: 3 }}>
            <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
              Couche 4 - Application
            </Typography>
            <Typography variant="body1" paragraph>
              <strong>Protocoles :</strong> HTTP/HTTPS (Web), SMTP (Email), FTP (Transfert de fichiers), 
              DNS (Résolution de noms), SSH (Accès distant sécurisé)
            </Typography>
            <Typography variant="body1" paragraph>
              <strong>Rôle :</strong> Interface entre les applications et le réseau
            </Typography>

            <Typography variant="h6" gutterBottom sx={{ color: 'primary.main', mt: 2 }}>
              Couche 3 - Transport (TCP/UDP)
            </Typography>
            <Typography variant="body1" paragraph>
              <strong>TCP (Transmission Control Protocol) :</strong> Protocole fiable avec contrôle d'erreur, 
              de flux et de congestion. Utilisé pour les applications critiques (Web, Email).
            </Typography>
            <Typography variant="body1" paragraph>
              <strong>UDP (User Datagram Protocol) :</strong> Protocole simple et rapide sans garantie. 
              Utilisé pour les applications temps réel (streaming, jeux, DNS).
            </Typography>

            <Typography variant="h6" gutterBottom sx={{ color: 'primary.main', mt: 2 }}>
              Couche 2 - Internet (IP)
            </Typography>
            <Typography variant="body1" paragraph>
              <strong>IPv4 :</strong> Adresses sur 32 bits (4 milliards d'adresses). Format : 192.168.1.1
            </Typography>
            <Typography variant="body1" paragraph>
              <strong>IPv6 :</strong> Adresses sur 128 bits (340 sextillions d'adresses). Format : 2001:db8::1
            </Typography>
            <Typography variant="body1" paragraph>
              <strong>ICMP :</strong> Internet Control Message Protocol pour les messages d'erreur et diagnostic
            </Typography>

            <Typography variant="h6" gutterBottom sx={{ color: 'primary.main', mt: 2 }}>
              Couche 1 - Accès réseau
            </Typography>
            <Typography variant="body1" paragraph>
              <strong>Technologies :</strong> Ethernet, Wi-Fi, Fiber optique, 4G/5G, ADSL, câble coaxial
            </Typography>
            <Typography variant="body1" paragraph>
              <strong>Rôle :</strong> Transmission physique des bits sur le support de communication
            </Typography>
          </Box>

          <Alert severity="warning" sx={{ mt: 2 }}>
            <Typography variant="body2">
              ⚠️ <strong>Épuisement IPv4 :</strong> Les adresses IPv4 publiques sont épuisées depuis 2011. 
              Le passage à IPv6 est indispensable mais lent : seulement 37% du trafic mondial en IPv6 en 2023.
            </Typography>
          </Alert>
        </CardContent>
      </Card>

      {/* Section: Commutation de paquets enrichie */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            La Commutation de Paquets
          </Typography>
          
          <Typography variant="body1" paragraph>
            Internet utilise la technique de <strong>commutation de paquets</strong> inventée par 
            Paul Baran (RAND Corporation) et Donald Davies (NPL) dans les années 1960.
          </Typography>

          <Typography variant="h6" gutterBottom sx={{ color: 'primary.main', mt: 2 }}>
            Principe de fonctionnement :
          </Typography>
          <Box component="ol" sx={{ ml: 2 }}>
            <Box component="li" sx={{ mb: 1 }}>
              <Typography variant="body1">
                <strong>Fragmentation :</strong> Les données sont découpées en paquets de taille fixe (typiquement 1500 octets maximum)
              </Typography>
            </Box>
            <Box component="li" sx={{ mb: 1 }}>
              <Typography variant="body1">
                <strong>Étiquetage :</strong> Chaque paquet contient l'adresse source, destination, numéro de séquence
              </Typography>
            </Box>
            <Box component="li" sx={{ mb: 1 }}>
              <Typography variant="body1">
                <strong>Routage indépendant :</strong> Les paquets peuvent emprunter des routes différentes selon l'état du réseau
              </Typography>
            </Box>
            <Box component="li" sx={{ mb: 1 }}>
              <Typography variant="body1">
                <strong>Réassemblage :</strong> Le destinataire reconstitue le message original dans l'ordre correct
              </Typography>
            </Box>
          </Box>

          <Typography variant="h6" gutterBottom sx={{ color: 'success.main', mt: 2 }}>
            Avantages de la commutation de paquets :
          </Typography>
          <Box sx={{ ml: 2 }}>
            <Typography variant="body2" paragraph>
              • <strong>Résilience :</strong> Si une route est coupée, les paquets trouvent automatiquement un autre chemin
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Optimisation :</strong> Utilisation efficace de la bande passante disponible
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Partage :</strong> Plusieurs communications peuvent utiliser simultanément les mêmes liens
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>Évolutivité :</strong> Le réseau peut grandir sans refonte complète
            </Typography>
          </Box>

          <Box sx={{ mt: 3, p: 2, backgroundColor: 'grey.50', borderRadius: 2 }}>
            <Typography variant="h6" sx={{ color: 'primary.main', mb: 1 }}>
              <School sx={{ verticalAlign: 'middle', mr: 1 }} />
              Analogie pédagogique
            </Typography>
            <Typography variant="body2">
              Imaginez envoyer une lettre en la découpant en morceaux, chaque morceau étant envoyé 
              par une route postale différente. Même si un camion tombe en panne, les autres morceaux 
              arrivent par d'autres routes. Le destinataire reconstitue la lettre complète !
            </Typography>
          </Box>
        </CardContent>
      </Card>

      {/* Section: Gouvernance d'Internet */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            Gouvernance et Organismes de Standardisation
          </Typography>
          
          <Typography variant="body1" paragraph>
            Internet fonctionne grâce à la collaboration d'organismes internationaux qui définissent 
            les standards et coordonnent l'attribution des ressources.
          </Typography>

          <Box sx={{ ml: 2, mb: 3 }}>
            <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
              ICANN (Internet Corporation for Assigned Names and Numbers)
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>Rôle :</strong> Coordination des identificateurs uniques d'Internet (adresses IP, noms de domaine)
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>Siège :</strong> Los Angeles, États-Unis (organisation à but non lucratif)
            </Typography>

            <Typography variant="h6" gutterBottom sx={{ color: 'primary.main', mt: 2 }}>
              IETF (Internet Engineering Task Force)
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>Rôle :</strong> Développement des standards techniques d'Internet (RFC - Request for Comments)
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>Devise :</strong> "We reject: kings, presidents, and voting. We believe in: rough consensus and running code"
            </Typography>

            <Typography variant="h6" gutterBottom sx={{ color: 'primary.main', mt: 2 }}>
              Registres Internet Régionaux (RIR)
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>RIPE NCC :</strong> Europe, Moyen-Orient, Asie Centrale
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>ARIN :</strong> Amérique du Nord
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>APNIC :</strong> Asie-Pacifique
            </Typography>
          </Box>

          <Alert severity="info" sx={{ mt: 2 }}>
            <Typography variant="body2">
              💡 <strong>Modèle multi-parties prenantes :</strong> Internet est géré par une communauté 
              incluant gouvernements, secteur privé, société civile et communauté technique. 
              Aucune entité unique ne "contrôle" Internet.
            </Typography>
          </Alert>
        </CardContent>
      </Card>

      {/* Section: Enjeux contemporains */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            <Warning sx={{ verticalAlign: 'middle', mr: 1 }} />
            Enjeux Contemporains d'Internet
          </Typography>
          
          <Box sx={{ ml: 2, mb: 3 }}>
            <Typography variant="h6" gutterBottom sx={{ color: 'error.main' }}>
              Défis Techniques
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>Transition IPv6 :</strong> Passage lent mais nécessaire d'IPv4 vers IPv6
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>Sécurité :</strong> Cyberattaques, DDoS, vulnérabilités des protocoles historiques
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>Performance :</strong> Latence, congestion, qualité de service
            </Typography>

            <Typography variant="h6" gutterBottom sx={{ color: 'warning.main', mt: 2 }}>
              Défis Sociétaux
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>Fracture numérique :</strong> 2,7 milliards de personnes sans accès Internet (2023)
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>Neutralité du Net :</strong> Égalité de traitement de tous les flux de données
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>Souveraineté numérique :</strong> Contrôle national vs. gouvernance globale
            </Typography>

            <Typography variant="h6" gutterBottom sx={{ color: 'success.main', mt: 2 }}>
              Évolutions Technologiques
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>Internet des Objets (IoT) :</strong> Milliards d'objets connectés
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>5G et au-delà :</strong> Très haut débit mobile, faible latence
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>Edge Computing :</strong> Rapprochement du calcul des utilisateurs
            </Typography>
          </Box>
        </CardContent>
      </Card>

      {/* Quiz interactif enrichi */}
      <Quiz title="Quiz : Internet et ses Protocoles" questions={quizQuestions} />

      {/* Section à retenir enrichie */}
      <Card sx={{ backgroundColor: 'success.light', mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom sx={{ color: 'success.contrastText' }}>
            📝 À retenir - Points essentiels
          </Typography>
          
          <Box sx={{ color: 'success.contrastText' }}>
            <Typography variant="body1" paragraph>
              • Internet est un <strong>réseau de réseaux</strong> décentralisé connectant des milliards d'appareils
            </Typography>
            <Typography variant="body1" paragraph>
              • La <strong>suite TCP/IP</strong> organise la communication en 4 couches (Application, Transport, Internet, Accès réseau)
            </Typography>
            <Typography variant="body1" paragraph>
              • La <strong>commutation de paquets</strong> assure résilience et efficacité du réseau
            </Typography>
            <Typography variant="body1" paragraph>
              • Les <strong>Systèmes Autonomes (AS)</strong> sont interconnectés via le protocole BGP
            </Typography>
            <Typography variant="body1" paragraph>
              • La <strong>gouvernance multi-parties prenantes</strong> implique ICANN, IETF, RIR et communauté globale
            </Typography>
            <Typography variant="body1" paragraph>
              • Le passage à <strong>IPv6</strong> est crucial pour l'avenir d'Internet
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
              • <Link href="https://www.rfc-editor.org/" target="_blank" rel="noopener">RFC Editor</Link> - Standards officiels d'Internet (IETF)
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.icann.org/" target="_blank" rel="noopener">ICANN</Link> - Internet Corporation for Assigned Names and Numbers
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.ripe.net/" target="_blank" rel="noopener">RIPE NCC</Link> - Registre Internet Régional pour l'Europe
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.ietf.org/" target="_blank" rel="noopener">IETF</Link> - Internet Engineering Task Force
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
              • <Link href="https://interstices.info/" target="_blank" rel="noopener">Interstices</Link> - Revue de vulgarisation scientifique (INRIA)
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.fun-mooc.fr/courses/course-v1:inria+41012+session01/about" target="_blank" rel="noopener">MOOC Internet</Link> - Cours en ligne INRIA
            </Typography>
          </Box>

          <Typography variant="h6" gutterBottom>
            Statistiques et Données
          </Typography>
          <Box sx={{ ml: 2, mb: 2 }}>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.internetworldstats.com/" target="_blank" rel="noopener">Internet World Stats</Link> - Statistiques mondiales d'usage Internet
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.google.com/intl/en/ipv6/statistics.html" target="_blank" rel="noopener">Google IPv6 Statistics</Link> - Adoption d'IPv6 dans le monde
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.arcep.fr/" target="_blank" rel="noopener">ARCEP</Link> - Autorité de régulation des communications électroniques (France)
            </Typography>
          </Box>

          <Typography variant="h6" gutterBottom>
            Références Académiques
          </Typography>
          <Box sx={{ ml: 2 }}>
            <Typography variant="body2" paragraph>
              • Kurose, J. F., & Ross, K. W. (2021). <em>Computer networking: a top-down approach</em>. Pearson.
            </Typography>
            <Typography variant="body2" paragraph>
              • Tanenbaum, A. S., & Wetherall, D. J. (2020). <em>Computer Networks</em>. Pearson.
            </Typography>
            <Typography variant="body2" paragraph>
              • Cerf, V., & Kahn, R. (1974). A protocol for packet network intercommunication. <em>IEEE Transactions on Communications</em>, 22(5), 637-648.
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

export default Internet;