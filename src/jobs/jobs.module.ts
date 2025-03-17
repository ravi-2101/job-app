import {
  MiddlewareConsumer,
  Module,
  NestModule,
  OnModuleInit,
} from '@nestjs/common';
import { JobsController } from './jobs.controller';
import { JobsService } from './jobs.service';
import {
  UserAgent,
  UserAgentMiddleware,
  UserAgentOptions,
} from 'src/middlewares/user-agent.middleware';

@Module({
  imports: [],
  controllers: [JobsController],
  providers: [
    JobsService,
    { provide: UserAgentOptions, useValue: ['chrome', 'firefox', "postman"] },
  ],
})
// export class JobsModule implements OnModuleInit{
//     onModuleInit() {
//         console.log("jobs module init");

//     }
// }
export class JobsModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    // consumer.apply(UserAgent).forRoutes('jobs')
    consumer.apply(UserAgentMiddleware).forRoutes('jobs');
  }
}
