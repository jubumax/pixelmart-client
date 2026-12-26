"use client";

import { useEffect } from "react";
import ErrorState from "@/components/common/ErrorState";

export default function Error({ error, reset, unstable_retry }) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return <ErrorState className="min-h-screen" onRetry={unstable_retry ?? reset} />;
}