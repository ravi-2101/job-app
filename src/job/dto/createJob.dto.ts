import { Type } from "class-transformer";
import { ArrayMinSize, IsBoolean, IsEmail, IsIn, IsInt, IsNotEmpty, IsNumber, IsObject, IsOptional, IsString, ValidateNested } from "class-validator";

export enum Jobtype{
    PartTime,
    FullTime
}

export class LocationDto{
    @IsString()
    @IsNotEmpty()
    city : string;


    @IsString()
    @IsNotEmpty()
    country : string;
}



export class CreateJobDto{
    @IsString()
    @IsNotEmpty()
    companyName : string;


    @IsString()
    @IsNotEmpty()
    title : string;


    @IsEmail()
    email : string;


    @IsIn(Object.keys(Jobtype))
    @IsOptional()
    type? : Jobtype;


    @IsInt()
    @IsNotEmpty()
    experience : number;
    
    @IsNumber()
    @IsNotEmpty()
    salary : number;

    @IsOptional()
    @IsString({ each : true})
    @ArrayMinSize(1)
    tags? : string[];

    @IsOptional()
    @IsBoolean()
    isActive? : boolean;


    @ValidateNested()
    @IsObject()
    @Type(()=> LocationDto)
    location : LocationDto;
}