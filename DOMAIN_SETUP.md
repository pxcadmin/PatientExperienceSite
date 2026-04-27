# Domain Setup — patientexperienceconsulting.com

This guide walks you through pointing the **patientexperienceconsulting.com** custom domain at the deployed PXC site on Replit. It also covers the optional `www.` redirect and the post-deploy verification steps you should run before announcing the launch.

> **Who this is for:** the team member who owns the domain registrar (likely the same person who pays for it) plus whoever is doing the Replit deployment.

---

## 1 — Prerequisites

Before you start, confirm:

1. The Replit project has been **published** at least once via the Publish button using the **Autoscale** deployment type. After publishing, the app is live at a default `*.replit.app` URL — copy that URL, you'll need it for verification.
2. The deployment **build & run commands** are set to:
   - Build: `npm run build`
   - Run: `npm run start`
   - **Internal port: `5000`** (Express + Vite middleware listen on 5000; Replit forwards public 80/443 to this port — do not change it).
3. You have access to the **DNS settings** for `patientexperienceconsulting.com` at whichever registrar holds it (GoDaddy, Cloudflare, Namecheap, etc.).
4. You have the email and login for the Replit account that owns the deployment.

> **Why Autoscale?** This site is a marketing-only Express + Vite app with no long-running websockets or background workers, so Autoscale is the cheapest and fastest deployment type and scales to zero between visitors. Reserved VM is unnecessary.

---

## 2 — Add the custom domain in Replit

1. Open the published Replit project.
2. Click the **Deployments** tab on the right side panel.
3. In the deployment view, click **Settings → Custom Domain**.
4. Click **Link a domain** and enter `patientexperienceconsulting.com` (the apex / root domain — no `www.` here).
5. Replit will show you **two DNS records** that must be added at your registrar:
   - An **A record** for `@` pointing at a Replit-provided IP (typically something like `34.xxx.xxx.xxx`)
   - A **TXT record** for `@` (or for `_replit-verify`) used to prove ownership

Keep this Replit screen open — you will copy values from it in the next step.

---

## 3 — Add the apex DNS records at your registrar

Log in to the registrar that holds `patientexperienceconsulting.com`. The exact UI varies, but the steps are the same everywhere:

1. Find the **DNS** or **DNS Records** management screen for the domain.
2. **Delete** any existing A, AAAA, or CNAME records on `@` that would conflict (e.g. a parking page from the registrar).
3. Add the **A record** Replit gave you:
   - Type: `A`
   - Name / Host: `@` (some registrars want it blank or write `patientexperienceconsulting.com`)
   - Value: the IP from the Replit settings page
   - TTL: `3600` (or "Automatic")
4. Add the **TXT record** Replit gave you:
   - Type: `TXT`
   - Name / Host: `@` (or whatever Replit specifies — sometimes `_replit-verify`)
   - Value: the verification string from Replit (paste exactly, no quotes)
   - TTL: `3600`
5. **Save** the changes.

### 3a — Registrar-specific walkthroughs

Pick the registrar that holds your domain.

#### GoDaddy

1. Sign in at `https://dcc.godaddy.com/` and open **My Products → Domains**.
2. Click **DNS** next to `patientexperienceconsulting.com`.
3. Under **DNS Records** click **Add New Record**.
4. Add the A record:
   - Type: `A`
   - Name: `@`
   - Value: the IP from Replit
   - TTL: `1 Hour`
5. Add the TXT record:
   - Type: `TXT`
   - Name: `@` (or whatever Replit specified)
   - Value: the verification string (no surrounding quotes)
   - TTL: `1 Hour`
6. Delete any **Parked** A record GoDaddy created automatically — it will conflict.
7. Click **Save** at the top of the page.

#### Namecheap

1. Sign in at `https://ap.www.namecheap.com/` and open **Domain List → Manage** next to `patientexperienceconsulting.com`.
2. Open the **Advanced DNS** tab.
3. Click **Add New Record**.
4. Add the A record:
   - Type: `A Record`
   - Host: `@`
   - Value: the IP from Replit
   - TTL: `Automatic`
5. Add the TXT record:
   - Type: `TXT Record`
   - Host: `@` (or as Replit specifies)
   - Value: the verification string
   - TTL: `Automatic`
6. Delete the default **URL Redirect** and **CNAME** entries on `@` and `www` if Namecheap created them.
7. Click the green check next to each new row to save.

#### Cloudflare

1. Sign in at `https://dash.cloudflare.com/` and open the zone for `patientexperienceconsulting.com`.
2. Open **DNS → Records**.
3. Click **Add record** and add the A record:
   - Type: `A`
   - Name: `@`
   - IPv4 address: the IP from Replit
   - **Proxy status: DNS only (grey cloud)** — important: do NOT enable the orange proxy cloud, because Replit's certificate provisioning needs direct DNS resolution.
   - TTL: `Auto`
