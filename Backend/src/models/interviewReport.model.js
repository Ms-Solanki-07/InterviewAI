import mongoose from 'mongoose'

/**
 * - job description : string
 * - resume text : string
 * - self description : string
 * 
 * - matchScore : Number
 * 
 * - technical question : 
 *      [{
 *          question: " ", 
 *          intention: " ",
 *          answer: " "
 *      }]
 * - behavioral question : 
 *      [{
 *          question: " ", 
 *          intention: " ",
 *          answer: " "
 *      }]
 * - skill gap : 
 *      [{
 *          skill : string,
 *          severity : {
 *              type: string,
 *              enum: ["low", "mid", "high"]
 *          }
 *       }]
 * 
 * - preparation plan: 
 *      [{
 *          day: Number,
 *          focus: String,
 *          tasks: [string]
 *      }]
 * 
 */

const technicalQuestionSchema = new mongoose.Schema({
    question: {
        type: String,
        required: [true, "Technical Question is required"]
    },
    intention: {
        type: String,
        required: [true, "Intention is required"]
    },
    answer: {
        type: String, 
        required: [true, "Answer is required"]
    }
}, {
    _id: false
})

const behavioralQuestionSchema = new mongoose.Schema({
    question: {
        type: String,
        required: [true, "Behavioral Question is required"]
    },
    intention: {
        type: String,
        required: [true, "Intention is required"]
    },
    answer: {
        type: String, 
        required: [true, "Answer is required"]
    }
}, {
    _id: false
})

const skillGapSchema = new mongoose.Schema({
    skill: {
        type: String,
        required: [true, "Skill is required"]
    },
    severity: {
        type: String,
        enum: ["low", "medium", "high"],
        required: [true, "Severity is required"]
    }
}, {
    _id: false
})

const preparationPlanSchema = new mongoose.Schema({
    day: {
        type: String,
        required: [true, "Day is required"]
    },
    focus: {
        type: String,
        required: [true, "Focus is required"]
    },
    tasks: [{
        type: String,
        required: [true, "Task is required"]
    }]
}, {
    _id: false
})

const interviewReportSchema = new mongoose.Schema({
    jobDescription: {
        type: String,
        required: [true, "Job Description required"]
    },
    resume: {
        type: String
    },
    selfDescription: {
        type: String
    },
    matchScore: {
        type: Number,
        min: 0,
        max: 100
    },
    technicalQuestion: [technicalQuestionSchema],
    behavioralQuestion: [behavioralQuestionSchema],
    skillGap: [skillGapSchema],
    preparationPlan: [preparationPlanSchema]
}, {
    timestamps: true
})

export const interviewReportModel = mongoose.model("InterviewReport", interviewReportSchema)