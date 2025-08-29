// 'apple1'이라는 이름의 상수를 선언하고, 숫자 3을 할당합니다.
const apple1 = 3;
// 'banana1'이라는 이름의 상수를 선언하고, 숫자 2를 할당합니다.
const banana1 = 2;
// 'strawberry1'이라는 이름의 상수를 선언하고, 숫자 4를 할당합니다.
const strawberry1 = 4;

// 'isEvenNumber'라는 이름의 함수를 선언합니다.
// 이 함수는 'fruitCount'라는 하나의 매개변수(숫자)를 받습니다.
function isEvenNumber(fruitCount) {
  // 삼항 연산자(Ternary Operator)를 사용하여 짝수/홀수를 판별합니다.
  // 조건 ? 참일_때_값 : 거짓일_때_값;
  // 1. 조건: fruitCount % 2 === 0
  //    '%'는 나머지 연산자입니다. 숫자를 2로 나누었을 때 나머지가 0이면 짝수입니다.
  // 2. 참일 때 값: "짝수입니다"
  //    조건이 참(true)이면, "짝수입니다" 문자열이 'result' 상수에 할당됩니다.
  // 3. 거짓일 때 값: "홀수입니다"
  //    조건이 거짓(false)이면, "홀수입니다" 문자열이 'result' 상수에 할당됩니다.
  const result = fruitCount % 2 === 0 ? "짝수입니다" : "홀수입니다";

  // 판별된 결과('result')를 콘솔에 출력합니다.
  console.log(result);
}

// isEvenNumber 함수를 호출하면서 인자로 apple1(3)을 전달합니다. (3 % 2는 1이므로 "홀수입니다" 출력)
isEvenNumber(apple1);
// isEvenNumber 함수를 호출하면서 인자로 banana1(2)을 전달합니다. (2 % 2는 0이므로 "짝수입니다" 출력)
isEvenNumber(banana1);
// isEvenNumber 함수를 호출하면서 인자로 strawberry1(4)을 전달합니다. (4 % 2는 0이므로 "짝수입니다" 출력)
isEvenNumber(strawberry1);
