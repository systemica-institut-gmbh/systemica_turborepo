import { FormInputType } from "@interfaces/index";
import { Chip, FormControl, InputLabel, MenuItem, Select, TextField } from "@mui/material";

const CustomInput = ({
    input,
    onChange,
    isError,
}: {
    input: FormInputType;
    onChange: (e: React.ChangeEvent<any> | any) => void;
    isError: boolean;
}) => {
    const commonClasses = "text-lg w-full";
    const allClassNames = `${commonClasses} ${input.classNames}`;

    switch (input.type) {
        case "select":
            return (
                <div className={input.classNames}>
                    <FormControl variant="outlined" className={allClassNames}>
                        <InputLabel 
                            htmlFor={input.name}
                            sx={{
                                color: 'rgba(0, 0, 0, 0.6)',
                                '&.Mui-focused': {
                                    color: 'rgba(0, 0, 0, 0.6)',
                                },
                            }}
                        >
                            {input.placeholder}
                        </InputLabel>
                        <Select
                            multiple={input.multipleSelect}
                            value={(input.multipleSelect ? (Array.isArray(input.value) ? input.value : []) : (Array.isArray(input.value) ? (input.value[0] || "") : (typeof input.value === "string" ? input.value : ""))) as any}
                            onChange={onChange}
                            label={input.placeholder}
                            renderValue={
                                input.multipleSelect
                                    ? (selected: string[]) => (
                                          <div className="flex flex-wrap gap-2">
                                              {selected.map((value) => (
                                                  <Chip
                                                      key={value}
                                                      label={value}
                                                      sx={{
                                                          fontFamily: "var(--font-body) !important",
                                                      }}
                                                  />
                                              ))}
                                          </div>
                                      )
                                    : undefined
                            }
                            inputProps={{ MenuProps: { disableScrollLock: true } }}
                            sx={{
                                bgcolor: "white",
                                fontFamily: "var(--font-body) !important",
                                "& *": {
                                    fontFamily: "var(--font-body) !important",
                                },
                            }}
                        >
                            {input.options?.filter(opt => opt !== "").map((option) => (
                                <MenuItem key={option} value={option}>
                                    {option}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                    {isError && (
                        <div className="mt-2 border border-red-500 bg-red-50 p-4 text-sm text-red-600">
                            Dieses Feld ist ein Pflichtfeld.
                        </div>
                    )}
                </div>
            );
        case "textarea":
            return (
                <div className={input.classNames}>
                    <FormControl variant="outlined" className={allClassNames}>
                        <TextField
                            id={input.name}
                            name={input.name}
                            value={input.value}
                            onChange={onChange}
                            multiline
                            rows={6}
                            label={input.placeholder}
                            variant="outlined"
                            sx={{
                                bgcolor: "white",
                                fontFamily: "var(--font-body) !important",
                                "& *": {
                                    fontFamily: "var(--font-body) !important",
                                },
                            }}
                        />
                    </FormControl>
                    {isError && (
                        <div className="mt-2 border border-red-500 bg-red-50 p-4 text-sm text-red-600">
                            Dieses Feld ist ein Pflichtfeld.
                        </div>
                    )}
                </div>
            );
        case "date":
            const currentYear = new Date().getFullYear();
            const minYear = (currentYear + 2) % 100;
            const maxYear = (currentYear + 5) % 100;

            return (
                <div className={input.classNames}>
                    <TextField
                        id={input.name}
                        name={input.name}
                        value={input.value}
                        onChange={(e) => {
                            const value = e.target.value;
                            const cleaned = value.replace(/[^\d/]/g, "").replace("/", ""); // Remove any existing slashes
                            let formatted = cleaned;

                            // Handle month validation
                            if (cleaned.length >= 2) {
                                const month = parseInt(cleaned.slice(0, 2));
                                const monthStr = month > 12 ? "12" : month.toString().padStart(2, "0");
                                const yearPart = cleaned.length > 2 ? cleaned.slice(2) : "";
                                formatted = monthStr + (yearPart ? "/" + yearPart : "");
                            }

                            if (formatted.length <= 5) {
                                onChange({
                                    target: { name: input.name, value: formatted },
                                });
                            }
                        }}
                        label={input.placeholder}
                        variant="outlined"
                        placeholder="MM/YY"
                        className={allClassNames}
                        inputProps={{ maxLength: 5 }}
                        sx={{
                            bgcolor: "white",
                            "& *": {
                                fontFamily: "var(--font-body) !important",
                            },
                        }}
                    />
                    {isError && (
                        <div className="mt-2 border border-red-500 bg-red-50 p-4 text-sm text-red-600">
                            Dieses Feld ist ein Pflichtfeld.
                        </div>
                    )}
                </div>
            );
        default:
            return (
                <div className={input.classNames}>
                    <TextField
                        id={input.name}
                        type={input.type}
                        name={input.name}
                        value={input.value}
                        onChange={onChange}
                        label={
                            <span
                                style={{
                                    fontFamily: "var(--font-body)",
                                }}
                            >
                                {input.placeholder}
                            </span>
                        }
                        variant="outlined"
                        className={allClassNames}
                        sx={{
                            bgcolor: "white",
                            "& *": {
                                fontFamily: "var(--font-body) !important",
                            },
                        }}
                    />
                    {isError && (
                        <div className="mt-2 border border-red-500 bg-red-50 p-4 text-sm text-red-600">
                            Dieses Feld ist ein Pflichtfeld.
                        </div>
                    )}
                </div>
            );
    }
};

export default CustomInput;
