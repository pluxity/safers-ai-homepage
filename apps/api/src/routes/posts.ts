import express, { type Request, type Response } from "express";
import { PostIdParamDto, PostListQueryDto, PostRequestDto } from "../dto/post.dto";
import { prisma } from "../lib/prisma";
import { requireAuth } from "../middlewares/requireAuth";

export const postsRouter = express.Router();

// GET    /api/posts     목록 조회
postsRouter.get("/", async (req: Request, res: Response) => {
    const { locale, status, page } = PostListQueryDto.parse(req.query);
    const size = 20;

    const posts = await prisma.post.findMany({
        where: {locale, status},
        orderBy: [{published_at: "desc"}, {id: "desc"}],
        skip: (page - 1) * size,
        take: size
    });
    res.json(posts);
})

// GET    /api/posts/3   상세 조회
postsRouter.get("/:id", async (req: Request, res: Response) => {
    const { id } = PostIdParamDto.parse(req.params);
    const post = await prisma.post.findUnique({where:{id}});
    res.json(post);
})

// POST   /api/posts     생성
postsRouter.post("/", requireAuth, async (req: Request, res: Response) => {
    const data = PostRequestDto.parse(req.body);
    const post = await prisma.post.create({data});
    res.status(201).json(post);
})

// PUT    /api/posts/3   수정 (전체 교체)
postsRouter.put("/:id", requireAuth, async (req: Request, res: Response) => {
    const { id } = PostIdParamDto.parse(req.params);
    const data = PostRequestDto.parse(req.body);
    const post = await prisma.post.update({where:{id}, data});
    res.json(post);
})

// DELETE /api/posts/3   삭제
postsRouter.delete("/:id", requireAuth, async (req: Request, res: Response) => {
    const { id } = PostIdParamDto.parse(req.params);
    await prisma.post.delete({where:{id}});
    res.status(204).end();
})
