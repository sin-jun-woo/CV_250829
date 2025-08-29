// 쇼핑몰 회원들의 정보를 담고 있는 배열입니다.
// 각 회원은 id, 가입일(joinedAt), 구매 여부(hasPurchased) 정보를 객체로 가집니다.
const members = [
  {
    id: "js230",
    joinedAt: "2022-11-10",
    hasPurchased: true,
  },
  {
    id: "mai15",
    joinedAt: "2023-01-20",
    hasPurchased: true,
  },
  {
    id: "porori0503",
    joinedAt: "2022-11-24",
    hasPurchased: true,
  },
  {
    id: "air100",
    joinedAt: "2023-01-02",
    hasPurchased: true,
  },
  {
    id: "ko01",
    joinedAt: "2023-02-05",
    hasPurchased: true,
  },
  {
    id: "happy0011",
    joinedAt: "2022-11-21",
    hasPurchased: true,
  },
  {
    id: "reviewking",
    joinedAt: "2022-12-01",
    hasPurchased: true,
  },
  {
    id: "rose0524",
    joinedAt: "2022-12-10",
    hasPurchased: true,
  },
  {
    id: "beauty2023",
    joinedAt: "2022-12-20",
    hasPurchased: true,
  },
  {
    id: "high11",
    joinedAt: "2022-12-31",
    hasPurchased: false,
  },
  {
    id: "yebinlove",
    joinedAt: "2023-01-03",
    hasPurchased: true,
  },
  {
    id: "reviewjjang",
    joinedAt: "2023-01-12",
    hasPurchased: false,
  },
  {
    id: "hello",
    joinedAt: "2023-01-24",
    hasPurchased: false,
  },
  {
    id: "simple",
    joinedAt: "2023-01-30",
    hasPurchased: true,
  },
  {
    id: "white0011",
    joinedAt: "2023-02-05",
    hasPurchased: true,
  },
  {
    id: "ybd111",
    joinedAt: "2023-02-17",
    hasPurchased: true,
  },
  {
    id: "0505apple",
    joinedAt: "2023-02-25",
    hasPurchased: false,
  },
  {
    id: "12new22",
    joinedAt: "2023-03-01",
    hasPurchased: true,
  },
  {
    id: "drop",
    joinedAt: "2023-03-08",
    hasPurchased: true,
  },
  {
    id: "salequeen11",
    joinedAt: "2023-03-16",
    hasPurchased: true,
  },
  {
    id: "soldout00",
    joinedAt: "2023-03-20",
    hasPurchased: false,
  },
  {
    id: "vhasual",
    joinedAt: "2022-12-31",
    hasPurchased: true,
  },
  {
    id: "yb1293",
    joinedAt: "2023-02-25",
    hasPurchased: true,
  },
];

// 쿠폰을 받을 회원들의 ID를 저장할 빈 배열을 선언합니다.
const couponReceiverList = [];

// for 반복문을 사용하여 모든 회원 정보를 순회합니다.
for (let i = 0; i < members.length; i++) {
  // 기준이 되는 날짜(오늘)를 2023년 4월 15일로 설정합니다.
  const today = new Date("2023-04-15");
  // 현재 순회 중인 회원의 가입일을 Date 객체로 변환합니다.
  const joinedAt = new Date(members[i].joinedAt);

  // 기준일과 가입일의 차이를 밀리초(ms)로 계산한 후, 일(day) 단위로 변환합니다.
  // (24시간 * 60분 * 60초 * 1000밀리초 = 하루의 총 밀리초)
  const daysSinceJoined = (today - joinedAt) / (24 * 60 * 60 * 1000);

  // 삼항 연산자를 사용하여 쿠폰 발송 조건을 확인합니다.
  // 조건: 가입한 지 100일 이상 경과했고(>=) 그리고(&&) 구매 이력이 있는가(true)?
  daysSinceJoined >= 100 && members[i].hasPurchased
    ? couponReceiverList.push(members[i].id) // 조건이 참이면, 회원의 ID를 couponReceiverList에 추가합니다.
    : null; // 조건이 거짓이면, 아무것도 하지 않습니다.
}

// 최종적으로 필터링된 쿠폰 발송 대상자 ID 목록을 콘솔에 출력합니다.
console.log(couponReceiverList);
