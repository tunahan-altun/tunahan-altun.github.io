// 1. TR / EN Çeviri Sözlüğü
const ceviriler = {
    tr: {
        nav_ana: "Ana Sayfa",
        nav_iletisim: "İletişim",
        ana_baslik: "Merhaba, ben Tunahan",
        ana_alt_baslik: "Bilgisayar Mühendisliği Öğrencisi",
        suan_baslik: "Şu An Neler Yapıyorum?",
        suan_metin: "Kendi kişisel web sitemi saf HTML, CSS ve JavaScript ile adım adım geliştiriyor; yazılım ve sistem mantığı üzerine çalışıyorum.",
        hakkimda_baslik: "Hakkımda",
        hakkimda_metin: "Yazılım geliştirme ve web teknolojileri üzerine çalışıyorum. Bu kişisel web sitesini adım adım kendim kodluyorum.",
        yetenekler_baslik: "Teknolojiler",
        terminal_baslik: "İnteraktif Terminal",
        projeler_baslik: "Projelerim",
        projeler_baslik: "Projelerim",
        proje_1: "Kişisel Web Sitesi",
        proje_2: "C ve Java Çalışmaları",
        iletisim_baslik: "İletişim",
        eposta_kopyala: "E-postayı Kopyala",
        vcard_indir: "Kartvizit (.vcf)",
        toast_vcard: "Dijital kartvizit indirildi!",
        saat_etiket: "Yerel Saat (TR):",
        hata404_baslik: "Sayfa Bulunamadı",
        hata404_metin: "Aradığın yol sunucuda bulunamadı veya taşınmış olabilir.",
        hata404_buton: "Ana Sayfaya Dön",
        iletisim_sayfa_baslik: "Bana Ulaş",
        iletisim_sayfa_alt: "Proje, iş birliği veya soru için aşağıdaki formu doldurabilirsin.",
        form_baslik: "Mesaj Gönder",
        form_ad: "Adın Soyadın",
        form_ad_ph: "Örn: Ahmet Yılmaz",
        form_eposta: "E-posta Adresin",
        form_eposta_ph: "ornek@mail.com",
        form_mesaj: "Mesajın",
        form_mesaj_ph: "Merhaba Tunahan...",
        form_gonder: "Mesajı Gönder",
        tema_acik_gec: "☀️ Açık Moda Geç",
        tema_koyu_gec: "🌙 Koyu Moda Geç",
        toast_kopyalandi: "E-posta kopyalandı: ",
        toast_eposta: "E-posta: ",
        form_test_ok: "Teşekkürler, form sorunsuz çalışıyor!",
        form_gonderildi: "Teşekkürler, mesajın bana ulaştı!",
        form_hata: "Gönderilirken bir hata oluştu, lütfen tekrar dene.",
        form_baglanti: "Bağlantı hatası oluştu, internetini kontrol et."
    },
    en: {
        nav_ana: "Home",
        nav_iletisim: "Contact",
        ana_baslik: "Hi, I'm Tunahan",
        ana_alt_baslik: "Computer Engineering Student",
        suan_baslik: "What I'm Doing Now",
        suan_metin: "Building my personal website step by step with pure HTML, CSS, and JavaScript while diving deeper into software engineering.",
        hakkimda_baslik: "About Me",
        hakkimda_metin: "I work on software development and web technologies. I am coding this personal website from scratch step by step.",
        yetenekler_baslik: "Tech Stack",
        terminal_baslik: "Interactive Terminal",
        projeler_baslik: "Projects",
        projeler_baslik: "Projects",
        proje_1: "Personal Website",
        proje_2: "C and Java Projects",
        iletisim_baslik: "Contact",
        eposta_kopyala: "Copy Email",
        vcard_indir: "Save Contact (.vcf)",
        toast_vcard: "Digital business card downloaded!",
        saat_etiket: "Local Time (TR):",
        hata404_baslik: "Page Not Found",
        hata404_metin: "The path you are looking for does not exist or may have been moved.",
        hata404_buton: "Back to Home",
        iletisim_sayfa_baslik: "Get in Touch",
        iletisim_sayfa_alt: "Feel free to fill out the form below for projects, collaborations, or questions.",
        form_baslik: "Send a Message",
        form_ad: "Full Name",
        form_ad_ph: "e.g. Alex Smith",
        form_eposta: "Email Address",
        form_eposta_ph: "example@mail.com",
        form_mesaj: "Your Message",
        form_mesaj_ph: "Hi Tunahan...",
        form_gonder: "Send Message",
        tema_acik_gec: "☀️ Light Mode",
        tema_koyu_gec: "🌙 Dark Mode",
        toast_kopyalandi: "Email copied: ",
        toast_eposta: "Email: ",
        form_test_ok: "Thanks, the form works properly!",
        form_gonderildi: "Thanks, your message has been sent!",
        form_hata: "Something went wrong, please try again.",
        form_baglanti: "Connection error, please check your internet."
    }
};

