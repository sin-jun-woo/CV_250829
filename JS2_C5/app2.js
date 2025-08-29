// 'sentence'라는 이름의 상수를 선언하고, 애국가 1절의 일부를 문자열로 할당합니다.
const sentence =
  "동해 물과 백두산이 마르고 닭도록 하느님이 보우하사 우리나라 만세";

// String.prototype.slice() 메서드를 사용하여 문자열의 일부를 추출합니다.
// slice()에 음수 값을 인자로 전달하면, 문자열의 끝에서부터 위치를 셉니다.
// slice(-7)은 문자열의 끝에서 7번째 문자부터 끝까지를 잘라냅니다.
// 그 결과 "우리나라 만세"라는 문자열이 'extractedWord' 상수에 저장됩니다.
const extractedWord = sentence.slice(-7);

// 'extractedWord'에 저장된, 추출된 문자열을 콘솔에 출력합니다.
console.log(extractedWord);
