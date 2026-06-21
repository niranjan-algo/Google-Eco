/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { productBarcodeCatalog, ProductCatalogItem } from "../data/mockData";
import { EmissionItem } from "../types";
import { Search, Camera, Check, Sparkles, Sprout, AlertCircle, RefreshCw, ShoppingCart } from "lucide-react";
import { SuccessSparkleEffect } from "./GreeneryTransitions";

interface ShoppingScannerProps {
  onAddEmission: (item: EmissionItem) => void;
  onAddPoints: (pts: number) => void;
}

export default function ShoppingScanner({ onAddEmission, onAddPoints }: ShoppingScannerProps) {
  const [searchBarcode, setSearchBarcode] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<ProductCatalogItem | null>(null);
  const [scanning, setScanning] = useState(false);
  const [loggedMsg, setLoggedMsg] = useState("");
  const [triggerSparkles, setTriggerSparkles] = useState(0);

  const handleScanProduct = (product: ProductCatalogItem) => {
    setScanning(true);
    setSelectedProduct(null);
    setLoggedMsg("");

    setTimeout(() => {
      setSelectedProduct(product);
      setScanning(false);
    }, 1200);
  };

  const handleCustomSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = searchBarcode.trim();
    if (!cleaned) return;

    setScanning(true);
    setSelectedProduct(null);
    setLoggedMsg("");

    setTimeout(() => {
      const match = productBarcodeCatalog.find(
        (p) => p.barcode === cleaned || p.name.toLowerCase().includes(cleaned.toLowerCase())
      );
      if (match) {
        setSelectedProduct(match);
      } else {
        // Fallback procedural mockup
        setSelectedProduct({
          barcode: cleaned,
          name: `Custom Article: "${cleaned}"`,
          co2Kg: 4.8,
          rating: 3,
          category: "General Commodity",
          description: "Estimate based on generic raw material sourcing and logistics factors.",
          alternativeName: "Eco-Verified sustainable counterpart",
          alternativeCO2: 1.2,
          alternativeSavings: 3.6
        });
      }
      setScanning(false);
    }, 1000);
  };

  const handleLogPurchase = (useAlternative: boolean) => {
    if (!selectedProduct) return;

    const loggedProduct = {
      id: "shop-" + Date.now(),
      category: "consumption" as const,
      amountKg: useAlternative ? selectedProduct.alternativeCO2 : selectedProduct.co2Kg,
      costSaved: useAlternative ? Math.round(selectedProduct.alternativeSavings * 1.5) : 0,
      details: useAlternative 
        ? `Adopted: ${selectedProduct.alternativeName}` 
        : `Bought: ${selectedProduct.name}`,
      date: new Date().toISOString().split("T")[0],
      source: "manual" as const,
    };

    onAddEmission(loggedProduct);
    if (useAlternative) {
      onAddPoints(25); // award bonus points for sustainable choice!
      setTriggerSparkles(prev => prev + 1);
      setLoggedMsg("✓ Smart Choice! Logged alternate eco-item. +25 Credits awarded!");
    } else {
      setLoggedMsg("✓ Item logged inside footprint ledger successfully.");
    }
  };

  return (
    <div className="bg-white/85 backdrop-blur-md border border-emerald-900/10 p-5 rounded-2xl shadow-md space-y-4 relative overflow-hidden">
      <SuccessSparkleEffect trigger={triggerSparkles} />

      <div>
        <div className="flex items-center justify-between">
          <h3 className="font-sans font-semibold text-base text-gray-800 flex items-center gap-1.5">
            <ShoppingCart className="w-4.5 h-4.5 text-[#2d5016]" /> Shopping Carbon Calculator
          </h3>
          <span className="text-[10px] bg-[#2d5016]/10 text-[#2d5016] px-2 py-0.5 rounded-full font-bold">ECO CHECKOUT</span>
        </div>
        <p className="text-xs text-gray-650 mt-1 font-medium">Scan grocery barcodes or check retail items to calculate supply-chain carbon offsets before checkout:</p>
      </div>

      {/* Selector presets scanner */}
      <div className="space-y-2">
        <span className="text-[10px] font-bold uppercase text-gray-600 block font-mono">Present barcodes presets (Simulate scanner)</span>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {productBarcodeCatalog.map((prod) => (
            <button
              key={prod.barcode}
              onClick={() => handleScanProduct(prod)}
              type="button"
              aria-label={`Simulate scanning product ${prod.name}`}
              className="p-2.5 bg-white border border-gray-100 hover:border-[#a8d5ba]/70 focus:ring-1 focus:ring-[#2d5016] text-left rounded-xl text-xs space-y-1 transition-all cursor-pointer shadow-xs outline-none"
            >
              <span className="font-semibold text-gray-800 block truncate">{prod.name}</span>
              <span className="text-[9.5px] text-gray-600 font-bold font-mono">Barcode: {prod.barcode}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Custom query search box */}
      <form onSubmit={handleCustomSearch} className="flex gap-2">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-gray-500 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchBarcode}
            onChange={(e) => setSearchBarcode(e.target.value)}
            placeholder="Search by name, barcode..."
            aria-label="Search carbon catalog by product name or code"
            className="w-full bg-white border border-[#e8e8e4] rounded-xl pl-9 pr-4 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-[#2d5016]"
          />
        </div>
        <button
          type="submit"
          aria-label="Expose camera or scan barcode"
          className="bg-[#2d5016] hover:bg-emerald-800 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all active:scale-95 shadow cursor-pointer flex items-center gap-1.5 shrink-0 outline-none focus:ring-2 focus:ring-emerald-700"
        >
          <Camera className="w-3.5 h-3.5" /> Scan
        </button>
      </form>

      {/* Render scanner status or details */}
      {scanning && (
        <div className="py-8 text-center space-y-2 border border-[#e8e8e4] rounded-xl bg-white animate-pulse">
          <RefreshCw className="w-8 h-8 animate-spin text-[#2d5016] mx-auto opacity-75" />
          <span className="text-xs text-gray-650 block font-semibold">Simulating focal camera scan...</span>
        </div>
      )}

      {!scanning && selectedProduct && (
        <div className="bg-white border border-[#e8e8e4] p-4 rounded-xl space-y-4 animate-in fade-in duration-200">
          <div className="flex justify-between items-start gap-4 pb-3 border-b border-gray-100">
            <div>
              <span className="text-[10px] uppercase font-bold text-gray-600 block font-mono">{selectedProduct.category}</span>
              <h4 className="font-bold text-gray-800 text-sm">{selectedProduct.name}</h4>
              <span className="text-[10px] text-gray-650 block font-mono font-semibold">ID: {selectedProduct.barcode}</span>
            </div>
            
            {/* 5 Leaf eco rating */}
            <div className="text-right flex items-center gap-0.5" aria-label={`Eco certification rating: ${selectedProduct.rating} Sprouts`}>
              {Array.from({ length: 5 }).map((_, i) => (
                <Sprout
                  key={i}
                  className={`w-3.5 h-3.5 ${
                    i < selectedProduct.rating ? "text-emerald-500 fill-emerald-500" : "text-gray-200"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-gray-600 font-bold block">Carbon Weight</span>
                <strong className="text-[#c1392b] text-base">{selectedProduct.co2Kg} kg CO₂</strong>
              </div>
              <div>
                <span className="text-gray-600 font-bold block">Ecological Impact</span>
                <span className={`font-semibold outline-hidden leading-tight ${
                  selectedProduct.rating <= 2 ? "text-[#c1392b]" : "text-[#2d8f4f]"
                }`}>
                  {selectedProduct.rating <= 2 ? "High Exhaust Output" : "Eco-Cert Green"}
                </span>
              </div>
            </div>

            <p className="text-xs text-gray-600 italic">"{selectedProduct.description}"</p>

            {/* Smart Alternatives proposta */}
            {selectedProduct.alternativeCO2 < selectedProduct.co2Kg && (
              <div className="p-3 bg-emerald-50/50 border border-emerald-100 rounded-xl text-xs space-y-2">
                <span className="font-bold text-emerald-800 uppercase font-mono block text-[10px] flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-yellow-500" /> Proposed Low-Carbon Alternative
                </span>
                
                <div className="flex justify-between items-center text-xs text-gray-700">
                  <span>Shift to: <strong>{selectedProduct.alternativeName}</strong></span>
                  <span className="font-black text-emerald-700">-{selectedProduct.alternativeSavings} kg saved!</span>
                </div>

                <div className="flex gap-2 pt-1 font-semibold">
                  <button
                    onClick={() => handleLogPurchase(false)}
                    className="flex-1 bg-white hover:bg-gray-50 border border-gray-200 px-3 py-1.5 rounded-lg text-[10.5px] text-gray-600 cursor-pointer text-center font-medium"
                  >
                    Log Standard item
                  </button>
                  <button
                    onClick={() => handleLogPurchase(true)}
                    className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-lg text-[10.5px] cursor-pointer text-center shadow-xs"
                  >
                    Log Eco-alternative (+25 pts)
                  </button>
                </div>
              </div>
            )}
          </div>

          {loggedMsg && (
            <div className="p-2.5 bg-green-50 border border-green-100 text-[#2d8f4f] text-xs font-semibold rounded-lg flex items-center gap-1.5 leading-normal">
              <Check className="w-4 h-4 shrink-0" />
              <span>{loggedMsg}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
