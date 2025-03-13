import { CreateJobService } from './../services/createJob.service';
import { BadRequestException, Body, Controller, Get, HttpException, Param, ParseArrayPipe, ParseIntPipe, Post, UseFilters, UsePipes, ValidationPipe } from "@nestjs/common";
import { CreateJobDto } from '../dto/createJob.dto';
import { IdException } from 'src/exception/id-exception';
import { IdExceptionFilter } from 'src/exception/id-exception.filter';
import { HttpExceptionFilter } from 'src/exception/http-exception.filter';
import { AppExceptionFilter } from 'src/exception/app-exception.filter';

@Controller('/jobs')
// @UseFilters(HttpExceptionFilter)
// @UseFilters(AppExceptionFilter)
export class JobController{

    constructor(private createJobService : CreateJobService){}

    // @Post()
    // createJob(@Body(new ParseArrayPipe({ items : CreateJobDto }), ValidationPipe) createJobDtos : CreateJobDto[]){
        
    //     return this.createJobService.createJob(createJobDtos)
    // }

    // @Get('/:id')
    // findJobById(@Param('id', ParseIntPipe) id : number){
    //     if(id <= 0){
    //         throw new BadRequestException("id should must greater than 0", 'Invalid id');

    //         throw new HttpException('Invalid id', 400);
            
    //         throw new HttpException({
    //             error : "Invalid id",
    //             message : "id should must greater than 0",
    //             data : id
    //         }, 400);
    //     }

    //     return {success : true, id}
    // }



    @Get('/user/:id')
    // @UseFilters(IdExceptionFilter)
    findJobById(@Param('id', ParseIntPipe) id : number){
        if(id <= 0){
            // throw new IdException("Invalid id")
            throw new BadRequestException("Invalid id")
        }
        if (id > 10) {
            throw new BadRequestException("Invalid id");
          }
        return {success : true, id}
    }
}

