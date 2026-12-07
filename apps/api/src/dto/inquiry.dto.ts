import { z } from "zod";
import { CctvEnv, InquiryService, InquiryStatus, Locale, SiteCount } from "./enums";

// 문의 접수: POST /api/inquiries 의 본문(req.body)
export const InquiryRequestDto = z.object({
    locale: Locale.default("KO"),
    services: z.array(InquiryService, "문의 항목을 하나 이상 선택해 주세요.")
        .min(1, "문의 항목을 하나 이상 선택해 주세요."),
    site_count: SiteCount,
    cctv_env: CctvEnv,
    name: z.string("이름을 입력해 주세요.").trim()
        .min(1, "이름을 입력해 주세요.")
        .max(50, "이름은 50자 이내로 입력해 주세요."),
    company: z.string("회사명을 입력해 주세요.").trim()
        .min(1, "회사명을 입력해 주세요.")
        .max(100, "회사명은 100자 이내로 입력해 주세요."),
    email: z.email("올바른 이메일 형식이 아닙니다.")
        .max(254, "이메일은 254자 이내로 입력해 주세요."),
    phone: z.string("연락처를 입력해 주세요.").trim()
        .min(1, "연락처를 입력해 주세요.")
        .max(30, "연락처는 30자 이내로 입력해 주세요."),
    message: z.string("문의 내용이 올바르지 않습니다.").trim().nullish(),
    privacy_agreed: z.literal(true, "개인정보 처리방침에 동의해 주세요."),
    marketing_agreed: z.boolean("마케팅 수신 동의 값이 올바르지 않습니다.").default(false),
});

// 문의 목록 조회: GET /api/inquiries?status=NEW&page=2 의 조건(req.query)
export const InquiryListQueryDto = z.object({
    status: InquiryStatus.optional(),
    page: z.coerce.number("페이지 번호가 올바르지 않습니다.")
        .int("페이지 번호가 올바르지 않습니다.")
        .min(1, "페이지 번호는 1 이상이어야 합니다.")
        .default(1),
});

// 문의 상세 조회: GET /api/inquiries/3 의 번호(req.params)
export const InquiryDetailParamDto = z.object({
    id: z.coerce.number("문의 번호가 올바르지 않습니다.")
        .int("문의 번호가 올바르지 않습니다.")
        .positive("문의 번호가 올바르지 않습니다."),
});