// 2. Tema ve Dil Yönetimi
const temaButonu = document.getElementById("temaButonu");
const dilAnahtar = document.getElementById("dilAnahtar");

let aktifDil = localStorage.getItem("dil") || "tr";

function temaMetniniGuncelle() {
    if (!temaButonu) return;
    const acikMi = document.body.classList.contains("acik-tema");
    temaButonu.textContent = acikMi
        ? ceviriler[aktifDil].tema_koyu_gec
        : ceviriler[aktifDil].tema_acik_gec;
}

function diliUygula(dil) {
    aktifDil = dil;
    document.documentElement.lang = dil;

    // Tüm normal metinleri çevir
    document.querySelectorAll("[data-i18n]").forEach(function (eleman) {
        const anahtar = eleman.dataset.i18n;
        if (ceviriler[dil][anahtar]) {
            eleman.textContent = ceviriler[dil][anahtar];
        }
    });

    // Form kutularındaki ipucu (placeholder) yazılarını çevir
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (eleman) {
        const anahtar = eleman.dataset.i18nPlaceholder;
        if (ceviriler[dil][anahtar]) {
            eleman.placeholder = ceviriler[dil][anahtar];
        }
    });

    if (dilAnahtar) {
        dilAnahtar.classList.toggle("en-aktif", dil === "en");
    }

    temaMetniniGuncelle();
    localStorage.setItem("dil", dil);
}

// Sayfa ilk açıldığında kayıtlı tema ve dili uygula
const kayitliTema = localStorage.getItem("tema");
const sistemAcikMi = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
if (kayitliTema === "acik" || (!kayitliTema && sistemAcikMi)) {
    document.body.classList.add("acik-tema");
}
diliUygula(aktifDil);

if (temaButonu) {
    temaButonu.addEventListener("click", function () {
        document.body.classList.toggle("acik-tema");
        const yeniTema = document.body.classList.contains("acik-tema") ? "acik" : "koyu";
        localStorage.setItem("tema", yeniTema);
        temaMetniniGuncelle();
    });
}

if (dilAnahtar) {
    dilAnahtar.addEventListener("click", function () {
        const yeniDil = aktifDil === "tr" ? "en" : "tr";
        diliUygula(yeniDil);
    });
}

// 3. Tek Tıkla E-posta Kopyalama ve Toast Bildirimi
const kopyalaButonu = document.getElementById("epostaKopyala");
const toast = document.getElementById("toast");
let toastZamanlayici;

if (kopyalaButonu && toast) {
    kopyalaButonu.addEventListener("click", async function () {
        const eposta = kopyalaButonu.dataset.eposta;

        try {
            await navigator.clipboard.writeText(eposta);
            toast.textContent = ceviriler[aktifDil].toast_kopyalandi + eposta;
        } catch (hata) {
            toast.textContent = ceviriler[aktifDil].toast_eposta + eposta;
        }

        toast.classList.add("goster");
        clearTimeout(toastZamanlayici);

        toastZamanlayici = setTimeout(function () {
            toast.classList.remove("goster");
        }, 2500);
    });
}

// 4. İletişim Formu (iletisim.html sayfasında çalışır)
const form = document.getElementById("iletisimFormu");
const formDurum = document.getElementById("formDurum");

