// 'addNumbers1'이라는 이름의 함수를 '함수 표현식(Function Expression)'으로 선언합니다.
// function 키워드를 사용하여 만든 익명 함수를 상수 'addNumbers1'에 할당하는 방식입니다.
// 이 함수는 매개변수 a와 b를 받아 그 합을 반환합니다.
const addNumbers1 = function (a, b) {
  return a + b;
};

// 'substractNumbers'라는 이름의 함수를 '화살표 함수(Arrow Function)'로 선언합니다.
// 화살표(=>)를 사용하여 함수를 정의하며, 더 간결한 문법을 제공합니다.
// 이 함수는 매개변수 a와 b를 받아 그 차를 반환합니다.
const substractNumbers = (a, b) => {
  return a - b;
};

// addNumbers1 함수를 인자 4와 3으로 호출하고, 그 결과(7)를 콘솔에 출력합니다.
console.log(addNumbers1(4, 3));
// substractNumbers 함수를 인자 5와 2로 호출하고, 그 결과(3)를 콘솔에 출력합니다.
console.log(substractNumbers(5, 2));
