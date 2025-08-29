// 고객의 구매 내역을 담고 있는 배열입니다.
// 각 요소는 구매한 상품의 카테고리와 가격을 담은 객체입니다.
const purchasedList = [
  { category: "여성복", price: 12000 },
  { category: "남성복", price: 18500 },
  { category: "신발", price: 23000 },
  { category: "여성복", price: 19000 },
  { category: "신발", price: 5500 },
  { category: "남성복", price: 39000 },
  { category: "여성복", price: 80000 },
  { category: "남성복", price: 170000 },
  { category: "신발", price: 19500 },
  { category: "남성복", price: 50000 },
  { category: "신발", price: 14000 },
  { category: "신발", price: 9500 },
  { category: "여성복", price: 24000 },
  { category: "신발", price: 14000 },
  { category: "남성복", price: 33000 },
  { category: "여성복", price: 88500 },
  { category: "신발", price: 13000 },
  { category: "여성복", price: 39500 },
  { category: "남성복", price: 13000 },
  { category: "여성복", price: 93000 },
];

// 적립될 총 포인트를 저장할 변수입니다. 0으로 초기화합니다.
let point = 0;
// 고객의 등급을 저장할 변수입니다. 빈 문자열로 초기화합니다.
let grade = "";

// if-else if-else 문을 사용하여 구매 횟수(배열의 길이)에 따라 고객 등급을 결정합니다.
if (purchasedList.length >= 20) {
  // 구매 횟수가 20번 이상이면 'VIP' 등급을 부여합니다.
  grade = "VIP";
} else if (purchasedList.length >= 10) {
  // 구매 횟수가 10번 이상 20번 미만이면 'Gold' 등급을 부여합니다.
  grade = "Gold";
} else if (purchasedList.length >= 5) {
  // 구매 횟수가 5번 이상 10번 미만이면 'Silver' 등급을 부여합니다.
  grade = "Silver";
} else {
  // 구매 횟수가 5번 미만이면 'Bronze' 등급을 부여합니다.
  grade = "Bronze";
}

// for 반복문을 사용하여 purchasedList 배열의 모든 요소를 순회합니다.
for (let i = 0; i < purchasedList.length; i++) {
  // switch 문을 사용하여 현재 순회 중인 상품의 카테고리(purchasedList[i].category)를 확인합니다.
  switch (purchasedList[i].category) {
    // 카테고리가 '여성복'인 경우
    case "여성복":
      // 가격의 3%를 포인트에 누적합니다.
      point += purchasedList[i].price * 0.03;
      break; // switch 문을 종료합니다.

    // 카테고리가 '남성복'인 경우
    case "남성복":
      // 가격의 2%를 포인트에 누적합니다.
      point += purchasedList[i].price * 0.02;
      break; // switch 문을 종료합니다.

    // '여성복', '남성복' 이외의 모든 카테고리('신발' 등)인 경우
    default:
      // 가격의 1%를 포인트에 누적합니다.
      point += purchasedList[i].price * 0.01;
      break; // switch 문을 종료합니다.
  }
}

// 템플릿 리터럴을 사용하여 최종 계산된 등급과 포인트를 콘솔에 출력합니다.
// point는 소수점을 포함할 수 있으므로, 실제 서비스에서는 Math.floor() 등으로 정수 처리를 해주는 것이 좋습니다.
console.log(`당신의 등급은 '${grade}', 포인트는 '${point}원' 입니다.`);
