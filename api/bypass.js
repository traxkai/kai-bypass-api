module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method === "GET") {
    return res.status(200).json({
      name: "KAI BYPASS API",
      version: "2.2.0",
      status: "online",
      supported: [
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
    const body = typeof req.body === "string"
      ? JSON.parse(req.body)
      : req.body;

    const url = body?.url;

    if (!url || typeof url !== "string") {
      return res.status(400).json({
        success: false,
        message: "URL is required"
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
      version: "2.2.0",
      provider: provider?.name || "Unknown",
      status: provider ? "detected" : "unsupported",
      domain: host,
      result: null,
      message: provider
        ? `${provider.name} link detected.`
        : "Unsupported link. No bypass engine connected."
    });

  } catch {
    return res.status(400).json({
      success: false,
      message: "Invalid URL"
    });
  }
};
