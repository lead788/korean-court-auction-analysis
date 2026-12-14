export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: string; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface FindCourtAuctionByAddressInput {
	/** 지번 또는 도로명 주소 (예: 서울특별시 강서구 등촌동 123-4) */
	address: string;
	/** live 입찰 예정(기본), all 목록에서 사라진 물건 포함 (live|all) */
	status?: string;
	/** 후보 건수 (기본 20, 최대 50) */
	limit?: number;
}
/** 경매 주소 역조회 */
export function findCourtAuctionByAddress(input: FindCourtAuctionByAddressInput, options?: ApickOptions): Promise<ApickResponse>;

export interface EstimateCourtAuctionPriceInput {
	/** 법원 이름(앞부분 가능) 또는 법원 코드 */
	court?: string;
	/** 사건번호 (예: 2024타경12345) */
	case_no?: string;
	/** 물건 번호. 생략하면 첫 물건 */
	item_no?: number;
	/** 주소로 찾을 때. court·case_no 대신 사용 */
	address?: string;
}
/** 경매 예상 낙찰가 */
export function estimateCourtAuctionPrice(input: EstimateCourtAuctionPriceInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetCourtAuctionStatsInput {
	/** 시도 (예: 서울특별시, 서울, 경기도) */
	sido?: string;
	/** 시군구 (예: 강남구, 평택시) */
	sigungu?: string;
	/** 용도: 아파트·오피스텔·다세대·전답·임야·상가 등 */
	kind?: string;
	/** 최근 며칠 (기본 30, 7~365) */
	period?: number;
	/** 용도별 그룹 수 (기본 10, 최대 20) */
	limit?: number;
}
/** 경매 지역·용도 통계 */
export function getCourtAuctionStats(input: GetCourtAuctionStatsInput, options?: ApickOptions): Promise<ApickResponse>;

export interface CompareCourtAuctionMarketInput {
	/** 법원 이름 또는 법원 코드 */
	court?: string;
	/** 사건번호 */
	case_no?: string;
	/** 물건 번호 */
	item_no?: number;
	/** 주소로 찾을 때 */
	address?: string;
	/** 법정동코드 앞 5자리. 생략하면 주소로 찾습니다 */
	lawd_cd?: string;
	/** 실거래 유형 (기본 용도에서 추정) (apt|rh|sh|offi) */
	property_type?: string;
	/** 계약년월 YYYYMM. 생략하면 지난달 */
	deal_ymd?: string;
	/** 조회 개월 수 (기본 1, 최대 3) */
	months?: number;
}
/** 경매 시세 비교 */
export function compareCourtAuctionMarket(input: CompareCourtAuctionMarketInput, options?: ApickOptions): Promise<ApickResponse>;

export interface SummarizeCourtAuctionRightsInput {
	/** 법원 이름(앞부분 가능) 또는 법원 코드 */
	court: string;
	/** 사건번호 (예: 2024타경12345) */
	case_no: string;
	/** 물건 번호. 생략하면 첫 물건 */
	item_no?: number;
}
/** 경매 권리관계 요약 */
export function summarizeCourtAuctionRights(input: SummarizeCourtAuctionRightsInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetCourtAuctionReportInput {
	/** 법원 이름 또는 법원 코드 */
	court?: string;
	/** 사건번호 */
	case_no?: string;
	/** 물건 번호 */
	item_no?: number;
	/** 주소로 찾을 때 */
	address?: string;
	/** 법정동코드 앞 5자리 */
	lawd_cd?: string;
	/** 포함할 항목: estimate, stats, market, rights (기본 전부) */
	include?: unknown;
}
/** 경매 종합 보고서 */
export function getCourtAuctionReport(input: GetCourtAuctionReportInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	findCourtAuctionByAddress(input: FindCourtAuctionByAddressInput, options?: ApickOptions): Promise<ApickResponse>;
	estimateCourtAuctionPrice(input: EstimateCourtAuctionPriceInput, options?: ApickOptions): Promise<ApickResponse>;
	getCourtAuctionStats(input: GetCourtAuctionStatsInput, options?: ApickOptions): Promise<ApickResponse>;
	compareCourtAuctionMarket(input: CompareCourtAuctionMarketInput, options?: ApickOptions): Promise<ApickResponse>;
	summarizeCourtAuctionRights(input: SummarizeCourtAuctionRightsInput, options?: ApickOptions): Promise<ApickResponse>;
	getCourtAuctionReport(input: GetCourtAuctionReportInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof findCourtAuctionByAddress;
export default main;
