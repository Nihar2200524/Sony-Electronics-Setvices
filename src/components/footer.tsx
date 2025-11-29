import { siteConfig } from "@/config/site";

export function Footer() {
    return (
        <footer className="border-t bg-background py-6 md:py-0">
            <div className="container mx-auto flex flex-col items-center justify-center gap-4 md:h-24">
                <p className="text-center text-sm leading-loose text-muted-foreground">
                    © {new Date().getFullYear()} {siteConfig.companyName}. All rights reserved.
                </p>
            </div>
        </footer>
    );
}
