TMMZCHR2 - Christmas Edition landing page

Project files
- index.html: responsive landing page.
- api/subscribe.js: Vercel serverless endpoint for the newsletter form.
- pixel.js: TikTok Pixel loader; reads the pixel ID from the pixel query parameter.
- fbpixel.js: Meta Pixel loader; reads the pixel ID from the fbpixel query parameter.
- Image assets sit next to index.html; the page references them by filename.

Amazon
Both purchase links use:
https://www.amazon.com/dp/B0GTWJ3K1R?maas=maas_adg_FEE1C0DF80D5C0168501B67FFF8B34E3_afap_abs&ref_=aa_maas&tag=maas

Tracking
Configure ad destination URLs with the pixel IDs in the query string:
https://tmmzchr2.rawgravity.coffee/?pixel=YOUR_TIKTOK_PIXEL_ID&fbpixel=YOUR_FACEBOOK_PIXEL_ID&creative={{ad.name}}

TikTok sends PageView on page load. After a successful newsletter subscription, it sends SubmitForm and Contact. Meta sends PageView on page load, InitiateCheckout on Amazon button clicks, and Lead and Contact after a successful newsletter subscription. No Purchase or CompletePayment events are sent.

Klaviyo setup in Vercel
In Vercel Project Settings > Environment Variables, add:
- KLAVIYO_PRIVATE_API_KEY = your Klaviyo private API key; keep it only in Vercel, never in the browser or a committed file.
- KLAVIYO_LIST_ID = SFjqds

Apply these variables to the Production environment (and Preview if you want newsletter submissions from preview deployments). Redeploy after adding or changing them. The private key needs the lists:write, profiles:write, and subscriptions:write scopes.

The newsletter form calls /api/subscribe on the same Vercel project. The server function sends the email subscription request to Klaviyo, so the private key stays server-side. The form only shows a success message after Klaviyo accepts the request.

Deploy
Deploy the project root as a Vercel project. Vercel detects the /api function automatically; no build command or third-party package install is required.