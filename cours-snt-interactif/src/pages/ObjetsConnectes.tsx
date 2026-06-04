import React, { useState } from 'react';
import { Typography, Card, CardContent, Box, Alert, Grid, Divider, Link } from '@mui/material';
import { DevicesOther, Wifi, Security, Info, School, Engineering } from '@mui/icons-material';
import Quiz from '../components/Quiz';
import InteractiveSchema from '../components/InteractiveSchema';
import ChapterHeader from '../components/ChapterHeader';
import UnsplashImage from '../components/UnsplashImage';

/**
 * Chapitre 5: Objets connectés - Version enrichie
 * Comprendre l'Internet des Objets (IoT), ses architectures techniques et ses enjeux sociétaux
 * Conforme au programme officiel SNT - Éducation Nationale française
 */
const ObjetsConnectes: React.FC = () => {
  const [selectedDevice, setSelectedDevice] = useState<string | null>(null);

  // Questions du quiz sur les objets connectés (enrichies)
  const quizQuestions = [
    {
      id: 1,
      question: "Quelle est la différence fondamentale entre IoT et M2M (Machine-to-Machine) ?",
      options: [
        "IoT utilise Internet, M2M utilise des réseaux privés uniquement",
        "IoT intègre l'intelligence et le Big Data, M2M se limite aux communications directes",
        "IoT est pour les particuliers, M2M pour les entreprises",
        "Il n'y a pas de différence, c'est synonyme"
      ],
      correctAnswer: 1,
      explanation: "L'IoT va au-delà du simple M2M en intégrant l'intelligence artificielle, l'analyse de données (Big Data), l'interopérabilité et des écosystèmes complexes. Le M2M se limite à la communication directe entre machines, souvent sur réseaux fermés, tandis que l'IoT exploite Internet pour créer de la valeur via l'analyse et l'automatisation intelligente."
    },
    {
      id: 2,
      question: "Pourquoi MQTT est-il préféré à HTTP pour l'IoT ?",
      options: [
        "MQTT est plus sécurisé que HTTP",
        "MQTT consomme moins de bande passante et d'énergie avec son modèle pub/sub",
        "MQTT fonctionne sans Internet contrairement à HTTP",
        "MQTT est gratuit alors que HTTP est payant"
      ],
      correctAnswer: 1,
      explanation: "MQTT (Message Queuing Telemetry Transport) est optimisé pour l'IoT : protocole léger (headers 2 octets vs 8+ pour HTTP), modèle publish/subscribe efficace, reconnexion automatique, QoS configurable. Il consomme jusqu'à 93% moins de bande passante qu'HTTP, crucial pour objets à batterie et réseaux contraints."
    },
    {
      id: 3,
      question: "Qu'est-ce que l'Edge Computing dans l'IoT et pourquoi est-ce important ?",
      options: [
        "Traitement des données près des objets pour réduire latence et bande passante",
        "Un protocole de sécurité spécifique aux objets connectés",
        "La connexion d'objets situés en bordure de réseau",
        "Une technique de miniaturisation des capteurs"
      ],
      correctAnswer: 0,
      explanation: "L'Edge Computing rapproche le traitement des données des objets IoT (edge = bordure du réseau). Avantages : latence réduite (critique pour véhicules autonomes), moins de trafic réseau, confidentialité améliorée, fonctionnement offline. Exemple : caméra de surveillance avec IA embarquée qui ne transmet que les alertes, pas toute la vidéo."
    },
    {
      id: 4,
      question: "Quel est l'enjeu principal de la sécurité dans l'IoT ?",
      options: [
        "Les objets connectés utilisent des mots de passe trop faibles",
        "L'architecture distribuée et les contraintes de ressources créent de nombreuses vulnérabilités",
        "Les protocoles IoT ne supportent pas le chiffrement",
        "Les fabricants ne mettent jamais à jour leurs logiciels"
      ],
      correctAnswer: 1,
      explanation: "La sécurité IoT est complexe car : surfaces d'attaque multiples (milliards d'objets), contraintes de ressources (CPU/mémoire limitées), cycles de vie longs (10+ ans), mises à jour difficiles, chaîne d'approvisionnement complexe. Conséquences : botnets Mirai (500k objets piratés), attaques par déni de service, espionnage industriel."
    }
  ];

  // Éléments pour le schéma IoT (enrichi)
  const iotElements = [
    {
      id: 'capteur',
      label: 'Capteurs',
      x: 50,
      y: 100,
      width: 80,
      height: 40,
      color: '#e3f2fd',
      description: 'Transducteurs convertissant grandeurs physiques en signaux électriques (ADC)'
    },
    {
      id: 'objet',
      label: 'Objet IoT',
      x: 200,
      y: 100,
      width: 100,
      height: 60,
      color: '#fff3e0',
      description: 'Système embarqué avec MCU, mémoire, pile protocole et gestion énergie'
    },
    {
      id: 'edge',
      label: 'Edge Gateway',
      x: 380,
      y: 100,
      width: 80,
      height: 40,
      color: '#f3e5f5',
      description: 'Passerelle intelligente avec pré-traitement, agrégation et sécurité'
    },
    {
      id: 'reseau',
      label: 'Réseau',
      x: 540,
      y: 50,
      width: 80,
      height: 40,
      color: '#e8f5e8',
      description: 'Infrastructure de communication (LPWAN, 5G, fibre)'
    },
    {
      id: 'cloud',
      label: 'Cloud IoT',
      x: 540,
      y: 120,
      width: 100,
      height: 50,
      color: '#fce4ec',
      description: 'Plateforme cloud avec Big Data, ML, APIs et services IoT'
    },
    {
      id: 'app',
      label: 'Applications',
      x: 380,
      y: 200,
      width: 80,
      height: 40,
      color: '#e0f2f1',
      description: 'Interfaces utilisateur, dashboards et applications métier'
    }
  ];

  const iotConnections = [
    { from: 'capteur', to: 'objet', label: 'Analogique→Numérique' },
    { from: 'objet', to: 'edge', label: 'MQTT/CoAP' },
    { from: 'edge', to: 'reseau', label: 'IP/Internet' },
    { from: 'reseau', to: 'cloud', label: 'HTTPS/WSS' },
    { from: 'cloud', to: 'app', label: 'REST API' },
    { from: 'app', to: 'edge', label: 'Commandes' }
  ];

  // Exemples d'objets connectés (enrichis)
  const deviceExamples = [
    {
      id: 'thermostat',
      name: 'Thermostat intelligent',
      description: 'Système HVAC connecté avec apprentissage automatique et géofencing',
      sensors: ['Température', 'Humidité', 'Présence', 'Géolocalisation'],
      benefits: 'Économie énergie 15-23%, confort optimisé',
      tech: 'Wi-Fi 802.11n, Thread, algorithmes ML'
    },
    {
      id: 'industrial',
      name: 'Capteur industriel IIoT',
      description: 'Surveillance prédictive de machines avec analyse vibratoire',
      sensors: ['Accéléromètre 3D', 'Température', 'Pression', 'Acoustique'],
      benefits: 'Réduction pannes 30%, maintenance prédictive',
      tech: 'LoRaWAN, Edge AI, protocoles industriels'
    },
    {
      id: 'agriculture',
      name: 'Station météo agricole',
      description: 'IoT pour agriculture de précision et irrigation intelligente',
      sensors: ['Humidité sol', 'Pluviomètre', 'Anémomètre', 'Radiation solaire'],
      benefits: 'Optimisation irrigation -40%, rendement +15%',
      tech: 'Sigfox, panneau solaire, IP67'
    },
    {
      id: 'smart-city',
      name: 'Capteur qualité air urbain',
      description: 'Réseau de surveillance environnementale temps réel',
      sensors: ['PM2.5/PM10', 'NO2', 'O3', 'CO', 'Bruit', 'Trafic'],
      benefits: 'Santé publique, politiques environnementales',
      tech: '5G NB-IoT, Edge Computing, Open Data'
    }
  ];

  return (
    <Box>
      {/* En-tête du chapitre avec image */}
      <ChapterHeader
        title="Objets Connectés"
        subtitle="Internet des Objets (IoT) et transformation numérique"
        theme="objetsconnectes"
        icon={<DevicesOther />}
        height={250}
      />

      {/* Introduction enrichie */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            <Info sx={{ verticalAlign: 'middle', mr: 1, color: 'primary.main' }} />
            Qu'est-ce que l'Internet des Objets (IoT) ?
          </Typography>
          <Typography variant="body1" paragraph>
            L'<strong>Internet des Objets</strong> (IoT - Internet of Things) désigne l'<strong>interconnexion 
            via Internet d'objets physiques</strong> équipés de capteurs, d'actionneurs et d'<strong>intelligence 
            embarquée</strong>. Ces objets collectent, échangent et traitent des données pour automatiser 
            des processus, optimiser des services et créer de nouveaux <strong>écosystèmes numériques</strong>.
          </Typography>
          
          <Typography variant="body1" paragraph>
            <strong>Définition technique :</strong> L'IoT combine <strong>objets physiques</strong> (capteurs, actuateurs), 
            <strong>connectivité</strong> (protocoles réseau), <strong>traitement de données</strong> (edge/cloud computing) 
            et <strong>interfaces applicatives</strong> pour créer des systèmes cyber-physiques autonomes. 
            Il s'agit d'une convergence entre <strong>monde physique et numérique</strong>.
          </Typography>

          <Typography variant="body1" paragraph>
            <strong>Évolution conceptuelle :</strong>
          </Typography>

          {/* Image illustrative */}
          <Box sx={{ mb: 3, maxWidth: 500, mx: 'auto' }}>
            <UnsplashImage
              theme="IoT internet of things connected devices smart home sensors"
              width={500}
              height={250}
              alt="Internet des Objets - appareils connectés et capteurs intelligents"
              fallbackHeight={250}
            />
          </Box>
          <Box sx={{ ml: 2, mb: 2 }}>
            <Typography variant="body2" paragraph>
              • <strong>M2M</strong> (Machine-to-Machine) : Communication directe entre équipements
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>IoT</strong> : Intégration Internet + intelligence + interopérabilité  
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>AIoT</strong> (Artificial Intelligence of Things) : IoT + Intelligence Artificielle
            </Typography>
            <Typography variant="body2" paragraph>
              • <strong>IoE</strong> (Internet of Everything) : Personnes + processus + données + objets
            </Typography>
          </Box>
          
          <Alert severity="info" sx={{ mt: 2 }}>
            <Typography variant="body2">
              📊 <strong>Croissance exponentielle :</strong> De 8,74 milliards d'objets connectés en 2020 
              à 25,4 milliards prévus en 2030. Marché de 1 100 milliards $ en 2025. L'IoT représente 
              la 4ème révolution industrielle après vapeur, électricité et informatique.
            </Typography>
          </Alert>

          <Box sx={{ mt: 3, p: 2, backgroundColor: 'grey.50', borderRadius: 2 }}>
            <Typography variant="h6" sx={{ color: 'primary.main', mb: 1 }}>
              <School sx={{ verticalAlign: 'middle', mr: 1 }} />
              Le saviez-vous ?
            </Typography>
            <Typography variant="body2">
              Le terme "Internet des Objets" fut popularisé par <strong>Kevin Ashton</strong> (MIT) en 1999 
              lors du développement de la RFID chez Procter & Gamble. Mais le premier objet connecté 
              fut une machine à café à l'Université de Cambridge en 1991, observable via webcam 
              pour éviter les trajets inutiles !
            </Typography>
          </Box>
        </CardContent>
      </Card>

      {/* Schéma interactif IoT enrichi */}
      <InteractiveSchema
        title="Architecture IoT : de la donnée à l'action"
        elements={iotElements}
        connections={iotConnections}
        width={700}
        height={280}
      />

      {/* Section: Architecture technique enrichie */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            <Engineering sx={{ verticalAlign: 'middle', mr: 1 }} />
            Architecture Technique des Systèmes IoT
          </Typography>

          {/* Image illustrative */}
          <Box sx={{ mb: 3, maxWidth: 500, mx: 'auto' }}>
            <UnsplashImage
              theme="IoT sensors smart home automation connected devices"
              width={500}
              height={250}
              alt="Dispositifs IoT et capteurs connectés"
              fallbackHeight={250}
            />
          </Box>
          
          <Typography variant="h6" gutterBottom sx={{ color: 'primary.main', mt: 3 }}>
            1. Couche Perception (Objets et Capteurs)
          </Typography>
          
          <Box sx={{ ml: 2, mb: 3 }}>
            <Typography variant="body1" paragraph>
              <strong>Capteurs (Sensors)</strong>
            </Typography>
            <Box sx={{ ml: 2, mb: 2 }}>
              <Typography variant="body2" paragraph>
                • <strong>Physiques :</strong> Température (thermistance, RTD), pression (piézorésistifs), accélération (MEMS)
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Chimiques :</strong> Gaz (MQ-series), pH, humidité (capacitifs/résistifs)
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Optiques :</strong> Luminosité (photorésistance), caméras (CMOS), LiDAR
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Position :</strong> GPS, IMU (gyroscope + accéléromètre + magnétomètre)
              </Typography>
            </Box>

            <Typography variant="body1" paragraph>
              <strong>Microcontrôleurs (MCU)</strong>
            </Typography>
            <Box sx={{ ml: 2, mb: 2 }}>
              <Typography variant="body2" paragraph>
                • <strong>Architecture :</strong> ARM Cortex-M, RISC-V, AVR, ESP32/8266
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Contraintes :</strong> Faible puissance (&lt;100 mW), mémoire limitée (&lt;1 MB), coût réduit
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Fonctions :</strong> Acquisition ADC, traitement signal, pile protocole, gestion énergie
              </Typography>
            </Box>

            <Typography variant="body1" paragraph>
              <strong>Actuateurs</strong>
            </Typography>
            <Box sx={{ ml: 2, mb: 2 }}>
              <Typography variant="body2" paragraph>
                • <strong>Électromécaniques :</strong> Servomoteurs, relais, électrovannes, pompes
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Électroniques :</strong> LEDs, écrans, haut-parleurs, modules radio
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Interface :</strong> PWM, I2C, SPI pour contrôle précis
              </Typography>
            </Box>
          </Box>

          <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
            2. Couche Réseau (Connectivité)
          </Typography>
          
          <Box sx={{ ml: 2, mb: 3 }}>
            <Typography variant="body1" paragraph>
              <strong>Réseaux Courte Portée (PAN/LAN)</strong>
            </Typography>
            <Box sx={{ ml: 2, mb: 2 }}>
              <Typography variant="body2" paragraph>
                • <strong>Wi-Fi 802.11 :</strong> Haut débit (54 Mbps-1 Gbps), forte consommation, portée 100m
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Bluetooth LE :</strong> Faible énergie (&lt;1 mW), portée 10-100m, topologie mesh
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>ZigBee 802.15.4 :</strong> Maillage auto-cicatrisant, très faible consommation
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Thread/Matter :</strong> Standard unifié Google/Apple/Amazon, IPv6 natif
              </Typography>
            </Box>

            <Typography variant="body1" paragraph>
              <strong>Réseaux Longue Portée (LPWAN)</strong>
            </Typography>

            {/* Image illustrative */}
            <Box sx={{ mb: 3, maxWidth: 500, mx: 'auto' }}>
              <UnsplashImage
                theme="wireless network communication protocols antenna LPWAN technology"
                width={500}
                height={250}
                alt="Protocoles de communication IoT - réseaux sans fil longue portée"
                fallbackHeight={250}
              />
            </Box>
            <Box sx={{ ml: 2, mb: 2 }}>
              <Typography variant="body2" paragraph>
                • <strong>LoRaWAN :</strong> Portée 2-15 km, débit 0,3-50 kbps, batterie 10+ ans
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Sigfox :</strong> Réseau propriétaire, ultra-narrow band, 12 octets max/message
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>NB-IoT/LTE-M :</strong> Standards 3GPP, intégration réseaux mobiles, QoS garantie
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>5G mMTC :</strong> Massive Machine Type Communication, 1M objets/km²
              </Typography>
            </Box>
          </Box>

          <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
            3. Couche Application (Traitement et Services)
          </Typography>
          
          <Box sx={{ ml: 2, mb: 3 }}>
            <Typography variant="body1" paragraph>
              <strong>Edge Computing</strong>
            </Typography>
            <Box sx={{ ml: 2, mb: 2 }}>
              <Typography variant="body2" paragraph>
                • <strong>Avantages :</strong> Latence &lt;1ms, réduction trafic 90%, confidentialité, résilience
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Technologies :</strong> Edge AI (TensorFlow Lite), conteneurs (Docker), micro-services
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Use cases :</strong> Véhicule autonome, vidéosurveillance intelligente, maintenance prédictive
              </Typography>
            </Box>

            <Typography variant="body1" paragraph>
              <strong>Plateformes Cloud IoT</strong>
            </Typography>
            <Box sx={{ ml: 2, mb: 2 }}>
              <Typography variant="body2" paragraph>
                • <strong>AWS IoT Core :</strong> Device management, rules engine, machine learning
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Azure IoT Hub :</strong> Intégration Microsoft, Digital Twins, Time Series Insights
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Google Cloud IoT :</strong> BigQuery integration, AI/ML pipeline, Edge TPU
              </Typography>
            </Box>
          </Box>

          <Alert severity="warning" sx={{ mt: 2 }}>
            <Typography variant="body2">
              ⚠️ <strong>Défis d'intégration :</strong> Interopérabilité limitée entre écosystèmes, 
              standardisation en cours (Matter/Thread), fragmentation des plateformes cloud, 
              complexité de la chaîne de valeur (capteur → cloud → application).
            </Typography>
          </Alert>
        </CardContent>
      </Card>

      {/* Section: Protocoles de communication enrichie */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            <Wifi sx={{ verticalAlign: 'middle', mr: 1 }} />
            Protocoles et Standards de Communication IoT
          </Typography>
          
          <Typography variant="h6" gutterBottom sx={{ color: 'primary.main', mt: 3 }}>
            Protocoles Applicatifs IoT
          </Typography>
          
          <Box sx={{ ml: 2, mb: 3 }}>
            <Typography variant="body1" paragraph>
              <strong>MQTT (Message Queuing Telemetry Transport)</strong>
            </Typography>
            <Box sx={{ ml: 2, mb: 2 }}>
              <Typography variant="body2" paragraph>
                • <strong>Architecture :</strong> Publish/Subscribe via broker central (Eclipse Mosquitto, HiveMQ)
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>QoS :</strong> 0 (au plus une fois), 1 (au moins une fois), 2 (exactement une fois)
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Avantages :</strong> Header 2 octets, reconnexion auto, retain messages, will messages
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>MQTT-SN :</strong> Version sensor networks pour réseaux non-TCP (ZigBee, LoRa)
              </Typography>
            </Box>

            <Typography variant="body1" paragraph>
              <strong>CoAP (Constrained Application Protocol)</strong>
            </Typography>
            <Box sx={{ ml: 2, mb: 2 }}>
              <Typography variant="body2" paragraph>
                • <strong>Principe :</strong> "HTTP pour l'IoT", RESTful sur UDP, RFC 7252
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Méthodes :</strong> GET, POST, PUT, DELETE comme HTTP
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Optimisations :</strong> Headers compacts, découverte ressources, observation
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Sécurité :</strong> DTLS (Datagram TLS), authentication par certificats
              </Typography>
            </Box>

            <Typography variant="body1" paragraph>
              <strong>AMQP (Advanced Message Queuing Protocol)</strong>
            </Typography>
            <Box sx={{ ml: 2, mb: 2 }}>
              <Typography variant="body2" paragraph>
                • <strong>Usage :</strong> Applications entreprise, garanties de livraison strictes
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Implémentations :</strong> RabbitMQ, Apache Qpid, Azure Service Bus
              </Typography>
            </Box>
          </Box>

          <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
            Standards d'Interopérabilité
          </Typography>
          
          <Box sx={{ ml: 2, mb: 3 }}>
            <Typography variant="body1" paragraph>
              <strong>Matter (ex-Project CHIP)</strong>
            </Typography>
            <Box sx={{ ml: 2, mb: 2 }}>
              <Typography variant="body2" paragraph>
                • <strong>Coalition :</strong> Apple, Google, Amazon, Samsung + 200 entreprises
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Objectif :</strong> Interopérabilité universelle smart home, sécurité par design
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Technologies :</strong> IPv6, Thread mesh, Wi-Fi, commissioning via smartphone
              </Typography>
            </Box>

            <Typography variant="body1" paragraph>
              <strong>OPC UA (Open Platform Communications Unified Architecture)</strong>
            </Typography>
            <Box sx={{ ml: 2, mb: 2 }}>
              <Typography variant="body2" paragraph>
                • <strong>Domaine :</strong> Industrie 4.0, communication machine-to-machine industrielle
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Sécurité :</strong> Authentification, autorisation, audit, chiffrement end-to-end
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>

      {/* Section: Exemples d'objets connectés enrichis */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            Cas d'Usage Sectoriels : De la Théorie à la Pratique
          </Typography>
          
          <Grid container spacing={2}>
            {deviceExamples.map((device, index) => (
              <Grid item xs={12} md={6} key={index}>
                <Card 
                  sx={{ 
                    cursor: 'pointer',
                    border: selectedDevice === device.id ? '2px solid' : '1px solid',
                    borderColor: selectedDevice === device.id ? 'primary.main' : 'grey.300',
                    '&:hover': { borderColor: 'primary.main' },
                    height: '100%'
                  }}
                  onClick={() => setSelectedDevice(selectedDevice === device.id ? null : device.id)}
                >
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      {device.name}
                    </Typography>
                    <Typography variant="body2" paragraph>
                      {device.description}
                    </Typography>
                    
                    {selectedDevice === device.id && (
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 'bold', mb: 1 }}>
                          <strong>Capteurs :</strong> {device.sensors.join(', ')}
                        </Typography>
                        <Typography variant="body2" color="success.main" sx={{ mb: 1 }}>
                          <strong>Impact :</strong> {device.benefits}
                        </Typography>
                        <Typography variant="body2" color="info.main">
                          <strong>Technologies :</strong> {device.tech}
                        </Typography>
                      </Box>
                    )}
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
          
          <Typography variant="body2" sx={{ mt: 2, fontStyle: 'italic' }}>
            💡 Cliquez sur les cartes pour voir les détails techniques
          </Typography>
        </CardContent>
      </Card>

      {/* Section: Enjeux sociétaux enrichie */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            <Security sx={{ verticalAlign: 'middle', mr: 1 }} />
            Enjeux Sociétaux et Défis de l'IoT
          </Typography>
          
          <Typography variant="h6" gutterBottom sx={{ mt: 3, color: 'success.main' }}>
            Transformations Positives
          </Typography>
          <Box sx={{ ml: 2, mb: 3 }}>
            <Typography variant="body1" paragraph>
              <strong>1. Efficacité Énergétique et Environnementale</strong>
            </Typography>
            <Box sx={{ ml: 2, mb: 2 }}>
              <Typography variant="body2" paragraph>
                • <strong>Smart grids :</strong> Réduction gaspillage électrique -15%, intégration renouvelables
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Bâtiments intelligents :</strong> Optimisation HVAC -30%, éclairage adaptatif -50%
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Agriculture de précision :</strong> Réduction pesticides -40%, eau -30%, augmentation rendements +20%
              </Typography>
            </Box>

            <Typography variant="body1" paragraph>
              <strong>2. Amélioration Qualité de Vie</strong>
            </Typography>
            <Box sx={{ ml: 2, mb: 2 }}>
              <Typography variant="body2" paragraph>
                • <strong>Santé connectée :</strong> Télémédecine, monitoring continu, détection précoce pathologies
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Villes intelligentes :</strong> Réduction pollution, optimisation trafic, sécurité publique
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Accessibilité :</strong> Assistance personnes handicapées, vieillissement à domicile
              </Typography>
            </Box>
          </Box>

          <Typography variant="h6" gutterBottom sx={{ color: 'error.main' }}>
            Défis et Risques Majeurs
          </Typography>
          <Box sx={{ ml: 2, mb: 3 }}>
            <Typography variant="body1" paragraph>
              <strong>1. Sécurité Cybernétique</strong>
            </Typography>
            <Box sx={{ ml: 2, mb: 2 }}>
              <Typography variant="body2" paragraph>
                • <strong>Botnets IoT :</strong> Mirai (2016) - 500k objets piratés, attaque 1 Tbps sur Dyn DNS
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Vulnérabilités :</strong> Mots de passe défaut, firmware non mis à jour, chiffrement faible
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Enjeux :</strong> Infrastructure critique (énergie, transport), espionnage industriel
              </Typography>
            </Box>

            <Typography variant="body1" paragraph>
              <strong>2. Vie Privée et Surveillance</strong>
            </Typography>
            <Box sx={{ ml: 2, mb: 2 }}>
              <Typography variant="body2" paragraph>
                • <strong>Collecte massive :</strong> Géolocalisation, habitudes, données biométriques
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Profilage comportemental :</strong> Assurances, crédit, discrimination algorithmique
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Surveillance étatique :</strong> Crédit social (Chine), reconnaissance faciale massive
              </Typography>
            </Box>

            <Typography variant="body1" paragraph>
              <strong>3. Impact Environnemental</strong>
            </Typography>
            <Box sx={{ ml: 2, mb: 2 }}>
              <Typography variant="body2" paragraph>
                • <strong>E-waste :</strong> 50+ millions tonnes/an, objets non réparables, obsolescence programmée
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Consommation énergétique :</strong> Data centers, réseaux 5G, fabrication composants
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Terres rares :</strong> Extraction polluante, dépendance géopolitique
              </Typography>
            </Box>

            <Typography variant="body1" paragraph>
              <strong>4. Fractures Numériques et Sociales</strong>
            </Typography>
            <Box sx={{ ml: 2, mb: 2 }}>
              <Typography variant="body2" paragraph>
                • <strong>Accès inégal :</strong> Zones rurales, populations défavorisées, coût des équipements
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Compétences :</strong> Illectronisme, formation nécessaire, emplois menacés
              </Typography>
              <Typography variant="body2" paragraph>
                • <strong>Dépendance technologique :</strong> Perte autonomie, obsolescence des savoirs traditionnels
              </Typography>
            </Box>
          </Box>

          <Alert severity="error" sx={{ mt: 2 }}>
            <Typography variant="body2">
              🚨 <strong>Paradoxe de l'IoT :</strong> Technologies prometteuses pour durabilité mais 
              générant nouveaux impacts environnementaux. Nécessité d'une approche "IoT responsable" 
              intégrant écoconception, privacy-by-design et ethics-by-design dans développement.
            </Typography>
          </Alert>

          <Box sx={{ mt: 3, p: 2, backgroundColor: 'grey.50', borderRadius: 2 }}>
            <Typography variant="h6" sx={{ color: 'primary.main', mb: 1 }}>
              <School sx={{ verticalAlign: 'middle', mr: 1 }} />
              Réflexion critique
            </Typography>
            <Typography variant="body2">
              L'IoT illustre l'<strong>ambivalence technologique</strong> : même innovation peut 
              libérer (efficacité, confort) ou contraindre (surveillance, dépendance). L'enjeu 
              n'est pas de subir ces technologies mais de les <strong>concevoir et réguler</strong> 
              selon nos valeurs démocratiques et environnementales.
            </Typography>
          </Box>
        </CardContent>
      </Card>

      {/* Quiz interactif enrichi */}
      <Quiz title="Quiz : IoT et Transformation Numérique" questions={quizQuestions} />

      {/* Section à retenir enrichie */}
      <Card sx={{ backgroundColor: 'success.light', mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom sx={{ color: 'success.contrastText' }}>
            📝 À retenir - Points essentiels
          </Typography>
          
          <Box sx={{ color: 'success.contrastText' }}>
            <Typography variant="body1" paragraph>
              • L'<strong>IoT</strong> interconnecte objets physiques via Internet pour créer écosystèmes intelligents
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>Architecture multicouche</strong> : perception (capteurs) → réseau → traitement → application
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>Protocoles optimisés</strong> : MQTT (pub/sub), CoAP (RESTful UDP), standards Matter/Thread
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>Edge Computing</strong> crucial pour latence, bande passante, confidentialité
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>Transformation sectorielle</strong> : industrie 4.0, smart cities, santé connectée, agriculture precision
            </Typography>
            <Typography variant="body1" paragraph>
              • <strong>Défis majeurs</strong> : cybersécurité, vie privée, impact environnemental, fractures numériques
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
            Standards et Organismes Techniques
          </Typography>
          <Box sx={{ ml: 2, mb: 2 }}>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.ieee.org/" target="_blank" rel="noopener">IEEE</Link> - Institute of Electrical and Electronics Engineers (standards IoT)
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.ietf.org/" target="_blank" rel="noopener">IETF</Link> - Internet Engineering Task Force (CoAP RFC 7252, 6LoWPAN)
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://csa-iot.org/" target="_blank" rel="noopener">CSA</Link> - Connectivity Standards Alliance (Matter/Thread)
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://opcfoundation.org/" target="_blank" rel="noopener">OPC Foundation</Link> - OPC UA pour industrie 4.0
            </Typography>
          </Box>

          <Typography variant="h6" gutterBottom>
            Plateformes et Documentation Technique
          </Typography>
          <Box sx={{ ml: 2, mb: 2 }}>
            <Typography variant="body2" paragraph>
              • <Link href="https://mqtt.org/" target="_blank" rel="noopener">MQTT.org</Link> - Documentation officielle protocol MQTT
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.eclipse.org/iot/" target="_blank" rel="noopener">Eclipse IoT</Link> - Projets open source IoT (Mosquitto, Californium)
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.lora-alliance.org/" target="_blank" rel="noopener">LoRa Alliance</Link> - Spécifications LoRaWAN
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
              • <Link href="https://www.fun-mooc.fr/" target="_blank" rel="noopener">FUN</Link> - MOOC "Internet des objets : communiquer" (CNAM)
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.coursera.org/specializations/iot" target="_blank" rel="noopener">Coursera IoT</Link> - Spécialisations Internet des Objets (UC Irvine)
            </Typography>
          </Box>

          <Typography variant="h6" gutterBottom>
            Recherche et Prospective
          </Typography>
          <Box sx={{ ml: 2, mb: 2 }}>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.iot-analytics.com/" target="_blank" rel="noopener">IoT Analytics</Link> - Études de marché et tendances IoT
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.gartner.com/en/research/methodologies/gartner-hype-cycle" target="_blank" rel="noopener">Gartner Hype Cycle</Link> - Maturité technologies émergentes
            </Typography>
            <Typography variant="body2" paragraph>
              • McKinsey Global Institute. (2015). <em>The Internet of Things: Mapping the value beyond the hype</em>.
            </Typography>
          </Box>

          <Typography variant="h6" gutterBottom>
            Sécurité et Réglementation
          </Typography>
          <Box sx={{ ml: 2, mb: 2 }}>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.cnil.fr/fr/objets-connectes" target="_blank" rel="noopener">CNIL</Link> - Commission Nationale Informatique et Libertés (IoT et vie privée)
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.enisa.europa.eu/topics/iot-and-smart-infrastructures" target="_blank" rel="noopener">ENISA</Link> - European Network and Information Security Agency
            </Typography>
            <Typography variant="body2" paragraph>
              • <Link href="https://www.nist.gov/cybersecurity/iot" target="_blank" rel="noopener">NIST</Link> - National Institute of Standards and Technology (cybersécurité IoT)
            </Typography>
          </Box>

          <Typography variant="h6" gutterBottom>
            Références Académiques
          </Typography>
          <Box sx={{ ml: 2 }}>
            <Typography variant="body2" paragraph>
              • Mineraud, J., Mazhelis, O., Su, X., & Tarkoma, S. (2016). A gap analysis of Internet-of-Things platforms. <em>Computer Communications</em>, 89, 5-16.
            </Typography>
            <Typography variant="body2" paragraph>
              • Atzori, L., Iera, A., & Morabito, G. (2010). The internet of things: A survey. <em>Computer Networks</em>, 54(15), 2787-2805.
            </Typography>
            <Typography variant="body2" paragraph>
              • Whitmore, A., Agarwal, A., & Da Xu, L. (2015). The Internet of Things—A survey of topics and trends. <em>Information Systems Frontiers</em>, 17(2), 261-274.
            </Typography>
          </Box>

          <Alert severity="info" sx={{ mt: 3 }}>
            <Typography variant="body2">
              <strong>Conformité pédagogique :</strong> Ce contenu respecte le programme officiel SNT de Seconde 
              (Bulletin officiel spécial n°1 du 22 janvier 2019) en couvrant les aspects techniques, économiques 
              et sociétaux des objets connectés et de l'Internet des Objets.
            </Typography>
          </Alert>
        </CardContent>
      </Card>
    </Box>
  );
};

export default ObjetsConnectes;