if (form) {
    form.addEventListener("submit", async function (event) {
        event.preventDefault();

        if (form.action.includes("SENIN_KODUN")) {
            formDurum.textContent = ceviriler[aktifDil].form_test_ok;
            form.reset();
            return;
        }

        try {
            const veriler = new FormData(form);
            const yanit = await fetch(form.action, {
                method: "POST",
                body: veriler,
                headers: { "Accept": "application/json" }
            });

            if (yanit.ok) {
                formDurum.textContent = ceviriler[aktifDil].form_gonderildi;
                form.reset();
            } else {
                formDurum.textContent = ceviriler[aktifDil].form_hata;
            }
        } catch (hata) {
            formDurum.textContent = ceviriler[aktifDil].form_baglanti;
        }
    });
}
// 5. Üst Okuma İlerleme Çubuğu (HTML yazmadan JS ile dinamik üretilir)
const ilerlemeCubugu = document.createElement("div");
ilerlemeCubugu.id = "ilerlemeCubugu";
document.body.prepend(ilerlemeCubugu);

// 6. Yukarı Çık Butonu
const yukariButon = document.createElement("button");
yukariButon.id = "yukariCik";
yukariButon.type = "button";
yukariButon.textContent = "↑";
yukariButon.setAttribute("aria-label", "Yukarı çık");
document.body.appendChild(yukariButon);

yukariButon.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

window.addEventListener("scroll", function () {
    const kaydirilan = window.scrollY;
    const toplamYukseklik = document.documentElement.scrollHeight - window.innerHeight;
    const yuzde = toplamYukseklik > 0 ? (kaydirilan / toplamYukseklik) * 100 : 0;

    ilerlemeCubugu.style.width = yuzde + "%";
    yukariButon.classList.toggle("aktif", kaydirilan > 150);
});

// 7. Kartlarda Fare Takip Eden Işık (Spotlight)
const kartlar = document.querySelectorAll("section");

kartlar.forEach(function (kart) {
    kart.addEventListener("mousemove", function (e) {
        const sinir = kart.getBoundingClientRect();
        const x = e.clientX - sinir.left;
        const y = e.clientY - sinir.top;
        kart.style.setProperty("--x", x + "px");
        kart.style.setProperty("--y", y + "px");
    });
});

