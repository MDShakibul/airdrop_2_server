import express from 'express';
import cors from 'cors';
/* import cookieParser from 'cookie-parser'; */
import httpStatus from 'http-status';


import routers from './app/routes/index.js';
import globalErrorHandler from './app/middlewares/globalErrorHandler.js';
/* import config from './config/index.js'; */

const app = express();

app.use(cors());
/* app.use(cors({
  origin: `${config?.client_url}`,  // Allow only your frontend
  credentials: true, // Allow cookies and authorization headers
})); */

/* const corsOptions = {
  origin: '*',
  credentials: true,
};

app.use(cors(corsOptions)); */



// Parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Application routes
app.use('/api/v1/', routers);

// Global error handler
app.use(globalErrorHandler);

// Handle not found
app.use((req, res, next) => {
  res.status(httpStatus.NOT_FOUND).json({
    success: false,
    message: 'Not Found',
    errorMessages: [
      {
        path: req.originalUrl,
        message: 'API Not Found',
      },
    ],
  });
  next();
});

export default app;
