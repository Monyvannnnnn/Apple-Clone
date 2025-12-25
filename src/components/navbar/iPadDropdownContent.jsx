const iPadDropdownContent = () => {
  const sections = [
    { title: "Explore iPad", links: [
        { label: "Explore All iPad", large: true },
        { label: "iPad Pro", large: true },
        { label: "iPad Air", large: true },
        { label: "iPad", large: true },
        { label: "iPad mini", large: true },
        { label: "Apple Pencil", large: true },
        { label: "Keyboards", large: true },
      ], footerLinks: ["Compare iPad"] },
    { title: "Shop iPad", links: [
        { label: "Shop iPad", large: false },
        { label: "iPad Accessories", large: false },
        { label: "Apple Trade In", large: false },
        { label: "Financing", large: false },
        { label: "Personal Setup", large: false },
      ] },
    { title: "More from iPad", links: [
        { label: "iPad Support", large: false },
        { label: "AppleCare", large: false },
        { label: "iPadOS 26", large: false },
        { label: "Apple Intelligence", large: false },
        { label: "Apps by Apple", large: false },
        { label: "iCloud+", large: false },
        { label: "Education", large: false },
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
              <a key={link.label} href="#" className={`hover:text-black transition-all duration-300 ${link.large ? "text-2xl font-semibold text-gray-800" : "text-sm"}`}>{link.label}</a>
            )
          )}
          {section.footerLinks && section.footerLinks.map((link, index) => (
            <a key={index} href="#" className="text-sm text-gray-500 hover:underline mt-4">
              {link}
            </a>
          ))}
        </div>
      ))}
    </div>
  );
};

export default iPadDropdownContent;