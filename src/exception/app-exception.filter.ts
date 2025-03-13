import { writeFile } from 'fs/promises';
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus } from "@nestjs/common";
import { HttpAdapterHost } from "@nestjs/core";
import { join } from "path";


@Catch()
export class AppExceptionFilter implements ExceptionFilter{

    constructor(private httpAddapterHost : HttpAdapterHost){}

    catch(exception: unknown, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        let status = HttpStatus.INTERNAL_SERVER_ERROR;
        let msg = "Internal server error"



        if(exception instanceof HttpException)
        {
            status = exception.getStatus();
            msg = exception.message;
        }



        const {httpAdapter} = this.httpAddapterHost;


        const body = {
            statusCode : status ,
            message : msg
        }


        this.writeHttpLog(body);

         httpAdapter.reply(ctx.getResponse(), body, status)
    }



     private async writeHttpLog(data: Record<string, any>) {
            const LOGS_DIR = join(__dirname, `${Date.now()}-log.json`); // dist/exceptions
        
            try {
              await writeFile(LOGS_DIR, JSON.stringify(data));
            } catch (err) {
              return;
            }
          }
}