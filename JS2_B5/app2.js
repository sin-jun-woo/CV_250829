// 'aboutMe'라는 이름의 상수(const) 객체(object)를 선언합니다.
// 객체는 '이름(key): 값(value)' 형태의 속성(property)들로 구성됩니다.
const aboutMe = {
  name: "지훈", // name이라는 키에 "지훈"이라는 문자열 값을 가집니다.
  height: 180, // height라는 키에 180이라는 숫자 값을 가집니다.
  hobby: "soccer", // hobby라는 키에 "soccer"라는 문자열 값을 가집니다.
};

// console.log를 사용하여 콘솔에 문자열을 출력합니다.
// 백틱(``)으로 감싸진 문자열은 '템플릿 리터럴'이라고 부릅니다.
// 템플릿 리터럴 안에서는 ${...}를 사용하여 변수나 표현식의 값을 쉽게 넣을 수 있습니다.
// aboutMe["hobby"]는 aboutMe 객체의 'hobby'라는 속성 값("soccer")에 접근하는 '대괄호 표기법'입니다.
console.log(`반가워. 나의 취미는 ${aboutMe["hobby"]}야`);
