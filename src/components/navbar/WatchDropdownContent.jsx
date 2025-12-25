const WatchDropdownContent = () => {
  const sections = [
    { title: "Explore Watch", links: [
        { label: "Explore All Apple Watch", large: false },
        { label: "Apple Watch Series 11", large: true },
        { label: "Apple Watch SE 3", large: true },
        { label: "Apple Watch Ultra 3", large: true },
        { label: "Apple Watch Nike", large: false },
        { label: "Apple Watch Hermès", large: false }
      ], footerLinks: ["Compare Watch", "Why Apple Watch"] },
    { title: "Shop Watch", links: [
        { label: "Shop Apple Watch", large: false },
        { label: "Apple Watch Bands", large: false },
        { label: "Apple Watch Accessories", large: false },
        { label: "Apple Trade In", large: false },
        { label: "Financing", large: false },
        { label: "Personal Setup", large: false }
      ] },
    { title: "More from Watch", links: [
        { label: "Apple Watch Support", large: false },
        { label: "AppleCare", large: false },
        { label: "watchOS 26", large: false },
        { label: "Apple Watch For Your Kids", large: false },
        { label: "Apps by Apple", large: false },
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

export default WatchDropdownContent;