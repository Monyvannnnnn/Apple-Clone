const iPhoneDropdownContent = () => {
  const sections = [
    { title: "Explore iPhone", links: [
        { label: "Explore All iPhone", large: false },
        { label: "iPhone 17 Pro", large: true },
        { label: "iPhone Air", large: true },
        { label: "iPhone 17", large: true },
        { label: "iPhone 16", large: true },
        { label: "iPhone 16e", large: true },
      ], footerLinks: ["Compare iPhone", "Switch from Android"] },
    { title: "Shop iPhone", links: [
        { label: "Shop iPhone", large: false },
        { label: "iPhone Accessories", large: false },
        { label: "Apple Trade In", large: false },
        { label: "Carrier Deals at Apple", large: false },
        { label: "Financing", large: false },
      ] },
    { title: "More from iPhone", links: [
        { label: "iPhone Support", large: false },
        { label: "AppleCare", large: false },
        { label: "iOS 26", large: false },
        { label: "Apple Intelligence", large: false },
        { label: "Apps by Apple", large: false },
        { label: "iPhone Privacy", large: false },
        { label: "Better with Mac", large: false },
        { label: "iCloud+", large: false },
        { label: "Wallet, Pay, Card", large: false },
        { label: "Siri", large: false },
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
              <a key={link.label} href="#" className={`hover:text-black transition-all duration-300 ${link.large ? "text-2xl font-semibold" : "text-sm"}`}>{link.label}</a>
            )
          )}
          {section.footerLinks && section.footerLinks.map((link, index) => (
            <a key={index} href="#" className="text-sm text-gray-500  mt-4">
              {link}
            </a>
          ))}
        </div>
      ))}
    </div>
  );
};

export default iPhoneDropdownContent;