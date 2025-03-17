import { Module, OnModuleInit } from "@nestjs/common";
import { meetingController } from "./meeting.controller";
import { MeetingService } from "./meeting.service";

@Module({
    imports : [],
    controllers : [meetingController],
    providers : [MeetingService]    
})
export class MeetingModule implements OnModuleInit{
    onModuleInit() {
        // console.log("meeting module init");
        
    }
}