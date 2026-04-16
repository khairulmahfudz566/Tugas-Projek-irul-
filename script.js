document.addEventListener("DOMContentLoaded", function () {

    let form = document.getElementById("formKontak");

    if (form) {
        form.addEventListener("submit", function(e) {
            let nama = document.getElementById("nama").value;
            let email = document.getElementById("email").value;
            let error = document.getElementById("error");

            if (nama === "" || email === "") {
                e.preventDefault();
                error.innerText = "Nama dan Email wajib diisi!";
            } else {
                error.innerText = "";
                alert("Pesan berhasil dikirim!");
            }
        });
    }

});