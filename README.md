# Black Crown Watches

Black Crown Watches is an independent luxury watch editorial and affiliate
website. It includes a Watch Gang review, membership guide, collector content,
affiliate disclosure, privacy policy, terms, responsive navigation, and the
approved CJ tracking link.

## Open in VS Code

1. Open this folder in VS Code.
2. Open **Terminal → New Terminal**.
3. Install the project:

   ```powershell
   npm install
   ```

4. Start the local website:

   ```powershell
   npm run dev
   ```

5. Open `http://localhost:3000`.

## Upload to GitHub

Copy the contents of this folder into the cloned
`spastores70/black-crown-watches` repository. In VS Code Source Control, commit
with:

```text
Initial Black Crown Watches website
```

Then select **Sync Changes**.

## Deploy to Vercel

Import `spastores70/black-crown-watches` into Vercel. Vercel will detect Next.js
automatically. Keep the default build settings, deploy, then add:

- `bcrownwatches.com`
- `www.bcrownwatches.com`

Use the exact DNS records Vercel provides in Sunday Domains.

## Affiliate link

The current CJ tracking URL is stored near the top of `app/page.tsx`:

```text
https://www.kqzyfj.com/click-101807185-17317654
```

This is the Citizen-specific Watch Gang link. Replace general membership
buttons with a general Watch Gang CJ link when one becomes available.
