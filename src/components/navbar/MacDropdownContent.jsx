const MacDropdownContent = () => {
  const sections = [
    {
      title: "Explore Mac",
      links: [
        { label: "MacBook Air", large: true },
        { label: "MacBook Pro", large: true },
        { label: "iMac", large: true },
        { label: "Mac mini", large: true },
        { label: "Mac Studio", large: true },
        { label: "Mac Pro", large: true },
        { label: "Displays", large: true },
        { label: "Compare iPad", large: false },
      ],
    },
    {
      title: "Shop Mac",
      links: ["Shop Mac", "Mac Accessories", "Apple Trade In"],
    },
    {
      title: "More from Mac",
      links: ["Mac Support", "AppleCare", "macOS Sequoia"],
    },
  ];

  return (
    <div className="grid grid-cols-3 gap-12 ">
      {sections.map((section) => (
        <div key={section.title} className="flex flex-col space-y-2">
          <h3 className="text-xs font-semibold text-gray-500 uppercase">{section.title}</h3>
          {section.links.map((link) =>
            typeof link === "string" ? (
              <a key={link} href="#" className="text-sm hover:underline">{link}</a>
            ) : (
              <a key={link.label} href="#" className={`hover:text-black transition-all duration-300${link.large ? "text-2xl font-semibold" : "text-sm"}`}>{link.label}</a>
            )
          )}
        </div>
      ))}
    </div>
  );
};

export default MacDropdownContent;