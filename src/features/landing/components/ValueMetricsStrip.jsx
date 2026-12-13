const VALUE_METRICS = [
  { value: "5 Kategori", label: "Sayur, buah, umbi, beras & bumbu" },
  { value: "Langsung", label: "Terhubung ke profil kebun petani" },
  { value: "Transparan", label: "Harga, stok, dan ongkir jelas" },
  { value: "2 Peran", label: "Belanja atau jual hasil panen" },
];

export function ValueMetricsStrip() {
  return (
    <section
      id="kenapa-tuai"
      className="border-t border-tuai-border/70 bg-surface py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-tuai-border bg-tuai-subtle px-3.5 py-1.5 text-caption font-medium text-tuai-text-primary">
              <span
                className="h-2 w-2 rounded-full bg-tuai-forest"
                aria-hidden="true"
              />
              Kenapa Tuai?
            </span>
          </div>

          <div className="lg:col-span-8">
            <h2 className="font-display text-[26px] leading-[1.2] font-semibold tracking-[-0.02em] text-tuai-text-primary sm:text-[36px] sm:leading-[44px]">
              Menghubungkan petani lokal langsung dengan pembeli agar hasil
              panen lebih mudah diakses dan harga tetap transparan.
            </h2>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-6 border-t border-tuai-border pt-10 lg:mt-14 lg:grid-cols-4 lg:gap-8">
          {VALUE_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1.5">
              <p className="font-display text-[32px] leading-none font-semibold tracking-[-0.025em] text-tuai-text-primary tabular sm:text-[44px]">
                {metric.value}
              </p>
              <p className="text-body-sm text-tuai-text-secondary">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
