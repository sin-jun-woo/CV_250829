// 'number'라는 이름의 상수를 선언하고, 숫자 2를 할당합니다.
const number = 2;

// switch 문은 'number' 변수의 값을 평가하여,
// 그 값과 일치하는 case를 찾아 해당 코드 블록을 실행합니다.
switch (number) {
  // number의 값이 1일 경우 이 블록을 실행합니다.
  case 1:
    console.log("숫자 1이 입력되었습니다.");
    break; // break를 만나면 switch 문을 완전히 빠져나갑니다.

  // number의 값이 2일 경우 이 블록을 실행합니다. (현재 이 코드가 실행됩니다.)
  case 2:
    console.log("숫자 2가 입력되었습니다.");
    break;

  // 위의 어떤 case와도 일치하지 않을 경우 이 default 블록을 실행합니다.
  default:
    console.log("다른 숫자가 입력되었습니다.");
    break; // 마지막 블록의 break는 필수는 아니지만, 일관성을 위해 넣는 것이 좋습니다.
}
