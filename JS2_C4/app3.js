// 'letter1'이라는 상수를 선언하고, 생일 축하 메시지 문자열을 할당합니다.
const letter1 = "생일 축하드려요. 올해도 내년도 항상 건강하고 행복하세요!";

// String.prototype.repeat() 메서드를 사용하여 "할아버지!" 문자열을 3번 반복합니다.
// 결과적으로 "할아버지!할아버지!할아버지!" 라는 문자열이 'greeting' 상수에 저장됩니다.
const greeting = "할아버지!".repeat(3);

// String.prototype.replace() 메서드를 사용하여 'letter1' 문자열에서 "생일"이라는 단어를 "생신"으로 바꿉니다.
// replace()는 원본 문자열을 변경하지 않고, 새로운 문자열을 반환합니다.
// 'newLetter1'에는 "생신 축하드려요. ..." 메시지가 저장됩니다.
const newLetter1 = letter1.replace("생일", "생신");

// 템플릿 리터럴(백틱 ``)을 사용하여 여러 문자열 변수와 리터럴을 하나로 조합합니다.
// 위에서 만든 'greeting'과 'newLetter1'을 합쳐 최종 메시지를 만듭니다.
const finalMessage = `${greeting}${newLetter1}! -민준이 올름-`;

// 최종적으로 완성된 메시지를 콘솔에 출력합니다.
console.log(finalMessage);
