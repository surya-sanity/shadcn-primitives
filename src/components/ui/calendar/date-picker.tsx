"use client"

import * as React from "react"
import { CalendarIcon, XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { EnhancedCalendar } from "./enhanced-calendar"
import type { DatePickerProps, DateRange } from "./types"

/**
 * Default date formatter.
 */
function defaultFormatDate(date: Date): string {
    return date.toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
    })
}

/**
 * DatePicker Component
 * 
 * A popover-triggered date picker with:
 * - Input field display
 * - Min/max date constraints
 * - Clearable selection
 * - Custom date formatting
 */
export function DatePicker({
    value,
    onChange,
    placeholder = "Pick a date",
    isDisabled = false,
    formatDate = defaultFormatDate,
    minDate,
    maxDate,
    disabled,
    numberOfMonths = 1,
    defaultMonth,
    className,
}: DatePickerProps) {
    const [open, setOpen] = React.useState(false)

    const handleSelect = (date: Date | DateRange | Date[] | undefined) => {
        if (date instanceof Date) {
            onChange?.(date)
            setOpen(false)
        } else if (date === undefined) {
            onChange?.(undefined)
        }
    }

    const handleClear = (e: React.MouseEvent) => {
        e.preventDefault()
        e.stopPropagation()
        onChange?.(undefined)
    }

    return (
        <div className={cn("relative", className)}>
            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                    <Button
                        variant="outline"
                        disabled={isDisabled}
                        className={cn(
                            "w-full justify-start text-left font-normal pr-10",
                            !value && "text-muted-foreground"
                        )}
                    >
                        <CalendarIcon className="mr-2 size-4" />
                        {value ? formatDate(value) : placeholder}
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                    <EnhancedCalendar
                        mode="single"
                        selected={value}
                        onSelect={handleSelect}
                        minDate={minDate}
                        maxDate={maxDate}
                        disabled={disabled}
                        defaultMonth={defaultMonth ?? value}
                        numberOfMonths={numberOfMonths}
                        showViewSwitcher
                    />
                </PopoverContent>
            </Popover>
            {value && (
                <button
                    type="button"
                    onClick={handleClear}
                    disabled={isDisabled}
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none"
                    aria-label="Clear date"
                >
                    <XIcon className="size-4" />
                </button>
            )}
        </div>
    )
}
