# Your personal links site

A small, responsive, no-build website template for your personal links page. It uses plain HTML, CSS, and JavaScript—no framework, install step, or build command required.

## Make it yours

1. Edit `index.html` to change your name, short bio, email address, link titles, descriptions, and destinations.
2. Replace the example URLs (`example.com`, `yourusername`) with your own links. Remove any cards you don't need, or duplicate a `<a class="link-card">…</a>` block to add one.
3. Change the colors, spacing, and typography in `styles.css` to match your style. The page works without Google Fonts too; if you want it fully self-hosted, remove the `@import` line and use the system font stack.
4. Adjust `script.js` if you want to remove the theme toggle or change its behavior.

## Publish with GitHub Pages

1. Push your changes to the repository's `main` branch.
2. In GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. Wait for the Pages deployment to finish. GitHub will show the published URL in the Pages settings.

## Connect your domain

1. In **Settings → Pages**, enter your domain in **Custom domain** and save. Use the exact hostname you want (for example, `www.example.com` or `example.com`).
2. At your domain registrar, add the DNS records GitHub Pages recommends for that hostname. The required records differ for an apex domain (`example.com`) and a subdomain (`www.example.com`); follow GitHub's current Pages documentation and your registrar's instructions.
3. Once DNS has propagated, return to **Settings → Pages** and enable **Enforce HTTPS** when the option becomes available.

DNS can take some time to update. Do not add a `CNAME` file with a placeholder domain; GitHub Pages creates/maintains it when you set your custom domain in the Pages settings.
