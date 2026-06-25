import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { AppModule } from './app.module';
import "dotenv/config";

async function bootstrap() {
    const app = await NestFactory.createMicroservice<MicroserviceOptions>(AppModule, {
        transport: Transport.RMQ,
        options: {
            urls: [process.env.RMQ_MAIN_HOST as string],
            queue: 'main_queue',
            queueOptions: {
                durable: false
            },
        },
    });
    app.listen();
    console.log('[Main Service] Start Listening on RabbitMQ')
}
bootstrap();
