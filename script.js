
/* =====================================================
   DIOR STORE DASHBOARD JAVASCRIPT
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================================
       SEARCH PRODUK
    ===================================================== */

    const searchInput = document.querySelector(".produk-tools input");
    const productCards = document.querySelectorAll(".produk-card");

    if (searchInput) {
        searchInput.addEventListener("keyup", function () {

            const keyword = searchInput.value.toLowerCase();

            productCards.forEach(function (card) {

                const productName =
                    card.querySelector("h3")?.textContent.toLowerCase() || "";

                const category =
                    card.querySelector(".category")?.textContent.toLowerCase() || "";

                if (
                    productName.includes(keyword) ||
                    category.includes(keyword)
                ) {
                    card.style.display = "";
                } else {
                    card.style.display = "none";
                }

            });

        });
    }


    /* =====================================================
       FILTER KATEGORI
    ===================================================== */

    const categorySelect = document.querySelector(".produk-tools select");

    if (categorySelect) {

        categorySelect.addEventListener("change", function () {

            const selectedCategory =
                categorySelect.value.toLowerCase();

            productCards.forEach(function (card) {

                const category =
                    card.querySelector(".category")?.textContent.toLowerCase() || "";

                if (
                    selectedCategory === "semua katergori" ||
                    selectedCategory === "semua kategori" ||
                    category.includes(selectedCategory)
                ) {
                    card.style.display = "";
                } else {
                    card.style.display = "none";
                }

            });

        });

    }


    /* =====================================================
       TOMBOL DETAIL PRODUK
    ===================================================== */

    const detailButtons = document.querySelectorAll(".product-bottom button");

    detailButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const card = button.closest(".produk-card");

            const productName =
                card.querySelector("h3")?.textContent || "Produk";

            const price =
                card.querySelector("strong")?.textContent || "-";

            const stock =
                card.querySelector(".stock")?.textContent || "-";

            alert(
                "DETAIL PRODUK\n\n" +
                "Produk : " + productName + "\n" +
                "Harga  : " + price + "\n" +
                "Stok   : " + stock
            );

        });

    });


    /* =====================================================
       TAMBAH PRODUK
    ===================================================== */

    const addProductButton =
        document.querySelector(".add-product");

    if (addProductButton) {

        addProductButton.addEventListener("click", function () {

            const productName =
                prompt("Masukkan nama produk:");

            if (!productName) {
                return;
            }

            const price =
                prompt("Masukkan harga produk:");

            if (!price) {
                return;
            }

            alert(
                "Produk berhasil ditambahkan!\n\n" +
                "Nama  : " + productName + "\n" +
                "Harga : Rp " + price
            );

        });

    }


    /* =====================================================
       GRAFIK PENJUALAN
    ===================================================== */

    const salesFilter =
        document.querySelector(".sales-filter");

    const bars =
        document.querySelectorAll(".bar");

    const barValues = [
        "225Jt",
        "290Jt",
        "260Jt",
        "350Jt",
        "320Jt",
        "440Jt",
        "500Jt"
    ];

    const barHeights = [
        "45%",
        "58%",
        "52%",
        "70%",
        "64%",
        "88%",
        "100%"
    ];

    function updateChart() {

        if (!salesFilter) return;

        const selected =
            salesFilter.value;

        if (selected === "7 Hari Terakhir") {

            bars.forEach(function (bar, index) {

                bar.style.height = barHeights[index];

                const label = bar.querySelector("span");

                if (label) {
                    label.textContent = barValues[index];
                }

            });

        }

        else if (selected === "30 Hari Terakhir") {

            const values = [
                "180Jt",
                "240Jt",
                "290Jt",
                "310Jt",
                "380Jt",
                "420Jt",
                "470Jt"
            ];

            const heights = [
                "36%",
                "48%",
                "58%",
                "62%",
                "76%",
                "84%",
                "94%"
            ];

            bars.forEach(function (bar, index) {

                bar.style.height = heights[index];

                const label = bar.querySelector("span");

                if (label) {
                    label.textContent = values[index];
                }

            });

        }

        else if (selected === "6 Bulan Terakhir") {

            const values = [
                "250Jt",
                "280Jt",
                "330Jt",
                "370Jt",
                "420Jt",
                "460Jt",
                "520Jt"
            ];

            const heights = [
                "48%",
                "54%",
                "64%",
                "72%",
                "82%",
                "90%",
                "100%"
            ];

            bars.forEach(function (bar, index) {

                bar.style.height = heights[index];

                const label = bar.querySelector("span");

                if (label) {
                    label.textContent = values[index];
                }

            });

        }

        else {

            const values = [
                "190Jt",
                "250Jt",
                "310Jt",
                "360Jt",
                "410Jt",
                "450Jt",
                "500Jt"
            ];

            const heights = [
                "38%",
                "50%",
                "62%",
                "72%",
                "82%",
                "90%",
                "100%"
            ];

            bars.forEach(function (bar, index) {

                bar.style.height = heights[index];

                const label = bar.querySelector("span");

                if (label) {
                    label.textContent = values[index];
                }

            });

        }

    }

    if (salesFilter) {
        salesFilter.addEventListener("change", updateChart);
    }


    /* =====================================================
       EXPORT TABEL
    ===================================================== */

    const exportButton =
        document.querySelector(".export-btn");

    if (exportButton) {

        exportButton.addEventListener("click", function () {

            const table =
                document.querySelector("table");

            if (!table) {
                alert("Tabel tidak ditemukan.");
                return;
            }

            let csv = [];

            const rows =
                table.querySelectorAll("tr");

            rows.forEach(function (row) {

                const columns =
                    row.querySelectorAll("th, td");

                const rowData = [];

                columns.forEach(function (column) {

                    let text =
                        column.innerText
                            .replace(/\n/g, " ")
                            .replace(/,/g, "");

                    rowData.push('"' + text + '"');

                });

                csv.push(rowData.join(","));

            });

            const csvFile =
                new Blob(
                    [csv.join("\n")],
                    { type: "text/csv" }
                );

            const downloadLink =
                document.createElement("a");

            downloadLink.download =
                "data-penjualan-dior.csv";

            downloadLink.href =
                window.URL.createObjectURL(csvFile);

            downloadLink.style.display = "none";

            document.body.appendChild(downloadLink);

            downloadLink.click();

            document.body.removeChild(downloadLink);

        });

    }


    /* =====================================================
       SIDEBAR ACTIVE MENU
    ===================================================== */

    const menuLinks =
        document.querySelectorAll(".sidebar-menu li a");

    menuLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            document
                .querySelectorAll(".sidebar-menu li")
                .forEach(function (item) {
                    item.classList.remove("active");
                });

            link.parentElement.classList.add("active");

        });

    });


    /* =====================================================
       ANIMASI STAT CARD
    ===================================================== */

    const statCards =
        document.querySelectorAll(".stat-card");

    statCards.forEach(function (card, index) {

        card.style.opacity = "0";
        card.style.transform = "translateY(20px)";

        setTimeout(function () {

            card.style.transition =
                "all 0.5s ease";

            card.style.opacity = "1";
            card.style.transform = "translateY(0)";

        }, index * 120);

    });


    /* =====================================================
       ANIMASI PRODUK
    ===================================================== */

    productCards.forEach(function (card, index) {

        card.style.opacity = "0";
        card.style.transform = "translateY(20px)";

        setTimeout(function () {

            card.style.transition =
                "all 0.5s ease";

            card.style.opacity = "1";
            card.style.transform = "translateY(0)";

        }, 500 + index * 100);

    });

});