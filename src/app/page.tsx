"use client";
import React, { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import AboutUs from "@/components/AboutUs";
import ProductGallery from "@/components/ProductGallery";
import CustomOrder from "@/components/CustomOrder";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import CheckoutModal from "@/components/CheckoutModal";

export default function Home() {
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  const openLightbox = (imgUrl: string) => {
    setLightboxImg(imgUrl);
  };

  const closeLightbox = () => {
    setLightboxImg(null);
  };

  return (
    <main className="min-h-screen bg-white font-['Poppins']">
      <Header />

      <Hero />

      <AboutUs />

      <ProductGallery onOpenLightbox={openLightbox} />

      <CustomOrder />

      <Footer />

      {/* Shopping Integrations */}
      <CartDrawer />
      <CheckoutModal />

      {/* Lightbox */}
      {lightboxImg && (
        <div
          className="fixed inset-0 z-[2000] flex justify-center items-center bg-black/95 backdrop-blur-md cursor-zoom-out animate-in fade-in duration-300"
          onClick={closeLightbox}
        >
          <img
            src={lightboxImg}
            alt="Zoom"
            className="max-w-[90%] max-h-[90%] object-contain rounded-lg shadow-[0_0_50px_rgba(212,175,55,0.2)] animate-in zoom-in-95 duration-300"
          />
        </div>
      )}
    </main>
  );
}
