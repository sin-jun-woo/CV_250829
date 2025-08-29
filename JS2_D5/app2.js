// 'peach'라는 이름의 상수를 선언하고, 복숭아의 재고 수량 14를 할당합니다.
const peach = 14;
// 'strawberry'라는 이름의 상수를 선언하고, 딸기의 재고 수량 26을 할당합니다.
const strawberry = 26;

// 'isReturnFruit'라는 이름의 화살표 함수를 선언합니다.
// 이 함수는 'remainFruit'(남은 과일 수량)이라는 하나의 매개변수를 받습니다.
const isReturnFruit = (remainFruit) => {
  // 삼항 연산자를 사용하여 조건에 따라 다른 동작을 수행합니다.
  // 조건 ? 참일_때_실행 : 거짓일_때_실행;
  // 1. 조건: remainFruit >= 15
  //    남은 과일 수량이 15개 이상인지 확인합니다.
  // 2. 참일 때 실행: console.log("반품합시다")
  //    조건이 참이면 "반품합시다"를 콘솔에 출력합니다.
  // 3. 거짓일 때 실행: console.log("남겨둡시다")
  //    조건이 거짓이면 "남겨둡시다"를 콘솔에 출력합니다.
  remainFruit >= 15 ? console.log("반품합시다") : console.log("남겨둡시다");
};

// isReturnFruit 함수를 호출하면서 인자로 peach(14)를 전달합니다.
// 14 >= 15는 거짓이므로 "남겨둡시다"가 출력됩니다.
isReturnFruit(peach);

// isReturnFruit 함수를 호출하면서 인자로 strawberry(26)를 전달합니다.
// 26 >= 15는 참이므로 "반품합시다"가 출력됩니다.
isReturnFruit(strawberry);
