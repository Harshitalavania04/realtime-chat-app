import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import { logger } from './middleware/logger.js';
import { errorHandler } from './middleware/errorhandler.js';
import { notFoundHandler} from './middleware/notFound.js';
import echoRoutes from './routes/echo.routes.js';
import healthRoutes from './routes/health.routes.js';
import authRoutes from './routes/auth.routes.js';
import { apiLimiter } from './middleware/rateLimiter.js';
import groupRoutes from './routes/group.routes.js';


const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(logger);
app.use('/api',apiLimiter);

app.get('/',(req,res)=>res.send('Hello'));
app.use('/api/echo',echoRoutes);
app.get('/boom',(req,res)=>{throw new Error('server tut gyaa');});
app.use('/api/health',healthRoutes);
app.use('/api/auth',authRoutes);
app.use('/api/groups',groupRoutes);


app.use(notFoundHandler);
app.use(errorHandler);

export default app;

