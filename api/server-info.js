export default function handler(req, res) {
  // Return dynamic cloud response
  const cloudResponse = {
    status: "200 OK",
    message: "Hello from a Vercel Serverless Function!",
    cloud_architecture: "Event-Driven Infrastructure",
    timestamp: new Date().toISOString(),
    execution_environment: "Node.js (Serverless Runtime)",
    region: process.env.VERCEL_REGION || "Global Edge Network"
  };

  res.status(200).json(cloudResponse);
}
