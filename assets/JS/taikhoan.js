var localAccounts = JSON.parse(localStorage.getItem("TaiKhoans")) || [];

//Hàm kiểm tra đăng ký tài khoản
function checksignup() {
    var username = document.getElementById('txtUser').value.trim();
    var password = document.getElementById('txtPass').value.trim();
    var repassword = document.getElementById('txtPassWord').value.trim();

    if (username === '' || password === '' || repassword === '') {
        alert('Vui lòng nhập đầy đủ thông tin.');
        return false;
    }

    if (repassword !== password) {
        alert('Mật khẩu nhập lại không khớp.');
        return false;
    }    

    var dangky = {
        "user": username,
        "password": password,
        "quyen": "admin"
    };

    localAccounts.push(dangky);
    localStorage.setItem("TaiKhoans", JSON.stringify(localAccounts));

    alert("Đăng ký thành công!");
    window.location.href = 'dangnhap.html';
}

function checklogin() {
    var usernameLogin = document.getElementById('txtUser').value.trim();
    var passwordLogin = document.getElementById('txtPass').value.trim();

    if (usernameLogin === '' || passwordLogin === '') {
        alert('Vui lòng nhập tên tài khoản và mật khẩu.');
        return false;
    }

    var status = false;

    for (var i = 0; i < localAccounts.length; i++) {
        if (localAccounts[i].user === usernameLogin && localAccounts[i].password === passwordLogin) {
            status = true;
            //nếu localAccounts[i].quyen không tồn tại (null hoặc undefined)
            //thì userRole sẽ được gán giá trị mặc định là 'user'
            var userRole = localAccounts[i].quyen || 'user';

            if (userRole === 'admin') {
                alert('Đăng nhập thành công với quyền Admin!');
                window.open('/admin/admin.html');
            } else {
                alert('Đăng nhập thành công!');
                sessionStorage.setItem("LoggedInUser", usernameLogin);
                window.open('./index.html');
            }
            return true;
        }
    }
    
    if (!status) {
            alert('Tài khoản hoặc mật khẩu không đúng. Vui lòng thử lại.');
            return false;
        }
    }



function DisplayUsername() {
    var loggedInUser = sessionStorage.getItem("LoggedInUser");

    if (loggedInUser) {
        var str = "Tài khoản: " + loggedInUser;
        $('#dangnhapthanhcong').html(str);
    }
}


function logout() {
    var confirmLogout = confirm('Bạn có chắc chắn muốn đăng xuất?');
    if (confirmLogout) {
        sessionStorage.removeItem("LoggedInUser");
        alert('Đăng xuất thành công!');
        window.location.href = './dangnhap.html';
    }
}

DisplayUsername();
