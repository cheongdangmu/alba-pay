/** 숫자를 '1,234원' 형식으로 포맷한다. */
export const won = (n: number) => `${n.toLocaleString('ko-KR')}원`;
