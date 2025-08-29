// 'fruit'라는 이름의 상수를 선언하고, 문자열 "포도"를 할당합니다.
const fruit = "포도";
// 'fruitColor'라는 이름의 변수를 선언합니다. 아직 값이 할당되지 않은 상태입니다.
// switch 문 안에서 값이 할당될 예정이므로, 변경 가능한 let으로 선언했습니다.
let fruitColor;

// switch 문은 'fruit' 변수의 값을 평가하여,
// 그 값과 일치하는 case를 찾아 해당 코드 블록을 실행합니다.
switch (fruit) {
  // fruit의 값이 "바나나"일 경우 이 블록을 실행합니다.
  case "바나나":
    fruitColor = "노란색";
    break; // break를 만나면 switch 문을 완전히 빠져나갑니다.

  // fruit의 값이 "사과"일 경우 이 블록을 실행합니다.
  case "사과":
    fruitColor = "빨간색";
    break;

  // 위의 어떤 case와도 일치하지 않을 경우 이 default 블록을 실행합니다.
  // 현재 fruit의 값은 "포도"이므로, 이 코드가 실행됩니다.
  default:
    fruitColor = "알 수 없어요.";
    break;
}

// 템플릿 리터럴을 사용하여 최종적으로 완성된 문장을 콘솔에 출력합니다.
// fruit은 "포도", fruitColor는 "알 수 없어요."가 됩니다.
console.log(`${fruit}의 색깔은 ${fruitColor}입니다.`);
