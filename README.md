# Air Tyrrhenia — Site Vitrine Officiel v1.0

**Compagnie Aérienne Virtuelle · IVAO · Hub LFKF Figari Sud Corse**

## Fichiers

| Fichier | Description |
|---|---|
| `index.html` | Page d'accueil — ouvrir en premier |
| `destinations.html` | 9 destinations méditerranéennes |
| `compagnie.html` | Présentation + **formulaire d'inscription** |
| `organigramme.html` | Staff et organigramme |
| `pilotes.html` | Roster des pilotes |
| `reglement.html` | Règlement intérieur |
| `gdpr.html` | Politique GDPR |
| `style.css` | Design system complet |
| `main.js` | Interactions & animations |
| `logo.png` | Logo officiel Air Tyrrhenia |

## Déploiement GitHub Pages (3 étapes)

1. Créer un dépôt GitHub (ex: `air-tyrrhenia`)
2. Uploader les **10 fichiers** (tous ensemble dans le même dossier)
3. Settings → Pages → Branch: `main` → Save

URL : `https://[username].github.io/air-tyrrhenia/`

## Ajouter des pilotes

Dans `pilotes.html`, modifier le tableau :
```javascript
const pilots = [
  { name: "Jean DUPONT", vid: "123456", grade: "Pilote", status: "Actif" },
];
```

## Remplir le staff

Dans `organigramme.html`, remplacer les `[ À pourvoir ]` par les vrais noms.

---
*Air Tyrrhenia — Simulation aérienne · IVAO · LFKF*
