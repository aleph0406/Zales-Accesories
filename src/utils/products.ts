export interface Product {
    tag: string;
    title: string;
    usd: string;
    img: string;
}

export const productsData: Product[] = [
    { tag: "Zarcillos", title: "Aretes de Gota Oro 18K", usd: "200", img: "https://i.pinimg.com/1200x/da/e2/63/dae263cd685762770185afd058bd9160.jpg" },
    { tag: "Collar", title: "Gargantilla Esmeralda", usd: "120", img: "https://i.pinimg.com/1200x/e8/56/d8/e856d8596c79f8118df17a12a1bbb585.jpg" },
    { tag: "Pulsera", title: "Brazalete de Zafiro", usd: "850", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMY-bYeKRaXWWf8_9kM7xnS9knjhyhWQTKGg&s" },
    { tag: "Anillo", title: "Anillo Diamante Sol", usd: "3.500", img: "https://i.etsystatic.com/7092030/r/il/c676da/6641473773/il_570xN.6641473773_2eer.jpg" },
    { tag: "Charms Pandora", title: "Charm Corazón de Oro 14K", usd: "150", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScdcA4PMXlstYlcemATstHTzT0S-Fhp3Q4mw&s" },
    { tag: "Zarcillos", title: "Pendientes de Perla Oldmoney", usd: "400", img: "https://www.makedoonia.com/wp-content/uploads/2020/03/pendientes-perla.jpg" },
    { tag: "Collar", title: "Cadena Milan Oldmoney", usd: "200", img: "https://rksperu.com/cdn/shop/files/CADENA_3_1.jpg?v=1745041574&width=1946" },
    { tag: "Pulsera", title: "Pulsera Esclava Oro", usd: "700", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSeEPtnKvRsMtwH9od61whg8YBmiouQFZO3qg&s" },
    { tag: "Anillo", title: "Anillo Zirconia Élite", usd: "320", img: "https://img.kwcdn.com/product/Fancyalgo/VirtualModelMatting/6c0188e3afa9eafe6c2ec83bd3e0221f.jpg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webp" },
    { tag: "Charm Pandora", title: "Charm de Estrella", usd: "90", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnDJv1fKWm5kYct3tGwdHjDf8L-XkF_e-Qvg&s" },
    { tag: "Zarcillos", title: "Aros Brillantes", usd: "180", img: "https://mosali.cl/cdn/shop/files/32.png?v=1721328457&width=1445" },
    { tag: "Collar", title: "Gargantilla Top Europeo", usd: "380", img: "https://m.media-amazon.com/images/I/71THQcbrITL._AC_UY1000_.jpg" },
    { tag: "Pulsera", title: "Pulsera de Cuero y Oro", usd: "250", img: "https://joyeriaurendezyrobles.es/wp-content/uploads/2020/10/2631-thickbox_default-Pulsera-Viceroy-mujer-de-acero-y-con-doble-vuelta-de-piel-burdeos.jpg" },
    { tag: "Anillo", title: "Anillo de Compromiso Paris", usd: "4.500", img: "https://i.etsystatic.com/24547332/r/il/958b94/6040085141/il_570xN.6040085141_pefn.jpg" },
    { tag: "Charm Pandora", title: "Charm de Árbol Vida", usd: "110", img: "https://i.pinimg.com/736x/43/ba/db/43badb845dd597a5021245195d26d9af.jpg" },
    { tag: "Zarcillos", title: "Pendientes Largos", usd: "220", img: "https://ae01.alicdn.com/kf/H2e4604f3e39743ad90be3a97de9b8373r.jpg" },
    { tag: "Collar", title: "Collar de Perlas", usd: "600", img: "https://m.media-amazon.com/images/I/51CyRWSvFRL._AC_UY1000_.jpg" },
    { tag: "Pulsera", title: "Pulsera Ajustable y Elegante", usd: "180", img: "https://ae01.alicdn.com/kf/See4e0bfc68dd452898cabbed4d97c9a0v.jpg" },
    { tag: "Anillo", title: "Anillo de Sello 1877", usd: "480", img: "https://crismonity.com/wp-content/uploads/2022/10/anillo-sello-star.jpg" },
    { tag: "Charm Pandora", title: "Charm de Cruz Universal", usd: "75", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1Gyiit8oSpV8esaPY6-OU1goYozUtb-NzFw&s" },
    { tag: "Alianzas", title: "Alianza de Oro Blanco Luxe", usd: "950", img: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800" },
    { tag: "Alianzas", title: "Alianza Clásica 18K", usd: "780", img: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800" },
    { tag: "Alianzas", title: "Alianza Diamante Eterno", usd: "1.200", img: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&q=80&w=800" },
    { tag: "Joyería de Caballero", title: "ESCLAVA DE CABALLERO ORO 14K", usd: "1.200", img: "https://i.pinimg.com/1200x/c9/e5/3d/c9e53dd4ef95a0c0c91a68132a056b9c.jpg" },
    { tag: "Joyería de Caballero", title: "GEMELOS DE CABALLERO", usd: "450", img: "https://i.pinimg.com/736x/2b/2a/95/2b2a954ef78ccdfb628b97aee8cd616d.jpg" },
    { tag: "Joyería de Caballero", title: "BROCHE DE LUJO PARA BLAZER", usd: "380", img: "https://i.pinimg.com/1200x/7f/d7/15/7fd715fd326c0c074f2bdfb64de32dfe.jpg" },
    { tag: "Relojes de Caballero", title: "RELOJ CLASICO CASIO", usd: "65", img: "https://i.pinimg.com/1200x/aa/74/87/aa7487ecd1c050f2ac64b7d9f3b6daaf.jpg" },
    { tag: "Relojes de Caballero", title: "RELOJ CLASICO PABLO RAEZ", usd: "588", img: "https://i.pinimg.com/1200x/1e/d6/30/1ed630a1f21dc66988f4bf8b17e5b187.jpg" },
    { tag: "Relojes de Caballero", title: "ROLEX CLASICO SILVER", usd: "6.000", img: "https://i.pinimg.com/736x/05/fc/c0/05fcc04ba978525677d8bb260112b757.jpg" },
    { tag: "Relojes de Caballero", title: "RELOJ CARTIER DE LUJO", usd: "890", img: "https://i.pinimg.com/1200x/85/70/ec/8570ecdb4bc68a53bd1e86d98e5bad32.jpg" },
    { tag: "Charm Pandora", title: "CHARM PANDORA DE PASAPORTE", usd: "120", img: "https://i.pinimg.com/736x/7d/dd/7e/7ddd7e4596d40b8f8dcdf9ff063edf60.jpg" },
    { tag: "Pulsera", title: "BRAZALETE LOVELY CHARMS PANDORA", usd: "1.100", img: "https://i.pinimg.com/736x/27/2e/8d/272e8d43124c5f5fc60135cbee8395e3.jpg" },
    { tag: "Luxury Sunglasses", title: "LENTES AVIADORES LACOSTE BLACK SMOOKIE", usd: "650", img: "https://i.pinimg.com/1200x/99/60/c1/9960c1bfb1a42b052c91b5afad307ed0.jpg" },
    { tag: "Luxury Sunglasses", title: "LENTES RUGGERO PAGLIAZZONE V. OLDMONEY DESK", usd: "654", img: "https://i.pinimg.com/736x/27/2d/d0/272dd073bcef15ef9ff0c949ed2582fc.jpg" },
    { tag: "Luxury Sunglasses", title: "LENTES RUGGERO PAGLIAZZONE OOTD LUXURY", usd: "788", img: "https://i.pinimg.com/1200x/c2/4e/4a/c24e4aa425c3cd3e3996495de04e77f9.jpg" },
    { tag: "Joyería de Caballero", title: "BRAZALETE 18K SOLID GOLD ARMANI", usd: "1.900", img: "https://i.pinimg.com/736x/11/80/a7/1180a7a162533d53768c7ec53b86475a.jpg" },
    { tag: "Joyería de Caballero", title: "BRAZALETE 18K SOLID GOLD GUCCI", usd: "1.225", img: "https://i.pinimg.com/736x/d4/db/66/d4db662597c3cccfc29c961cd151ebaa.jpg" }
];
