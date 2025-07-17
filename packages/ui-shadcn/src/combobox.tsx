"use client";

import * as React from "react";

import { Check, ChevronsUpDown } from "lucide-react";
import { useCommandState } from "cmdk";
import { cn } from "@repo/utils";

import { Button } from "./button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "./command";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import { ScrollArea } from "./scroll-area";

interface ComboboxProps {
  options: { label: string; value: string }[];
  selectPrompt: string;
  searchPlaceholder: string;
  searchNotFoundMessage: string;
  isAddable: boolean;
  className?: string;
  onChange: (value: string) => void;
  initValue?: string | null;
  side?: "top" | "right" | "bottom" | "left" | undefined;
}

export const Combobox = ({
  options,
  selectPrompt,
  searchPlaceholder,
  searchNotFoundMessage,
  isAddable,
  className,
  onChange,
  initValue,
  side,
}: ComboboxProps) => {
  const [open, setOpen] = React.useState(false);
  const [value, setValue] = React.useState<string | null | undefined>(
    initValue
  );
  const [searchedInput, setSearchedInput] = React.useState("");
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchedInput(e.target.value);
  };

  const CreateCommandItem = () => {
    const empty = useCommandState((state) => state.filtered.count === 0);
    return (
      searchedInput && (
        <button
          className={cn(
            "text-accent-foreground hover:bg-accent relative m-1 flex w-full cursor-pointer items-center rounded-sm px-2 py-1.5 text-sm outline-none",
            { "bg-accent": empty }
          )}
          onClick={() => {
            handleAddOption(searchedInput);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleAddOption(searchedInput);
          }}
        >
          <Check className={"mr-2 h-4 w-4 opacity-0"} />
          Create: {searchedInput}
        </button>
      )
    );
  };

  const handleAddOption = (newOptionInput: string) => {
    const newValue = newOptionInput.toLowerCase().replace(/\s+/g, "-");
    const newOption = { label: newOptionInput, value: newValue };
    options.push(newOption);
    setValue(newValue);
    onChange(newOption.value);
    setOpen(false);
    setSearchedInput("");
  };

  const handleSelect = (option: { label: string; value: string }) => {
    setValue(option.value === value ? "" : option.value);
    onChange(option.value === value ? "" : option.value);
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant={"outline"}
          role={"combobox"}
          aria-expanded={open}
          className={cn("w-full justify-between", className)}
        >
          {value
            ? (options.find((option) => option.value === value)?.label ??
              initValue
                ?.replace(/-/g, " ")
                .replace(/\b\w/g, (char) => char.toUpperCase()))
            : selectPrompt}
          <ChevronsUpDown className={"ml-2 h-4 w-4 shrink-0 opacity-50"} />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className={"max-h-[100px] w-[var(--radix-popover-trigger-width)] p-0"}
        side={side}
      >
        <Command>
          <CommandInput
            value={searchedInput}
            onInput={handleInputChange}
            placeholder={searchPlaceholder}
            onKeyDown={(e) => {
              if (isAddable && e.key === "Enter")
                handleAddOption(searchedInput);
            }}
          />
          <CommandList>
            <ScrollArea className={"h-52"}>
              {isAddable ? (
                <CreateCommandItem />
              ) : (
                <CommandEmpty>{searchNotFoundMessage}</CommandEmpty>
              )}
              <CommandGroup>
                {options.map((option) => (
                  <CommandItem
                    key={option.value}
                    onSelect={() => handleSelect(option)}
                  >
                    <Check
                      className={cn(
                        "mr-2 h-4 w-4",
                        value === option.value ? "opacity-100" : "opacity-0"
                      )}
                    />
                    {option.label}
                  </CommandItem>
                ))}
              </CommandGroup>
            </ScrollArea>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};
