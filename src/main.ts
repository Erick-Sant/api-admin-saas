import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ResponseInterceptor } from './common/interceptors/response.interceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors();

  app.useGlobalInterceptors(new ResponseInterceptor());

  await app.listen(3000);
}

bootstrap().catch((err) => {
  console.error('Excepción fatal durante el arranque del servidor:', err);
});
