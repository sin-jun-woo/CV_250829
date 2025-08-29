// 사용자 정보(이름, 전화번호)가 담긴 객체들의 배열입니다.
const userInfos = [
  { name: "임지현", phoneNumber: "01012345678" },
  { name: "김동준", phoneNumber: "01000003848" },
  { name: "신진욱", phoneNumber: "01012342929" },
  { name: "최유진", phoneNumber: "01012341234" },
  { name: "소주연", phoneNumber: "01009990222" },
  { name: "남궁민수", phoneNumber: "01003017788" },
  { name: "오예린", phoneNumber: "01012254567" },
  { name: "최진", phoneNumber: "01012250987" },
  { name: "서형식", phoneNumber: "01012344321" },
  { name: "김동하", phoneNumber: "01014251988" },
];

// 사용자 정보 배열을 받아, 이름과 전화번호를 마스킹 처리하는 화살표 함수입니다.
const maskUserInfos = (userInfos) => {
  // 마스킹 처리된 사용자 정보를 저장할 새로운 배열을 초기화합니다.
  const maskedUserInfos = [];

  // userInfos 배열의 각 요소를 순회하기 위해 for 반복문을 사용합니다.
  for (let i = 0; i < userInfos.length; i++) {
    // 현재 순회 중인 사용자 객체를 'user' 상수에 할당하여 가독성을 높입니다.
    const user = userInfos[i];

    // 이름을 마스킹합니다. 첫 글자를 제외한 나머지 글자 수만큼 '*'를 반복하여 붙입니다.
    // 예: "임지현" -> "임**"
    const maskedName = user.name[0] + "*".repeat(user.name.length - 1);

    // 전화번호를 마스킹합니다. 중간 4자리를 '****'로 바꿉니다.
    // slice() 메서드를 사용하여 앞 3자리와 뒤 4자리를 추출하고, 그 사이에 '****'를 넣습니다.
    // 예: "01012345678" -> "010****5678"
    const maskedPhoneNumber =
      user.phoneNumber.slice(0, 3) + "****" + user.phoneNumber.slice(7, 11);

    // 마스킹 처리된 이름과 전화번호로 새로운 객체를 만들어 maskedUserInfos 배열에 추가(push)합니다.
    maskedUserInfos.push({ name: maskedName, phoneNumber: maskedPhoneNumber });
  }

  // 마스킹 처리가 완료된 새로운 배열을 반환합니다.
  return maskedUserInfos;
};

// maskUserInfos 함수에 원본 데이터(userInfos)를 인자로 전달하여 호출하고,
// 반환된 마스킹 처리된 배열을 콘솔에 출력합니다.
console.log(maskUserInfos(userInfos));
