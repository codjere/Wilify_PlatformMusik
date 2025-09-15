// Fungsi validasi input
function validate() {
    let input_name = document.getElementById("nama");
    let input_email = document.getElementById("email");
    let input_password = document.getElementById("password");
    let input_cpassword = document.getElementById("cpassword");
    let input_age = document.getElementById("age");
    let input_male = document.getElementById("male");
    let input_female = document.getElementById("female");
    let input_agree = document.getElementById("agree");

    if (input_name.value == "" || input_password.value == "" || input_email.value == "") {
        alert("Mohon isi semua bidang");
        return false;
    }

    else if (input_name.value.length <= 5) {
        alert("Nama harus lebih dari 5 karakter");
        return false;
    }

    else if (!input_email.value.endsWith("@gmail.com")) {
        alert("Email harus diakhiri dengan @gmail.com");
        return false;
    }

    else if (isAlphaNum(input_password.value)) {
        alert("Password harus berupa alphanumeric");
        return false;
    }
}


function isAlphaNum(element) {
    for (let i = 0; i < element.length; i++) {
        if ((element[i] >= 'a' && element[i] <= 'z') || (element[i] >= 'A' && element[i] <= 'Z') || (element[i] >= '0' && element[i] <= '9')) {
            continue;
        } else {
            return false;
        }
    }
    return true;
}

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');

    if (loginForm) {
        loginForm.addEventListener('submit', function (event) {
            event.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            const password = this.querySelector('input[type="password"]').value;

            const storedData = getStoredAccountData();

            const isValid = verifyAccount(email, password, storedData);

            if (isValid) {
                window.location.href = 'main.html';
            } else {
                alert('Login gagal. Email atau password salah.');
            }
        });
    }

    if (registerForm) {
        registerForm.addEventListener('submit', function (event) {
            event.preventDefault();
            const username = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            const password = this.querySelector('input[type="password"]').value;

            saveAccountData(username, email, password);
            alert('Registrasi berhasil. Silakan login.');
            window.location.href = 'loginPage.html';
        });
    }

   
    const storedData = getStoredAccountData();
    const userProfile = storedData.find(account => account.email === 'example@gmail.com'); 

    if (userProfile) {
        const profileInfo = document.getElementById('profileInfo');
        profileInfo.innerHTML = `
            <p><strong>Nama:</strong> ${userProfile.username}</p>
            <p><strong>Email:</strong> ${userProfile.email}</p>
            <!-- Tambahkan informasi profil lainnya di sini -->
        `;
    } else {
        alert('Profil pengguna tidak ditemukan.');
    }
});


function saveAccountData(username, email, password) {
    const storedData = getStoredAccountData();
    storedData.push({ username, email, password });
    localStorage.setItem('accountData', JSON.stringify(storedData));
}


function getStoredAccountData() {
    const storedData = localStorage.getItem('accountData');
    return storedData ? JSON.parse(storedData) : [];
}


function verifyAccount(email, password, storedData) {
    const isAdmin = email === 'admin@binus.ac.id' && password === '123';
    if (isAdmin) {
        return true;
    }
    return storedData.some(account => account.email === email && account.password === password);
}
