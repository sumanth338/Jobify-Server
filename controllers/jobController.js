import { nanoid } from 'nanoid';


let jobs = [
  { id: nanoid(), company: 'apple', position: 'front-end' },
  { id: nanoid(), company: 'google', position: 'back-end' },
];

// get all jobs
export const getAllJobs = async (req,res)=>{
    res.status(200).json({jobs})
}

// get a single job
export const getJob = async (req,res)=>{
    const { id } = req.params;
    const job = jobs.find((job)=> job.id === id);
    if(!job){
        return res.status(404).json({message: `No job with id ${id}`})
    }
    res.status(200).json({job})
}


// create a job
export const createJob = async (req,res)=>{
    const {company, position} = req.body;
    if(!company || !position){
        return res.status(400).json({message:"company and position are required"})
    }
    const id = nanoid();
    const job = {id, company, position}
    jobs.push(job)
    res.status(200).json({jobs})
}

// update a job
export const updateJob = async (req,res)=>{
    const { id } = req.params;
    const { company, position } = req.body;
    if(!company || !position){
        return res.status(400).json({message:"company and position are required"})
    }
    const job = jobs.find((job)=> job.id === id);
    if(!job){
        return res.status(404).json({message: `No job with id ${id}`})
    }
    job.company = company;
    job.position = position;
    res.status(200).json({job})
}
// delete a job
export const deleteJob = (req,res)=>{
    const {id} = req.params;
    const job = jobs.find((job)=> job.id === id);
    if(!job){
        return res.status(404).json({message: `No job with id ${id}`})
    }
    jobs = jobs.filter((job)=> job.id !== id);
    res.status(200).json({message:"Job deleted", jobs})
}