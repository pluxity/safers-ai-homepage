import express, { type Request, type Response } from "express";
import { InquiryDetailParamDto, InquiryListQueryDto, InquiryRequestDto } from "../dto/inquiry.dto";
import { prisma } from "../lib/prisma";
import { sendInquiryMail } from "../lib/mailer";
import { requireAuth } from "../middlewares/requireAuth";

export const inquiriesRouter = express.Router();

// GET    /api/inquiries     목록 조회
inquiriesRouter.get("/", requireAuth, async (req: Request, res: Response) => {
    const { status, page } = InquiryListQueryDto.parse(req.query);
    const size = 12;

    const [inquiries, total] = await Promise.all([
        prisma.inquiry.findMany({
            where: {status},
            orderBy: [{created_at: "desc"}, {id: "desc"}],
            skip: (page - 1) * size,
            take: size
        }),
        prisma.inquiry.count({ where: {status} }),
    ]);
    res.json({ items: inquiries, totalPages: Math.ceil(total / size) });
})

// GET    /api/inquiries/3   상세 조회
inquiriesRouter.get("/:id", requireAuth, async (req: Request, res: Response) => {
    const { id } = InquiryDetailParamDto.parse(req.params);
    const inquiry = await prisma.inquiry.findUnique({ where: { id } });
    res.json(inquiry);
})

// POST   /api/inquiries     문의 접수
inquiriesRouter.post("/", async (req: Request, res: Response) => {
    const { privacy_agreed, ...data } = InquiryRequestDto.parse(req.body);
    const inquiry = await prisma.inquiry.create({data: { ...data, privacy_agreed_at: new Date() }});

    try{
        await sendInquiryMail(inquiry);
    }catch(error){
        const message = error instanceof Error ? error.message : String(error);
        console.error("문의 알림 메일 발송 실패", message);
    }
    
    res.status(201).json(inquiry);
})
