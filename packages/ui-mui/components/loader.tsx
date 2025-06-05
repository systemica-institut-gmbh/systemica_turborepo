import React from "react";

interface LoaderProps {
    loading: boolean;
}

const Loader: React.FC<LoaderProps> = ({ loading }) => {
    return (
        <div
            className="loader"
            style={{
                display: loading ? "block" : "none",
                position: "fixed",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                zIndex: 10000,
            }}
        >
            <div
                className="darkBackground"
                style={{
                    display: "block",
                    position: "absolute",
                }}
            >
                <video
                    autoPlay={true}
                    loop={true}
                    muted
                    playsInline
                    controlsList="nodownload"
                    style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover", // This ensures the video covers the entire container
                    }}
                >
                    <source src="/loader.mp4" type="video/mp4" />
                </video>
            </div>
        </div>
    );
};

export default Loader; 