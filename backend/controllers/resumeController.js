//controller for creating a new resume

import imageKit from "../config/imageKit.js";
import Resume from "../models/Resume.js";
import fs from "fs";

//post

export const createResume = async(req,res)=>{
    try{
        const userId = req.userId;
        const {title} = req.body;

        //create new Resume
        const newResume = await Resume.create({userId,title});

        return res.status(201).json({message: 'Resume created successfully', resume: newResume});
    }catch(error){
        return  res.status(400).json({message: error.message})
    }
}

export const uploadResume = async(req,res)=>{
    try{
        const userId = req.userId;
        const {title, resumeText} = req.body;

        if(!title?.trim() || !resumeText?.trim()){
            return res.status(400).json({message: 'Title and resume text are required'});
        }

        const resume = await Resume.create({
            userId,
            title: title.trim(),
            professional_summary: resumeText.trim()
        });

        return res.status(201).json({message: 'Resume uploaded successfully', resume});
    }catch(error){
        return res.status(400).json({message: error.message});
    }
}

export const getAllResumes = async(req,res)=>{
    try{
        const resumes = await Resume.find({userId: req.userId}).sort({updatedAt: -1});
        return res.status(200).json({message: 'Resumes found', resumes});
    }catch(error){
        return res.status(400).json({message: error.message});
    }
}

//delete a resume

export const deleteResume = async(req,res)=>{
    try{
        const userId = req.userId;
        const {resumeId} = req.params;

        const resume = await Resume.findOneAndDelete({_id: resumeId, userId});
        if(!resume){
            return res.status(404).json({message: 'Resume not found'});
        }

        return res.status(200).json({message: 'Resume deleted successfully'});
    }catch(error){
        return res.status(400).json({message: error.message});
    }
} 

//get all resume by userId;

export const getResumesByUserId = async(req,res)=>{
    try{
        const userId = req.userId;
        const {resumeId} = req.params;

        const resume = await Resume.findOne({userId,_id:resumeId});
        if(!resume){
            return res.status(404).json({message: 'Resume not found'});
        }
        resume.__v = undefined;
        resume.createdAt = undefined;
        resume.updatedAt = undefined;


        return res.status(200).json({message: 'Resume found', resume});

    }catch(error){
        return res.status(400).json({message: error.message});
    }
}

//get resume by id public

export const getPublicResumeById = async(req,res)=>{
    try{
        const {resumeId} = req.params;

        const resume = await Resume.findOne({public: true, _id:resumeId});
        if(!resume){
            return res.status(404).json({message: 'Resume not found'});
        }

        return res.status(200).json({message: 'Resume found', resume});
    }catch(error){
        return res.status(400).json({message: error.message});
    }
}

//update resume by id

export const updateResume = async(req,res)=>{
    try{

        const userId = req.userId;
        const {resumeId, resumeData, removeBackground} = req.body;
        const image = req.file;


        let resumeDataCopy;

        if(typeof resumeData === 'string'){
            resumeDataCopy = await JSON.parse(resumeData);
        }
        else{
            resumeDataCopy = structuredClone(resumeData)
        }

        if(image){

            const imageBufferData = fs.createReadStream(image.path);
            const response = await imageKit.files.upload({
             file: fs.createReadStream('path/to/file'),
             fileName: 'resume.png',
             folder: '/resumes',
             transformation: {
                pre: 'w_500,h_500,fo_auto,fl_lossy,q_auto'+ (removeBackground ? ',e_bgremoval' : '')
             }
            });

            resumeDataCopy.personal_info.image = response.url;
        }

        await Resume.findByIdAndUpdate({userId,_id: resumeId}, resumeDataCopy,{new: true})
        return res.status(200).json({message: 'saved succesfully'}, resume)
    }catch(error){
        return res.status(400).json({message: error.message});
    }
}


