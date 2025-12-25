const EntertainmentDropdownContent = () => {
  const sections = [
    { title: "Explore Entertainment", links: [
        { label: "Explore Entertainment", large: false },
        { label: "Apple One", large: true },
        { label: "Apple TV", large: true },
        { label: "Apple Music", large: true },
        { label: "Apple Arcade", large: true },
        { label: "Apple Fitness+", large: true },
        { label: "Apple News+", large: false },
        { label: "Apple Podcasts", large: false },
        { label: "Apple Books", large: false },
        { label: "App Store", large: false }
      ] },
    { title: "Support", links: [
        { label: "Apple TV Support", large: false },
        { label: "Apple Music Support", large: false }
      ] }
  ];

  return (
    <div className="grid grid-cols-3 gap-12">
      {sections.map((section) => (
        <div key={section.title} className="flex flex-col space-y-2">
          <h3 className="text-xs font-semibold text-gray-500 uppercase">{section.title}</h3>
          {section.links.map((link) =>
            typeof link === "string" ? (
              <a key={link} href="#" className="text-sm hover:underline">{link}</a>
            ) : (
              <a key={link.label} href="#" className={`hover:text-gray-500 ${link.large ? "hover:text-black transition-all duration-300" : "text-sm"}`}>{link.label}</a>
            )
          )}
        </div>
      ))}
    </div>
  );
};

export default EntertainmentDropdownContent;