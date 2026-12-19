# Sangram Kailas Satpute: Portfolio (Midnight Aurora)

React + Vite + Tailwind CSS, with Framer Motion, GSAP and a lightweight Three.js hero. Ready for Vercel.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build into dist/
npm run preview    # test the production build
```
Needs Node.js 18 or newer.
If npm shows `EALLOWSCRIPTS`, run `npm config delete allow-scripts` and try again.

## Edit your content
Everything is in `src/data/content.js`.
1. **LinkedIn:** paste your profile URL into `SITE.linkedin`. LinkedIn buttons stay hidden until you do.
2. **Project links:** put each real GitHub repo URL in `repo`. Add `demo` only for a project that is really deployed. A Live Demo button appears only when `demo` is set.
3. **Resume:** replace `public/Sangram_Satpute_Resume.pdf` with your own PDF (keep the file name).
4. **Phone number:** deliberately not shown on the site, to avoid spam. Add it to `content.js` and `Contact.jsx` only if you want it public.
5. **Photo:** replace `public/images/sangram.jpg` and `sangram.webp`.

## Contact form
Without setup, the form validates and opens your email app with the message filled in.
To send directly, create a free form at formspree.io, then copy `.env.example` to `.env` and set `VITE_FORM_ENDPOINT`. On Vercel, add the same variable under Project Settings, Environment Variables.

## SEO: set your real domain
After you know your URL (for example `https://sangram-satpute.vercel.app`), replace `https://your-domain.vercel.app` with it in:
`index.html` (canonical, Open Graph, Twitter, JSON-LD), `public/robots.txt`, `public/sitemap.xml`.
Mac/Linux: `grep -rl "your-domain.vercel.app" index.html public | xargs sed -i 's#https://your-domain.vercel.app#https://YOUR-URL#g'`
Then submit the sitemap in Google Search Console.

## Upload to GitHub
```bash
git init
git add .
git commit -m "Add portfolio"
git branch -M main
git remote add origin https://github.com/Sangram-Satpute/portfolio.git
git push -u origin main
```
Create the empty `portfolio` repository on github.com first (no README).

## Deploy on Vercel
1. Sign in at vercel.com with GitHub.
2. Add New, Project, import the `portfolio` repository.
3. Framework preset: Vite (auto-detected). Build command `npm run build`, output `dist`.
4. Click Deploy. Every `git push` redeploys automatically.

## Custom domain
1. Buy a domain from any registrar.
2. Vercel project, Settings, Domains, Add your domain.
3. At your registrar add the DNS records Vercel shows (an A record for the root domain, a CNAME for `www`).
4. Wait for DNS to update, then update the SEO URLs above and redeploy.

## Structure
```
src/data/content.js     all text, links, projects
src/components/         Hero, HeroScene (3D, lazy-loaded), AboutSkills, Projects, Journey, Contact...
public/                 resume, images, robots.txt, sitemap.xml, og-image.png
vercel.json             caching and security headers
```
Animations respect `prefers-reduced-motion`. The 3D scene loads lazily and pauses when scrolled out of view.
