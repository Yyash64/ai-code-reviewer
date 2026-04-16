import express from 'express';
import cors from 'cors';
import morgan from 'morgan';


import reviewRoutes from './src/routes/review.routes.js';
const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));


app.use('/api/v1/reviews', reviewRoutes);
app.get('/', (req, res) => {
  res.send('Hello World!');
});

export default app;