import cors from "cors";
// CORS configuration
const allowedOrigins = [
      "http://localhost:3000",
      "http://localhost:5173",
      "http://localhost:5174",
      "http://localhost:3001",
      "http://localhost:5050",
      "http://safayatkhanrohan.tech",
      "https://safayatkhanrohan.tech",
      "http://admin.safayatkhanrohan.tech",
      "https://admin.safayatkhanrohan.tech",
      "https://admin.crap.ninja",
      "http://admin.crap.ninja",
      "http://crap.ninja",
      "https://crap.ninja",
      // Add more origins here
];

const corsOptions = {
      origin: (origin, callback) => {
            // Allow requests with no origin (like mobile apps or curl requests)
            if (!origin || allowedOrigins.includes(origin)) {
                  callback(null, true);
            } else {
                  callback(new Error("Not allowed by CORS"));
            }
      },
      credentials: true, // Allow cookies to be sent
      optionsSuccessStatus: 200, // For legacy browser support
};

export default cors(corsOptions);