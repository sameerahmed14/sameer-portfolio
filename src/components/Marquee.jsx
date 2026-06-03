function Marquee() {
  return (
    <div className="relative overflow-hidden border-y border-white/10 py-6">
      <div className="marquee-track flex whitespace-nowrap text-muted-foreground">
        {[
          "AI Systems",
          "Android Development",
          "Cloud Infrastructure",
          "Backend APIs",
          "Firebase",
          "REST APIs",
          "Software Engineering",
          "Problem Solving",
        ].map((item) => (
          <span key={item} className="font-display text-5xl md:text-7xl mx-8">
            {item}
          </span>
        ))}

        {[
          "AI Systems",
          "Android Development",
          "Cloud Infrastructure",
          "Backend APIs",
          "Firebase",
          "REST APIs",
          "Software Engineering",
          "Problem Solving",
        ].map((item) => (
          <span
            key={`${item}-duplicate`}
            className="font-display text-5xl md:text-7xl mx-8"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export default Marquee;