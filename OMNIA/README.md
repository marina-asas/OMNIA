# OMNIA

All your tools, one workspace.

## Run locally
Because this project uses JavaScript modules, do not open `index.html` directly with `file://`.
Use VS Code Live Server, or run a local static server:

```bash
python -m http.server 8000
```

Then open http://localhost:8000

## Publish with GitHub Pages
1. Create a GitHub repository named `omnia`.
2. Upload the contents of this folder to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then Save.
6. Wait for the deployment and open the URL shown by GitHub Pages.

## Notes
- Preferences, favorites and recent tools are stored in this browser's localStorage.
- This starter does not include user accounts or cloud synchronization.
- Never store passwords or sensitive personal information in localStorage.
- QR generation and stopwatch are placeholders for a later iteration.
