import { FormInputType } from "@/interfaces";
import { FormControl, InputLabel, Select, TextField } from "@mui/material";

const CustomInput = ({
    input,
    onChange,
    isError,
}: {
    input: FormInputType;
    onChange: (e: React.ChangeEvent<any>) => void;
    isError: boolean;
}) => {
    const salutations = ["", "Anrede", "Herr", "Frau", "Divers"];

    const commonClasses = "text-lg w-full";
    const allClassNames = `${commonClasses} ${input.classNames}`;

    switch (input.type) {
        case "select":
            return (
                <FormControl variant="outlined" className={allClassNames}>
                    <InputLabel htmlFor={input.name}>{input.placeholder}</InputLabel>
                    <Select
                        native
                        value={input.value}
                        onChange={(e) => onChange(e as any)}
                        label={input.placeholder}
                        sx={{ bgcolor: "white" }}
                    >
                        {salutations.map((salutation) => (
                            <option key={salutation} value={salutation}>
                                {salutation}
                            </option>
                        ))}
                    </Select>
                </FormControl>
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
                            rows={10}
                            label={input.placeholder}
                            variant="outlined"
                            sx={{ bgcolor: "white" }}
                        />
                    </FormControl>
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
                        name={input.name}
                        value={input.value}
                        onChange={onChange}
                        label={input.placeholder}
                        variant="outlined"
                        className={allClassNames}
                        sx={{ bgcolor: "white" }}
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
