"use client";

import { APIProvider, Map, Marker } from "@vis.gl/react-google-maps";
import { siteConfig } from "@/config/site";

export function MapSection() {
    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

    if (!apiKey) {
        return (
            <div className="flex items-center justify-center h-full w-full bg-muted text-muted-foreground p-4 text-center min-h-[300px]">
                <p>Google Maps API Key is missing. Please configure it in your environment variables.</p>
            </div>
        );
    }

    return (
        <APIProvider apiKey={apiKey}>
            <Map
                style={{ width: "100%", height: "100%" }}
                defaultCenter={{ lat: siteConfig.location.latitude, lng: siteConfig.location.longitude }}
                defaultZoom={14}
                gestureHandling={"cooperative"}
                disableDefaultUI={false}
            >
                <Marker position={{ lat: siteConfig.location.latitude, lng: siteConfig.location.longitude }} />
            </Map>
        </APIProvider>
    );
}
