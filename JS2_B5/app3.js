// 'aboutJ'라는 이름의 상수 객체를 선언하고, '지훈'의 정보를 담습니다.
const aboutJ = {
  name: "지훈",
  like: "chicken", // 좋아하는 것을 "chicken"으로 설정합니다.
};

// 'aboutS'라는 이름의 상수 객체를 선언하고, '수연'의 정보를 담습니다.
const aboutS = {
  name: "수연",
  like: "pizza", // 좋아하는 것을 "pizza"로 설정합니다.
};

// 삼항 연산자(Ternary Operator)를 사용하여 조건을 확인하고 그에 따라 다른 코드를 실행합니다.
// 조건 ? 참일_때_실행 : 거짓일_때_실행;

// 조건: aboutJ 객체의 'like' 속성 값과 aboutS 객체의 'like' 속성 값이 같은지 비교합니다.
// aboutJ["like"]는 "chicken"이고, aboutS.like는 "pizza"이므로, "chicken" === "pizza"는 'false'가 됩니다.
// 참고: 객체 속성에 접근할 때 대괄호 표기법(aboutJ["like"])과 점 표기법(aboutS.like)을 모두 사용했습니다.
aboutJ["like"] === aboutS.like
  ? console.log("같이 밥 먹자") // 조건이 참일 경우 실행될 코드 (이 경우는 실행되지 않음)
  : console.log("다음에 밥 먹자."); // 조건이 거짓일 경우 실행될 코드 (이 코드가 실행됨)

/*
 * 실행 결과:
 * "다음에 밥 먹자."
 */
