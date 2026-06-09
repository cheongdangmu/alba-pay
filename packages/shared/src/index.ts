/**
 * albapay 공용 타입 — BE/FE 양쪽에서 import 하여 API 계약을 일치시킨다.
 */

/** 모든 REST 응답의 표준 래퍼 */
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export type UserRole = 'WORKER' | 'EMPLOYER';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  createdAt: string;
}

export interface Workplace {
  id: string;
  name: string;
  /** 시급 (원 단위) */
  hourlyWage: number;
  ownerId: string;
  createdAt?: string;
}

/** 급여 명세서의 개별 항목 (수당은 양수, 공제는 음수) */
export interface PayslipItem {
  label: string;
  /** 금액 (원). 공제 항목은 음수 */
  amount: number;
}

/** 월별 급여 명세서 */
export interface Payslip {
  /** 'YYYY-MM' */
  month: string;
  /** 표시용 라벨 '2026년 6월' */
  label: string;
  /** 실지급액 (원) */
  netPay: number;
  /** 지급/공제 항목 */
  items: PayslipItem[];
}

/** 출퇴근 상태 */
export type AttendanceStatus = 'WORKING' | 'DONE' | 'ABSENT';

/** 출퇴근 기록 (목록용) */
export interface AttendanceRecord {
  /** 'YYYYMMDD' */
  id: string;
  /** 표시용 날짜 '06.08 (월)' */
  date: string;
  /** 근무 시간대 '09:00 ~ 18:00' */
  timeRange: string;
  /** 총 근무 라벨 '총 8시간' */
  totalLabel: string;
  status: AttendanceStatus;
}

/** 근무 타임라인 항목 */
export interface TimelineEntry {
  /** '09:01' */
  time: string;
  /** '출근' */
  event: string;
  type: 'IN' | 'BREAK' | 'RESUME' | 'OUT';
}

/** 출퇴근 상세 */
export interface AttendanceDetail {
  id: string;
  date: string;
  checkIn: string;
  checkOut: string;
  workTime: string;
  breakTime: string;
  timeline: TimelineEntry[];
}

/** 오늘의 출퇴근 상태 (홈) */
export interface TodayAttendance {
  /** 출근 시각 '16:47:45' (미출근 시 null) */
  checkInTime: string | null;
  working: boolean;
  /** '총 4시간 12분' */
  workedLabel: string;
}

/** 이번 달 근무 요약 (홈) */
export interface MonthlySummary {
  totalHours: number;
  expectedPay: number;
  nightHours: number;
  weeklyHolidayCount: number;
}

/** 홈 대시보드 */
export interface HomeDashboard {
  userName: string;
  workplaceName: string;
  today: TodayAttendance;
  monthly: MonthlySummary;
  recentNetPay: number;
}

/** 근로 계약서 */
export interface Contract {
  workplaceName: string;
  employerName: string;
  workerName: string;
  /** 시급 (원) */
  hourlyWage: number;
  /** 근무 시간 '09:00 ~ 18:00' */
  workHours: string;
}
