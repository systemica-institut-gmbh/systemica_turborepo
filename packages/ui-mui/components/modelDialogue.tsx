import { Box, Modal, Typography } from "@mui/material";

interface ModelDialogueProps {
    open: boolean;
    setOpen: (open: boolean) => void;
    confirmationText: string;
    children?: React.ReactNode;
    className?: string;
}

const ModelDialogue: React.FC<ModelDialogueProps> = ({
    open,
    setOpen,
    confirmationText,
    children,
    className,
}) => {
    const modelStyle = {
        position: "absolute" as const,
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        bgcolor: "background.paper",
        borderRadius: "8px",
        boxShadow: "4px 4px 10px 0px rgba(17, 17, 17, 0.25)",
        minWidth: 400,
        maxWidth: 600,
    };

    const handleClose = (): void => {
        setOpen(false);
    };

    return (
        <Modal
            keepMounted
            open={open}
            onClose={() => handleClose()}
            aria-labelledby='keep-mounted-modal-title'
            aria-describedby='keep-mounted-modal-description'
        >
            <Box
                sx={modelStyle}
                className={className !== "" ? className : `model-box`}
            >
                <Typography
                    sx={{
                        color: "#6F7680",
                        fontFamily: "var(--font-inter)",
                        fontSize: "16px",
                        fontWeight: 400,
                        lineHeight: "24px",
                        padding: "24px",
                    }}
                >
                    {confirmationText}
                </Typography>
                {children && (
                    <Box sx={{ paddingLeft: "24px", paddingBottom: "24px" }}>
                        {children}
                    </Box>
                )}
            </Box>
        </Modal>
    );
};

export default ModelDialogue; 