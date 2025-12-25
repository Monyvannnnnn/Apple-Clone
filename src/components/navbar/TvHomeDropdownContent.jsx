const TvHomeDropdownContent = () => {
  const sections = [
    { title: "Explore TV & Home", links: [
        { label: "Explore TV & Home", large: false },
        { label: "Apple TV 4K", large: true },
        { label: "HomePod", large: true },
        { label: "HomePod mini", large: true }
      ] },
    { title: "Shop TV & Home", links: [
        { label: "Shop Apple TV 4K", large: false },
        { label: "Shop HomePod", large: false },
        { label: "Shop HomePod mini", large: false },
        { label: "Shop Siri Remote", large: false },
        { label: "TV & Home Accessories", large: false }
      ] },
    { title: "More from TV & Home", links: [
        { label: "Apple TV Support", large: false },
        { label: "HomePod Support", large: false },
        { label: "AppleCare for Apple TV", large: false },
        { label: "AppleCare for HomePod", large: false },
        { label: "Apple TV app", large: false },
        { label: "Apple TV", large: false },
        { label: "Home app", large: false },
        { label: "Apple Music", large: false },
        { label: "Siri", large: false },
        { label: "AirPlay", large: false }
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
        </div>
      ))}
    </div>
  );
};

export default TvHomeDropdownContent;