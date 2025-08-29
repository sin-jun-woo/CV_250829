// 'goalDay'라는 이름의 상수를 선언하고, "2023-10-21" 날짜를 나타내는 Date 객체를 생성하여 할당합니다.
const goalDay = new Date("2023-10-21");

// Date.prototype.getFullYear() 메서드를 사용하여 'goalDay' 객체에서 연도(4자리)를 추출합니다. 결과: 2023
const year = goalDay.getFullYear();

// Date.prototype.getMonth() 메서드를 사용하여 월을 추출합니다.
// getMonth()는 0부터 11까지의 숫자(0=1월, 1=2월, ...)를 반환하므로,
// 우리가 일반적으로 사용하는 월(1~12)로 맞추기 위해 1을 더해줍니다. 결과: 9 + 1 = 10
const month = goalDay.getMonth() + 1;

// Date.prototype.getDate() 메서드를 사용하여 날짜(일)를 추출합니다. 결과: 21
const day = goalDay.getDate();

// 템플릿 리터럴(백틱 ``)을 사용하여 추출한 년, 월, 일 정보를 조합하여
// "다이어트 끝나는 날: 2023년 10월 21일" 형식의 문자열을 콘솔에 출력합니다.
console.log(`다이어트 끝나는 날: ${year}년 ${month}월 ${day}일`);
