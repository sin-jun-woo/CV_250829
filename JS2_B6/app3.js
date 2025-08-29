// 'category'라는 이름의 상수(const)를 선언하고, 문자열 "자유"를 할당합니다.
// 이 변수의 값에 따라 아래 switch 문의 동작이 결정됩니다.
const category = "자유";

// switch 문은 괄호 안의 변수(여기서는 'category')의 값을 평가합니다.
switch (category) {
  // category의 값이 "공지"와 일치할 경우 이 코드 블록을 실행합니다.
  case "공지":
    console.log("1. 공지사항 게시물입니다.");
    break; // break 키워드를 만나면 switch 문 실행을 멈추고 완전히 빠져나갑니다.

  // category의 값이 "이벤트"와 일치할 경우 이 코드 블록을 실행합니다.
  case "이벤트":
    console.log("2. 이벤트 게시물입니다.");
    break;

  // category의 값이 "자유"와 일치할 경우 이 코드 블록을 실행합니다.
  // 현재 category 변수의 값은 "자유"이므로, 이 부분이 실행됩니다.
  case "자유":
    console.log("3. 자유 게시물입니다.");
    break;

  // 위의 어떤 case와도 일치하는 값이 없을 경우, 이 default 블록이 실행됩니다.
  default:
    console.log("선택한 카테고리에 해당하는 게시물이 없습니다");
}
