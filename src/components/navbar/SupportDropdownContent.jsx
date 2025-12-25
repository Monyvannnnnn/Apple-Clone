const SupportDropdownContent = () => {
  const sections = [
    { title: "Explore Support", links: [
        { label: "iPhone", large: false },
        { label: "Mac", large: false },
        { label: "iPad", large: false },
        { label: "Watch", large: false },
        { label: "Apple Vision Pro", large: false },
        { label: "AirPods", large: false },
        { label: "Music", large: false },
        { label: "TV", large: false }
      ], footerLinks: ["Explore Support"] },
    { title: "Get Help", links: [
        { label: "Community", large: false },
        { label: "Check Coverage", large: false },
        { label: "Genius Bar", large: false },
        { label: "Repair", large: false }
      ] },
    { title: "Helpful Topics", links: [
        { label: "Get AppleCare", large: false },
        { label: "Apple Account and Password", large: false },
        { label: "Billing & Subscriptions", large: false },
        { label: "Accessibility", large: false }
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
            <a key={index} href="#" className="text-sm text-gray-500 hover:underline mt-4">
              {link}
            </a>
          ))}
        </div>
      ))}
    </div>
  );
};

export default SupportDropdownContent;