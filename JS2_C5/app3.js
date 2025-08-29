// 'phoneNumber'라는 이름의 상수를 선언하고, 하이픈(-)이 없는 전화번호 문자열을 할당합니다.
const phoneNumber = "01012345678";

// String.prototype.slice() 메서드를 사용하여 전화번호의 첫 부분을 추출합니다.
// slice(0, 3)은 인덱스 0부터 3의 직전까지(인덱스 0, 1, 2)를 잘라냅니다. 결과: "010"
const firstPart = phoneNumber.slice(0, 3);

// slice() 메서드를 사용하여 전화번호의 중간 부분을 추출합니다.
// slice(3, 7)은 인덱스 3부터 7의 직전까지(인덱스 3, 4, 5, 6)를 잘라냅니다. 결과: "1234"
const secondPart = phoneNumber.slice(3, 7);

// slice() 메서드를 사용하여 전화번호의 마지막 부분을 추출합니다.
// slice(7, 11)은 인덱스 7부터 11의 직전까지(인덱스 7, 8, 9, 10)를 잘라냅니다. 결과: "5678"
const lastPart = phoneNumber.slice(7, 11);

// 템플릿 리터럴(백틱 ``)을 사용하여 추출한 각 부분 사이에 하이픈(-)을 넣어
// 일반적인 전화번호 형식으로 조합한 후, 콘솔에 출력합니다.
console.log(`${firstPart}-${secondPart}-${lastPart}`);
