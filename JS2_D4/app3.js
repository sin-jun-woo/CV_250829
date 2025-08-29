// 'goalDay1'이라는 상수를 선언하고, "2023-10-21" 날짜를 나타내는 Date 객체를 생성하여 할당합니다.
const goalDay1 = new Date("2023-10-21");

// Date.prototype.getDay() 메서드를 사용하여 'goalDay1'이 무슨 요일인지 알아냅니다.
// getDay()는 일요일(0)부터 토요일(6)까지를 나타내는 숫자를 반환합니다.
// 2023년 10월 21일은 토요일이므로, 'dayOfTheWeek'에는 숫자 6이 저장됩니다.
const dayOfTheWeek = goalDay1.getDay();

// if-else if 문을 사용하여 'dayOfTheWeek'의 값에 따라 다른 메시지를 콘솔에 출력합니다.
if (dayOfTheWeek === 0) {
  console.log("일요일 입니다!");
} else if (dayOfTheWeek === 1) {
  console.log("월요일 입니다!");
} else if (dayOfTheWeek === 2) {
  console.log("화요일 입니다!");
} else if (dayOfTheWeek === 3) {
  console.log("수요일 입니다!");
} else if (dayOfTheWeek === 4) {
  console.log("목요일 입니다!");
} else if (dayOfTheWeek === 5) {
  console.log("금요일 입니다!");
} else {
  // dayOfTheWeek가 0~5가 아닌 경우, 즉 6일 경우 이 코드가 실행됩니다.
  console.log("토요일 입니다!");
}
