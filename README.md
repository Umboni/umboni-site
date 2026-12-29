# umboni.net

The Umboni website: one static page, no build step. Upload this whole folder as it is.

## Before you publish
- Contact details on the page: info@umboni.net and +265 99 439 0432. Change them in `index.html` if they ever change.

## Option A: GitHub Pages (free)
1. Create a free account at github.com, then a new **public** repository named `umboni-site`.
2. On the repository page choose **Add file > Upload files**, drag in everything in this folder
   (index.html, CNAME, README.md and the assets folder), and select **Commit changes**.
3. Go to **Settings > Pages**. Under *Build and deployment*, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
4. In the same page, **Custom domain** should already show `umboni.net` (from the CNAME file). Tick **Enforce HTTPS** once it becomes available (can take up to an hour).
5. At your domain's DNS settings, add these records. Do **not** touch the MX, SPF or DKIM records Zoho uses for email.
   - Type A, name `@`, value `185.199.108.153`
   - Type A, name `@`, value `185.199.109.153`
   - Type A, name `@`, value `185.199.110.153`
   - Type A, name `@`, value `185.199.111.153`
   - Type CNAME, name `www`, value `<your-github-username>.github.io`

## Option B: Cloudflare Pages (free)
1. Create a free account at cloudflare.com, then **Workers & Pages > Create > Pages > Upload assets**.
2. Name the project `umboni`, drag in this folder, and deploy. You get a `umboni.pages.dev` address straight away.
3. Under **Custom domains**, add `umboni.net` and `www.umboni.net` and follow the DNS records it shows.
   Again, leave Zoho's MX, SPF and DKIM records as they are.

DNS changes can take a few minutes to a few hours to reach everyone.

## Credits
- Typeface: Schibsted Grotesk, SIL Open Font License (assets/fonts/OFL.txt).
- Photos: Pexels (free for commercial use).
