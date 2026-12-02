/* =====================================================
   DIOR STORE - REGISTER JAVASCRIPT
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    const registerForm =
        document.getElementById("registerForm");

    const fullnameInput =
        document.getElementById("fullname");

    const usernameInput =
        document.getElementById("username");

    const emailInput =
        document.getElementById("email");

    const passwordInput =
        document.getElementById("password");

    const confirmPasswordInput =
        document.getElementById("confirmPassword");

    const togglePassword =
        document.getElementById("togglePassword");

    const toggleConfirmPassword =
        document.getElementById("toggleConfirmPassword");

    const termsInput =
        document.getElementById("terms");

    const registerMessage =
        document.getElementById("registerMessage");


    /* =====================================================
       SHOW / HIDE PASSWORD
    ===================================================== */

    togglePassword.addEventListener("click", function () {

        if (passwordInput.type === "password") {

            passwordInput.type = "text";
            togglePassword.textContent = "🙈";

        } else {

            passwordInput.type = "password";
            togglePassword.textContent = "👁";

        }

    });


    /* =====================================================
       SHOW / HIDE CONFIRM PASSWORD
    ===================================================== */

    toggleConfirmPassword.addEventListener(
        "click",
        function () {

            if (
                confirmPasswordInput.type ===
                "password"
            ) {

                confirmPasswordInput.type = "text";
                toggleConfirmPassword.textContent = "🙈";

            } else {

                confirmPasswordInput.type = "password";
                toggleConfirmPassword.textContent = "👁";

            }

        }
    );


    /* =====================================================
       REGISTER FORM
    ===================================================== */

    registerForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();

            const fullname =
                fullnameInput.value.trim();

            const username =
                usernameInput.value.trim();

            const email =
                emailInput.value.trim();

            const password =
                passwordInput.value;

            const confirmPassword =
                confirmPasswordInput.value;


            /* RESET MESSAGE */

            registerMessage.textContent = "";
            registerMessage.style.color = "#b00020";


            /* =================================================
               VALIDASI NAMA
            ================================================= */

            if (fullname === "") {

                showError(
                    "Nama lengkap wajib diisi.",
                    fullnameInput
                );

                return;
            }


            /* =================================================
               VALIDASI USERNAME
            ================================================= */

            if (username === "") {

                showError(
                    "Username wajib diisi.",
                    usernameInput
                );

                return;
            }


            if (username.length < 4) {

                showError(
                    "Username minimal 4 karakter.",
                    usernameInput
                );

                return;
            }


            /* =================================================
               VALIDASI EMAIL
            ================================================= */

            if (email === "") {

                showError(
                    "Email wajib diisi.",
                    emailInput
                );

                return;
            }


            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


            if (!emailPattern.test(email)) {

                showError(
                    "Format email tidak valid.",
                    emailInput
                );

                return;
            }


            /* =================================================
               VALIDASI PASSWORD
            ================================================= */

            if (password === "") {

                showError(
                    "Password wajib diisi.",
                    passwordInput
                );

                return;
            }


            if (password.length < 6) {

                showError(
                    "Password minimal 6 karakter.",
                    passwordInput
                );

                return;
            }


            /* =================================================
               KONFIRMASI PASSWORD
            ================================================= */

            if (confirmPassword === "") {

                showError(
                    "Konfirmasi password wajib diisi.",
                    confirmPasswordInput
                );

                return;
            }


            if (password !== confirmPassword) {

                showError(
                    "Password dan konfirmasi password tidak sama.",
                    confirmPasswordInput
                );

                return;
            }


            /* =================================================
               CEK TERMS
            ================================================= */

            if (!termsInput.checked) {

                registerMessage.textContent =
                    "Anda harus menyetujui syarat dan ketentuan.";

                registerMessage.style.color =
                    "#b00020";

                registerForm.classList.add(
                    "register-error"
                );

                setTimeout(function () {

                    registerForm.classList.remove(
                        "register-error"
                    );

                }, 400);

                return;
            }


            /* =================================================
               SIMPAN DATA REGISTER
            ================================================= */

            const userData = {

                fullname: fullname,
                username: username,
                email: email,
                password: password

            };


            localStorage.setItem(
                "diorUser",
                JSON.stringify(userData)
            );


            /* =================================================
               REGISTER BERHASIL
            ================================================= */

            registerMessage.textContent =
                "✓ Registrasi berhasil! Mengarahkan ke login...";

            registerMessage.style.color =
                "#9b781b";


            const registerButton =
                registerForm.querySelector(
                    ".register-button"
                );


            registerButton.disabled = true;

            registerButton.textContent =
                "ACCOUNT CREATED...";


            /* =================================================
               REDIRECT KE LOGIN
            ================================================= */

            setTimeout(function () {

                window.location.href =
                    "login.html";

            }, 1500);

        }
    );


    /* =====================================================
       FUNGSI ERROR
    ===================================================== */

    function showError(message, input) {

        registerMessage.textContent = message;

        registerMessage.style.color = "#b00020";

        registerForm.classList.add(
            "register-error"
        );


        setTimeout(function () {

            registerForm.classList.remove(
                "register-error"
            );

        }, 400);


        input.focus();
    }


    /* =====================================================
       HAPUS PESAN SAAT MENGETIK
    ===================================================== */

    const inputs = [
        fullnameInput,
        usernameInput,
        emailInput,
        passwordInput,
        confirmPasswordInput
    ];


    inputs.forEach(function (input) {

        input.addEventListener(
            "input",
            function () {

                registerMessage.textContent = "";

            }
        );

    });

});