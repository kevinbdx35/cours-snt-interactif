# SNT Interactif - Cours de Sciences Numériques et Technologie

Application web interactive pour l'enseignement des Sciences Numériques et Technologie (SNT) au lycée, conforme au programme officiel français.

## 🎯 Objectifs pédagogiques

Cette application couvre les 7 thématiques du programme SNT :
1. **Internet** - Architecture et protocoles réseau
2. **Web** - Technologies web et HTTP 
3. **Réseaux sociaux** - Fonctionnement et enjeux sociétaux
4. **Géolocalisation** - GPS et technologies de positionnement
5. **Objets connectés** - Internet des objets (IoT)
6. **Cartographie numérique** - SIG et représentations cartographiques
7. **Photo numérique** - Capteurs, formats et traitement d'image

## ✨ Fonctionnalités

- **Cours théoriques** illustrés avec des schémas interactifs
- **Quiz en temps réel** avec corrections détaillées
- **Activités pratiques** et simulations
- **Interface responsive** (desktop, tablette, mobile)
- **Navigation intuitive** avec sidebar et breadcrumbs
- **Accessibilité** respectant les standards WCAG
- **Code commenté** pour faciliter la maintenance par les enseignants

## 🛠 Technologies utilisées

- **React 18** avec TypeScript - Framework frontend moderne
- **Vite** - Build tool rapide et optimisé
- **Material UI (MUI)** - Composants UI professionnels
- **React Router** - Navigation côté client
- **Emotion** - Système de styles CSS-in-JS

## 🚀 Installation et lancement

### Prérequis
- Node.js version 16 ou supérieure
- npm ou yarn

### Installation

```bash
# Cloner le projet (si depuis un dépôt Git)
git clone <url-du-depot>
cd cours-snt-interactif

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
```

L'application sera accessible à l'adresse : `http://localhost:5173`

### Scripts disponibles

```bash
# Développement
npm run dev          # Lance le serveur de développement

# Production
npm run build        # Build de production
npm run preview      # Preview du build de production

# Qualité de code
npm run lint         # Analyse du code avec ESLint
npm run typecheck    # Vérification des types TypeScript
```

## 📁 Structure du projet

```
src/
├── components/          # Composants réutilisables
│   ├── Layout.tsx      # Structure générale (header, sidebar)
│   ├── Quiz.tsx        # Composant de quiz interactif
│   └── InteractiveSchema.tsx # Schémas SVG cliquables
├── pages/              # Pages de l'application
│   ├── Home.tsx        # Page d'accueil
│   ├── Internet.tsx    # Chapitre Internet
│   ├── Web.tsx         # Chapitre Web
│   └── ...             # Autres chapitres SNT
├── theme/              # Configuration Material UI
│   └── theme.ts        # Thème personnalisé
├── App.tsx             # Composant principal
└── main.tsx            # Point d'entrée de l'application
```

## 🎨 Personnalisation du thème

Le thème est défini dans `src/theme/theme.ts` et peut être facilement personnalisé :

```typescript
export const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',  // Bleu principal
    },
    secondary: {
      main: '#4caf50', // Vert secondaire
    },
  },
  // ... autres personnalisations
});
```

## 📚 Guide d'utilisation pour les enseignants

### Navigation
- **Sidebar gauche** : Menu principal avec les 7 chapitres
- **Responsive** : Menu burger sur mobile/tablette
- **Breadcrumbs** : Fil d'Ariane pour se repérer

### Contenus pédagogiques
- **Sections théoriques** : Explications conformes au programme
- **Schémas interactifs** : Cliquez sur les éléments pour plus d'infos
- **Quiz autocorrigés** : Feedback immédiat avec explications
- **Exemples pratiques** : Simulations et activités

### Accessibilité
- **Navigation au clavier** complète
- **Contraste** suffisant pour les malvoyants
- **Textes alternatifs** sur tous les éléments visuels
- **Tailles de police** adaptables

## 🔧 Développement

### Architecture technique
- **Composants fonctionnels** avec hooks React
- **TypeScript** pour la sécurité des types
- **State local** avec useState/useEffect
- **Props typées** pour tous les composants
- **CSS-in-JS** avec emotion et Material UI

### Ajout d'un nouveau chapitre

1. Créer le fichier dans `src/pages/NouveauChapitre.tsx`
2. Ajouter la route dans `src/App.tsx`
3. Mettre à jour le menu dans `src/components/Layout.tsx`

### Structure type d'une page :

```typescript
import React from 'react';
import { Typography, Card, CardContent, Box, Alert } from '@mui/material';
import Quiz from '../components/Quiz';
import InteractiveSchema from '../components/InteractiveSchema';

const NouveauChapitre: React.FC = () => {
  const quizQuestions = [
    {
      id: 1,
      question: "Question...",
      options: ["A", "B", "C", "D"],
      correctAnswer: 0,
      explanation: "Explication..."
    }
  ];

  return (
    <Box>
      {/* En-tête */}
      {/* Sections de contenu */}
      {/* Quiz */}
      {/* Résumé */}
    </Box>
  );
};

export default NouveauChapitre;
```

## 📝 Conformité au programme

L'application respecte scrupuleusement le programme officiel SNT :
- **Contenus scientifiques** validés
- **Progression pédagogique** adaptée
- **Évaluations** alignées sur les attendus
- **Interdisciplinarité** avec les mathématiques et la physique

## 🤝 Contribution

Pour contribuer au projet :
1. Fork du dépôt
2. Création d'une branche feature
3. Développement avec tests
4. Pull request avec description détaillée

## 📄 Licence

Ce projet est sous licence MIT - voir le fichier LICENSE pour plus de détails.

## 🆘 Support

Pour toute question ou problème :
- Consulter la documentation des composants MUI
- Vérifier les issues GitHub existantes
- Créer une nouvelle issue si nécessaire

---

**Développé pour l'Éducation Nationale française** 🇫🇷  
*Conforme au programme SNT de seconde*