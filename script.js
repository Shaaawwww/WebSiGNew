
document.addEventListener("DOMContentLoaded", function () {

    // ==================================
    // ELEMENT HTML
    // ==================================

    const searchInput = document.getElementById("searchInput");

    const categoryFilter = document.getElementById("categoryFilter");

    const mapCards = document.querySelectorAll(".map-card");

    const mapCount = document.getElementById("mapCount");

    const emptyMessage = document.getElementById("emptyMessage");


    // ==================================
    // FUNGSI PENCARIAN DAN FILTER
    // ==================================

    function filterMaps() {

        const keyword = searchInput.value
            .trim()
            .toLowerCase();

        const selectedCategory = categoryFilter.value;

        let visibleCount = 0;


        mapCards.forEach(function (card) {

            const searchData = (
                card.dataset.search + " " +
                card.innerText
            ).toLowerCase();

            const cardCategory = card.dataset.category;


            // Periksa kata pencarian
            const matchesSearch = searchData.includes(keyword);


            // Periksa kategori
            const matchesCategory =
                selectedCategory === "semua" ||
                cardCategory === selectedCategory;


            // Tampilkan atau sembunyikan kartu
            if (matchesSearch && matchesCategory) {

                card.hidden = false;

                visibleCount++;

            } else {

                card.hidden = true;

            }

        });


        // Perbarui jumlah peta
        mapCount.textContent = visibleCount;


        // Tampilkan pesan jika tidak ada hasil
        if (visibleCount === 0) {

            emptyMessage.hidden = false;

        } else {

            emptyMessage.hidden = true;

        }

    }


    // ==================================
    // EVENT PENCARIAN
    // ==================================

    searchInput.addEventListener(
        "input",
        filterMaps
    );


    // ==================================
    // EVENT FILTER KATEGORI
    // ==================================

    categoryFilter.addEventListener(
        "change",
        filterMaps
    );


    // ==================================
    // NAVIGASI SIDEBAR
    // ==================================

    const navigationLinks = document.querySelectorAll(
        ".nav-link"
    );


    navigationLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navigationLinks.forEach(function (item) {

                item.classList.remove("active");

            });

            link.classList.add("active");

        });

    });


    // ==================================
    // TABEL STATISTIK
    // ==================================

    const DB = {"data":[{"kode":"3301","nama":"Kab. Cilacap","v":[101024.0,7760.0,7.7,101024.0,5040.0,5.0,101024.0,4259.0,4.2,284.0,0.3]},{"kode":"3302","nama":"Kab. Banyumas","v":[91200.0,10556.0,11.6,91200.0,12690.0,13.9,91200.0,4328.0,4.7,228.0,0.3]},{"kode":"3303","nama":"Kab. Purbalingga","v":[57318.0,5740.0,10.0,57318.0,7312.0,12.8,57318.0,2385.0,4.2,200.0,0.3]},{"kode":"3304","nama":"Kab. Banjarnegara","v":[51654.0,5276.0,10.2,51654.0,8596.0,16.6,51654.0,1615.0,3.1,89.0,0.2]},{"kode":"3305","nama":"Kab. Kebumen","v":[69545.0,7302.0,10.5,69545.0,5336.0,7.7,69545.0,2836.0,4.1,11.0,0.0]},{"kode":"3306","nama":"Kab. Purworejo","v":[35691.0,4308.0,12.1,35691.0,5799.0,16.2,35691.0,1511.0,4.2,45.0,0.1]},{"kode":"3307","nama":"Kab. Wonosobo","v":[45762.0,4261.0,9.3,45762.0,8206.0,17.9,45762.0,931.0,2.0,70.0,0.2]},{"kode":"3308","nama":"Kab. Magelang","v":[67732.0,7212.0,10.6,67732.0,10541.0,15.6,67732.0,2986.0,4.4,64.0,0.1]},{"kode":"3309","nama":"Kab. Boyolali","v":[55740.0,4660.0,8.4,55740.0,6521.0,11.7,55740.0,2472.0,4.4,18.0,0.0]},{"kode":"3310","nama":"Kab. Klaten","v":[59191.0,7458.0,12.6,59191.0,7814.0,13.2,59191.0,3080.0,5.2,172.0,0.3]},{"kode":"3311","nama":"Kab. Sukoharjo","v":[45935.0,4361.0,9.5,45935.0,3487.0,7.6,45935.0,1823.0,4.0,78.0,0.2]},{"kode":"3312","nama":"Kab. Wonogiri","v":[40672.0,3945.0,9.7,40672.0,3922.0,9.6,40672.0,1690.0,4.2,123.0,0.3]},{"kode":"3313","nama":"Kab. Karanganyar","v":[46726.0,3814.0,8.2,46726.0,2467.0,5.3,46726.0,1578.0,3.4,8.0,0.0]},{"kode":"3314","nama":"Kab. Sragen","v":[43213.0,4509.0,10.4,43213.0,5279.0,12.2,43213.0,2313.0,5.4,128.0,0.3]},{"kode":"3315","nama":"Kab. Grobogan","v":[72121.0,7263.0,10.1,72121.0,6134.0,8.5,72121.0,4353.0,6.0,156.0,0.2]},{"kode":"3316","nama":"Kab. Blora","v":[43726.0,5611.0,12.8,43726.0,2880.0,6.6,43726.0,2950.0,6.7,40.0,0.1]},{"kode":"3317","nama":"Kab. Rembang","v":[35603.0,4761.0,13.4,35603.0,4311.0,12.1,35603.0,2265.0,6.4,167.0,0.5]},{"kode":"3318","nama":"Kab. Pati","v":[61903.0,6348.0,10.3,61903.0,5100.0,8.2,61903.0,3372.0,5.4,332.0,0.5]},{"kode":"3319","nama":"Kab. Kudus","v":[52859.0,2485.0,4.7,52859.0,1866.0,3.5,52859.0,1941.0,3.7,138.0,0.3]},{"kode":"3320","nama":"Kab. Jepara","v":[72107.0,5588.0,7.7,72107.0,3717.0,5.2,72107.0,3852.0,5.3,554.0,0.8]},{"kode":"3321","nama":"Kab. Demak","v":[82581.0,3328.0,4.0,82581.0,1704.0,2.1,82581.0,2385.0,2.9,29.0,0.0]},{"kode":"3322","nama":"Kab. Semarang","v":[60556.0,3356.0,5.5,60556.0,1904.0,3.1,60556.0,1642.0,2.7,31.0,0.1]},{"kode":"3323","nama":"Kab. Temanggung","v":[40956.0,4071.0,9.9,40956.0,5868.0,14.3,40956.0,1473.0,3.6,67.0,0.2]},{"kode":"3324","nama":"Kab. Kendal","v":[57105.0,6647.0,11.6,57105.0,6851.0,12.0,57105.0,3754.0,6.6,452.0,0.8]},{"kode":"3325","nama":"Kab. Batang","v":[45760.0,4963.0,10.8,45760.0,4418.0,9.7,45760.0,2334.0,5.1,128.0,0.3]},{"kode":"3326","nama":"Kab. Pekalongan","v":[55537.0,5977.0,10.8,55537.0,3640.0,6.6,55537.0,3612.0,6.5,145.0,0.3]},{"kode":"3327","nama":"Kab. Pemalang","v":[78904.0,7251.0,9.2,78904.0,7624.0,9.7,78904.0,5184.0,6.6,161.0,0.2]},{"kode":"3328","nama":"Kab. Tegal","v":[86909.0,10991.0,12.6,86909.0,13320.0,15.3,86909.0,5513.0,6.3,523.0,0.6]},{"kode":"3329","nama":"Kab. Brebes","v":[96861.0,1119.0,1.2,96861.0,11312.0,11.7,96861.0,6163.0,6.4,623.0,0.6]},{"kode":"3371","nama":"Kota Magelang","v":[4189.0,375.0,9.0,4189.0,460.0,11.0,4189.0,134.0,3.2,4.0,0.1]},{"kode":"3372","nama":"Kota Surakarta","v":[20693.0,1900.0,9.2,20693.0,1491.0,7.2,20693.0,761.0,3.7,0.0,0.0]},{"kode":"3373","nama":"Kota Salatiga","v":[8162.0,558.0,6.8,8162.0,557.0,6.8,8162.0,196.0,2.4,2.0,0.0]},{"kode":"3374","nama":"Kota Semarang","v":[60387.0,3424.0,5.7,60387.0,2687.0,4.4,60387.0,1802.0,3.0,147.0,0.2]},{"kode":"3375","nama":"Kota Pekalongan","v":[16972.0,2019.0,11.9,16972.0,1235.0,7.3,16972.0,1201.0,7.1,27.0,0.2]},{"kode":"3376","nama":"Kota Tegal","v":[9797.0,1574.0,16.1,9797.0,941.0,9.6,9797.0,783.0,8.0,32.0,0.3]}],"prov":{"kode":"3300","nama":"Provinsi Jawa Tengah","v":[1875091.0,170771.0,9.1,1875091.0,181030.0,9.7,1875091.0,89477.0,4.8,5276.0,0.3]}};

    const DATA = DB.data;
    const PROV = DB.prov;

    const KOLOM = [
        { label: "Jumlah Balita Ditimbang", pendek: "Ditimbang", pct: false, grup: "bbu" },
        { label: "Jumlah Balita Berat Badan Kurang (BB/U)", pendek: "BB Kurang (BB/U)", pct: false, grup: "bbu" },
        { label: "Persentase Balita Berat Badan Kurang (BB/U)", pendek: "% BB Kurang (BB/U)", pct: true, grup: "bbu" },
        { label: "Jumlah Balita Diukur Tinggi Badan", pendek: "Diukur Tinggi Badan", pct: false, grup: "tbu" },
        { label: "Jumlah Balita Pendek / Stunting (TB/U)", pendek: "Pendek / Stunting (TB/U)", pct: false, grup: "tbu" },
        { label: "Persentase Balita Pendek / Stunting (TB/U)", pendek: "% Pendek / Stunting (TB/U)", pct: true, grup: "tbu" },
        { label: "Jumlah Balita Diukur (BB/TB)", pendek: "Diukur (BB/TB)", pct: false, grup: "bbtb" },
        { label: "Jumlah Balita Gizi Kurang (BB/TB)", pendek: "Gizi Kurang (BB/TB)", pct: false, grup: "bbtb" },
        { label: "Persentase Balita Gizi Kurang (BB/TB)", pendek: "% Gizi Kurang (BB/TB)", pct: true, grup: "bbtb" },
        { label: "Jumlah Balita Gizi Buruk (BB/TB)", pendek: "Gizi Buruk (BB/TB)", pct: false, grup: "bbtb" },
        { label: "Persentase Balita Gizi Buruk (BB/TB)", pendek: "% Gizi Buruk (BB/TB)", pct: true, grup: "bbtb" }
    ];

    const fmt = function (n, desimal) {
        return n.toLocaleString("id-ID", {
            minimumFractionDigits: desimal,
            maximumFractionDigits: desimal
        });
    };

    const fmtKolom = function (nilai, k, desimalPct) {
        return KOLOM[k].pct
            ? fmt(nilai, desimalPct === undefined ? 1 : desimalPct)
            : fmt(nilai, 0);
    };

    // ---------- Kartu ringkasan provinsi ----------

    (function () {

        const el = document.getElementById("provCards");

        if (!el) return;

        const kartu = [
            { k: 0, judul: "Balita Ditimbang", sub: "balita se-Jawa Tengah", sat: "" },
            { k: 2, judul: "Berat Badan Kurang (BB/U)", sub: fmt(PROV.v[1], 0) + " balita", sat: "%" },
            { k: 5, judul: "Pendek / Stunting (TB/U)", sub: fmt(PROV.v[4], 0) + " balita", sat: "%" },
            { k: 8, judul: "Gizi Kurang (BB/TB)", sub: fmt(PROV.v[7], 0) + " balita", sat: "%" }
        ];

        el.innerHTML = kartu.map(function (c) {
            return '<div class="prov-card"><span>' + c.judul + '</span><strong>' +
                fmtKolom(PROV.v[c.k], c.k) + c.sat + '</strong><small>' + c.sub + '</small></div>';
        }).join("");

    })();

    // ---------- Tab ----------

    const dataTabs = document.querySelectorAll(".data-tab");

    dataTabs.forEach(function (tab) {

        tab.addEventListener("click", function () {

            dataTabs.forEach(function (t) { t.classList.remove("active"); });

            document.querySelectorAll(".data-panel").forEach(function (p) {
                p.classList.remove("active");
            });

            tab.classList.add("active");

            document.getElementById(tab.dataset.panel).classList.add("active");

        });

    });

    // ---------- Tabel data lengkap ----------

    const tblLengkap = document.getElementById("tblLengkap");
    const tableSearch = document.getElementById("tableSearch");
    const tableGroup = document.getElementById("tableGroup");

    let urut = { kol: -2, naik: true };   // -2 = urutan kode asli, -1 = nama

    function renderLengkap() {

        const kata = tableSearch.value.trim().toLowerCase();
        const grup = tableGroup.value;

        const kolTampil = KOLOM
            .map(function (k, i) { return i; })
            .filter(function (i) { return grup === "semua" || KOLOM[i].grup === grup; });

        let baris = DATA.filter(function (r) {
            return r.nama.toLowerCase().includes(kata);
        });

        if (urut.kol !== -2) {

            baris = baris.slice().sort(function (a, b) {

                const hasil = urut.kol === -1
                    ? a.nama.localeCompare(b.nama, "id")
                    : a.v[urut.kol] - b.v[urut.kol];

                return urut.naik ? hasil : -hasil;

            });

        }

        const kepala = '<thead><tr><th data-kol="-1" class="' +
            (urut.kol === -1 ? "sorted" + (urut.naik ? "" : " desc") : "") +
            '">Kabupaten/Kota</th>' +
            kolTampil.map(function (i) {
                return '<th data-kol="' + i + '" class="' +
                    (urut.kol === i ? "sorted" + (urut.naik ? "" : " desc") : "") +
                    '">' + KOLOM[i].label + '</th>';
            }).join("") + '</tr></thead>';

        const isi = baris.map(function (r) {
            return '<tr><td>' + r.nama + '</td>' +
                kolTampil.map(function (i) {
                    return '<td class="' + (KOLOM[i].pct ? "pct" : "") + '">' +
                        fmtKolom(r.v[i], i) + (KOLOM[i].pct ? "%" : "") + '</td>';
                }).join("") + '</tr>';
        }).join("");

        const total = '<tr class="total"><td>' + PROV.nama + '</td>' +
            kolTampil.map(function (i) {
                return '<td>' + fmtKolom(PROV.v[i], i) + (KOLOM[i].pct ? "%" : "") + '</td>';
            }).join("") + '</tr>';

        tblLengkap.innerHTML = kepala + '<tbody>' + isi + total + '</tbody>';

    }

    tblLengkap.addEventListener("click", function (e) {

        const th = e.target.closest("th");

        if (!th) return;

        const kol = parseInt(th.dataset.kol, 10);

        urut = { kol: kol, naik: urut.kol === kol ? !urut.naik : kol === -1 };

        renderLengkap();

    });

    tableSearch.addEventListener("input", renderLengkap);
    tableGroup.addEventListener("change", renderLengkap);

    document.getElementById("btnDownload").addEventListener("click", function () {

        const kepala = ["Kode", "Kabupaten/Kota"].concat(KOLOM.map(function (k) { return k.label; }));

        const baris = DATA.concat([PROV]).map(function (r) {
            return [r.kode, '"' + r.nama + '"'].concat(r.v).join(",");
        });

        const blob = new Blob(
            ["\ufeff" + kepala.map(function (h) { return '"' + h + '"'; }).join(",") + "\n" + baris.join("\n")],
            { type: "text/csv;charset=utf-8" }
        );

        const a = document.createElement("a");

        a.href = URL.createObjectURL(blob);
        a.download = "status_gizi_balita_jateng_2025.csv";
        a.click();

        URL.revokeObjectURL(a.href);

    });

    renderLengkap();

    // ---------- Tabel statistik deskriptif ----------

    (function () {

        const el = document.getElementById("tblDeskriptif");

        if (!el) return;

        const n = DATA.length;

        const baris = KOLOM.map(function (kol, i) {

            const nilai = DATA.map(function (r) { return r.v[i]; });
            const urutan = nilai.slice().sort(function (a, b) { return a - b; });

            const rata = nilai.reduce(function (a, b) { return a + b; }, 0) / n;
            const median = n % 2
                ? urutan[(n - 1) / 2]
                : (urutan[n / 2 - 1] + urutan[n / 2]) / 2;
            const sd = Math.sqrt(
                nilai.reduce(function (a, b) { return a + (b - rata) * (b - rata); }, 0) / n
            );

            const min = Math.min.apply(null, nilai);
            const max = Math.max.apply(null, nilai);

            const namaMin = DATA.filter(function (r) { return r.v[i] === min; })
                .map(function (r) { return r.nama; });
            const namaMax = DATA.filter(function (r) { return r.v[i] === max; })
                .map(function (r) { return r.nama; });

            const sebut = function (daftar) {
                return daftar.length > 2
                    ? daftar[0] + " dan " + (daftar.length - 1) + " wilayah lain"
                    : daftar.join(", ");
            };

            const d = kol.pct ? 2 : 0;
            const pc = kol.pct ? "%" : "";

            return '<tr><td>' + kol.label + '</td>' +
                '<td>' + n + '</td>' +
                '<td>' + fmt(min, kol.pct ? 1 : 0) + pc + '<br><small>' + sebut(namaMin) + '</small></td>' +
                '<td>' + fmt(max, kol.pct ? 1 : 0) + pc + '<br><small>' + sebut(namaMax) + '</small></td>' +
                '<td>' + fmt(rata, d) + pc + '</td>' +
                '<td>' + fmt(median, kol.pct ? 1 : 0) + pc + '</td>' +
                '<td>' + fmt(sd, d) + '</td>' +
                '<td class="pct">' + fmtKolom(PROV.v[i], i) + pc + '</td></tr>';

        }).join("");

        el.innerHTML = '<thead><tr>' +
            '<th style="cursor:default">Indikator</th>' +
            '<th style="cursor:default">N</th>' +
            '<th style="cursor:default">Minimum</th>' +
            '<th style="cursor:default">Maksimum</th>' +
            '<th style="cursor:default">Rata-rata</th>' +
            '<th style="cursor:default">Median</th>' +
            '<th style="cursor:default">Simpangan Baku</th>' +
            '<th style="cursor:default">Provinsi Jawa Tengah</th>' +
            '</tr></thead><tbody>' + baris + '</tbody>';

    })();

    // ---------- Tabel peringkat per indikator ----------

    const rankIndicator = document.getElementById("rankIndicator");
    const tblPeringkat = document.getElementById("tblPeringkat");

    rankIndicator.innerHTML = KOLOM.map(function (k, i) {
        return '<option value="' + i + '"' + (i === 5 ? " selected" : "") + '>' + k.label + '</option>';
    }).join("");

    function renderPeringkat() {

        const i = parseInt(rankIndicator.value, 10);
        const kol = KOLOM[i];

        const urutan = DATA.slice().sort(function (a, b) { return b.v[i] - a.v[i]; });

        const maks = urutan[0].v[i] || 1;

        const isi = urutan.map(function (r, idx) {

            const lebih = kol.pct && r.v[i] > PROV.v[i];

            return '<tr><td>' + r.nama + '</td>' +
                '<td class="rank-col">' + (idx + 1) + '</td>' +
                '<td>' + fmtKolom(r.v[i], i) + (kol.pct ? "%" : "") + '</td>' +
                '<td class="bar-cell"><div class="bar-track"><div class="bar-fill' +
                (lebih ? " above" : "") + '" style="width:' + (r.v[i] / maks * 100) + '%"></div></div></td></tr>';

        }).join("");

        const catatan = kol.pct
            ? "Batang oranye = di atas angka provinsi (" + fmt(PROV.v[i], 1) + "%)."
            : "";

        tblPeringkat.innerHTML = '<thead><tr><th style="cursor:default">Kabupaten/Kota</th>' +
            '<th class="rank-col" style="cursor:default">Peringkat</th>' +
            '<th style="cursor:default">' + kol.pendek + '</th>' +
            '<th style="cursor:default; text-align:left">' + catatan + '</th></tr></thead><tbody>' +
            isi +
            '<tr class="total"><td>' + PROV.nama + '</td><td class="rank-col">–</td><td>' +
            fmtKolom(PROV.v[i], i) + (kol.pct ? "%" : "") + '</td><td></td></tr></tbody>';

    }

    rankIndicator.addEventListener("change", renderPeringkat);

    renderPeringkat();


    // ---------- Contoh hitung rumus persentase ----------
    const calcArea = document.getElementById("calcArea");
    const calcInd = document.getElementById("calcInd");

    calcArea.innerHTML = DATA.map(function (r, i) {
        return '<option value="' + i + '"' + (r.kode === "3307" ? " selected" : "") + '>' + r.nama + '</option>';
    }).join("");

    function hitung() {
        const r = DATA[calcArea.value];
        const x = r.v[Number(calcInd.value)];
        const n = r.v[3];
        document.getElementById("calcResult").textContent =
            "P = (" + fmt(x, 0) + " / " + fmt(n, 0) + ") × 100% = " + fmt(x / n * 100, 2) + "%";
    }

    calcArea.addEventListener("change", hitung);
    calcInd.addEventListener("change", hitung);
    hitung();


    // ==================================
    // SELESAI
    // ==================================

    console.log(
        "WebGIS Status Gizi Balita berhasil dimuat."
    );

});
