// 1️⃣ IMPORTS (TOP OF FILE)
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const ExcelJS = require("exceljs");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(bodyParser.json());

const PORT = 5000;
const FILE_PATH = "messages.xlsx";
app.post("/contact", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    const workbook = new ExcelJS.Workbook();

    if (fs.existsSync(FILE_PATH)) {
      await workbook.xlsx.readFile(FILE_PATH);
    }

    let worksheet = workbook.getWorksheet("Messages");

    if (!worksheet) {
      worksheet = workbook.addWorksheet("Messages");
      worksheet.columns = [
        { header: "Name", key: "name", width: 25 },
        { header: "Email", key: "email", width: 30 },
        { header: "Message", key: "message", width: 40 },
        { header: "Date", key: "date", width: 20 }
      ];
    }

    // ✅ 🔥 THIS LINE MAKES AUTO UPDATE
    worksheet.addRow({
      name,
      email,
      message,
      date: new Date().toLocaleString()
    });

    // Save file AFTER adding row
    await workbook.xlsx.writeFile(FILE_PATH);

    res.send("Message saved successfully!");
  } catch (error) {
    console.error(error);
    res.status(500).send("Error saving message");
  }
});
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});





