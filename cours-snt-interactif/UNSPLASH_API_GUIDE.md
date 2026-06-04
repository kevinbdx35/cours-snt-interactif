# 🎨 Guide d'intégration API Unsplash

## 🎯 Configuration de l'API Unsplash officielle

L'application SNT peut maintenant utiliser l'**API officielle d'Unsplash** pour afficher de vraies photos de qualité professionnelle au lieu des images de fallback.

---

## 🔑 Étape 1 : Obtenir une clé API gratuite

### 1. Créer un compte développeur

1. Allez sur [https://unsplash.com/developers](https://unsplash.com/developers)
2. Cliquez sur **"Join as a developer"**
3. Créez votre compte ou connectez-vous

### 2. Créer une application

1. Dans le dashboard, cliquez sur **"New Application"**
2. Acceptez les conditions d'utilisation
3. Remplissez le formulaire :
   - **Application name**: `SNT Interactive`
   - **Description**: `Application éducative interactive pour l'enseignement SNT`
   - **Website**: `http://localhost:5173` (ou votre domaine)
4. Cliquez sur **"Create application"**

### 3. Récupérer la clé API

1. Dans votre application, copiez l'**Access Key** (commence par `_` ou des lettres)
2. ⚠️ **Important** : Ne partagez jamais cette clé publiquement !

---

## ⚙️ Étape 2 : Configuration dans l'application

### 1. Créer le fichier de configuration

```bash
# Dans le dossier cours-snt-interactif/
cp .env.example .env
```

### 2. Ajouter votre clé API

Modifiez le fichier `.env` :

```env
# Configuration Unsplash API
VITE_UNSPLASH_ACCESS_KEY=votre_cle_api_ici
```

**Exemple :**
```env
VITE_UNSPLASH_ACCESS_KEY=xj9aHGFDsa_123abcDEF456ghiJKL789mnoPQR
```

### 3. Redémarrer l'application

```bash
npm run dev
```

---

## 🎨 Étape 3 : Utilisation dans les composants

### Mode par défaut (images de fallback)
```tsx
<UnsplashImage
  theme="technology"
  width={500}
  height={300}
  useApi={false}  // Utilise les images par défaut
/>
```

### Mode API (vraies photos Unsplash)
```tsx
<UnsplashImage
  theme="technology"
  width={500}
  height={300}
  useApi={true}   // Utilise l'API Unsplash
  showAttribution={true}  // Affiche l'attribution du photographe
  showRefresh={true}      // Bouton pour changer d'image
/>
```

---

## 📊 Quota et limites

### Compte Demo (gratuit)
- ✅ **50 requêtes/heure**
- ✅ Parfait pour développement et tests
- ✅ Attribution obligatoire

### Compte Production
- ✅ **5000 requêtes/heure**
- ✅ Pour sites en production
- ✅ Statistiques détaillées

---

## 🎯 Fonctionnalités ajoutées

### ✅ API officielle intégrée
- Recherche par mots-clés
- Images aléatoires thématiques
- Gestion automatique des erreurs
- Fallback gracieux si API indisponible

### ✅ Attribution respectueuse
- Liens vers le photographe
- Liens vers Unsplash
- UTM tracking pour Unsplash
- Respect des guidelines officielles

### ✅ Performance optimisée
- Lazy loading intelligent
- Cache des images
- Gestion d'erreurs robuste
- Interface responsive

---

## 🧪 Page de test

La page d'accueil contient maintenant une **section de démonstration** qui montre :

1. **Images par défaut** (toujours fonctionnelles)
2. **Images API** (si clé configurée)
3. **Comparaison côte à côte**
4. **Instructions de configuration**

---

## 🛠️ Dépannage

### ❌ "Clé API non configurée"
- Vérifiez que le fichier `.env` existe
- Vérifiez que la variable commence par `VITE_`
- Redémarrez l'application après modification

### ❌ "API Unsplash error: 401"
- Clé API invalide ou expirée
- Vérifiez la clé dans le dashboard Unsplash
- Régénérez la clé si nécessaire

### ❌ "API Unsplash error: 403"
- Quota dépassé (50 req/h)
- Attendez 1 heure ou passez en production
- L'application utilisera les images de fallback

---

## 🎉 Résultat

Avec l'API configurée, l'application SNT affiche maintenant :

- 📸 **Vraies photos professionnelles** thématiques
- 👨‍🎨 **Attribution des photographes** avec liens
- 🔄 **Images nouvelles** à chaque refresh
- 📱 **Responsive** et optimisé
- ⚡ **Fallback automatique** si problème API

---

## 🚀 Pour la production

1. **Domaine personnalisé** dans les paramètres Unsplash
2. **Passage au plan production** si besoin (5000 req/h)
3. **Variables d'environnement** sécurisées sur le serveur
4. **Monitoring** des quotas d'utilisation

L'application reste **entièrement fonctionnelle** même sans clé API grâce au système de fallback intelligent ! 🎨✨