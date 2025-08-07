import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User1Entity } from './entities/user1.entity';
import { LogsModule } from 'src/logs/logs.module';
import { LoggerModule } from 'src/logger/logger.module';
import { MyLoggerService } from 'src/logger/logger.service';

@Module({
  imports: [TypeOrmModule.forFeature([User1Entity]), LogsModule, LoggerModule],
  controllers: [UsersController],
  providers: [UsersService, MyLoggerService],
})
export class UsersModule {}
