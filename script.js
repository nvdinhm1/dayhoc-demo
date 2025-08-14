function chaoMung() {
  const ten = document.getElementById("ten").value.trim();
  const loiChao = document.getElementById("loichao");

  if (ten === "") {
    loiChao.style.color = "red";
    loiChao.textContent = "Vui lòng nhập tên trước!";
  } else {
    loiChao.style.color = "green";
    loiChao.textContent = `Xin chào, ${ten}! Chúc bạn học tốt 🎉`;
  }
}