// 8. Kaydırma Animasyonu (IntersectionObserver API)
if ("IntersectionObserver" in window) {
    const gozlemci = new IntersectionObserver(function (girdiler) {
        girdiler.forEach(function (girdi) {
            if (girdi.isIntersecting) {
                girdi.target.classList.add("gorunur");
                gozlemci.unobserve(girdi.target);
            }
        });
    }, { threshold: 0.05 });

    kartlar.forEach(function (kart) {
        kart.classList.add("gizli-kart");
        gozlemci.observe(kart);
    });
}
//  CMD + K KOMUT PALETİ 
(function () {
    const macMi = /Mac|iPhone|iPad/i.test(navigator.platform || navigator.userAgent);
    const kisayol = macMi ? "⌘K" : "Ctrl K";

    function mevcutDil() {
        return document.documentElement.lang === "en" ? "en" : "tr";
    }

    // Sol üst tetikleyici buton (sağ üstteki TR/EN butonuyla simetrik)
    const tetik = document.createElement("button");
    tetik.id = "komutTetik";
    tetik.type = "button";
    tetik.setAttribute("aria-label", "Komut paleti");
    document.body.appendChild(tetik);

    // Cam efektli modal pencere
    const katman = document.createElement("div");
    katman.id = "komutKatman";
    katman.innerHTML = `
        <div class="komut-kutu" role="dialog" aria-modal="true">
            <input type="text" id="komutGirdi" autocomplete="off">
            <div class="komut-liste" id="komutListe"></div>
            <div class="komut-alt" id="komutAlt"></div>
        </div>
    `;
    document.body.appendChild(katman);

    const girdi = document.getElementById("komutGirdi");
    const liste = document.getElementById("komutListe");
    const altBilgi = document.getElementById("komutAlt");

    let gorunenKomutlar = [];
    let seciliIndex = 0;

    function komutlariGetir() {
        const en = mevcutDil() === "en";
        const komutlar = [
            {
                ad: en ? "Go to Home Page" : "Ana Sayfaya Git",
                etiket: en ? "Page" : "Sayfa",
                calistir: function () { window.location.href = "index.html"; }
            },
            {
                ad: en ? "Go to Contact Page" : "İletişim Sayfasına Git",
                etiket: en ? "Page" : "Sayfa",
                calistir: function () { window.location.href = "iletisim.html"; }
            },
            {
                ad: en ? "Toggle Dark / Light Theme" : "Tema Değiştir (Açık / Koyu)",
                etiket: en ? "Theme" : "Tema",
                calistir: function () {
                    const btn = document.getElementById("temaButonu");
                    if (btn) btn.click();
                }
            },
            {
                ad: en ? "Switch Language (TR / EN)" : "Dil Değiştir (TR / EN)",
                etiket: en ? "Language" : "Dil",
                calistir: function () {
                    const btn = document.getElementById("dilAnahtar");
                    if (btn) btn.click();
                }
            },
            {
                ad: en ? "Scroll to Top" : "Sayfanın En Üstüne Çık",
                etiket: en ? "Action" : "Eylem",
                calistir: function () { window.scrollTo({ top: 0, behavior: "smooth" }); }
            }
        ];

        const epostaBtn = document.getElementById("epostaKopyala");
        if (epostaBtn) {
            komutlar.splice(4, 0, {
                ad: en ? "Copy Email Address" : "E-posta Adresini Kopyala",
                etiket: en ? "Clipboard" : "Pano",
                calistir: function () { epostaBtn.click(); }
            });
        }

        return komutlar;
    }

    function tetigiGuncelle() {
        const en = mevcutDil() === "en";
        tetik.innerHTML = `<span class="komut-yazi">${en ? "Quick Menu" : "Hızlı Menü"}</span><kbd>${kisayol}</kbd>`;
    }

    function listeyiCiz(filtre) {
        const en = mevcutDil() === "en";
        const aranan = (filtre || "").toLocaleLowerCase("tr-TR").trim();

        gorunenKomutlar = komutlariGetir().filter(function (k) {
            return k.ad.toLocaleLowerCase("tr-TR").includes(aranan) ||
                   k.etiket.toLocaleLowerCase("tr-TR").includes(aranan);
        });

        seciliIndex = 0;
        liste.innerHTML = "";

        if (gorunenKomutlar.length === 0) {
            liste.innerHTML = `<div class="komut-bos">${en ? "No matching command" : "Eşleşen komut bulunamadı"}</div>`;
            return;
        }

        gorunenKomutlar.forEach(function (komut, i) {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "komut-oge" + (i === seciliIndex ? " secili" : "");
            btn.innerHTML = `<span>${komut.ad}</span><span class="komut-etiket">${komut.etiket}</span>`;

            btn.addEventListener("click", function () {
                paletiKapat();
                komut.calistir();
            });

            btn.addEventListener("mouseenter", function () {
                seciliIndex = i;
                secimiGuncelle();
            });

            liste.appendChild(btn);
        });
    }

    function secimiGuncelle() {
        const ogeler = liste.querySelectorAll("button.komut-oge");
        ogeler.forEach(function (oge, i) {
            oge.classList.toggle("secili", i === seciliIndex);
        });
    }

    function paletiAc() {
        const en = mevcutDil() === "en";
        girdi.placeholder = en ? "Type a command or search..." : "Komut yaz veya ara...";
        altBilgi.innerHTML = en
            ? "<span>↑↓ Navigate · Enter Run</span><span>Esc Close</span>"
            : "<span>↑↓ Gezin · Enter Çalıştır</span><span>Esc Kapat</span>";
        girdi.value = "";
        listeyiCiz("");
        katman.classList.add("acik");
        setTimeout(function () { girdi.focus(); }, 30);
    }

    function paletiKapat() {
        katman.classList.remove("acik");
    }

    tetigiGuncelle();

    tetik.addEventListener("click", paletiAc);

    // Kutu dışındaki bulanık alana tıklayınca kapat
    katman.addEventListener("click", function (e) {
        if (e.target === katman) paletiKapat();
    });

    girdi.addEventListener("input", function () {
        listeyiCiz(girdi.value);
    });

    // Klavye kısayolları: Cmd+K, ok tuşları, Enter ve Esc
    document.addEventListener("keydown", function (e) {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
            e.preventDefault();
            if (katman.classList.contains("acik")) {
                paletiKapat();
            } else {
                paletiAc();
            }
            return;
        }

        if (!katman.classList.contains("acik")) return;

        if (e.key === "Escape") {
            paletiKapat();
        } else if (e.key === "ArrowDown" && gorunenKomutlar.length > 0) {
            e.preventDefault();
            seciliIndex = (seciliIndex + 1) % gorunenKomutlar.length;
            secimiGuncelle();
        } else if (e.key === "ArrowUp" && gorunenKomutlar.length > 0) {
            e.preventDefault();
            seciliIndex = (seciliIndex - 1 + gorunenKomutlar.length) % gorunenKomutlar.length;
            secimiGuncelle();
        } else if (e.key === "Enter" && gorunenKomutlar.length > 0) {
            e.preventDefault();
            const hedef = gorunenKomutlar[seciliIndex];
            paletiKapat();
            hedef.calistir();
        }
    });

    // Dil değiştiğinde sol üstteki butonun yazısını da anında güncelle
    const dilButonu = document.getElementById("dilAnahtar");
    if (dilButonu) {
        dilButonu.addEventListener("click", tetigiGuncelle);
    }
})();
//  CANLI GİTHUB API PROJE KARTLARI 
(function () {
    const liste = document.getElementById("projeListesi");
    const durumRozet = document.getElementById("githubDurum");
    if (!liste) return; // iletisim.html sayfasında güvenle pas geçer

    // İstersen doğrudan GitHub kullanıcı adını buraya yazabilirsin
    const GITHUB_KULLANICI = "kullaniciadin";

    const dilRenkleri = {
        C: "#a8b9cc",
        Java: "#b07219",
        JavaScript: "#f1e05a",
        HTML: "#e34c26",
        CSS: "#563d7c",
        Rust: "#dea584",
        Python: "#3572A5",
        Shell: "#89e051"
    };

    let yuklenenRepolar = null;
    let canliMod = false;

    function mevcutDil() {
        return document.documentElement.lang === "en" ? "en" : "tr";
    }

    function kullaniciAdiniBul() {
        if (GITHUB_KULLANICI && GITHUB_KULLANICI !== "kullaniciadin") {
            return GITHUB_KULLANICI;
        }
        const githubLink = document.querySelector('a[href*="github.com/"]');
        if (githubLink) {
            const temizUrl = githubLink.href.split("?")[0].split("#")[0].replace(/\/+$/, "");
            const parcalar = temizUrl.split("/");
            const sonParca = parcalar[parcalar.length - 1];
            if (sonParca && sonParca !== "kullaniciadin" && sonParca !== "github.com") {
                return sonParca;
            }
        }
        return null;
    }

    function yedekProjeleriGetir() {
        const en = mevcutDil() === "en";
        return [
            {
                name: en ? "personal-portfolio" : "kisisel-web-sitesi",
                description: en
                    ? "Multi-page portfolio built with pure HTML, CSS, and JavaScript."
                    : "Saf HTML, CSS ve JavaScript ile geliştirilen çok sayfalı portfolyo.",
                language: "JavaScript",
                stargazers_count: 1,
                html_url: "https://github.com/"
            },
            {
                name: en ? "c-and-java-studies" : "c-ve-java-calismalari",
                description: en
                    ? "Algorithms, data structures, and object-oriented programming exercises."
                    : "Algoritma, veri yapıları ve nesneye dayalı programlama projeleri.",
                language: "C",
                stargazers_count: 1,
                html_url: "https://github.com/"
            }
        ];
    }

    function kartlariCiz(repolar) {
        const en = mevcutDil() === "en";
        liste.innerHTML = "";

        if (durumRozet) {
            durumRozet.textContent = canliMod
                ? (en ? "GitHub Live" : "GitHub Canlı")
                : (en ? "Preview" : "Önizleme");
        }

        repolar.forEach(function (repo) {
            const kart = document.createElement("a");
            kart.className = "proje-kart";
            kart.href = repo.html_url;
            kart.target = "_blank";
            kart.rel = "noopener noreferrer";

            const ust = document.createElement("div");
            ust.className = "proje-kart-ust";

            const baslik = document.createElement("span");
            baslik.className = "proje-kart-baslik";
            baslik.textContent = repo.name;

            const ok = document.createElement("span");
            ok.className = "proje-ok";
            ok.textContent = "↗";

            ust.appendChild(baslik);
            ust.appendChild(ok);

            const aciklama = document.createElement("p");
            aciklama.className = "proje-aciklama";
            aciklama.textContent = repo.description
                || (en ? "Open-source repository on GitHub." : "GitHub üzerinde açık kaynaklı çalışma.");

            const meta = document.createElement("div");
            meta.className = "proje-meta";

            const dilKutu = document.createElement("span");
            dilKutu.className = "proje-dil";

            const nokta = document.createElement("span");
            nokta.className = "dil-nokta";
            nokta.style.backgroundColor = dilRenkleri[repo.language] || "var(--vurgu)";

            const dilAdi = document.createElement("span");
            dilAdi.textContent = repo.language || (en ? "Code" : "Kod");

            dilKutu.appendChild(nokta);
            dilKutu.appendChild(dilAdi);

            const yildiz = document.createElement("span");
            yildiz.textContent = "★ " + (repo.stargazers_count || 0);

            meta.appendChild(dilKutu);
            meta.appendChild(yildiz);

            kart.appendChild(ust);
            kart.appendChild(aciklama);
            kart.appendChild(meta);
            liste.appendChild(kart);
        });
    }

    async function repolariGetir() {
        const en = mevcutDil() === "en";
        liste.innerHTML = `<p class="proje-yukleniyor">${en ? "Loading repositories..." : "Projeler yükleniyor..."}</p>`;

        const kullanici = kullaniciAdiniBul();
        if (!kullanici) {
            canliMod = false;
            kartlariCiz(yedekProjeleriGetir());
            return;
        }

        try {
            const yanit = await fetch(
                `https://api.github.com/users/${encodeURIComponent(kullanici)}/repos?sort=updated&per_page=8`
            );
            if (!yanit.ok) throw new Error("API hatası");

            const veriler = await yanit.json();
            const kendiRepolarin = veriler.filter(function (r) { return !r.fork; });
            const secilenler = (kendiRepolarin.length > 0 ? kendiRepolarin : veriler).slice(0, 4);

            if (secilenler.length > 0) {
                yuklenenRepolar = secilenler;
                canliMod = true;
                kartlariCiz(yuklenenRepolar);
            } else {
                canliMod = false;
                kartlariCiz(yedekProjeleriGetir());
            }
        } catch (hata) {
            canliMod = false;
            kartlariCiz(yedekProjeleriGetir());
        }
    }

    repolariGetir();

    // Dil değiştiğinde rozet ve yedek/eksik açıklamaları anında güncelle
    const dilButonu = document.getElementById("dilAnahtar");
    if (dilButonu) {
        dilButonu.addEventListener("click", function () {
            kartlariCiz(yuklenenRepolar || yedekProjeleriGetir());
        });
    }
})();
//  İNTERAKTİF MİNİ TERMİNAL MOTORU 
(function () {
    const pencere = document.getElementById("terminalPencere");
    const cikti = document.getElementById("terminalCikti");
    const girdi = document.getElementById("terminalGirdi");
    if (!pencere || !cikti || !girdi) return; // iletisim.html sayfasında güvenle pas geçer

    const gecmis = [];
    let gecmisIndex = 0;

    function mevcutDil() {
        return document.documentElement.lang === "en" ? "en" : "tr";
    }

    function satirEkle(metin, tur) {
        const satir = document.createElement("div");
        satir.className = "terminal-satir " + (tur || "bilgi");
        satir.textContent = metin;
        cikti.appendChild(satir);
        cikti.scrollTop = cikti.scrollHeight;
    }

    function placeholderGuncelle() {
        girdi.placeholder = mevcutDil() === "en"
            ? "Type 'help' and press Enter..."
            : "'help' yazıp Enter'a bas...";
    }

    function acilisMesaji() {
        const en = mevcutDil() === "en";
        satirEkle(
            en
                ? "Welcome to Tunahan's interactive terminal. Type 'help' to see commands."
                : "Tunahan'ın interaktif terminaline hoş geldin. Komutlar için 'help' yaz.",
            "vurgu"
        );
    }

    const komutlar = {
        help: function () {
            const en = mevcutDil() === "en";
            satirEkle(en ? "Available commands:" : "Kullanılabilir komutlar:", "vurgu");
            satirEkle("  whoami    - " + (en ? "About me" : "Ben kimim?"));
            satirEkle("  skills    - " + (en ? "Programming languages & tools" : "Kullandığım diller ve araçlar"));
            satirEkle("  projects  - " + (en ? "Jump to live GitHub projects" : "Canlı GitHub projelerine git"));
            satirEkle("  contact   - " + (en ? "Open contact page" : "İletişim sayfasına git"));
            satirEkle("  theme     - " + (en ? "Switch dark / light mode" : "Koyu / açık tema değiştir"));
            satirEkle("  lang      - " + (en ? "Switch TR / EN language" : "TR / EN dil değiştir"));
            satirEkle("  date      - " + (en ? "Show current date and time" : "Güncel tarih ve saati göster"));
            satirEkle("  clear     - " + (en ? "Clear terminal screen" : "Terminali temizle"));
        },
        whoami: function () {
            const en = mevcutDil() === "en";
            satirEkle(
                en
                    ? "Tunahan Altun — Computer Engineering student focused on clean fundamentals, C, Java, and pure web engineering."
                    : "Tunahan Altun — Bilgisayar Mühendisliği öğrencisi. C, Java ve saf web teknolojileriyle temelden sistem kuruyor."
            );
        },
        skills: function () {
            satirEkle("Core    : C, Java, HTML5, CSS3, JavaScript", "vurgu");
            satirEkle("Tools   : Git, GitHub, VS Code, Linux CLI, LaTeX");
            satirEkle("Focus   : Clean architecture, APIs, Web Engineering");
        },
        projects: function () {
            const en = mevcutDil() === "en";
            satirEkle(en ? "Scrolling to live GitHub projects..." : "Canlı GitHub projelerine kaydırılıyor...", "vurgu");
            const hedef = document.getElementById("projeler");
            if (hedef) hedef.scrollIntoView({ behavior: "smooth" });
        },
        contact: function () {
            const en = mevcutDil() === "en";
            satirEkle(en ? "Redirecting to Contact page..." : "İletişim sayfasına yönlendiriliyor...", "vurgu");
            setTimeout(function () {
                window.location.href = "iletisim.html";
            }, 600);
        },
        theme: function () {
            const btn = document.getElementById("temaButonu");
            if (btn) btn.click();
            const en = mevcutDil() === "en";
            satirEkle(en ? "Theme updated." : "Tema değiştirildi.", "vurgu");
        },
        lang: function () {
            const btn = document.getElementById("dilAnahtar");
            if (btn) btn.click();
            const en = mevcutDil() === "en";
            satirEkle(en ? "Language switched to English." : "Dil Türkçe olarak ayarlandı.", "vurgu");
        },
        date: function () {
            const dilKodu = mevcutDil() === "en" ? "en-US" : "tr-TR";
            satirEkle(new Date().toLocaleString(dilKodu));
        },
        clear: function () {
            cikti.innerHTML = "";
        },
        sudo: function () {
            const en = mevcutDil() === "en";
            satirEkle(
                en
                    ? "Permission denied: nice try! Only Tunahan has root privileges here."
                    : "Erişim reddedildi: güzel deneme! Burada root yetkisi sadece Tunahan'da.",
                "hata"
            );
        }
    };

    // Türkçe takma adları (alias) İngilizce komutlara bağla
    komutlar.yardim = komutlar.help;
    komutlar.kimim = komutlar.whoami;
    komutlar.yetenekler = komutlar.skills;
    komutlar.projeler = komutlar.projects;
    komutlar.iletisim = komutlar.contact;
    komutlar.tema = komutlar.theme;
    komutlar.dil = komutlar.lang;
    komutlar.tarih = komutlar.date;
    komutlar.temizle = komutlar.clear;

    function komutCalistir(hamMetin) {
        const temiz = hamMetin.trim();
        satirEkle("tunahan@web:~$ " + temiz, "komut-satiri");
        if (!temiz) return;

        gecmis.push(temiz);
        gecmisIndex = gecmis.length;

        const anaKomut = temiz.split(/\s+/)[0].toLocaleLowerCase("tr-TR");
        if (komutlar[anaKomut]) {
            komutlar[anaKomut]();
        } else {
            const en = mevcutDil() === "en";
            satirEkle(
                en
                    ? `Command not found: '${anaKomut}'. Type 'help' to see available commands.`
                    : `Komut bulunamadı: '${anaKomut}'. Kullanılabilir komutlar için 'help' yaz.`,
                "hata"
            );
        }
    }

    placeholderGuncelle();
    acilisMesaji();

    // Terminal kutusunun herhangi bir yerine tıklanınca imleci girişe odakla
    pencere.addEventListener("click", function () {
        girdi.focus();
    });

    // Enter ile çalıştır, Yukarı/Aşağı oklarla komut geçmişinde gez
    girdi.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
            komutCalistir(girdi.value);
            girdi.value = "";
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            if (gecmisIndex > 0) {
                gecmisIndex--;
                girdi.value = gecmis[gecmisIndex];
            }
        } else if (e.key === "ArrowDown") {
            e.preventDefault();
            if (gecmisIndex < gecmis.length - 1) {
                gecmisIndex++;
                girdi.value = gecmis[gecmisIndex];
            } else {
                gecmisIndex = gecmis.length;
                girdi.value = "";
            }
        }
    });

    // Üstteki hızlı komut butonları
    document.querySelectorAll("button.komut-ipucu").forEach(function (btn) {
        btn.addEventListener("click", function () {
            komutCalistir(btn.dataset.komut);
            girdi.focus({ preventScroll: true });
        });
    });

    // Dil değiştiğinde ipucu yazısını güncelle
    const dilButonu = document.getElementById("dilAnahtar");
    if (dilButonu) {
        dilButonu.addEventListener("click", placeholderGuncelle);
    }
})();  

