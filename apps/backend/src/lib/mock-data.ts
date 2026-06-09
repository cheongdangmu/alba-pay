import type {
  AttendanceDetail,
  AttendanceRecord,
  Contract,
  HomeDashboard,
  Payslip,
  TimelineEntry,
} from '@albapay/shared';

/**
 * 데모용 mock 데이터 소스.
 * TODO: Prisma(DB) 기반 실제 데이터로 교체.
 */

export const HOURLY_WAGE = 11_000; // 시급 (원)
const TAX_RATE = 0.033; // 소득세 3.3%

export const PROFILE = {
  userName: '홍길동',
  workplaceName: 'OO카페',
  employerName: '김사장',
  workHours: '09:00 ~ 18:00',
};

export const CONTRACT: Contract = {
  workplaceName: PROFILE.workplaceName,
  employerName: PROFILE.employerName,
  workerName: PROFILE.userName,
  hourlyWage: HOURLY_WAGE,
  workHours: PROFILE.workHours,
};

// --- 급여 명세서 --------------------------------------------------------------

/** 월별 급여 명세서를 계산한다. */
export function buildPayslip(month: string): Payslip {
  const [year, m] = month.split('-').map(Number);
  const seed = year * 12 + m;

  const workedHours = 80 + (seed % 6) * 8; // 80~120시간
  const nightHours = seed % 4; // 0~3시간

  const basePay = workedHours * HOURLY_WAGE;
  const weeklyHolidayPay = 8 * HOURLY_WAGE; // 주휴수당 (8시간분)
  const nightPay = Math.round(nightHours * HOURLY_WAGE * 0.5); // 야간 가산 50%

  const gross = basePay + weeklyHolidayPay + nightPay;
  const tax = Math.round(gross * TAX_RATE);
  const netPay = gross - tax;

  return {
    month,
    label: `${year}년 ${m}월`,
    netPay,
    items: [
      { label: '기본급', amount: basePay },
      { label: '주휴수당', amount: weeklyHolidayPay },
      { label: '야간수당', amount: nightPay },
      { label: `세금(${(TAX_RATE * 100).toFixed(1)}%)`, amount: -tax },
    ],
  };
}

// --- 출퇴근 -----------------------------------------------------------------

const FULL_TIMELINE: TimelineEntry[] = [
  { time: '09:01', event: '출근', type: 'IN' },
  { time: '12:00', event: '휴게', type: 'BREAK' },
  { time: '13:00', event: '복귀', type: 'RESUME' },
  { time: '18:00', event: '퇴근', type: 'OUT' },
];

export const ATTENDANCE: AttendanceDetail[] = [
  {
    id: '20260608',
    date: '06.08 (월)',
    checkIn: '09:01',
    checkOut: '18:00',
    workTime: '8시간 59분',
    breakTime: '1시간',
    timeline: FULL_TIMELINE,
  },
  {
    id: '20260607',
    date: '06.07 (일)',
    checkIn: '13:00',
    checkOut: '22:00',
    workTime: '8시간',
    breakTime: '1시간',
    timeline: [
      { time: '13:00', event: '출근', type: 'IN' },
      { time: '18:00', event: '휴게', type: 'BREAK' },
      { time: '19:00', event: '복귀', type: 'RESUME' },
      { time: '22:00', event: '퇴근', type: 'OUT' },
    ],
  },
  {
    id: '20260606',
    date: '06.06 (토)',
    checkIn: '09:00',
    checkOut: '—',
    workTime: '근무 진행 중',
    breakTime: '—',
    timeline: [{ time: '09:00', event: '출근', type: 'IN' }],
  },
  {
    id: '20260605',
    date: '06.05 (금)',
    checkIn: '—',
    checkOut: '—',
    workTime: '미출근',
    breakTime: '—',
    timeline: [],
  },
];

function statusOf(d: AttendanceDetail): AttendanceRecord['status'] {
  if (d.checkIn === '—') return 'ABSENT';
  if (d.checkOut === '—') return 'WORKING';
  return 'DONE';
}

export function attendanceList(): AttendanceRecord[] {
  return ATTENDANCE.map((d) => {
    const status = statusOf(d);
    return {
      id: d.id,
      date: d.date,
      timeRange: status === 'ABSENT' ? '—' : `${d.checkIn} ~ ${d.checkOut}`,
      totalLabel:
        status === 'DONE'
          ? `총 ${d.workTime}`
          : status === 'WORKING'
            ? '근무 진행 중'
            : '미출근',
      status,
    };
  });
}

export function attendanceDetail(id: string): AttendanceDetail | undefined {
  return ATTENDANCE.find((d) => d.id === id);
}

// --- 홈 대시보드 -------------------------------------------------------------

export function homeDashboard(): HomeDashboard {
  const recent = buildPayslip('2026-05'); // 최근 정산 = 지난달

  return {
    userName: PROFILE.userName,
    workplaceName: PROFILE.workplaceName,
    today: {
      checkInTime: '16:47:45',
      working: true,
      workedLabel: '총 4시간 12분',
    },
    monthly: {
      totalHours: 96,
      expectedPay: 96 * HOURLY_WAGE,
      nightHours: 12,
      weeklyHolidayCount: 1,
    },
    recentNetPay: recent.netPay,
  };
}
