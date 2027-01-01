module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "Method not allowed"
    });
  }

  try {
    let body = req.body;

    if (typeof body === "string") {
      body = JSON.parse(body);
    }

    const url = body?.url;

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

  } catch (error) {
    return res.status(400).json({
      success: false,
      message: "Invalid URL or JSON body"
    });
  }
};
