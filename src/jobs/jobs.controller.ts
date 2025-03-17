import { Controller, Get, Req } from "@nestjs/common";
import { Request } from "express";

@Controller('jobs')
export class JobsController {

    @Get()
    getData(@Req() req: Request){
        console.log(req["ua"]);
        
        return " data get"
    }
}