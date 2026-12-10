"use client";

import { useInView } from "framer-motion";
import { useRef, type ReactNode } from "react";

type VisibleEffectsProps = {
    children: ReactNode;
    className?: string;
};

export default function VisibleEffects({ children, className }: VisibleEffectsProps) {
    const ref = useRef<HTMLDivElement>(null);
    const isNearViewport = useInView(ref, { margin: "200px 0px", amount: 0.01 });

    return (
        <div ref={ref} className={className}>
            {isNearViewport ? children : null}
        </div>
    );
}
