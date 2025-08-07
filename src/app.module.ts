import { Module } from '@nestjs/common';

import { UsersModule } from './users/users.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { typeOrmConfig } from './config/typeorm-module.config';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { LogsModule } from './logs/logs.module';
import { LoggerModule } from './logger/logger.module';

@Module({
  imports: [
    UsersModule,
    LogsModule,
    LoggerModule,
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync(typeOrmConfig),
   ThrottlerModule.forRoot({
    throttlers: [
      {
        ttl: 60000,
        limit: 10,
    }]
    })
  ],

  providers: [
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    }
  ],
})
export class AppModule {}
