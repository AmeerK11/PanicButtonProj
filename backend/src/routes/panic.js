import express from "express";
const router = express.Router();

router.post("/activate", (req, res) => {
  const io = req.app.get("io");
  const alertData = {
    userId: req.body.userId,
    timestamp: new Date(),
    location: req.body.location || "unknown",
    audioConsent: req.body.audioConsent,
    videoConsent: req.body.videoConsent
  };
  io.emit("panicAlert", alertData);
  res.json({ message: "Panic alert sent", alertData });
});

router.post("/false-alarm", (req, res) => {
  const io = req.app.get("io");
  io.emit("falseAlarm", { userId: req.body.userId });
  res.json({ message: "False alarm broadcast sent" });
});

export default router;
