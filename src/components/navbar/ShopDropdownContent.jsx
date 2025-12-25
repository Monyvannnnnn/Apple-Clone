const ShopDropdownContent = () => {
  const sections = [
    { title: "Shop", links: [
        { label: "Shop Gifts", large: true, },
        { label: "Mac", large: true },
        { label: "iPad", large: true },
        { label: "iPhone", large: true },
        { label: "Apple Watch", large: true },
        { label: "Apple Vision Pro", large: true },
        { label: "AirPods", large: true },
        { label: "Accessories", large: true }
      ] },
    { title: "Quick Links", links: [
        { label: "Find a Store", large: false },
        { label: "Order Status", large: false },
        { label: "Apple Trade In", large: false },
        { label: "Financing", large: false },
        { label: "Personal Setup", large: false }
      ] },
    { title: "Shop Special Stores", links: [
        { label: "Certified Refurbished", large: false },
        { label: "Education", large: false },
        { label: "Business", large: false },
        { label: "Veterans and Military", large: false },
        { label: "Government", large: false }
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
              <a key={link.label} href="#" className={`hover:text-gray-500${link.large ? "text-2xl font-semibold" : "text-sm"}`}>{link.label}</a>
            )
          )}
        </div>
      ))}
    </div>
  );
};

export default ShopDropdownContent;