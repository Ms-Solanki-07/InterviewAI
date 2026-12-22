import { PDFParse } from "pdf-parse"
import { generateInterviewReport } from "../services/ai.service.js"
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

export {
    generateInterviewReportController
}