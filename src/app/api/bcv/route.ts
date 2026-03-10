import { NextResponse } from "next/server";

export async function GET() {
    try {
        // Primary: ve.dolarapi.com — scrapes the official BCV rate daily
        const response = await fetch("https://ve.dolarapi.com/v1/dolares/oficial", {
            headers: { "Accept": "application/json" },
            next: { revalidate: 3600 }, // Cache server-side for 1 hour
        });

        if (!response.ok) throw new Error(`dolarapi failed: ${response.status}`);

        const data = await response.json();

        // "promedio" is the BCV official rate (buy/sell average)
        const rate = data?.promedio ?? data?.venta ?? data?.compra;
        if (!rate) throw new Error("Rate not found");

        return NextResponse.json({
            rate: parseFloat(rate.toFixed(2)),
            source: "BCV oficial",
            fecha: data?.fechaActualizacion ?? new Date().toISOString(),
        });

    } catch (primaryError) {
        try {
            // Fallback: pydolarve.org
            const fallback = await fetch("https://pydolarve.org/api/v1/dollar?page=bcv", {
                headers: { "Accept": "application/json" },
            });
            const fbData = await fallback.json();
            const rate = fbData?.monitors?.bcv?.price;
            if (rate) {
                return NextResponse.json({
                    rate: parseFloat(rate),
                    source: "pydolarve-fallback",
                });
            }
            throw new Error("pydolarve also failed");
        } catch {
            // Static fallback — update this periodically if both APIs fail
            return NextResponse.json({
                rate: 433.17,
                source: "static-fallback",
                nota: "Tasa estática de emergencia. Verificar APIs.",
            });
        }
    }
}
