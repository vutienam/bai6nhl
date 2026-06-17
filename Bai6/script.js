// ===== Bài 6: CRUD với fake REST API https://dummyjson.com/todos =====
// Lưu ý: DummyJSON là API "giả lập" - các thao tác POST/PUT/DELETE
// trả về kết quả như thật nhưng KHÔNG lưu vĩnh viễn trên server.
// Vì vậy ta cập nhật mảng dsTodos ở client để giao diện phản ánh đúng.

var API = "https://dummyjson.com/todos";
var dsTodos = [];   // danh sách todos hiện tại ở client

// ---------- READ: đọc danh sách todos ----------
function docDanhSach() {
  fetch(API + "?limit=10")                 // lấy 10 todo đầu tiên
    .then(function (res) { return res.json(); })
    .then(function (data) {
      dsTodos = data.todos;
      veBang();
    })
    .catch(function (err) { baoLoi(err); });
}

// Vẽ bảng từ mảng dsTodos
function veBang() {
  var tbody = document.querySelector("#tblTodos tbody");
  tbody.innerHTML = "";
  dsTodos.forEach(function (t) {
    var tr = document.createElement("tr");
    tr.innerHTML =
      "<td>" + t.id + "</td>" +
      "<td>" + t.todo + "</td>" +
      "<td class='" + (t.completed ? "done'>Đã hoàn thành" : "notdone'>Chưa hoàn thành") + "</td>" +
      "<td><button class='btn-edit' onclick='suaTodo(" + t.id + ")'>Sửa</button>" +
      "<button class='btn-del' onclick='xoaTodo(" + t.id + ")'>Xóa</button></td>";
    tbody.appendChild(tr);
  });
}

// ---------- CREATE / UPDATE: xử lý nút lưu ----------
function luuTodo() {
  var id = document.getElementById("todoId").value;
  var text = document.getElementById("todoText").value.trim();
  var done = document.getElementById("todoDone").value === "true";

  if (text === "") { alert("Vui lòng nhập nội dung công việc!"); return; }

  if (id === "") {
    // ----- CREATE: POST /todos/add -----
    fetch(API + "/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ todo: text, completed: done, userId: 1 })
    })
      .then(function (res) { return res.json(); })
      .then(function (data) {
        // API trả về todo mới kèm id; thêm vào đầu danh sách
        dsTodos.unshift(data);
        veBang();
        thongBao("Đã thêm mới (CREATE) thành công! ID = " + data.id);
        huyForm();
      })
      .catch(function (err) { baoLoi(err); });
  } else {
    // ----- UPDATE: PUT /todos/{id} -----
    fetch(API + "/" + id, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ todo: text, completed: done })
    })
      .then(function (res) { return res.json(); })
      .then(function (data) {
        // Cập nhật lại phần tử trong mảng client
        var t = dsTodos.find(function (x) { return x.id == id; });
        if (t) { t.todo = data.todo; t.completed = data.completed; }
        veBang();
        thongBao("Đã cập nhật (UPDATE) thành công todo ID = " + id);
        huyForm();
      })
      .catch(function (err) { baoLoi(err); });
  }
}

// Đổ dữ liệu lên form để sửa
function suaTodo(id) {
  var t = dsTodos.find(function (x) { return x.id == id; });
  if (!t) return;
  document.getElementById("todoId").value = t.id;
  document.getElementById("todoText").value = t.todo;
  document.getElementById("todoDone").value = t.completed ? "true" : "false";
  document.getElementById("formTitle").innerText = "Cập nhật công việc ID = " + t.id;
  document.getElementById("btnSave").innerText = "Cập nhật (UPDATE)";
}

// ---------- DELETE: DELETE /todos/{id} ----------
function xoaTodo(id) {
  if (!confirm("Bạn có chắc muốn xóa todo ID = " + id + "?")) return;
  fetch(API + "/" + id, { method: "DELETE" })
    .then(function (res) { return res.json(); })
    .then(function (data) {
      // Xóa khỏi mảng client
      dsTodos = dsTodos.filter(function (x) { return x.id != id; });
      veBang();
      thongBao("Đã xóa (DELETE) thành công todo ID = " + id);
    })
    .catch(function (err) { baoLoi(err); });
}

// ---------- Tiện ích ----------
function huyForm() {
  document.getElementById("todoId").value = "";
  document.getElementById("todoText").value = "";
  document.getElementById("todoDone").value = "false";
  document.getElementById("formTitle").innerText = "Thêm công việc mới";
  document.getElementById("btnSave").innerText = "Thêm mới (CREATE)";
}
function thongBao(s) { document.getElementById("thongbao").innerText = s; }
function baoLoi(err) {
  document.getElementById("thongbao").innerText = "Lỗi kết nối API: " + err;
  document.getElementById("thongbao").style.color = "red";
}

// Khi mở trang -> đọc danh sách (READ)
window.onload = docDanhSach;
