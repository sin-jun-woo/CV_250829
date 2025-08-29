// 'pasta'라는 이름의 변수를 let으로 선언하고, 숫자(number) 15000을 할당합니다.
let pasta = 15000;
// 'pizza'라는 이름의 변수를 let으로 선언하고, 문자열(string) "25000"을 할당합니다.
// 따옴표로 감싸져 있으므로 숫자가 아닌 문자열입니다.
let pizza = "25000";

// typeof 연산자를 사용하여 'pizza' 변수의 현재 데이터 타입을 확인하고 콘솔에 출력합니다.
// 이 시점에서는 "string"이 출력됩니다.
console.log(typeof pizza);

// 'pizza' 변수에 새로운 값, 숫자(number) 25000을 재할당합니다.
// 이로 인해 'pizza' 변수의 타입이 문자열(string)에서 숫자(number)로 변경됩니다.
pizza = 25000;

// 'pizza' 변수의 변경된 데이터 타입을 다시 확인하고 콘솔에 출력합니다.
// 이 시점에서는 "number"가 출력됩니다.
console.log(typeof pizza);

// 'pasta'(15000)와 'pizza'(25000)를 더한 결과를 콘솔에 출력합니다.
// 두 변수 모두 숫자 타입이므로, 산술 덧셈이 수행되어 40000이 출력됩니다.
console.log(pasta + pizza);
