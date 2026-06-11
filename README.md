# MK-Services Website

Site web statique pour MK-Services - Études d'ingénierie civile & hydraulique.

## 📁 Structure du projet

```
mk-services-website/
├── index.html
├── about.html
├── services.html
├── contact.html
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── img/
│   └── js/
│       ├── i18n.js      # Gestion des langues
│       ├── contact.js   # Envoi du formulaire
│       └── form.js      # (facultatif) Fonctions auxiliaires
├── lang/
│   ├── fr.json
│   ├── en.json
│   └── ar.json
└── README.md
```

## 🚀 Déploiement sur GitHub Pages

1. **Créer un dépôt GitHub**
   - Allez sur [github.com/new](https://github.com/new)
   - Nom du dépôt : `mkservices-website`
   - Choisissez "Public" et cochez "Add a README file"
   - Cliquez sur "Create repository"

2. **Activer GitHub Pages**
   - Dans votre dépôt → Settings → Pages
   - Source : Deploy from a branch → `main` branch → `/ (root)`
   - Cliquez sur "Save"
   - Votre site sera disponible à : `https://<votre-nom>.github.io/mkservices-website/`

3. **Pousser les fichiers locaux**
   ```bash
   git init
   git remote add origin https://github.com/<votre-nom>/mkservices-website.git
   git add .
   git commit -m "Déploiement initial du site MK-Services"
   git push -u origin main
   ```

## 📧 Formulaire de contact

Le formulaire utilise **Formspree** pour l'envoi d'emails.

1. Créez un compte gratuit sur [formspree.io](https://formspree.io/)
2. Créez un nouveau formulaire avec l'email de destination : `mostafakarimsoussi1965@gmail.com`
3. Copiez l'ID du formulaire (ex: `mvojyopy`)
4. Remplacez l'attribut `action` dans `contact.html` :
   ```html
   <form id="contact-form" action="https://formspree.io/f/VOTRE_ID_FORMULAIRE" method="POST">
   ```
   (Dans ce dépôt, l'ID est déjà `mvojyopy`)

## 🌐 Support multilingue

Le site supporte trois langues :
- Français (`fr`) - par défaut
- Anglais (`en`)
- Arabe (`ar`)

Les traductions sont stockées dans les fichiers JSON du dossier `lang/`.
Le sélecteur de langue en haut à droite permet de basculer entre les langues.

## 🎨 Personnalisation

- **Couleurs** : Modifiez `assets/css/style.css` pour changer la palette
- **Contenu** : Éditez les fichiers HTML pour ajouter/modifier des sections
- **Images** : Placez vos photos dans le dossier `assets/img/`

## 📱 Responsivité

Le site utilise un design simple qui s'adapte aux écrans mobiles. Pour améliorer la responsivité, vous pouvez ajouter des media queries dans `style.css`.

---

*Site généré avec l'aide de Claude Code*