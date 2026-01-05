"use client";

import {
    Building,
    Check,
    Cloud,
    GraduationCap,
    HeartPulse,
    Landmark,
    ShoppingCart,
} from "lucide-react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ProductCard } from "./product-card";

interface UseCaseFeature {
    id: string;
    text: string;
}

interface UseCaseItem {
    id: string;
    icon?: React.ReactNode;
    title: string;
    description: string;
    image?: {
        src: string;
        alt: string;
    };
    features?: UseCaseFeature[];
}

interface ProductGridProps {
    badge?: {
        label: string;
        variant?: "default" | "secondary" | "outline";
    };
    heading?: string;
    description?: string;
    items: UseCaseItem[];
    columns?: 2 | 3 | 4;
    className?: string;
}

export function ProductGrid({
    badge,
    heading,
    description,
    items,
    columns = 3,
    className,
}: ProductGridProps) {
    const getColumnClasses = () => {
        switch (columns) {
            case 2:
                return "md:grid-cols-2";
            case 4:
                return "sm:grid-cols-2 lg:grid-cols-4";
            default:
                return "sm:grid-cols-2 lg:grid-cols-3";
        }
    };

    return (
        <section className={cn("py-16 md:py-24", className)}>
            <div className="mx-auto max-w-6xl px-4 md:px-6">
                {/* TODO: Header */}

                <div className={cn("grid gap-6", getColumnClasses())}>
                    {items.map((item) => (
                        <div key={item.id}></div>
                    ))}
                </div>
            </div>
        </section >
    );
}
