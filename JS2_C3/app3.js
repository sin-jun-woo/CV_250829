// 'hello'라는 이름의 화살표 함수(Arrow function)를 선언합니다.
// 이 함수는 매개변수가 없으며, 'Hello, Arrow function'이라는 문자열을 반환(return)합니다.
// 함수 본문이 중괄호 `{}`로 묶여 있을 때는 'return' 키워드를 명시적으로 사용해야 합니다.
const hello = () => {
  return "Hello, Arrow function";
};

// 'multiplyByTwo'라는 이름의 화살표 함수를 선언합니다.
// 이 함수는 'n'이라는 하나의 매개변수를 받습니다.
// 함수 본문이 한 줄이고 중괄호와 return 키워드가 없는 경우, 그 줄의 실행 결과가 자동으로 반환됩니다.
// 따라서 'return n * 2;'와 동일하게 동작하는 간결한 표현입니다.
const multiplyByTwo = (n) => n * 2;

// hello 함수를 호출하고, 그 반환값을 콘솔에 출력합니다.
console.log(hello());

// multiplyByTwo 함수에 인자(argument)로 3을 전달하여 호출하고,
// 그 반환값(3 * 2 = 6)을 콘솔에 출력합니다.
console.log(multiplyByTwo(3));
