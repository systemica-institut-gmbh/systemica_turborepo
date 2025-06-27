import { Grid, Typography } from "@mui/material";
import { useContext } from "react";
import { useFormContext } from "react-hook-form";
import { FormContext } from "@context/forms.context";
import TextField from "@ui-mui/textField";
import Checkbox from "@ui-mui/checkbox";
import { MealAllowanceField, MealAllowanceFormData, MealAllowanceRowData } from "@app-types/forms";
import { themeColors } from "@constants/colorCodes";

const MealAllowance: React.FC = () => {
    const { state, dispatch } = useContext(FormContext);
    const { register, setValue } = useFormContext<MealAllowanceFormData>();

    const handleChange = (index: number, field: keyof MealAllowanceRowData, value: boolean) => {
        const toUpdateData = [...(state?.travelExpense?.mealAllowance || [])];
        if (!toUpdateData[index]) {
            toUpdateData[index] = {
                mealDate: "",
                breakfast: null,
                lunch: null,
                dinner: null
            };
        }

        // Use English field names directly
        toUpdateData[index] = { ...toUpdateData[index], [field]: value };

        dispatch({
            type: "UPDATE_TRAVEL_EXPENSE",
            payload: {
                travelExpense: {
                    ...state?.travelExpense,
                    mealAllowance: toUpdateData,
                },
            },
        });
    };

    return (
        <>
            <Grid container spacing={[4, 4, 2]} sx={{ mt: 4 }}>
                <Grid size={12}>
                    <Typography
                        className="pedding-0"
                        sx={{
                            pl: 1,
                            fontWeight: 700,
                            fontSize: 20,
                            lineHeight: 1.6,
                            color: "#363F4A",
                            fontFamily: "Metropolis",
                            fontStyle: "normal",
                        }}>
                        Verpflegungsmehraufwand
                    </Typography>
                </Grid>
            </Grid>
            <Grid container spacing={[4, 4, 2]} sx={{ mt: 4 }}>
                <Grid size={{ xs: 12, sm: 12, md: 8, xl: 8 }}>
                    <Typography
                        className="pedding-0"
                        sx={{
                            pl: 1,
                            pr: 1,
                            fontWeight: 400,
                            fontSize: 18,
                            color: "#6F7680",
                            fontFamily: "Inter",
                            fontStyle: "normal",
                            lineHeight: 1.6,
                        }}>
                        Bitte angeben ob Ihnen eine Verpflegung gestellt wurde.
                    </Typography>
                </Grid>
            </Grid>

            {state?.travelExpense?.mealAllowance?.map((row: MealAllowanceRowData, index: number) => (
                <Grid container spacing={[4, 4, 2]} sx={{ mt: 4 }} key={`MealAllowance${index}`}>
                    <Grid size={{ xs: 12, sm: 12, md: 3.8, xl: 3.8 }}>
                        <TextField
                            className="pedding-0"
                            fullWidth
                            type="text"
                            focusColor={themeColors.PrimaryColor}
                            variant="outlined"
                            {...register(`mealAllowance[${index}].mealDate` as MealAllowanceField)}
                            multiline
                            value={row?.mealDate || ""}
                            slotProps={{
                                inputLabel: {
                                    shrink: false,
                                },
                                input: {
                                    readOnly: true,
                                }
                            }}
                            sx={{
                                "pl": 1,
                                "& fieldset legend": {
                                    display: "none",
                                },
                            }}
                        />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 12, md: 6.5, xl: 6.5 }} sx={{ justifyContent: "space-between", display: "flex", alignItems: "center", ml: [0, 0.5, 8] }}>
                        <Checkbox
                            label={
                                <span
                                    style={{
                                        fontSize: 16,
                                        fontWeight: 400,
                                        color: "#6F7680",
                                        fontFamily: "Inter",
                                    }}>
                                    Frühstück
                                </span>
                            }
                            checked={row.breakfast ? true : false}
                            {...register(`mealAllowance[${index}].breakfast` as MealAllowanceField)}
                            onChange={(e) => {
                                const isChecked = e.target.checked;
                                setValue(`mealAllowance[${index}].breakfast` as MealAllowanceField, isChecked);
                                handleChange(index, "breakfast", isChecked);
                            }}
                            sx={{
                                marginRight: 2,
                            }}
                            icon={
                                <span
                                    style={{
                                        width: "18px",
                                        height: "18px",
                                        display: "inline-block",
                                        border: "1px solid #a4a4a4",
                                        borderRadius: "2px",
                                    }}
                                />
                            }
                            checkedIcon={
                                <span
                                    style={{
                                        width: "18px",
                                        height: "18px",
                                        display: "inline-block",
                                        border: "1px solid #1E9091",
                                        borderRadius: "2px",
                                        backgroundColor: "#1E9091",
                                        justifyContent: "center",
                                        alignItems: "center",
                                    }}>
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" width="16px" height="16px">
                                        <path d="M20.285 5.57a.996.996 0 00-1.41 0L9 15.44l-3.88-3.88a.996.996 0 10-1.41 1.41l4.59 4.58a.996.996 0 001.41 0l10.57-10.58a.996.996 0 000-1.41z" />
                                    </svg>
                                </span>
                            }
                        />

                        <Checkbox
                            label={
                                <span
                                    style={{
                                        fontSize: 16,
                                        fontWeight: 400,
                                        color: "#6F7680",
                                        fontFamily: "Inter",
                                    }}>
                                    Mittagessen
                                </span>
                            }
                            checked={row.lunch ? true : false}
                            {...register(`mealAllowance[${index}].lunch` as MealAllowanceField)}
                            onChange={(e) => {
                                const isChecked = e.target.checked;
                                setValue(`mealAllowance[${index}].lunch` as MealAllowanceField, isChecked);
                                handleChange(index, "lunch", isChecked);
                            }}
                            sx={{
                                '& .MuiCheckbox-root': {
                                    padding: 0,
                                },
                                '& .MuiSvgIcon-root': {
                                    display: 'none',
                                },
                                marginRight: 2,
                            }}
                            icon={
                                <span
                                    style={{
                                        width: "18px",
                                        height: "18px",
                                        display: "inline-block",
                                        border: "1px solid #a4a4a4",
                                        borderRadius: "2px",
                                    }}
                                />
                            }
                            checkedIcon={
                                <span
                                    style={{
                                        width: "18px",
                                        height: "18px",
                                        display: "inline-block",
                                        border: "1px solid #1E9091",
                                        borderRadius: "2px",
                                        backgroundColor: "#1E9091",
                                        justifyContent: "center",
                                        alignItems: "center",
                                    }}>
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" width="16px" height="16px">
                                        <path d="M20.285 5.57a.996.996 0 00-1.41 0L9 15.44l-3.88-3.88a.996.996 0 10-1.41 1.41l4.59 4.58a.996.996 0 001.41 0l10.57-10.58a.996.996 0 000-1.41z" />
                                    </svg>
                                </span>
                            }
                        />

                        <Checkbox
                            label={
                                <span
                                    style={{
                                        fontSize: 16,
                                        fontWeight: 400,
                                        color: "#6F7680",
                                        fontFamily: "Inter",
                                    }}>
                                    Abendessen
                                </span>
                            }
                            checked={row.dinner ? true : false}
                            {...register(`mealAllowance[${index}].dinner` as MealAllowanceField)}
                            onChange={(e) => {
                                const isChecked = e.target.checked;
                                setValue(`mealAllowance[${index}].dinner` as MealAllowanceField, isChecked);
                                handleChange(index, "dinner", isChecked);
                            }}
                            sx={{
                                '& .MuiCheckbox-root': {
                                    padding: 0,
                                },
                                '& .MuiSvgIcon-root': {
                                    display: 'none',
                                },
                                marginRight: 2,
                            }}
                            icon={
                                <span
                                    style={{
                                        width: "18px",
                                        height: "18px",
                                        display: "inline-block",
                                        border: "1px solid #a4a4a4",
                                        borderRadius: "2px",
                                    }}
                                />
                            }
                            checkedIcon={
                                <span
                                    style={{
                                        width: "18px",
                                        height: "18px",
                                        display: "inline-block",
                                        border: "1px solid #1E9091",
                                        borderRadius: "2px",
                                        backgroundColor: "#1E9091",
                                        justifyContent: "center",
                                        alignItems: "center",
                                    }}>
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" width="16px" height="16px">
                                        <path d="M20.285 5.57a.996.996 0 00-1.41 0L9 15.44l-3.88-3.88a.996.996 0 10-1.41 1.41l4.59 4.58a.996.996 0 001.41 0l10.57-10.58a.996.996 0 000-1.41z" />
                                    </svg>
                                </span>
                            }
                        />
                    </Grid>
                </Grid>
            ))}
        </>
    );
};

export default MealAllowance;