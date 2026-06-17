// ===== Bài 5: JavaScript =====
var A = [];      // mảng 2 chiều lưu giá trị bảng

// Tạo bảng m x n với số nguyên ngẫu nhiên 1..20
function taoBang() {
  var m = parseInt(document.getElementById("m").value);
  var n = parseInt(document.getElementById("n").value);
  if (isNaN(m) || isNaN(n) || m < 1 || n < 1) {
    alert("Vui lòng nhập m, n hợp lệ (>= 1)!");
    return;
  }
  A = [];
  for (var i = 0; i < m; i++) {
    A[i] = [];
    for (var j = 0; j < n; j++) {
      A[i][j] = Math.floor(Math.random() * 20) + 1;  // số ngẫu nhiên 1..20
    }
  }
  veBang();
}

// Vẽ bảng HTML từ mảng A.
// hamAn(i, j, giaTri) trả về true nếu ô đó cần ẩn giá trị + tô màu
function veBang(hamAn) {
  var mau = document.getElementById("mau").value;   // màu người dùng chọn (câu a)
  var html = "<table>";
  for (var i = 0; i < A.length; i++) {
    html += "<tr>";
    for (var j = 0; j < A[i].length; j++) {
      if (hamAn && hamAn(i, j, A[i][j])) {
        // Thay giá trị bằng khoảng trắng + tô màu đã chọn
        html += '<td style="background:' + mau + '">&nbsp;</td>';
      } else {
        html += "<td>" + A[i][j] + "</td>";
      }
    }
    html += "</tr>";
  }
  html += "</table>";
  document.getElementById("ketqua").innerHTML = html;
}

// Hàm kiểm tra số nguyên tố
function laNguyenTo(x) {
  if (x < 2) return false;
  for (var i = 2; i <= Math.sqrt(x); i++) {
    if (x % i === 0) return false;
  }
  return true;
}

// Câu b) Ẩn các ô là số nguyên tố
function cauA() {
  if (A.length === 0) { alert("Hãy tạo bảng trước!"); return; }
  veBang(function (i, j, v) { return laNguyenTo(v); });
}

// Câu c) Ẩn các ô KHÔNG nằm trên đường biên
// (biên = dòng đầu, dòng cuối, cột đầu, cột cuối)
function cauB() {
  if (A.length === 0) { alert("Hãy tạo bảng trước!"); return; }
  var m = A.length, n = A[0].length;
  veBang(function (i, j, v) {
    return i > 0 && i < m - 1 && j > 0 && j < n - 1;
  });
}

// Câu d) Ẩn các ô có (chỉ số dòng + chỉ số cột) là số chẵn
function cauC() {
  if (A.length === 0) { alert("Hãy tạo bảng trước!"); return; }
  veBang(function (i, j, v) { return (i + j) % 2 === 0; });
}

// Tạo bảng mặc định 5x4 khi mở trang (giống ví dụ trong đề)
window.onload = taoBang;
