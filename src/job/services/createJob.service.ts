import { Injectable } from "@nestjs/common";
import { CreateJobDto } from "../dto/createJob.dto";


const JOBS = new Map<number, CreateJobDto>();
let jobId = 1;

@Injectable()
export class CreateJobService {
    createJob(createJobDtos : CreateJobDto[]) {
        // const job = { id: jobId++, ...createJobDtos };
        // JOBS.set(job.id, job);
        // return job;

        const createdJobs = createJobDtos.map(jobDto => {
            const job = { id: jobId++, ...jobDto }; 
            JOBS.set(job.id, job);
            return job;
        });
    
        return createdJobs;
    }
}