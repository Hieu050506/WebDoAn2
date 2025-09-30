
// Hàm load tài khoản và hiển thị
function LoadDataTaiKhoanList() {
    var listTaiKhoan = JSON.parse(localStorage.getItem('TaiKhoans')) || [];
    var str = "";
    var sl = 0;

    for (let taiKhoan of listTaiKhoan) {
        sl++;
        str += `
            <tr>
                <td>${taiKhoan.user}</td>
                <td>${taiKhoan.password}</td>
                <td>${taiKhoan.quyen}</td>
                <td>
                    <button type="button" class="btn-action" onclick="Suatk('${taiKhoan.user}')">Sửa</button>
                    <button type="button" class="btn-action" onclick="Xoatk('${taiKhoan.user}')">Xóa</button>
                </td>
            </tr>
        `;
    }

    $('#listlstaikhoan').html(str);
    $('#tonglstk').html(sl);
}

// Gọi hàm LoadDataTaiKhoanList khi trang được tải
LoadDataTaiKhoanList();


// Hàm thêm tài khoản mới
function Themtk() {
    var listTaiKhoan = JSON.parse(localStorage.getItem('TaiKhoans')) || [];
    
    var user = document.getElementById("user_tk").value;
    var password = document.getElementById("passwordtk").value;
    var quyen = document.getElementById("loaitk").value;

    // Validate dữ liệu đầu vào ở đây nếu cần

    // Kiểm tra nếu tài khoản đã tồn tại
    for (var tk of listTaiKhoan) {
        if (tk.user == user) {
            alert("Tài khoản đã tồn tại!");
            return;
        }
    }

    // Thêm tài khoản mới vào danh sách
    var taiKhoanMoi = {
       
        "user": user,
        "password": password,
        "quyen": quyen,
    };

    listTaiKhoan.push(taiKhoanMoi);
    localStorage.setItem('TaiKhoans', JSON.stringify(listTaiKhoan));
    alert('Thêm tài khoản thành công');
    LoadDataTaiKhoanList();
    //Làm mới form sau khi thêm tài khoản
    NhapMoitk();
}

// Hàm cập nhật thông tin tài khoản
function Capnhattk() {
    var listTaiKhoan = JSON.parse(localStorage.getItem('TaiKhoans')) || [];
   
    var user = document.getElementById("user_tk").value;
    var password = document.getElementById("passwordtk").value;
    var quyen = document.getElementById("loaitk").value;

    // Validate dữ liệu đầu vào ở đây nếu cần

    // Tìm kiếm tài khoản trong danh sách
    var taiKhoanCapNhat = listTaiKhoan.find(tk => tk.user == user);

    if (taiKhoanCapNhat) {
        // Cập nhật thông tin tài khoản
        taiKhoanCapNhat.user = user;
        taiKhoanCapNhat.password = password;
        taiKhoanCapNhat.quyen = quyen;

        localStorage.setItem('TaiKhoans', JSON.stringify(listTaiKhoan));
        alert('Cập nhật thông tin tài khoản thành công');
        LoadDataTaiKhoanList();
        NhapMoitk();  // Nếu bạn muốn làm mới form sau khi cập nhật
    } else {
        alert('Không tìm thấy tài khoản để cập nhật');
    }
}

// Hàm nhập mới thông tin tài khoản (đặt lại giá trị trường nhập liệu)
function NhapMoitk() {
    
    document.getElementById('user_tk').value = '';
    document.getElementById('passwordtk').value = '';
    document.getElementById('loaitk').value = 'choose';
}

// Hàm xóa tài khoản
function Xoatk(user) {
    var listTaiKhoan = JSON.parse(localStorage.getItem('TaiKhoans')) || [];
    if (confirm("Bạn chắc chắn muốn xóa!")) {
        var index = listTaiKhoan.findIndex(tk => tk.user == user);
        if (index >= 0) {
            listTaiKhoan.splice(index, 1);
            localStorage.setItem('TaiKhoans', JSON.stringify(listTaiKhoan));
            alert('Xóa tài khoản thành công');
            LoadDataTaiKhoanList();
        } else {
            alert('Không tìm thấy tài khoản để xóa');
        }
    }
}
// Hàm sửa tài khoản
function Suatk(user) {
    var listTaiKhoan = JSON.parse(localStorage.getItem('TaiKhoans')) || [];
    var taiKhoan = listTaiKhoan.find(tk => tk.user == user);

    if (taiKhoan) {
        document.getElementById('user_tk').value = taiKhoan.user;
        document.getElementById('passwordtk').value = taiKhoan.password;
        document.getElementById('loaitk').value = taiKhoan.quyen;
    } else {
        alert('Không tìm thấy tài khoản để sửa');
    }
}