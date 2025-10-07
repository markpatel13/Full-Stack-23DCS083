const express = require("express");
const multer = require("multer");
const path = require("path");

const app = express();

// EJS template engine
app.set("view engine", "ejs");

// Static folder (optional for CSS/JS)
app.use(express.static("public"));

// Storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

// File filter: Only PDFs
function fileFilter(req, file, cb) {
  const ext = path.extname(file.originalname).toLowerCase();
  if (ext === ".pdf" && file.mimetype === "application/pdf") {
    cb(null, true);
  } else {
    cb(new Error("Only PDF files are allowed!"));
  }
}

// Multer config
const upload = multer({
  storage: storage,
  limits: { fileSize: 2 * 1024 * 1024 }, // 2MB
  fileFilter: fileFilter,
});

// Home page
app.get("/", (req, res) => {
  res.render("index", { error: null });
});

// Handle upload
app.post("/upload", upload.single("resume"), (req, res) => {
  res.render("result", { message: "Resume uploaded successfully!" });
});

// Handle errors from multer
app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    // File too large
    if (err.code === "LIMIT_FILE_SIZE") {
      return res.render("result", { message: "File too large! Max size is 2MB." });
    }
  } else if (err) {
    // Invalid file type or other errors
    return res.render("result", { message: err.message });
  }
  next();
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
