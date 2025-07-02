const express = require('express');
const connectDB = require('./config/database');
const dotenv = require('dotenv');
const cookieParser = require('cookie-parser');
dotenv.config();
const { authRouter } = require('./routes/authRoutes');
const { userRouter } = require('./routes/userRoutes');
const productRouter = require('./routes/productRoutes');
const categoryRouter = require('./routes/categoryRoutes');
const { requestLogger,
    errorLogger,
    securityLogger } = require('./middleware/index')
const PORT = process.env.PORT || 3000;
const app = express();


connectDB();

// app.use(requestLogger);
// app.use(errorLogger);
// app.use(securityLogger('server-startup'));
app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());

// app.use('/views', express.static('views'));
app.use(express.static('public'));
app.use('/api/auth', authRouter);
app.use('/api/users', userRouter);
app.use('/api/products', productRouter);
app.use('/api/categories', categoryRouter);
app.use('/uploads', express.static('uploads'));


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
