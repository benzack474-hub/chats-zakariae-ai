
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json({ limit: "10mb" }));

const PORT = process.env.PORT || 3000;

// الصفحة الرئيسية
app.get("/", (req, res) => {
  res.json({
    success: true,
    app: "Chats Zakariae AI",
    message: "AI Backend is running 🚀"
  });
});

// اختبار السيرفر
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    status: "online"
  });
});

// نقطة AI
app.post("/api/ai", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || typeof message !== "string") {
      return res.status(400).json({
        success: false,
        error: "اكتب رسالة صحيحة"
      });
    }

    // سنربط API الذكاء الاصطناعي هنا في الخطوة التالية
    // لا تضع مفتاح API داخل هذا الملف.

    return res.json({
      success: true,
      reply:
        "تم استلام رسالتك بنجاح 🤖\n\n" +
        "رسالتك: " + message +
        "\n\nBackend الخاص بـ Chats Zakariae يعمل، وسنربطه الآن بالذكاء الاصطناعي الحقيقي."
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      error: "حدث خطأ في السيرفر"
    });
  }
});

app.listen(PORT, () => {
  console.log(`Chats Zakariae AI running on port ${PORT}`);
});
