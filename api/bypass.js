module.exports = async (req, res) => {
  // CORS
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  // API Status
  if (req.method === "GET") {
    return res.status(200).json({
      success: true,
      name: "KAI BYPASS API",
      version: "2.3.0",
      status: "online",
      providers: [
        "Linkvertise",
        "LootLabs",
        "Work.ink",
        "Delta Key"
      ]
    });
  }

  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "Method not allowed"
    });
  }

  try {
    // Read request body
    let body = req.body;

    if (typeof body === "string") {
      body = JSON.parse(body);
    }

    if (!body || typeof body !== "object") {
      return res.status(400).json({
        success: false,
        message: "Invalid JSON body"
      });
    }

    const url = body.url;

    if (!url || typeof url !== "string") {
      return res.status(400).json({
        success: false,
        message: "URL is required",
        received: Object.keys(body)
      });
    }

    const parsed = new URL(url);

    if (!["http:", "https:"].includes(parsed.protocol)) {
      throw new Error("Invalid URL");
    }

    const host = parsed.hostname.toLowerCase();

    const providers = [
      {
        name: "Linkvertise",
        domains: ["linkvertise.com", "linkvertise.download"]
      },
      {
        name: "LootLabs",
        domains: ["lootlabs.gg"]
      },
      {
        name: "Work.ink",
        domains: ["work.ink"]
      },
      {
        name: "Delta Key",
        domains: ["deltaexploits.gg"]
      }
    ];

    const provider = providers.find(p =>
      p.domains.some(domain =>
        host === domain || host.endsWith("." + domain)
      )
    );

    return res.status(200).json({
      success: true,
      name: "KAI BYPASS API",
      version: "2.3.0",
      provider: provider?.name || "Unknown",
      status: provider ? "detected" : "unsupported",
      domain: host,
      original_url: parsed.href,
      result: null,
      message: provider
        ? `${provider.name} link detected. No bypass engine connected.`
        : "Unsupported link"
    });

  } catch (error) {
    return res.status(400).json({
      success: false,
      message: "Invalid URL or JSON body"
    });
  }
};
