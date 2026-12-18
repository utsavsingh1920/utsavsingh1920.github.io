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
