# PMO – Perfect Mustard Oil

Website for **PMO Perfect Mustard Oil (Kacchi Ghani)** by Ekta Food Industries, Jaunpur.
A static site (plain HTML, CSS and JavaScript). It needs no build step.

## Folder structure

```
.
├── index.html              # the page
├── assets/
│   ├── css/style.css       # all styling
│   ├── js/main.js          # scroll animation and text fitting
│   └── images/
│       ├── hero-bottle.webp    # main banner (bottle, flowers, seeds)
│       ├── logo-seal.webp      # PMO seal (logo and browser tab icon)
│       └── footer-fields.webp  # decorative field band
├── .nojekyll               # tells GitHub Pages to serve files as they are
├── .gitignore
└── README.md
```

## Publish on GitHub Pages

1. Create a new repository on GitHub, for example `pmo-website`.
2. Upload all files in this folder, keeping the folder structure (or use `git push`).
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then **Save**.
5. After a minute your site is live at `https://<your-username>.github.io/pmo-website/`.

### Using your own domain
Buy a domain, then in **Settings → Pages → Custom domain** enter it and tick **Enforce HTTPS**.
Print the final address on the label, not the `github.io` one.

## Updating the content

- **Phone, email, address, FSSAI, GSTIN:** edit the red section near the end of `index.html`.
- **Bottle photo:** replace `assets/images/hero-bottle.webp` with your new photo, ideally the same shape (about 3072 × 906 px).
- **Colours and fonts:** edit the top of `assets/css/style.css`.
