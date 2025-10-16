<div align="center">
  <img src="./assets/images/image1.jpg" alt="Ryde App Preview" width="800" />

# Ryde - Application Mobile de Transport

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Expo](https://img.shields.io/badge/Expo-~54.0.13-000000?logo=expo)](https://expo.dev/)
[![React Native](https://img.shields.io/badge/React_Native-0.81.4-61DAFB?logo=react)](https://reactnative.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-~5.9.2-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Clerk](https://img.shields.io/badge/Clerk-2.16.1-6C63FF?logo=clerk&logoColor=white)](https://clerk.com/)
[![Stripe](https://img.shields.io/badge/Stripe-0.50.3-635BFF?logo=stripe&logoColor=white)](https://stripe.com/)
[![React Native Maps](https://img.shields.io/badge/React_Native_Maps-1.20.1-4CAF50?logo=google-maps&logoColor=white)](https://github.com/react-native-maps/react-native-maps)
[![React Navigation](https://img.shields.io/badge/React_Navigation-7.4.0-FF6B6B?logo=react-navigation&logoColor=white)](https://reactnavigation.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.18-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Zustand](https://img.shields.io/badge/Zustand-5.0.8-FF6B6B?logo=zustand&logoColor=white)](https://zustand-demo.pmnd.rs/)
[![Neon](https://img.shields.io/badge/Neon-1.0.2-00D2B8?logo=neon&logoColor=white)](https://neon.tech/)

_Application mobile moderne de transport avec géolocalisation en temps réel et paiement sécurisé_
_Une solution complète pour connecter passagers et conducteurs avec une expérience utilisateur optimale_

</div>

## 🌟 Qu'est-ce que Ryde ?

Ryde est une application mobile innovante de transport qui révolutionne la façon dont les passagers trouvent et réservent des trajets avec des conducteurs locaux. Notre plateforme combine géolocalisation, suivi en temps réel et système de paiement sécurisé pour offrir une expérience de transport fluide et fiable.

### 🔍 Pourquoi choisir Ryde ?

- **Géolocalisation précise** : Suivi en temps réel avec Google Maps
- **Réservation simplifiée** : Interface intuitive pour réserver un trajet en quelques clics
- **Sécurité renforcée** : Vérification des conducteurs et paiements sécurisés
- **Suivi en temps réel** : Visualisez votre trajet et l'arrivée du conducteur
- **Paiements intégrés** : Stripe pour des transactions sécurisées et fluides

## 🚀 Fonctionnalités Principales

### 📱 Application Mobile

- **Authentification sécurisée** :
  - Inscription/Connexion avec Clerk
  - Vérification par email
  - Gestion des sessions utilisateur

- **Interface utilisateur moderne** :
  - Design responsive avec Tailwind CSS
  - Navigation intuitive avec React Navigation
  - États de chargement optimisés

- **Carte interactive** :
  - Affichage des conducteurs disponibles
  - Sélection de destination avec géocodage
  - Itinéraire en temps réel avec directions

### 🚗 Fonctionnalités Conducteurs

- **Gestion du profil** :
  - Inscription avec vérification
  - Gestion des informations personnelles
  - Statut en ligne/hors ligne

- **Réservations** :
  - Réception des demandes de course
  - Gestion des trajets actifs
  - Historique des courses

### 🛣️ Fonctionnalités Passagers

- **Recherche de trajets** :
  - Géolocalisation automatique
  - Sélection de destination
  - Estimation du prix en temps réel

- **Réservation** :
  - Sélection du conducteur
  - Suivi du trajet en temps réel
  - Paiement intégré via Stripe

### 💳 Système de Paiement

- **Intégration Stripe** :
  - Paiements sécurisés par carte
  - Gestion des remboursements
  - Historique des transactions

### 📍 Géolocalisation

- **Cartes Google Maps** :
  - Affichage haute précision
  - Calcul d'itinéraire optimisé
  - Mise à jour en temps réel

## 🛠️ Stack Technique

### Frontend Mobile

- **Framework** : React Native 0.81.4 avec Expo 54.0.13
- **Langage** : TypeScript 5.9.2
- **Navigation** : React Navigation 7.4.0 avec onglets et routage
- **Styling** :
  - NativeWind (Tailwind CSS pour React Native)
  - Composants personnalisés optimisés
- **Cartes** :
  - React Native Maps 1.20.1 avec Google Maps
  - Géolocalisation avec Expo Location
- **Paiements** : Stripe React Native SDK 0.50.3

### Authentification & Sécurité

- **Clerk** : Gestion complète de l'authentification
  - Authentification par email/mot de passe
  - Gestion des sessions sécurisées
  - Vérification par email

### Gestion d'État

- **Zustand** : State management léger et performant
  - Stores pour la localisation utilisateur
  - Gestion des conducteurs disponibles
  - État des réservations

### Backend & API

- **Runtime** : Node.js avec déploiement sur serveur externe
- **Base de données** : PostgreSQL avec Neon (hébergement serverless)
- **API** :
  - Gestion des utilisateurs
  - Gestion des conducteurs
  - Gestion des courses et paiements

### Outils de Développement

- **Build** : EAS (Expo Application Services)
  - Builds pour Android et iOS
  - Déploiement en production
- **Gestion de code** : Git avec branches organisées
- **Linting** : ESLint avec configuration Expo
- **Formatage** : Prettier avec plugin Tailwind

## 🚀 Mise en Route

### Prérequis

- Node.js 18+
- Expo CLI
- Compte Expo Developer
- Clé API Google Maps
- Clé API Stripe
- Base de données configurée

### Installation

1. **Cloner le dépôt**

   ```bash
   git clone https://github.com/KemogneAlex/Ryde.git
   cd Ryde
   ```

2. **Installer les dépendances**

   ```bash
   npm install
   ```

3. **Configuration de l'environnement**
   Créez un fichier `.env` à la racine du projet :

   ```env
   # API URLs
   EXPO_PUBLIC_API_URL=https://votre-backend-url.com

   # Clerk Authentication
   EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=votre_clé_clerk

   # Google Maps
   EXPO_PUBLIC_GOOGLE_API_KEY=votre_clé_google_maps

   # Stripe
   EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY=votre_clé_stripe

   # Géocodage
   EXPO_PUBLIC_GEOAPIFY_API_KEY=votre_clé_geoapify
   ```

4. **Lancer l'application en mode développement**

   ```bash
   npx expo start
   ```

5. **Télécharger l'APK (Version 1.0.0)**
   ```bash
   # Télécharger directement depuis GitHub Releases
   # Lien : https://github.com/KemogneAlex/Ryde-apk/releases/tag/v1.0.0
   ```

   **📱 Installation :**
   - Transférez le fichier APK sur votre appareil Android
   - Activez "Installation d'applications inconnues" dans les paramètres
   - Ouvrez le fichier APK pour lancer l'installation

### Build de Production

#### Android (EAS)

```bash
# Build pour production
eas build --platform android --profile production

# Soumettre à Google Play (si configuré)
eas submit --platform android
```

#### iOS (EAS)

```bash
# Build pour production
eas build --platform ios --profile production

# Soumettre à App Store (si configuré)
eas submit --platform ios
```

## 🏗️ Structure du Projet

```
drivly/
├── app/                    # Pages et navigation (Expo Router)
│   ├── (auth)/            # Pages d'authentification
│   ├── (root)/            # Pages principales
│   └── (api)/             # API routes (si utilisé)
├── components/            # Composants réutilisables
│   ├── CustomButton.tsx   # Boutons personnalisés
│   ├── InputField.tsx     # Champs de saisie
│   ├── Map.tsx           # Composant carte
│   └── OAuth.tsx         # Authentification sociale
├── lib/                  # Utilitaires et configurations
│   ├── fetch.ts          # Configuration des appels API
│   ├── map.ts            # Utilitaires de carte
│   └── auth.ts           # Configuration Clerk
├── store/                # Gestion d'état (Zustand)
│   ├── index.ts          # Configuration des stores
│   └── slices/           # Stores spécialisés
├── constants/            # Constantes de l'application
│   ├── icons.ts          # Icônes et images
│   └── colors.ts         # Palette de couleurs
├── types/                # Définitions TypeScript
│   └── type.ts           # Types de données
├── assets/               # Ressources statiques
│   └── images/           # Images de l'application
└── scripts/              # Scripts utilitaires
```

## 📜 Scripts Utiles

### 🚀 Initialisation du Projet

```bash
# Création d'un nouveau projet Expo
npx create-expo-app@latest ./

# Installation des dépendances principales
npx expo install nativewind react-native-reanimated react-native-safe-area-context

# Installation des dépendances de développement
npm install --save-dev tailwindcss prettier prettier-plugin-tailwindcss

# Installation pour le web
npx expo install react-native-web@latest
```

### 📦 Installation des Dépendances

```bash
# Interface utilisateur et animations
npm install react-native-swiper
npm install react-native-modal

# Authentification
npm install @clerk/clerk-expo

# Authentification locale
npm i expo-local-authentication

# Base de données
npm install @neondatabase/serverless

# Cartes et géolocalisation
npm i react-native-maps react-native-maps-directions

# Gestion d'état
npm i zustand

# Gestion des gestes
npm react-native-gesture-handler

# Bottom sheet
npm i @gorhom/bottom-sheet

# Paiements
npm i @stripe/stripe-react-native
```

### 🔧 Développement

```bash
# Démarrer en mode développement
npm start

# Lancer sur Android
npm run android

# Lancer sur iOS
npm run ios

# Lancer sur web
npm run web

# Linting du code
npm run lint

# Reset du projet (cache, etc.)
npm run reset-project

# Démarrer avec cache nettoyé
npx expo start -c
```

### 🎨 Configuration Tailwind

```bash
# Initialisation de Tailwind CSS
npx tailwindcss init

# Installation des dépendances de développement
npm install --save-dev eslint @react-native-community/eslint-config
npm install --save-dev eslint-config-expo eslint-plugin-prettier eslint-config-prettier eslint-plugin-import prettier
```

### 📱 Build EAS

```bash
# Build de développement
eas build --platform android --profile development

# Build de production Android
eas build --platform android --profile production

# Build de production iOS
eas build --platform ios --profile production

# Build pour les deux plateformes
eas build --platform all --profile production
```

### 🤖 Build APK Android (Manuel)

```bash
# Générer l'APK
java -jar C:\Users\kemog\Downloads\bundletool-all-1.18.2.jar build-apks --bundle="C:\Users\kemog\Downloads\application-a1cf816f-3687-456e-a7d0-f32be24569aa.aab" --output="C:\Users\kemog\Downloads\Drivly.apks" --mode=universal --ks="C:\Users\kemog\Desktop\projet\drivly\@kems237__ryde.jks" --ks-pass=pass:ta-clé --ks-key-alias=ta-clé --key-pass=pass:ta-clé

# Installer l'APK
java -jar C:\Users\kemog\Downloads\bundletool-all-1.18.2.jar install-apks --apks="C:\Users\kemog\Downloads\Drivly.apks"
```

### 🛠️ Gestion du Projet

```bash
# Mise à jour des dépendances
npx expo install --fix

# Vérification des mises à jour EAS
eas update

# Soumettre à Google Play (si configuré)
eas submit --platform android

# Soumettre à App Store (si configuré)
eas submit --platform ios
```

### 🔍 Debugging

```bash
# Logs de débogage avec React Native Debugger
npm install -g react-native-debugger

# Inspection des éléments avec Flipper
npm install -g flipper
```

## 🔗 Liens Utiles

### Développement Mobile

- [Expo Documentation](https://docs.expo.dev/) - Guide complet Expo
- [React Native](https://reactnative.dev/) - Framework mobile
- [React Navigation](https://reactnavigation.org/) - Navigation
- [React Native Maps](https://github.com/react-native-maps/react-native-maps) - Cartes Google Maps

### Authentification & Sécurité

- [Clerk Documentation](https://docs.clerk.com/) - Authentification
- [Expo Secure Store](https://docs.expo.dev/versions/latest/sdk/securestore/) - Stockage sécurisé

### Paiements

- [Stripe React Native](https://stripe.com/docs/development) - Intégration mobile
- [Expo Payments](https://docs.expo.dev/versions/latest/sdk/payments/) - Paiements in-app

### Géolocalisation & Cartes

- [Google Maps Platform](https://developers.google.com/maps) - API Google Maps
- [React Native Maps Directions](https://github.com/bramus/react-native-maps-directions) - Itinéraires

### État & Stockage

- [Zustand Documentation](https://zustand-demo.pmnd.rs/) - State management
- [AsyncStorage](https://react-native-async-storage.github.io/async-storage/) - Stockage local

### Build & Déploiement

- [EAS Documentation](https://docs.expo.dev/build/eas-build/) - Build EAS
- [Expo Application Services](https://expo.dev/eas) - Services Expo

## 📋 Fonctionnalités Implémentées

### ✅ Authentification

- [x] Inscription/Connexion avec Clerk
- [x] Vérification par email
- [x] Gestion des sessions
- [x] Authentification sociale (OAuth)

### ✅ Géolocalisation

- [x] Obtention de la position utilisateur
- [x] Géocodage adresse ↔ coordonnées
- [x] Affichage carte interactive
- [x] Markers conducteurs
- [x] Itinéraire en temps réel

### ✅ Interface Utilisateur

- [x] Design moderne avec Tailwind
- [x] Navigation par onglets
- [x] États de chargement
- [x] Gestion des erreurs

### ✅ Paiements

- [x] Intégration Stripe
- [x] Paiements sécurisés
- [x] Historique transactions

### ✅ Gestion des Données

- [x] API externe pour conducteurs
- [x] Gestion des réservations
- [x] Synchronisation temps réel

## 🚧 Fonctionnalités en Développement

### 🔄 Améliorations Prévues

- [ ] Notifications push
- [ ] Chat entre passagers/conducteurs
- [ ] Système de notation
- [ ] Géolocalisation en arrière-plan
- [ ] Support iOS complet

## 📄 Licence

Ce projet est sous licence MIT.

## 📞 Support

Pour toute question ou assistance, veuillez contacter [kemognemalone@gmail.com](mailto:kemognemalone@gmail.com).

---

<div align="center">
  <p>Développé avec ❤️ par Kemogne Alex</p>
  <p>© 2025 Ryde - Tous droits réservés</p>
</div>
