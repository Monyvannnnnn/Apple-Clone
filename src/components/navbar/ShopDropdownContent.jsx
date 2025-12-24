const ShopDropdownContent = () => {
  const sections = [
    { title: "Shop", links: [
        { label: "Shop Gifts", large: false },
        { label: "Mac", large: false },
        { label: "iPad", large: false },
        { label: "iPhone", large: false },
        { label: "Apple Watch", large: false },
        { label: "Apple Vision Pro", large: false },
        { label: "AirPods", large: false },
        { label: "Accessories", large: false }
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
              <a key={link.label} href="#" className={`hover:text-blue-600 ${link.large ? "text-2xl font-bold" : "text-sm"}`}>{link.label}</a>
            )
          )}
        </div>
      ))}
    </div>
  );
};

export default ShopDropdownContent;