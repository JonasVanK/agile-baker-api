export const corsOptions = {
    origin: process.env.ORIGIN, // Allow only this origin
    methods: ['GET', 'POST'],    // Allow only specific HTTP methods
    allowedHeaders: ['Content-Type', 'Authorization', 'Accept'], // Specify allowed headers
    credentials: true            // Allow cookies to be sent
  };