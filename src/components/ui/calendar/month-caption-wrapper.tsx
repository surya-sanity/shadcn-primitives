"use client"

import * as React from "react"
import type { CalendarMonth } from "react-day-picker"
import { MonthCaption } from "./month-caption"

/**
 * Creates a wrapper component for MonthCaption with captured props.
 * Separated from the MonthCaption component for ESLint compliance.
 */
export function createMonthCaptionWrapper(
    showViewSwitcher: boolean,
    onSwitchToMonths: () => void
) {
    return function MonthCaptionWrapper(
        props: { calendarMonth: CalendarMonth; displayIndex: number } & React.HTMLAttributes<HTMLDivElement>
    ) {
        return (
            <MonthCaption
                {...props}
                showViewSwitcher={showViewSwitcher}
                onSwitchToMonths={onSwitchToMonths}
            />
        )
    }
}
