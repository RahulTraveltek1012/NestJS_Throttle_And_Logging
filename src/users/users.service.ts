import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User1Entity } from './entities/user1.entity';
import { Repository } from 'typeorm';
import { LogsService } from 'src/logs/logs.service';

@Injectable()
export class UsersService {
  constructor(
    private logsService: LogsService,
    @InjectRepository(User1Entity) private userRepo: Repository<User1Entity>,
  ) {}

  async getAllUsers(logData: any) {
    const allUsers = await this.userRepo.find();
    const newLogData = {
      logDateTime: new Date().toISOString(),
      ...logData,
      requestStatus: !allUsers ? '500 Internal Server Error' : '200 OK',
      requestData: JSON.stringify(allUsers),
    };

    // this.logsService.logIntoDatabase(newLogData);

    return allUsers;
  }

  async getUsersAlongWithLogs() {
    const allUsers = await this.userRepo.find();
    return allUsers;
  }


}
