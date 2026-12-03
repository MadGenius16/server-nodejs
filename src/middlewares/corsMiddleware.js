import cors from 'cors';

// Точні origin-и, а не піддомени: будь-хто може створити проєкт на *.vercel.app
const allowedOrigins = [
  'https://contacts-students-client.vercel.app',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:3000',
  'http://127.0.0.1:3000',
];

export const corsMiddleware = () =>
  cors({
    origin: (origin, callback) => {
      // Запити без заголовка Origin (curl, Postman, server-to-server) не є браузерними CORS-запитами
      if (!origin) return callback(null, true);

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      // Без дозволу браузер не зможе прочитати відповідь
      return callback(null, false);
    },
    credentials: true,
    optionsSuccessStatus: 200,
  });
