import { Inter } from "next/font/google";
import { metroFont } from "@/utils/fonts";

import Heading from "@/components/custom/Heading";
import { tablesData } from "./data";
import { Stack, Table, TableBody, TableCell, TableHead, TableRow } from "@mui/material";

const inter = Inter({ subsets: ["latin"], variable: "--font-body" });

const Tables = () => {
    return (
        <div className="col-span-5 row-start-3 -mt-6 flex flex-col gap-10 md:gap-6">
            {tablesData.map((table, index) => (
                <div key={index}>
                    <Heading text={table.name} size="text-lg" mdSize="md:text-xl md:leading-6 lg:leading-6" />

                    <Stack
                        direction={"column"}
                        justifyContent={"center"}
                        sx={{
                            border: "0.05rem solid #e0e0e0",
                        }}
                        className="rounded-lg"
                    >
                        <Table aria-label="akute psychische notfalle und krisen tables">
                            <TableHead>
                                <TableRow>
                                    <TableCell
                                        className={`${metroFont.className} whitespace-nowrap bg-[#f8f9fa] !font-semibold !text-[#363f4a]`}
                                        sx={{
                                            borderTopLeftRadius: "0.5rem",
                                            fontFamily: "var(--font-heading)",
                                            fontSize: { xs: "16px", sm: "18px" },
                                        }}
                                    >
                                        {table.rows[0].title}
                                    </TableCell>
                                    <TableCell
                                        className={`${metroFont.className} whitespace-nowrap bg-[#f8f9fa] !font-semibold !text-[#363f4a]`}
                                        sx={{
                                            borderTopLeftRadius: "0.5rem",
                                            fontFamily: "var(--font-heading)",
                                            fontSize: { xs: "16px", sm: "18px" },
                                        }}
                                    >
                                        {table.rows[0].values[0]}
                                    </TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {table.rows.slice(1).map((row) => (
                                    <TableRow
                                        key={row.title}
                                        sx={{
                                            "&:last-child td, &:last-child th": {
                                                border: 0,
                                            },
                                        }}
                                    >
                                        <TableCell scope="row" className="!relative !align-top">
                                            <div className={`!text-[1rem] md:!text-lg ${inter.className}`}>
                                                {row.title}
                                            </div>
                                        </TableCell>
                                        <TableCell
                                            className="relative align-top"
                                            sx={{
                                                borderLeft: "0.05rem solid #e0e0e0 !important",
                                            }}
                                        >
                                            {row.values.map((val, index) => (
                                                <p
                                                    key={index}
                                                    className={`mb-4 text-[1rem] md:text-lg ${inter.className}`}
                                                >
                                                    {val}
                                                </p>
                                            ))}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </Stack>
                </div>
            ))}
        </div>
    );
};

export default Tables;
