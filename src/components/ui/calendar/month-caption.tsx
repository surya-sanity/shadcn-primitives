"use client"

import * as React from "react"
import { ChevronDownIcon } from "lucide-react"
import type { CalendarMonth } from "react-day-picker"

/**
 * Props for the MonthCaption component.
 */
interface MonthCaptionProps extends React.HTMLAttributes<HTMLDivElement> {
    calendarMonth: CalendarMonth
    displayIndex: number
    showViewSwitcher: boolean
    onSwitchToMonths: () => void
}

/**
 * MonthCaption Component
 * 
 * Displays the month/year label in the calendar header.
 * When showViewSwitcher is enabled, clicking the label opens the month grid.
 */
export function MonthCaption({
    calendarMonth,
    displayIndex,
    showViewSwitcher,
    onSwitchToMonths,
    ...props
}: MonthCaptionProps) {
    // displayIndex is required by react-day-picker but not used in our custom implementation
    void displayIndex

    const displayMonth = calendarMonth.date
    const monthLabel = displayMonth.toLocaleString("default", {
        month: "long",
        year: "numeric",
    })

    if (showViewSwitcher) {
        return (
            <div
                className="flex items-center justify-center h-8 w-full px-8"
                {...props}
            >
                <button
                    type="button"
                    onClick={onSwitchToMonths}
                    className="flex items-center gap-1 text-sm font-medium hover:text-primary transition-colors"
                >
                    {monthLabel}
                    <ChevronDownIcon className="size-3 text-muted-foreground" />
                </button>
            </div>
        )
    }

    return (
        <div
            className="flex items-center justify-center h-8 w-full px-8"
            {...props}
        >
            <span className="text-sm font-medium">{monthLabel}</span>
        </div>
    )
}
