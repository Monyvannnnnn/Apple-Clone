import MacDropdownContent from "./MacDropdownContent";
import iPadDropdownContent from "./iPadDropdownContent";
import iPhoneDropdownContent from "./iPhoneDropdownContent";
import WatchDropdownContent from "./WatchDropdownContent";
import AirPodsDropdownContent from "./AirPodsDropdownContent";
import TvHomeDropdownContent from "./TvHomeDropdownContent";
import EntertainmentDropdownContent from "./EntertainmentDropdownContent";
import AccessoriesDropdownContent from "./AccessoriesDropdownContent";
import SupportDropdownContent from "./SupportDropdownContent";
import ShopDropdownContent from "./ShopDropdownContent";
import VisionDropdownContent from "./VisionDropdownContent";


const macMegaMenu = {
  component: MacDropdownContent,
};

const ipadMegaMenu = {
  component: iPadDropdownContent,
};

const iphoneMegaMenu = {
  component: iPhoneDropdownContent,
};

const watchMegaMenu = {
  component: WatchDropdownContent,
};

const airpodsMegaMenu = {
  component: AirPodsDropdownContent,
};

const tvHomeMegaMenu = {
  component: TvHomeDropdownContent,
};

const entertainmentMegaMenu = {
  component: EntertainmentDropdownContent,
};

const accessoriesMegaMenu = {
  component: AccessoriesDropdownContent,
};

const supportMegaMenu = {
  component: SupportDropdownContent,
};

const shopMegaMenu = {
  component: ShopDropdownContent,
};

const visionMegaMenu = {
  component: VisionDropdownContent,
};


export const navLinks = [
  {
    id: 1,
    title: "Store",
    url: "/store",
    megaMenu: shopMegaMenu,
  },
  {
    id: 2,
    title: "Mac",
    url: "/mac",
    megaMenu: macMegaMenu,
  },
  {
    id: 3,
    title: "iPad",
    url: "/ipad",
    megaMenu: ipadMegaMenu,
  },
  {
    id: 4,
    title: "iPhone",
    url: "/iphone",
    megaMenu: iphoneMegaMenu,
  },
  {
    id: 5,
    title: "Watch",
    url: "/watch",
    megaMenu: watchMegaMenu,
  },
  {
    id: 6,
    title: "Vision",
    url: "/vision",
    megaMenu: visionMegaMenu,
  },
  {
    id: 7,
    title: "AirPods",
    url: "/airpods",
    megaMenu: airpodsMegaMenu,
  },
  {
    id: 8,
    title: "TV & Home",
    url: "/tv-home",
    megaMenu: tvHomeMegaMenu,
  },
  {
    id: 9,
    title: "Entertainment",
    url: "/entertainment",
    megaMenu: entertainmentMegaMenu,
  },
  {
    id: 10,
    title: "Accessories",
    url: "/accessories",
    megaMenu: accessoriesMegaMenu,
  },
  {
    id: 11,
    title: "Support",
    url: "/support",
    megaMenu: supportMegaMenu,
  },
];
