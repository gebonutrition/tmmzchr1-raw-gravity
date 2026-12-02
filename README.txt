TMMZCHR1 — Christmas Edition landing page

Project files
- index.html: responsive landing page.
- api/subscribe.js: Vercel serverless endpoint for the newsletter form.
- Image assets sit next to index.html; the page references them by filename.

Amazon
The purchase buttons use the attribution URL provided for tmmzchr1.rawgravity.coffee.

Meta Pixel
Pixel ID 1632582321547641 is installed in the page head. PageView is sent on page load; Lead is sent after a successful newsletter sign-up; InitiateCheckout is sent when a visitor clicks a Buy on Amazon button.

Klaviyo setup in Vercel
In Vercel Project Settings > Environment Variables, add:
- KLAVIYO_PRIVATE_API_KEY = the Klaviyo private API key (pk_…); keep it only in Vercel, never in the browser or a committed file.
- KLAVIYO_LIST_ID = WWwe8f

Apply these variables to the Production environment (and Preview if you want newsletter submissions from preview deployments). Redeploy after adding or changing them. The private key needs the lists:write, profiles:write, and subscriptions:write scopes.

The newsletter form calls /api/subscribe on the same Vercel project. The server function sends the email subscription request to Klaviyo, so the private key stays server-side. The form only shows a success message after Klaviyo accepts the request.

Deploy
Deploy the project root as a Vercel project. Vercel detects the /api function automatically; no build command or third-party package install is required.