module.exports = async (req, res) => {
  // CORS
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  // Handle preflight
  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "Method not allowed"
    });
  }

  const { url } = req.body || {};

  if (!url || typeof url !== "string") {
    return res.status(400).json({
      success: false,
      message: "URL is required"
    });
  }

  try {
    const parsed = new URL(url);

    if (!["http:", "https:"].includes(parsed.protocol)) {
      throw new Error("Invalid protocol");
    }

    if (parsed.hostname !== "auth.platorelay.com") {
      return res.status(400).json({
        success: false,
        message: "Unsupported domain"
      });
    }

    return res.status(200).json({
      success: true,
      status: "detected",
      domain: parsed.hostname,
      result: null,
      message: "URL detected successfully. No bypass engine connected."
    });

  } catch {
    return res.status(400).json({
      success: false,
      message: "Invalid URL"
    });
  }
};
