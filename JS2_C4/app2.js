// 'letter'라는 이름의 상수를 선언하고, 감사 편지 내용의 문자열을 할당합니다.
const letter =
  "과학 선생님, 정말 감사했습니다. 올해도 건강하세요! 항상 뵙고 싶어요";

// String.prototype.replace() 메서드를 사용합니다.
// 'letter' 문자열에서 첫 번째로 발견되는 "과학"이라는 단어를 "영어"로 교체합니다.
// replace() 메서드는 원본 문자열('letter')을 변경하지 않고,
// 변경된 새로운 문자열을 반환하므로 'newLetter'라는 새로운 상수에 저장합니다.
const newLetter = letter.replace("과학", "영어");

// 'newLetter'에 저장된, "과학"이 "영어"로 바뀐 새로운 문자열을 콘솔에 출력합니다.
console.log(newLetter);
