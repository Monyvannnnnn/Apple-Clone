const VisionDropdownContent = () => {
  const sections = [
    { title: "Explore Vision", links: [
        { label: "Explore All Apple Vision Pro", large: false },
        { label: "Apple Vision Pro", large: true },
        { label: "VisionOS", large: false },
        { label: "Apps for Vision Pro", large: false }
      ], footerLinks: ["Shop Vision Pro", "Compare Vision Pro"] },
    { title: "Shop Vision", links: [
        { label: "Shop Apple Vision Pro", large: false },
        { label: "Vision Pro Accessories", large: false },
        { label: "Apple Trade In", large: false },
        { label: "Financing", large: false },
        { label: "Personal Setup", large: false }
      ] },
    { title: "More from Vision", links: [
        { label: "Apple Vision Pro Support", large: false },
        { label: "AppleCare", large: false },
        { label: "Apple Vision Pro at Work", large: false }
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
              <a key={link.label} href="#" className={`hover:text-gray-500${link.large ? "text-2xl font-bold" : "text-sm"}`}>{link.label}</a>
            )
          )}
          {section.footerLinks && section.footerLinks.map((link, index) => (
            <a key={index} href="#" className="text-sm text-gray-500  hover:underline mt-4">
              {link}
            </a>
          ))}
        </div>
      ))}
    </div>
  );
};

export default VisionDropdownContent;