(function () {
    function mevcutDil() {
        return document.documentElement.lang === "en" ? "en" : "tr";
    }

    // 1. Teknoloji Rozetleriyle Proje Kartlarını Filtreleme
    const rozetler = document.querySelectorAll(".yetenek-rozetler .rozet");
    const projeListesi = document.getElementById("projeListesi");
    let aktifFiltre = null;

    function normalizeDil(metin) {
        return metin.trim().toLowerCase().replace(/[0-9]/g, "");
    }

    function projeleriFiltrele() {
        if (!projeListesi) return;

        const eskiUyari = projeListesi.querySelector(".filtre-bos");
        if (eskiUyari) eskiUyari.remove();

        const kartlar = projeListesi.querySelectorAll("a.proje-kart");
        let gorunenSayisi = 0;

        kartlar.forEach(function (kart) {
            if (!aktifFiltre || aktifFiltre === "git") {
                kart.style.display = "flex";
                gorunenSayisi++;
                return;
            }

            const dilSpan = kart.querySelector(".proje-dil span:last-child");
            const kartDili = dilSpan ? normalizeDil(dilSpan.textContent) : "";

            if (kartDili === aktifFiltre) {
                kart.style.display = "flex";
                gorunenSayisi++;
            } else {
                kart.style.display = "none";
            }
        });

        if (aktifFiltre && gorunenSayisi === 0 && kartlar.length > 0) {
            const uyari = document.createElement("p");
            uyari.className = "filtre-bos";
            uyari.textContent = mevcutDil() === "en"
                ? "No repositories found for this language yet. Click the badge again to show all."
                : "Bu dilde listelenen repo henüz yok. Hepsini görmek için rozete tekrar tıkla.";
            projeListesi.appendChild(uyari);
        }
    }

    rozetler.forEach(function (rozet) {
        rozet.setAttribute("role", "button");
        rozet.setAttribute("tabindex", "0");

        function tetikle() {
            const secilen = normalizeDil(rozet.textContent);
            if (aktifFiltre === secilen) {
                aktifFiltre = null;
                rozet.classList.remove("aktif-filtre");
            } else {
                aktifFiltre = secilen;
                rozetler.forEach(function (r) { r.classList.remove("aktif-filtre"); });
                rozet.classList.add("aktif-filtre");
            }
            projeleriFiltrele();
        }

        rozet.addEventListener("click", tetikle);
        rozet.addEventListener("keydown", function (e) {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                tetikle();
            }
        });
    });

    const dilButonu = document.getElementById("dilAnahtar");
    if (dilButonu) {
        dilButonu.addEventListener("click", function () {
            aktifFiltre = null;
            rozetler.forEach(function (r) { r.classList.remove("aktif-filtre"); });
        });
    }

    // 2. 404 Sayfasında Girilen Hatalı Yolu Göster
    const hataliYol = document.getElementById("hataliYol");
    if (hataliYol) {
        hataliYol.textContent = window.location.pathname;
    }
})();