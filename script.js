const form = document.querySelector("#loginForm");
const notice = document.querySelector("#demoNotice");
const phishingAlert = document.querySelector("#phishingAlert");
const closeAlert = document.querySelector("#closeAlert");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  form.reset();
  notice.textContent = "큐싱 위험 경고가 표시되었습니다. 로그인 요청은 보내지 않았습니다.";
  phishingAlert.classList.add("is-visible");
  closeAlert.focus();
});

closeAlert.addEventListener("click", () => {
  phishingAlert.classList.remove("is-visible");
});
