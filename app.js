const hourEl = document.querySelector(".hour");
const minuteEl = document.querySelector(".minute");
const secondEl = document.querySelector(".second");

// console.log(hourEl);

function updateClock() {
  const currentDate = new Date();
  //   setTimeout(updateClock, 1000);
  //  console.log(currentDate);
  const hour = currentDate.getHours();
  const minute = currentDate.getMinutes();
  const second = currentDate.getSeconds();
  //   console.log(hour, minute, second);

  const hourDeg = (hour % 12) * 30 + (minute / 60) * 30;
  hourEl.style.transform = `rotate(${hourDeg}deg)`;

  const minuteDeg = (minute / 60) * 360 + (second / 60) * 6;
  minuteEl.style.transform = `rotate(${minuteDeg}deg)`;

  const secondDeg = (second / 60) * 360;
  secondEl.style.transform = `rotate(${secondDeg}deg)`;
}

// updateClock();

setInterval(updateClock, 1000);
updateClock();
