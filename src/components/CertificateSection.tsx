import { useEffect, useState } from "react";

const PDF_LINKS = [
  { label: "Brochure", path: "/docs/Brochure.pdf" },
  { label: "Pamphlet", path: "/docs/Pamphlet.pdf" },
  { label: "Prospectus", path: "/docs/Prospectus.pdf" },
];

const CERTIFICATE_IMAGES = [
  "/Assests/Other/Student%20certificate%20sample.jpg",
];

export default function CertificateSection() {
  const [availablePdfs, setAvailablePdfs] = useState<string[]>([]);

  useEffect(() => {
    let cancelled = false;
    Promise.all(
      PDF_LINKS.map(async (l) => {
        try {
          const res = await fetch(l.path, { method: "HEAD" });
          return res.ok ? l.path : null;
        } catch {
          return null;
        }
      })
    ).then((results) => {
      if (cancelled) return;
      setAvailablePdfs(results.filter((r): r is string => Boolean(r)));
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="bg-white py-12 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Certificates</h2>
        <p className="text-gray-700 mb-6">
          Students receive a KG certificate on completing a course.
        </p>

        {CERTIFICATE_IMAGES.length > 0 && (
          <div className="flex flex-wrap gap-4 mb-6">
            {CERTIFICATE_IMAGES.map((src, i) => (
              <img
                key={i}
                src={src}
                alt="KG certificate"
                className="max-w-xs w-full h-auto rounded-lg shadow"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = "none";
                }}
              />
            ))}
          </div>
        )}

        {availablePdfs.length > 0 && (
          <div className="flex flex-wrap gap-3">
            {PDF_LINKS.map((l) =>
              availablePdfs.includes(l.path) ? (
                <a
                  key={l.path}
                  href={l.path}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-[#0056d2] hover:bg-[#0045a3] text-white px-5 py-2 rounded-xl font-semibold transition-colors"
                >
                  {l.label}
                </a>
              ) : null
            )}
          </div>
        )}
      </div>
    </section>
  );
}
