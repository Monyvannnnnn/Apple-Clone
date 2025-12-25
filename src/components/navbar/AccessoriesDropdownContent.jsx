const AccessoriesDropdownContent = () => {
  const sections = [
    { title: "Shop Accessories", links: [
        { label: "Shop All Accessories", large: false },
        { label: "Mac", large: false },
        { label: "iPad", large: false },
        { label: "iPhone", large: false },
        { label: "Apple Watch", large: false },
        { label: "Apple Vision Pro", large: false },
        { label: "AirPods", large: false },
        { label: "TV & Home", large: false }
      ] },
    { title: "Explore Accessories", links: [
        { label: "Made by Apple", large: false },
        { label: "Beats", large: false },
        { label: "AirTag", large: false },
        { label: "Assistive Technologies", large: false }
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

export default AccessoriesDropdownContent;