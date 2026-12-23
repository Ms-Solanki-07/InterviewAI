import { PDFParse } from "pdf-parse"
import { generateInterviewReport, generateResumePdf } from "../services/ai.service.js"
import { interviewReportModel } from "../models/interviewReport.model.js"


async function generateInterviewReportController(req, res) {
    try {

        const { selfDescription, jobDescription } = req.body

        const parser = new PDFParse(Uint8Array.from(req.file.buffer))
        const resumeContent = await parser.getText()

        const interviewReportByAI = await generateInterviewReport({
            resume: resumeContent.text,
            selfDescription,
            jobDescription
        })

        if (!interviewReportByAI) {
            return res.status(500).json({
                message: "Failed to generate interview report"
            })
        }

        const interviewReport = await interviewReportModel.create({
            user: req.user.id,
            resume: resumeContent.text,
            selfDescription,
            jobDescription,
            ...interviewReportByAI
        })

        res.status(201).json({
            message: "Interview Report generated successfully",
            interviewReport
        })
    } catch (error) {
        console.log(error);
    }
}

async function getInterviewReportByIdController(req, res) {
    const {interviewId} = req.params

    const interviewReport = await interviewReportModel.findOne({
        _id: interviewId,
        user: req.user.id
    })

    if (!interviewReport) {
        return res.status(404).json({
            message: "Interview Report not found"
        })
    }

    res.status(200).json({
        message: "Interview Report fetched successfully.",
        interviewReport
    })
}

async function getAllInterviewReportsController(req, res) {
    const interviewReports = await interviewReportModel.find({
        user: req.user.id
    }).sort({createdAt: -1}).select("-resume -selfDescription -jobDescription -__v -technicalQuestions -behavioralQuestions -skillGaps -preparationPlan")

    res.status(200).json({
        message: "Interview reports fetched successfully",
        interviewReports
    })
}

async function generateResumePdfController(req, res) {
    const {interviewReportId} = req.params

    const interviewReport = await interviewReportModel.findById(interviewReportId)

    if(!interviewReport){
        return res.status(404).json({
            message: "Interview report not found"
        })
    }

    const {resume, selfDescription, jobDescription} = interviewReport

    const pdfBuffer = await generateResumePdf({resume, selfDescription, jobDescription})

    if (!pdfBuffer) {
            return res.status(500).json({
                message: "Failed to generate Resume PDF"
            })
        }

    res.set({
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename=resume_${interviewReportId}.pdf`
    })

    res.send(pdfBuffer)
}

export {
    generateInterviewReportController,
    getInterviewReportByIdController, 
    getAllInterviewReportsController,
    generateResumePdfController
}