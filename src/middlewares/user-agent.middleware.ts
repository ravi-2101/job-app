import { ForbiddenException, HttpStatus, Injectable, NestMiddleware, Optional } from "@nestjs/common";
import { NextFunction, Request, Response } from "express";

export function UserAgent(req : Request, res : Response, next : NextFunction){

    const ua = req.headers["user-agent"];
    console.log(ua);

    req["ua"] = ua;

    next()
    
}

export class UserAgentOptions{
    accepted? : string[];
}


@Injectable()
export class UserAgentMiddleware implements NestMiddleware{

    constructor(@Optional() private options : UserAgentOptions){}


    use(req : Request, res : Response, next : NextFunction){

        const ua = req.headers["user-agent"] || " ";
        console.log(ua);

        if(!this.isUserAgentAcceptable(ua)){
            throw new ForbiddenException("Not Allowed!")
        }
        console.log(`[UserAgentMiddleware] User Agent: ${ua}`);
        req["ua"] = ua;
    
        next()
        
    }

    // private isUserAgentAcceptable(userAgent : string){
    //     const acceptedUsers = ["chrome","firefox"];

    //     return acceptedUsers.some((agent) => {
    //         userAgent.toLowerCase().includes(agent.toLowerCase())
    //     })

    // }




    // private isUserAgentAcceptable(userAgent: string) {
    //     const acceptedUsers = ["chrome", "firefox"];
    //     return acceptedUsers.some((agent) => userAgent.toLowerCase().includes(agent.toLowerCase()));
    // }
    
    
    
    private isUserAgentAcceptable(userAgent: string) {
        const acceptedUserAgents = this.options?.accepted || [];

        if(!acceptedUserAgents.length){
            return true;
        }

        return acceptedUserAgents.some((agent) => userAgent.toLowerCase().includes(agent.toLowerCase()));
    }
}

