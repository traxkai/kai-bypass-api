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
      version: "2.4.0",
      status: "online"
    });
  }

  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "Method not allowed"
    });
  }

  let body = req.body;

  try {
    if (typeof body === "string") {
      body = JSON.parse(body);
    }

    if (!body || typeof body !== "object") {
      return res.status(400).json({
        success: false,
        message: "Body is empty or not JSON",
        contentType: req.headers["content-type"],
        bodyType: typeof body
      });
    }

    return res.status(200).json({
      success: true,
      message: "JSON received successfully",
      received: body
    });

  } catch (error) {
    return res.status(400).json({
      success: false,
      message: "JSON parsing failed",
      error: error.message
    });
  }
};
