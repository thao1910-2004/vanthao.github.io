// Khi form được submit
document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector("form");

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault(); // Ngăn chặn gửi form thật sự
      alert("Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi sớm.");
      form.reset(); // Xóa dữ liệu trong form sau khi gửi
    });
  }
});