4. Click **Add record** again and add the TXT record:
   - Type: `TXT`
   - Name: `@` (or the value Replit specified)
   - Content: the verification string
   - TTL: `Auto`
5. After Replit confirms the certificate is live, you may switch the A record's proxy back to **Proxied (orange cloud)** if you want Cloudflare's CDN/firewall in front. Set SSL/TLS mode to **Full (Strict)** if you do.

---

## 4 — Add the `www` redirect

You want both `patientexperienceconsulting.com` *and* `www.patientexperienceconsulting.com` to land on the same site. There are two equally valid ways to do this:

### Option A — recommended: `www` is a CNAME to the apex

1. At your registrar, add another record:
   - Type: `CNAME`
   - Name / Host: `www`
   - Value: `patientexperienceconsulting.com`
   - TTL: `3600`
2. In the Replit Custom Domain settings, also link `www.patientexperienceconsulting.com` so the certificate covers both names.

### Option B — registrar-side redirect

If your registrar supports a "Domain Forwarding" feature, you can have the registrar permanently (`301`) redirect `www.patientexperienceconsulting.com → https://patientexperienceconsulting.com/`. Keep the redirect type set to **301 Permanent** so search engines collapse the duplicate.

Either option is fine. Option A is preferred because it keeps SSL handling inside Replit.

---

## 5 — Wait for propagation

DNS propagation typically takes **5–30 minutes**, but can take up to 24 hours.

While you wait, you can spot-check propagation with one of these:

- `dig patientexperienceconsulting.com +short` (terminal)
- Visit `https://dnschecker.org/#A/patientexperienceconsulting.com` (browser)

When the A record returns the Replit IP from a majority of the global locations, you're done propagating.

---

## 6 — SSL / HTTPS

Replit automatically provisions a free **Let's Encrypt SSL certificate** as soon as the DNS records resolve correctly. This takes a few additional minutes after propagation. Look in the Replit Custom Domain settings for a green check mark next to your domain — when it's green, HTTPS is live.

You should **not** have to upload any certificate yourself.

---

## 7 — Post-launch verification checklist

Once HTTPS is live, run through this checklist in a private/incognito window:

- [ ] `https://patientexperienceconsulting.com/` loads the home page
- [ ] `https://www.patientexperienceconsulting.com/` redirects (or also loads) the home page
- [ ] Padlock shows in the address bar (valid SSL)
- [ ] `https://patientexperienceconsulting.com/sitemap.xml` returns the sitemap XML
- [ ] `https://patientexperienceconsulting.com/robots.txt` returns the robots file
- [ ] `https://patientexperienceconsulting.com/non-existent-page` shows the branded 404 page
- [ ] Header logo, sticky CTA, and footer links all work
- [ ] The booking form on `/contact` submits without errors
- [ ] `view-source:https://patientexperienceconsulting.com/` contains the Organization, ProfessionalService, and WebSite JSON-LD blocks (search the source for `"@type": "Organization"`)

---

## 8 — Submit to search engines

Once verification is complete, submit the new domain to Google and Bing so indexing can begin:

1. **Google Search Console** — `https://search.google.com/search-console`
   - Add `https://patientexperienceconsulting.com/` as a property (Domain property is preferred)
   - Verify via the DNS TXT method (Google will give you a TXT record to add — same registrar workflow as step 3)
   - Once verified, go to **Sitemaps** and submit `sitemap.xml`
2. **Bing Webmaster Tools** — `https://www.bing.com/webmasters`
   - Repeat the property + sitemap submission

Search engines typically begin crawling within 24–72 hours of submission.

---

## 9 — Things to watch for in the first week

- **Google Search Console → Coverage** report: should show pages indexed climbing day over day
- **Google Search Console → Enhancements**: confirm `BreadcrumbList`, `Organization`, `LocalBusiness`, `FAQPage`, and `Person` rich results appear without errors
- Watch for any 404 reports in the Coverage report — those usually mean an inbound link is using an old URL

---

## 10 — Rolling back

If something looks wrong after going live and you need to point the domain elsewhere temporarily, simply change the A record at the registrar back to whatever it was before (or to a different host). Replit will surface a warning in the Custom Domain settings panel that the domain is no longer pointing at it; the deployment itself is unaffected.

---

## Quick reference

| Item | Value |
| ---- | ----- |
| Apex domain | `patientexperienceconsulting.com` |
| WWW domain | `www.patientexperienceconsulting.com` |
| Sitemap URL | `https://patientexperienceconsulting.com/sitemap.xml` |
| Robots URL | `https://patientexperienceconsulting.com/robots.txt` |
| Phone (in JSON-LD) | `+1-941-239-2309` |
| Email (in JSON-LD) | `impact@patientexperienceconsulting.com` |
| Geo (in JSON-LD) | `27.498928, -82.574821` (Bradenton, FL) |
