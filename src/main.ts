import { NestFactory, HttpAdapterHost } from '@nestjs/core';
import { AppModule } from './app.module';
import { AllExceptionFilter } from './all-exceptions.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);


  const {httpAdapter} = app.get(HttpAdapterHost);
  app.useGlobalFilters(new AllExceptionFilter(httpAdapter))

  const whiteList = ['http://localhost:3000'];
  
  app.enableCors({
    origin: function (origin, callback) {
      if (!origin || whiteList.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },

    methods: 'GET, POST, PATCH, PUT, DELETE',
    credentials: true,
  });
  //
  const PORT = process.env.PORT || 3000;
  await app.listen(PORT);
}
bootstrap();
