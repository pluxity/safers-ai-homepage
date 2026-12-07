import { z } from "zod";

export const Locale = z.enum(["KO", "EN"], "언어 값이 올바르지 않습니다.");
export const PostCategory = z.enum(["COMPANY", "SAFERS", "NOTICE"], "분류를 선택해 주세요.");
export const PostStatus = z.enum(["DRAFT", "PUBLISHED"], "게시 상태 값이 올바르지 않습니다.");
export const InquiryService = z.enum([
    "PLATFORM", "AI_SAFETY_BLACKBOX", "AI_CONVERSATIONAL", "AI_HEALTH",
    "CCTV_MONITORING", "HEAVY_EQUIPMENT", "PARTNERSHIP",
], "문의 항목 값이 올바르지 않습니다.");
export const SiteCount = z.enum(["ONE", "TWO_TO_FIVE", "SIX_OR_MORE", "UNDECIDED"], "현장 수를 선택해 주세요.");
export const CctvEnv = z.enum(["EXISTING", "NEW", "UNDECIDED"], "CCTV 환경을 선택해 주세요.");
export const InquiryStatus = z.enum(["NEW", "DONE", "SPAM"], "처리 상태 값이 올바르지 않습니다.");
