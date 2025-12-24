import React from "react";

export default function MegaMenu() {
  return (
    <div className="w-screen bg-white shadow-md border-t">
      <div className="max-w-7xl mx-auto px-10 py-10 grid grid-cols-4 gap-10 text-sm">
        <div>
          <h4 className="font-semibold mb-3">Shop</h4>
          <ul className="space-y-2">
            <li>Mac</li>
            <li>iPad</li>
            <li>iPhone</li>
            <li>Watch</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3">Explore</h4>
          <ul className="space-y-2">
            <li>AirPods</li>
            <li>Accessories</li>
            <li>TV & Home</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3">Services</h4>
          <ul className="space-y-2">
            <li>Apple Music</li>
            <li>iCloud</li>
            <li>Apple TV+</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3">Support</h4>
          <ul className="space-y-2">
            <li>Help Center</li>
            <li>Warranty</li>
            <li>Contact</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
