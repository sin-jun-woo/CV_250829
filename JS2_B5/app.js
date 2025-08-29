// 'person'이라는 이름의 상수(const) 객체(object)를 선언합니다.
// 객체는 '키(key): 값(value)' 형태의 속성(property)들로 구성된 데이터 모음입니다.
// const로 선언된 객체는 다른 객체로 재할당될 수는 없지만, 내부 속성의 값은 변경할 수 있습니다.
const person = {
  name: "수연", // name이라는 키에 "수연"이라는 문자열 값을 가집니다.
  age: 20, // age라는 키에 20이라는 숫자 값을 가집니다.
  gender: "female", // gender라는 키에 "female"이라는 문자열 값을 가집니다.
  major: "design", // major라는 키에 "design"이라는 문자열 값을 가집니다.
};

// console.log를 사용하여 콘솔에 문자열을 출력합니다.
// 백틱(``)으로 감싸진 문자열은 '템플릿 리터럴'이라고 부릅니다.
// 템플릿 리터럴 안에서는 ${...} 구문을 사용하여 변수나 표현식의 값을 쉽게 삽입할 수 있습니다.
// person.name은 person 객체의 name 속성 값("수연")에 접근하는 '점 표기법'입니다.
// person.major는 person 객체의 major 속성 값("design")에 접근합니다.
console.log(`안녕? 이름은 ${person.name}이고 전공은 ${person.major}이야.`);
