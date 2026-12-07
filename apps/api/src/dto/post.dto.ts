import { z } from "zod";
import { Locale, PostCategory, PostStatus } from "./enums";

// 게시글 생성·수정: POST /api/posts, PUT /api/posts/3 의 본문(req.body)
export const PostRequestDto = z.object({
    locale: Locale.default("KO"),
    category: PostCategory,
    title: z.string("제목을 입력해 주세요.").trim()
        .min(1, "제목을 입력해 주세요.")
        .max(200, "제목은 200자 이내로 입력해 주세요."),
    summary: z.string("요약을 입력해 주세요.").trim()
        .min(1, "요약을 입력해 주세요.")
        .max(300, "요약은 300자 이내로 입력해 주세요."),
    body_html: z.string("본문을 입력해 주세요.").min(1, "본문을 입력해 주세요."),
    thumbnail_path: z.string("썸네일 경로가 올바르지 않습니다.")
        .max(300, "썸네일 경로는 300자 이내여야 합니다.")
        .nullish(),
    source_url: z.url("올바른 주소 형식이 아닙니다.")
        .max(500, "주소는 500자 이내로 입력해 주세요.")
        .nullish(),
    status: PostStatus.default("DRAFT"),
    published_at: z.coerce.date("게시일 형식이 올바르지 않습니다.").nullish(),
});

// 게시글 목록 조회: GET /api/posts?locale=KO&status=PUBLISHED&page=2 의 조건(req.query)
export const PostListQueryDto = z.object({
    locale: Locale.optional(),
    status: PostStatus.optional(),
    page: z.coerce.number("페이지 번호가 올바르지 않습니다.")
        .int("페이지 번호가 올바르지 않습니다.")
        .min(1, "페이지 번호는 1 이상이어야 합니다.")
        .default(1),
});

// 게시글 상세 조회·수정·삭제: /api/posts/3 의 번호(req.params)
export const PostIdParamDto = z.object({
    id: z.coerce.number("게시글 번호가 올바르지 않습니다.")
        .int("게시글 번호가 올바르지 않습니다.")
        .positive("게시글 번호가 올바르지 않습니다."),
});
