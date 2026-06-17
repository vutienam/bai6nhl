// ===== Bài 1: JavaScript =====

// 1) Tạo danh sách Ngày 01-31 và Tháng 01-12 cho select
window.onload = function () {
  var selNgay = document.getElementById("ngay");
  var selThang = document.getElementById("thang");
  for (var i = 1; i <= 31; i++) {
    var so = (i < 10 ? "0" : "") + i;
    selNgay.options.add(new Option(so, so));
    if (i <= 12) selThang.options.add(new Option("Tháng " + so, so));
  }
};

// 2) Kiểm tra dữ liệu khi bấm "Đăng ký"
function kiemTra() {
  var hoten = document.getElementById("hoten");
  var email = document.getElementById("email");
  var ten = document.getElementById("tendangnhap");
  var mk = document.getElementById("matkhau");
  var mk2 = document.getElementById("nhaplai");
  var loi = [];

  // Xóa đánh dấu lỗi cũ
  [hoten, email, ten, mk, mk2].forEach(function (o) { o.classList.remove("error"); });

  if (hoten.value.trim() === "") { loi.push("Họ và tên không được trống"); hoten.classList.add("error"); }

  // Kiểm tra email hợp lệ bằng biểu thức chính quy (regex)
  var reEmail = /^[\w.+-]+@[\w-]+(\.[\w-]+)+$/;
  if (!reEmail.test(email.value.trim())) { loi.push("Email không hợp lệ"); email.classList.add("error"); }

  if (ten.value.trim() === "") { loi.push("Tên đăng nhập không được trống"); ten.classList.add("error"); }
  if (mk.value.length < 6) { loi.push("Mật khẩu phải có ít nhất 6 ký tự"); mk.classList.add("error"); }
  if (mk.value !== mk2.value) { loi.push("Nhập lại mật khẩu không khớp"); mk2.classList.add("error"); }

  if (loi.length > 0) {
    alert("Vui lòng kiểm tra:\n- " + loi.join("\n- "));
    return false;          // chặn submit
  }
  alert("Đăng ký thành công! Chào mừng " + hoten.value);
  return false;            // demo: không gửi đi đâu cả
}
