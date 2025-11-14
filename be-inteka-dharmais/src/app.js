const server = createServer(app);
const io = init(server);

const mainRoute = require("./routes/routes");

app.use(express.json({ limit: "500mb" }));
app.use(express.urlencoded({ extended: true, limit: "500mb" }));
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// 🔹 API routes
app.use("/", mainRoute);

module.exports = { app, server };
