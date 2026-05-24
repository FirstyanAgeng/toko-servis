import Image from "next/image";

const services = [
  {
    title: "Service Radio",
    description:
      "Perbaikan radio jadul dan modern, dari suara kecil, tuning bermasalah, sampai komponen yang aus.",
    accent: "Signal stabil",
  },
  {
    title: "Mic & Sound System",
    description:
      "Penanganan mic, amplifier, dan salon supaya suara kembali jernih dan enak dipakai acara.",
    accent: "Suara lebih bersih",
  },
  {
    title: "Kelistrikan",
    description:
      "Cek instalasi ringan, soket, kabel, dan perlengkapan listrik rumah dengan pengerjaan rapi.",
    accent: "Rapi dan aman",
  },
  {
    title: "Sparepart & Konsultasi",
    description:
      "Bantu cari solusi, estimasi biaya, dan rekomendasi part yang cocok sebelum pengerjaan dimulai.",
    accent: "Transparan dari awal",
  },
];

const gallery = [
  {
    src: "/1.jpg",
    title: "Perangkat audio",
    text: "Unit kecil yang sedang ditangani dengan teliti.",
  },
  {
    src: "/2.jpg",
    title: "Ruang kerja",
    text: "Area kerja yang fokus pada pembongkaran dan pengecekan detail.",
  },
  {
    src: "/3.jpg",
    title: "Komponen servis",
    text: "Tahap perbaikan dan pengecekan sambungan.",
  },
  {
    src: "/4.jpg",
    title: "Pemeriksaan alat",
    text: "Momen pengecekan ulang sebelum alat dikembalikan.",
  },
  {
    src: "/5.jpg",
    title: "Perawatan unit",
    text: "Pengerjaan untuk menjaga performa tetap stabil.",
  },
  {
    src: "/6.jpg",
    title: "Hero shop",
    text: "Visual utama yang dipakai untuk memperkuat identitas toko.",
  },
];

const highlights = [
  "Respons cepat",
  "Harga jelas",
  "Pengerjaan rapi",
  "Bisa konsultasi dulu",
];

