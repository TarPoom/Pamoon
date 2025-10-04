let currentPrice = 1000;
let timeLeft = 60; // วินาที
const timerEl = document.getElementById('timer');
const priceEl = document.getElementById('price');

function countdown() {
  if (timeLeft > 0) {
    timeLeft--;
    timerEl.textContent = `เหลือเวลา: ${timeLeft} วินาที`;
    setTimeout(countdown, 1000);
  } else {
    timerEl.textContent = "หมดเวลาประมูลแล้ว!";
  }
}

function placeBid() {
  const bid = parseInt(document.getElementById('bid').value);
  if (bid > currentPrice) {
    currentPrice = bid;
    priceEl.textContent = `ราคาปัจจุบัน: ${currentPrice} บาท`;
    alert("เสนอราคาสำเร็จ!");
  } else {
    alert("ราคาต้องมากกว่าราคาปัจจุบัน!");
  }
}

window.onload = countdown;
