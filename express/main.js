import express from 'express';
import router from './routes/index.js';
import path from 'node:path';

const app = express();
app.use(express.urlencoded({extended: true}));

app.use(express.static(path.join(import.meta.dirname,'public')));

app.use(express.json());
app.use('/api/v1',router);

app.listen(3000,() => {
    console.log('Running');
});


