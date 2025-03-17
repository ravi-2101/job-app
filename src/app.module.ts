import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { JobController } from './job/controller/job.controller';
import { CreateJobService } from './job/services/createJob.service';
import { APP_FILTER } from '@nestjs/core';
import { AppExceptionFilter } from './exception/app-exception.filter';
import { JobsModule } from './jobs/jobs.module';
import { MeetingModule } from './meeting/meeting.module';
import { AuthMiddleware } from './middlewares/auth.middleware';

@Module({
  imports: [JobsModule,MeetingModule],
  controllers: [AppController,JobController],
  providers: [AppService,CreateJobService, { provide : APP_FILTER,  useClass : AppExceptionFilter},
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    // consumer.apply(UserAgent).forRoutes('jobs')
    consumer.apply(AuthMiddleware).forRoutes('/jobs');
  }
}
