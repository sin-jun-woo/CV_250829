// 'apple'이라는 이름의 상수를 선언하고, 숫자 50을 할당합니다.
const apple = 50;
// 'banana'라는 이름의 상수를 선언하고, 숫자 37을 할당합니다.
const banana = 37;

// 삼항 연산자를 사용하여 'mainFruit' 상수에 값을 할당합니다.
// 문법: 조건 ? 참일_때_값 : 거짓일_때_값;
// 1. 조건: apple > banana (50 > 37) -> 이 조건은 참(true)입니다.
// 2. 참일 때 값: "apple"
//    조건이 참이므로, "apple" 문자열이 'mainFruit' 상수에 할당됩니다.
// 3. 거짓일 때 값: "banana"
//    만약 조건이 거짓이었다면 "banana"가 할당되었을 것입니다.
const mainFruit = apple > banana ? "apple" : "banana";

// 'mainFruit'에 할당된 값("apple")을 콘솔에 출력합니다.
console.log(mainFruit);
