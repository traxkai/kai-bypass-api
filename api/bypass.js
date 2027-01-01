const SUPPORTED_DOMAINS = {
  linkvertise: [
    "linkvertise.com",
    "www.linkvertise.com"
  ],

  lootlabs: [
    "lootlabs.gg",
    "www.lootlabs.gg",
    "links.lootlabs.gg"
  ],

  workink: [
    "work.ink",
    "www.work.ink"
  ],

  delta: [
    "deltaexecutor.com",
    "www.deltaexecutor.com"
  ]
};

module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method === "GET") {
    return res.status(200).json({
      success: true,
      name: "KAI BYPASS API",
      version: "3.0.1",
      status: "online"
    });
  }

  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "Method not allowed"
    });
  }

  try {
    const body = typeof req.body === "string"
      ? JSON.parse(req.body)
      : req.body;

    const { url } = body || {};

    if (!url || typeof url !== "string") {
      return res.status(400).json({
        success: false,
        message: "URL is required"
      });
    }

    const parsed = new URL(url);

    if (!["http:", "https:"].includes(parsed.protocol)) {
      throw new Error("Invalid protocol");
    }

    const hostname = parsed.hostname.toLowerCase();

    let platform = "unknown";

    for (const [name, domains] of Object.entries(SUPPORTED_DOMAINS)) {
      if (domains.includes(hostname)) {
        platform = name;
        break;
      }
    }

    if (platform === "unknown") {
      return res.status(400).json({
        success: false,
        message: "Unsupported URL domain",
        domain: hostname
      });
    }

    return res.status(200).json({
      success: true,
      name: "KAI BYPASS API",
      version: "3.0.1",
      status: "detected",
      platform,
      domain: hostname,
      result: null,
      message: "Link detected successfully. No bypass performed."
    });

  } catch (error) {
    return res.status(400).json({
      success: false,
      message: "Invalid URL"
    });
  }
};
