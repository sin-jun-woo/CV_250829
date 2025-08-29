// 'addNumbers'라는 이름의 화살표 함수(Arrow Function)를 상수로 선언합니다.
// 이 함수는 'a'와 'b'라는 두 개의 매개변수(parameter)를 받습니다.
const addNumbers = (a, b) => {
  // 매개변수 a와 b를 더한 값을 반환(return)합니다.
  return a + b;
};

// addNumbers 함수를 호출하면서 인자(argument)로 2와 3을 전달합니다.
// 함수가 반환한 값(2 + 3 = 5)을 console.log를 통해 개발자 도구의 콘솔에 출력합니다.
console.log(addNumbers(2, 3));
