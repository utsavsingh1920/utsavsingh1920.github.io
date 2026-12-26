# Utsav Singh — Flutter Developer Portfolio

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
```
The production website is generated in `dist/`.

## Publish to https://utsavsingh1920.github.io
1. Put the contents of this project folder in the root of your repository `utsavsingh1920.github.io`.
2. Commit and push to the `main` branch.
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **GitHub Actions** as the source.
5. Open the **Actions** tab and wait for **Deploy portfolio to GitHub Pages** to finish.
6. Your site will be available at `https://utsavsingh1920.github.io`.

The included workflow builds the Vite app and deploys the `dist` folder automatically on every push to `main`.

## Premium responsive update

The portfolio now uses one responsive hero layout:
- Desktop/laptop: introduction and actions on the left, the larger portrait composition on the right.
- Mobile: a compact circular portrait sits to the right of the two-line name; the large desktop portrait composition is hidden to keep the first screen compact.
- Existing project cards, video demos, resume download, navigation, sections and links are retained.

### Run locally

```bash
npm install
npm run dev
```

### Create a production build

```bash
npm run build
npm run preview
```

The GitHub Actions workflow in `.github/workflows/deploy.yml` builds the `dist` folder and deploys it to GitHub Pages when changes are pushed to `main`.
