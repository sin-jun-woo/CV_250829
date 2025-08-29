// 'userProfile'이라는 이름의 상수 객체(object)를 선언합니다.
// 이 객체는 사용자의 프로필 정보를 여러 속성(property)으로 담고 있습니다.
const userProfile = {
  // 'firstName' 속성에 문자열 "유진"을 할당합니다.
  firstName: "유진",
  // 'lastName' 속성에 문자열 "박"을 할당합니다.
  lastName: "박",
  // 'nickname' 속성에 'null' 값을 할당합니다.
  // 'null'은 값이 "존재하지 않음" 또는 "비어 있음"을 의도적으로 명시할 때 사용됩니다.
  // 이는 값이 아직 할당되지 않은 상태인 'undefined'와는 구분됩니다.
  nickname: null,
};

// userProfile 객체의 firstName 속성 값("유진")을 콘솔에 출력합니다.
console.log(userProfile.firstName);
// userProfile 객체의 lastName 속성 값("박")을 콘솔에 출력합니다.
console.log(userProfile.lastName);
// userProfile 객체의 nickname 속성 값(null)을 콘솔에 출력합니다.
console.log(userProfile.nickname);
