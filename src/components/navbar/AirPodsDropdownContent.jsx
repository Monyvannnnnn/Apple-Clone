const AirPodsDropdownContent = () => {
  const sections = [
    { title: "Explore AirPods", links: [
        { label: "Explore All AirPods", large: false },
        { label: "AirPods 4", large: true },
        { label: "AirPods Pro 3", large: true },
        { label: "AirPods Max", large: true }
      ], footerLinks: ["Compare AirPods"] },
    { title: "Shop AirPods", links: [
        { label: "Shop AirPods", large: false },
        { label: "AirPods Accessories", large: false }
      ] },
    { title: "More from AirPods", links: [
        { label: "AirPods Support", large: false },
        { label: "AppleCare", large: false },
        { label: "Hearing Health", large: false },
        { label: "Apple Music", large: false },
        { label: "Apple Fitness+", large: false }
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
              <a key={link.label} href="#" className={`hover:text-gray-500 ${link.large ? "text-2xl font-semibold" : "text-sm"}`}>{link.label}</a>
            )
          )}
          {section.footerLinks && section.footerLinks.map((link, index) => (
            <a key={index} href="#" className="text-sm hover:text-gray-500 hover:underline mt-4">
              {link}
            </a>
          ))}
        </div>
      ))}
    </div>
  );
};

export default AirPodsDropdownContent;