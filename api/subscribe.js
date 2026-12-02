module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ message: "Method not allowed." });
  }

  const email = typeof req.body?.email === "string" ? req.body.email.trim() : "";
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ message: "Enter a valid email address." });
  }

  const apiKey = process.env.KLAVIYO_PRIVATE_API_KEY;
  const listId = process.env.KLAVIYO_LIST_ID;
  if (!apiKey || !listId) {
    return res.status(503).json({ message: "Newsletter sign-up is not configured yet." });
  }

  const payload = {
    data: {
      type: "profile-subscription-bulk-create-job",
      attributes: {
        profiles: {
          data: [{
            type: "profile",
            attributes: {
              email,
              subscriptions: {
                email: {
                  marketing: { consent: "SUBSCRIBED" }
                }
              }
            }
          }]
        }
      },
      relationships: {
        list: { data: { type: "list", id: listId } }
      }
    }
  };

  try {
    const response = await fetch("https://a.klaviyo.com/api/profile-subscription-bulk-create-jobs/", {
      method: "POST",
      headers: {
        Authorization: "Klaviyo-API-Key " + apiKey,
        Accept: "application/json",
        "Content-Type": "application/json",
        revision: "2026-10-15"
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      console.error("Klaviyo subscribe request failed with status", response.status);
      return res.status(502).json({ message: "We could not subscribe you right now. Please try again." });
    }

    return res.status(202).json({ ok: true });
  } catch (error) {
    console.error("Klaviyo subscribe request failed.", error);
    return res.status(502).json({ message: "We could not reach the email service. Please try again." });
  }
};