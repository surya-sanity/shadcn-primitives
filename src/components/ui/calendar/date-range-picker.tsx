"use client"

import * as React from "react"
import { CalendarIcon, XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { EnhancedCalendar } from "./enhanced-calendar"
import { defaultPresets, filterPresetsByConstraints, clampRangeToConstraints } from "./presets"
import type { DateRange, DateRangePickerProps, DateRangePreset } from "./types"

/**
 * Default date formatter.
 */
function defaultFormatDate(date: Date): string {
    return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    })
}

/**
 * Format a date range for display.
 */
function formatDateRange(
    range: DateRange | undefined,
    formatDate: (date: Date) => string
): string {
    if (!range?.from) return ""
    if (!range.to) return formatDate(range.from)
    return `${formatDate(range.from)} - ${formatDate(range.to)}`
}

/**
 * DateRangePicker Component
 * 
 * A popover-triggered date range picker with:
 * - Two-month calendar view
 * - Preset quick selections
 * - Min/max date constraints
 * - Clearable selection
 */
export function DateRangePicker({
    value,
    onChange,
    placeholder = "Select date range",
    isDisabled = false,
    formatDate = defaultFormatDate,
    minDate,
    maxDate,
    disabled,
    numberOfMonths = 2,
    presets = defaultPresets,
    showPresets = true,
    align = "start",
    className,
}: DateRangePickerProps) {
    const [open, setOpen] = React.useState(false)

    // Filter presets based on constraints
    const filteredPresets = React.useMemo(
        () => filterPresetsByConstraints(presets, minDate, maxDate),
        [presets, minDate, maxDate]
    )

    const handleSelect = (selected: Date | DateRange | Date[] | undefined) => {
        if (selected && typeof selected === "object" && "from" in selected) {
            onChange?.(selected as DateRange)
        } else if (selected === undefined) {
            onChange?.(undefined)
        }
    }

    const handlePresetSelect = (preset: DateRangePreset) => {
        const range = preset.getValue()
        const clampedRange = clampRangeToConstraints(range, minDate, maxDate)
        onChange?.(clampedRange)
        setOpen(false)
    }

    const handleClear = (e: React.MouseEvent) => {
        e.preventDefault()
        e.stopPropagation()
        onChange?.(undefined)
    }

    const displayValue = formatDateRange(value, formatDate)

    return (
        <div className={cn("relative", className)}>
            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                    <Button
                        variant="outline"
                        disabled={isDisabled}
                        className={cn(
                            "w-full justify-start text-left font-normal pr-10",
                            !value?.from && "text-muted-foreground"
                        )}
                    >
                        <CalendarIcon className="mr-2 size-4" />
                        {displayValue || placeholder}
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align={align}>
                    <div className="flex">
                        {showPresets && filteredPresets.length > 0 && (
                            <div className="flex flex-col gap-1 border-r p-3 min-w-[140px]">
                                <p className="text-sm font-medium text-muted-foreground mb-2">
                                    Quick Select
                                </p>
                                {filteredPresets.map((preset) => (
                                    <Button
                                        key={preset.label}
                                        variant="ghost"
                                        size="sm"
                                        className="justify-start font-normal"
                                        onClick={() => handlePresetSelect(preset)}
                                    >
                                        {preset.label}
                                    </Button>
                                ))}
                            </div>
                        )}
                        <div className="p-0">
                            <EnhancedCalendar
                                mode="range"
                                selected={value}
                                onSelect={handleSelect}
                                minDate={minDate}
                                maxDate={maxDate}
                                disabled={disabled}
                                numberOfMonths={numberOfMonths}
                                showViewSwitcher
                            />
                        </div>
                    </div>
                </PopoverContent>
            </Popover>
            {value?.from && (
                <button
                    type="button"
                    onClick={handleClear}
                    disabled={isDisabled}
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none"
                    aria-label="Clear date range"
                >
                    <XIcon className="size-4" />
                </button>
            )}
        </div>
    )
}
