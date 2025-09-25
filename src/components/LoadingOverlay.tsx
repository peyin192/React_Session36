import { CircularProgress } from "@mui/material";
import React from "react";

function LoadingOverlay() {
    return (
        <div className="fixed inset-0 flex items-center justify-center  bg-opacity-40 z-50">
            <CircularProgress size={60} thickness={5} />
        </div>
    )
}
export default LoadingOverlay;
