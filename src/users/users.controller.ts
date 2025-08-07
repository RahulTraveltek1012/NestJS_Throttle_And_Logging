import { Controller, Get, Ip, Request } from '@nestjs/common';
import { UsersService } from './users.service';
import { RequestType } from 'src/logs/entity/log.entity';
import { Throttle } from '@nestjs/throttler';
import { MediumThrottle, ShortThrottle } from 'src/throttlers/throttler-factory';
// import { Request } from 'express';
import { MyLoggerService } from 'src/logger/logger.service';

@Controller('users')
export class UsersController {
  constructor(private readonly service: UsersService,
  private logger : MyLoggerService,
  ) {}

  @Get('get/all')
  @MediumThrottle()
  getAllUsers(@Request() req) {
    const logData = {
      ipAddress: req.ip,
      requestType: RequestType.GET,
    };
    return this.service.getAllUsers(logData);
  }

  @Get('get/all/log')
  @ShortThrottle()
  getAllUsersAndLog(@Ip() ip: string) {
    this.logger.log(`Request for all Users\t${ip}`, UsersController.name)
    return this.service.getUsersAlongWithLogs();
  }


}
