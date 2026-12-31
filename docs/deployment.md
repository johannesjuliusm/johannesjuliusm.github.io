# Website Development & Deployment

## 1. Develop locally

Edit content and code in VS Code. Preview changes:

```bash
npm run dev
```

## 2. Verify changes

```bash
npm run build
npm test
```

## 3. Commit and push

```bash
git status
git add .
git commit -m "Describe changes"
git push
```

## 4. Verify deployment

- Open GitHub → Actions → Deploy to GitHub Pages.
- Confirm that Build and Deploy succeed.
- Visit the domain.

## Notes

- Pushing to `main` triggers automatic deployment.
- GitHub Pages must use GitHub Actions as its publishing source.
- Never commit `node_modules/` or `dist/`.
- No manual deployment is required.
