import express from 'express';
import cors from 'cors';
import authRouter from './modules/auth/auth.route';

const app = express();
app.use(cors({origin: "http://localhost:3000"}));
app.use(express.json());
app.use(express.urlencoded({}));


app.get('/', (req, res) => {
    res.send('Hello World!')
});

app.use('/api/v1/auth', authRouter);


export default app;