// 'isRaining'이라는 이름의 상수를 선언하고, boolean 값 'true'를 할당합니다.
// 이 값은 현재 비가 오고 있는 상태를 나타냅니다.
const isRaining = true;

// 먼저, 'isRaining' 변수의 타입이 'boolean'인지 확인합니다.
// typeof 연산자는 변수의 데이터 타입을 문자열로 반환합니다. (예: "boolean", "number", "string")
// 이처럼 타입을 먼저 검사하면 예기치 않은 타입의 값이 들어왔을 때 오류를 방지할 수 있습니다.
if (typeof isRaining === "boolean") {
  // 'isRaining'의 값이 true이므로, 이 if 블록 안의 코드가 실행됩니다.
  if (isRaining) {
    console.log("우산을 챙기세요.");
  } else {
    // 만약 isRaining이 false였다면 이 코드가 실행됩니다.
    console.log("우산이 필요하지 않아요.");
  }
} else {
  // 만약 'isRaining' 변수의 타입이 boolean이 아니었다면 이 코드가 실행됩니다.
  console.log("boolean 값이 아닙니다.");
}
