"use client"

import { ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import type { MonthGridProps } from "./types"

/**
 * Month names for display.
 */
const MONTH_NAMES = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
]

/**
 * MonthGrid Component
 * 
 * Displays a grid of months for navigation within the calendar.
 * Allows users to quickly jump to a specific month.
 */
export function MonthGrid({
    currentYear,
    currentMonth,
    minDate,
    maxDate,
    onMonthSelect,
    onYearClick,
    onPrevYear,
    onNextYear,
}: MonthGridProps) {
    const isMonthDisabled = (monthIndex: number) => {
        const date = new Date(currentYear, monthIndex, 1)
        if (minDate) {
            const minCompare = new Date(minDate.getFullYear(), minDate.getMonth(), 1)
            if (date < minCompare) return true
        }
        if (maxDate) {
            const maxCompare = new Date(maxDate.getFullYear(), maxDate.getMonth(), 1)
            if (date > maxCompare) return true
        }
        return false
    }

    const minYear = minDate?.getFullYear() ?? -Infinity
    const maxYear = maxDate?.getFullYear() ?? Infinity

    return (
        <div className="p-3 w-[280px]">
            <div className="flex items-center justify-between mb-4">
                <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    onClick={onPrevYear}
                    disabled={currentYear <= minYear}
                    aria-label="Previous year"
                >
                    <ChevronLeftIcon className="size-4" />
                </Button>
                <button
                    type="button"
                    onClick={onYearClick}
                    className="text-sm font-medium hover:text-primary transition-colors flex items-center gap-1"
                >
                    {currentYear}
                    <ChevronDownIcon className="size-3" />
                </button>
                <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    onClick={onNextYear}
                    disabled={currentYear >= maxYear}
                    aria-label="Next year"
                >
                    <ChevronRightIcon className="size-4" />
                </Button>
            </div>
            <div className="grid grid-cols-3 gap-2">
                {MONTH_NAMES.map((month, index) => {
                    const isDisabled = isMonthDisabled(index)
                    const isCurrent =
                        index === new Date().getMonth() &&
                        currentYear === new Date().getFullYear()
                    const isSelected = index === currentMonth

                    return (
                        <Button
                            key={month}
                            type="button"
                            variant={isSelected ? "default" : isCurrent ? "secondary" : "ghost"}
                            size="sm"
                            disabled={isDisabled}
                            onClick={() => onMonthSelect(index)}
                            className={cn(
                                "h-9 font-normal",
                                isDisabled && "opacity-50 cursor-not-allowed"
                            )}
                        >
                            {month}
                        </Button>
                    )
                })}
            </div>
        </div>
    )
}
