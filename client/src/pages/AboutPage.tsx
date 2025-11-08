import { Package, Leaf, Award } from "lucide-react";

export default function AboutPage() {
  const values = [
    {
      icon: Package,
      title: "LIMITED EDITIONS",
      description:
        "Each piece is produced in limited quantities. Once sold out, it's gone forever. Exclusivity is our promise to you.",
    },
    {
      icon: Leaf,
      title: "SUSTAINABLE",
      description:
        "We believe in responsible fashion. Premium organic materials, ethical production, and minimal environmental impact.",
    },
    {
      icon: Award,
      title: "UNCOMPROMISING QUALITY",
      description:
        "Every stitch, every detail, every piece is crafted with precision. Quality over quantity, always.",
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-20">
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl tracking-space-noir text-white mb-6">
              DREAMS IN THE SKY
            </h1>
            <div className="w-24 h-0.5 bg-white/20 mx-auto mb-8" />
            <p className="text-lg text-white/70 leading-relaxed max-w-2xl mx-auto">
              3legance was born from a vision: to create streetwear that transcends
              trends and speaks to those who dare to stand out. We exist in the space
              between darkness and light, mystery and clarity.
            </p>
          </div>

          <div className="mb-20">
            <h2 className="font-heading text-2xl sm:text-3xl tracking-space-noir text-white mb-4 text-center">
              OUR STORY
            </h2>
            <div className="space-y-6 text-white/70 leading-relaxed">
              <p>
                Founded in 2025, 3legance emerged from the intersection of street
                culture and cosmic minimalism. We saw a void in the market—brands that
                either compromised on quality or lost their edge in mass production.
              </p>
              <p>
                We took a different path. Every collection is intentionally limited,
                every piece meticulously crafted. Our designs are born from the void,
                minimal yet impactful, dark yet luminous.
              </p>
              <p>
                We don't follow trends. We create pieces that last, that resonate, that
                become part of your story. This is streetwear for the discerning, for
                those who understand that true style comes from within.
              </p>
            </div>
          </div>

          <div className="mb-20">
            <h2 className="font-heading text-2xl sm:text-3xl tracking-space-noir text-white mb-12 text-center">
              OUR VALUES
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="border border-white/10 rounded-lg p-6 bg-card/30 hover-elevate"
                >
                  <value.icon className="w-10 h-10 text-white mb-4" />
                  <h3 className="font-heading text-lg tracking-wide text-white mb-3">
                    {value.title}
                  </h3>
                  <p className="text-sm text-white/70 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-white/10 rounded-lg p-12 text-center bg-card/30">
            <h2 className="font-heading text-2xl sm:text-3xl tracking-space-noir text-white mb-4">
              JOIN THE MOVEMENT
            </h2>
            <p className="text-white/70 mb-6 max-w-2xl mx-auto">
              3legance is more than clothing—it's a community of individuals who
              strive to find their light. Welcome.
            </p>
            <div className="w-24 h-0.5 bg-white/20 mx-auto" />
          </div>
        </div>
      </div>
    </div>
  );
}