const steps = [
  {
    title: "Kirim keluhan",
    text: "Jelaskan gejala alat, sertakan foto atau video kalau ada supaya diagnosis awal lebih cepat.",
  },
  {
    title: "Cek dan estimasi",
    text: "Kami bantu cek kondisi, jelaskan kemungkinan kerusakan, dan beri estimasi biaya yang masuk akal.",
  },
  {
    title: "Servis dan uji",
    text: "Setelah disetujui, alat dikerjakan lalu diuji lagi agar hasilnya siap dipakai dengan nyaman.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#07111f] text-white">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,194,61,0.24),_transparent_32%),radial-gradient(circle_at_top_right,_rgba(40,121,255,0.24),_transparent_28%),linear-gradient(180deg,_rgba(7,17,31,0.92),_rgba(7,17,31,0.84))]" />
        <div className="absolute inset-x-0 top-0 h-px bg-white/10" />
        <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 pb-16 pt-6 sm:px-8 lg:px-10">
          <header className="sticky top-4 z-20">
            <nav className="flex flex-wrap items-center justify-between gap-4 rounded-full border border-white/10 bg-white/[0.08] px-5 py-3 backdrop-blur-xl">
              <a href="#beranda" className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-400 text-lg font-black text-slate-950 shadow-lg shadow-amber-500/20">
                  T
                </span>
                <span className="leading-tight">
                  <span className="block text-sm uppercase tracking-[0.35em] text-white/55">
                    Toko
                  </span>
                  <span className="block text-base font-semibold text-white">
                    Toko Pak Aji
                  </span>
                </span>
              </a>

              <div className="flex flex-wrap items-center gap-2 text-sm text-white/80">
                <a
                  className="rounded-full px-4 py-2 transition hover:bg-white/10 hover:text-white"
                  href="#layanan"
                >
                  Layanan
                </a>
                <a
                  className="rounded-full px-4 py-2 transition hover:bg-white/10 hover:text-white"
                  href="#galeri"
                >
                  Galeri
                </a>
                <a
                  className="rounded-full px-4 py-2 transition hover:bg-white/10 hover:text-white"
                  href="#cerita"
                >
                  Cerita
                </a>
                <a
                  className="rounded-full px-4 py-2 transition hover:bg-white/10 hover:text-white"
                  href="#kontak"
                >
                  Kontak
                </a>
              </div>
            </nav>
          </header>

          <div
            id="beranda"
            className="grid flex-1 items-center gap-12 py-10 lg:grid-cols-[1.05fr_0.95fr] lg:py-16"
          >
            <div className="max-w-2xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-300/20 bg-amber-300/10 px-4 py-2 text-sm text-amber-100">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Service alat listrik, audio, dan kelistrikan rumah
              </div>

              <h1 className="max-w-xl text-4xl font-black leading-tight tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl">
                Solusi servis yang cepat, rapi, dan tetap terasa ramah.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
                Toko Pak Aji membantu perbaikan radio, mic, sound system, dan
                kebutuhan kelistrikan dengan pendekatan yang jelas dari awal.
                Kami utamakan diagnosis yang jujur, pengerjaan detail, dan hasil
                yang nyaman dipakai.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#kontak"
                  className="inline-flex items-center justify-center rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-amber-500/25 transition hover:-translate-y-0.5 hover:bg-amber-300"
                >
                  Konsultasi Sekarang
                </a>
                <a
                  href="#layanan"
                  className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Lihat Layanan
                </a>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur">
                  <div className="text-3xl font-bold text-amber-300">01</div>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    Diagnosis awal yang jelas, supaya kamu tahu apa yang
                    dikerjakan sejak awal.
                  </p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur">
                  <div className="text-3xl font-bold text-sky-300">06</div>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    Enam foto kerja dipakai sebagai galeri utama untuk memberi
                    gambaran proses servis.
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {highlights.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-slate-950/40 px-4 py-2 text-sm text-slate-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute -left-8 top-10 h-40 w-40 rounded-full bg-amber-400/20 blur-3xl" />
              <div className="absolute -right-10 bottom-8 h-48 w-48 rounded-full bg-sky-500/20 blur-3xl" />

              <div className="relative grid gap-4">
                <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.06] p-3 shadow-2xl shadow-black/30 backdrop-blur">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem]">
                    <Image
                      src="/6.jpg"
                      alt="Foto hero Toko Pak Aji"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 45vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/10 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <div className="inline-flex rounded-full bg-black/40 px-3 py-1 text-xs uppercase tracking-[0.3em] text-white/70">
                        Visual utama
                      </div>
                      <p className="mt-3 max-w-sm text-lg font-semibold leading-7">
                        Tampilan modern untuk toko servis yang tetap terasa
                        hangat dan profesional.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.06] p-4 backdrop-blur">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[1.15rem]">
                      <Image
                        src="/1.jpg"
                        alt="Foto layanan radio"
                        fill
                        sizes="(max-width: 640px) 100vw, 22vw"
                        className="object-cover"
                      />
                    </div>
                    <p className="mt-3 text-sm font-medium text-slate-100">
                      Servis detail untuk perangkat audio kecil.
                    </p>
                  </div>
                  <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.06] p-4 backdrop-blur">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[1.15rem]">
                      <Image
                        src="/4.jpg"
                        alt="Foto pemeriksaan perangkat"
                        fill
                        sizes="(max-width: 640px) 100vw, 22vw"
                        className="object-cover"
                      />
                    </div>
                    <p className="mt-3 text-sm font-medium text-slate-100">
                      Pengecekan dan uji ulang sebelum diserahkan.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="layanan"
        className="relative border-t border-white/10 bg-[#0b1628]"
      >
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-sm uppercase tracking-[0.35em] text-amber-300/80">
              Layanan
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-[-0.03em] sm:text-4xl">
              Dirancang untuk kebutuhan servis yang praktis dan mudah dipahami.
            </h2>
            <p className="mt-4 max-w-2xl text-slate-300">
              Konten inti dari situs lama tetap dipertahankan, tapi saya susun
              ulang supaya lebih enak dibaca dan terlihat lebih premium.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {services.map((service) => (
              <article
                key={service.title}
                className="group rounded-[1.75rem] border border-white/10 bg-white/[0.06] p-6 transition duration-300 hover:-translate-y-1 hover:border-amber-300/30 hover:bg-white/[0.08]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-400/15 text-xl text-amber-200 transition group-hover:bg-amber-400 group-hover:text-slate-950">
                  {service.title.slice(0, 1)}
                </div>
                <h3 className="mt-5 text-xl font-semibold text-white">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  {service.description}
                </p>
                <p className="mt-5 text-sm font-medium text-amber-200">
                  {service.accent}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="galeri" className="relative bg-[#07111f]">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm uppercase tracking-[0.35em] text-sky-300/80">
                Galeri
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-[-0.03em] sm:text-4xl">
                Hasil servis yang rapi dan meyakinkan.
              </h2>
            </div>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {gallery.map((item, index) => (
              <article
                key={item.src}
                className={`group overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.06] p-4 shadow-2xl shadow-black/20 backdrop-blur ${
                  index === 0 || index === 5
                    ? "md:col-span-2 xl:col-span-1"
                    : ""
                }`}
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem]">
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    sizes="(max-width: 1280px) 100vw, 33vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                </div>
                <div className="mt-4 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-slate-300">
                      {item.text}
                    </p>
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs uppercase tracking-[0.25em] text-slate-300">
                    0{index + 1}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="cerita" className="border-t border-white/10 bg-[#0b1628]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:px-10">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-amber-300/80">
              Tentang
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-[-0.03em] sm:text-4xl">
              Toko Pak Aji dibuat supaya proses servis terasa lebih tenang.
            </h2>
            <p className="mt-4 max-w-xl text-slate-300">
              Kami mengutamakan pelayanan yang jelas, pengerjaan yang rapi, dan
              hasil servis yang membuat pelanggan lebih percaya untuk kembali.
            </p>

            <div className="mt-8 space-y-4">
              {steps.map((step, index) => (
                <div
                  key={step.title}
                  className="flex gap-4 rounded-[1.5rem] border border-white/10 bg-white/[0.06] p-5"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-sky-400/15 text-sm font-bold text-sky-200">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm leading-7 text-slate-300">
                      {step.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.04))] p-6 shadow-2xl shadow-black/20">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.5rem] bg-slate-950/50 p-5">
                <p className="text-sm uppercase tracking-[0.3em] text-white/45">
                  Fokus
                </p>
                <p className="mt-3 text-2xl font-bold text-amber-300">
                  Cepat dipahami
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  Informasi inti ditaruh di depan agar calon pelanggan langsung
                  tahu layanan yang tersedia.
                </p>
              </div>
              <div className="rounded-[1.5rem] bg-slate-950/50 p-5">
                <p className="text-sm uppercase tracking-[0.3em] text-white/45">
                  Tampilan
                </p>
                <p className="mt-3 text-2xl font-bold text-sky-300">
                  Lebih premium
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  Nuansa gelap, aksen emas, dan kartu berlapis memberi kesan
                  modern tanpa menghilangkan identitas toko servis.
                </p>
              </div>
            </div>

            <div className="mt-4 overflow-hidden rounded-[1.5rem] border border-white/10">
              <div className="relative aspect-[16/10]">
                <Image
                  src="/5.jpg"
                  alt="Foto proses servis tambahan"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="kontak" className="border-t border-white/10 bg-[#07111f]">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10">
          <div className="grid gap-8 rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(255,200,0,0.14),rgba(12,28,48,0.95)_35%,rgba(7,17,31,0.98))] p-6 sm:p-8 lg:grid-cols-[1.05fr_0.95fr] lg:p-10">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-amber-200/80">
                Kontak Kami
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-[-0.03em] sm:text-4xl">
                Kalau alatnya bermasalah, kita bantu cari jalan keluarnya dulu.
              </h2>
              <p className="mt-4 max-w-2xl text-slate-300">
                Kirim detail singkat masalah, nanti kami bantu arahkan langkah
                berikutnya. Cocok untuk tanya estimasi, cek gejala awal, atau
                konsultasi sebelum servis.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <div className="rounded-[1.35rem] border border-white/10 bg-black/20 p-4">
                  <p className="text-sm text-white/55">WhatsApp</p>
                  <p className="mt-2 text-lg font-semibold text-white">
                    Siap dihubungi
                  </p>
                </div>
                <div className="rounded-[1.35rem] border border-white/10 bg-black/20 p-4">
                  <p className="text-sm text-white/55">Jam layanan</p>
                  <p className="mt-2 text-lg font-semibold text-white">
                    Fleksibel
                  </p>
                </div>
                <div className="rounded-[1.35rem] border border-white/10 bg-black/20 p-4">
                  <p className="text-sm text-white/55">Lokasi</p>
                  <p className="mt-2 text-lg font-semibold text-white">
                    Toko Pak Aji
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-[1.75rem] border border-white/10 bg-slate-950/45 p-6">
              <h3 className="text-xl font-semibold text-white">
                Hubungi kami sekarang
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-300">
                Pilih jalur yang paling cepat untuk kamu. Kalau belum siap chat,
                simpan halaman ini dulu dan datang saat butuh.
              </p>

              <div className="mt-6 space-y-3">
                <a
                  href="https://wa.me/6289507173780"
                  className="flex items-center justify-between rounded-2xl border border-emerald-300/20 bg-emerald-400/10 px-5 py-4 text-sm font-semibold text-emerald-100 transition hover:bg-emerald-400/15"
                >
                  <span>WhatsApp sekarang</span>
                  <span>-&gt;</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#050b14]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-sm text-slate-400 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <p>(c) 2026 Toko Pak Aji. Servis cepat, rapi, dan terpercaya.</p>
          <div className="flex flex-wrap gap-4">
            <a className="transition hover:text-white" href="#beranda">
              Beranda
            </a>
            <a className="transition hover:text-white" href="#layanan">
              Layanan
            </a>
            <a className="transition hover:text-white" href="#kontak">
              Kontak
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
