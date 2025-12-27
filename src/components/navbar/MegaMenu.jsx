export default function MegaMenu({ menuData }) {
  if (menuData.component) {
    const Component = menuData.component;
    return (
      <div className="w-screen  bg-white">
        <div
          className="max-w-7xl  text-start 
    mx-auto md:ml-75
    px-4 sm:px-7 lg:px-10 
    py-6 sm:py-8 lg:py-10"
        >
          <Component />
        </div>
      </div>
    );
  }

  return (
    <div className="w-screen   bg-white ">
      <div className="max-w-7xl mx-auto px-10 py-10 grid grid-cols-3 gap-20">
        {menuData.map(([title, big, items]) => (
          <div key={title}>
            <p className="text-[12px] text-gray-500 ">{title}</p>
            <ul
              className={`${
                big
                  ? "space-y-3 text-[22px] font-semibold"
                  : "space-y-2 text-[12px]"
              }`}
            >
              {items.map((i) => (
                <li key={i} className="cursor-pointer hover:underline">
                  {i}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
