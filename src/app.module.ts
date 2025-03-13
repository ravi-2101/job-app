import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { JobController } from './job/controller/job.controller';
import { CreateJobService } from './job/services/createJob.service';
import { APP_FILTER } from '@nestjs/core';
import { AppExceptionFilter } from './exception/app-exception.filter';

@Module({
  imports: [],
  controllers: [AppController,JobController],
  providers: [AppService,CreateJobService, { provide : APP_FILTER,  useClass : AppExceptionFilter}],
})
export class AppModule {}
