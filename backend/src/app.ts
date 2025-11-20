import express, { Application, Request, Response, NextFunction } from "express";

const app: Application = express();

// Middleware
//app.use(cors()); 
app.use(express.json()); 

// Routes
//app.use("/api/users", userRoutes); // User routes


app.get("/",(req: Request, res: Response, next: NextFunction) => {
  res.status(404).json({ message: "get routes" });
})

app.use((req: Request, res: Response, next: NextFunction) => {
  res.status(404).json({ message: "Route not found" });
});
export default app;