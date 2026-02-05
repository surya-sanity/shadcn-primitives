"use client"

import * as React from "react"
import { DayPicker } from "react-day-picker"
import type { DateRange as RDPDateRange } from "react-day-picker"

import { cn } from "@/lib/utils"
import type { CalendarView, DateRange, EnhancedCalendarProps } from "./types"
import { YearGrid } from "./year-grid"
import { MonthGrid } from "./month-grid"
import { CalendarDayButton } from "./day-button"
import { createMonthCaptionWrapper } from "./month-caption-wrapper"
import { CalendarRoot, CalendarChevron, CalendarWeekNumber } from "./components"
import { createCalendarClassNames, getCalendarClassName } from "./styles"

/**
 * EnhancedCalendar Component
 * 
 * A full-featured calendar component with:
 * - Single, range, and multiple selection modes
 * - Month/year grid navigation
 * - Min/max date constraints
 * - Keyboard accessibility
 * 
 * @example
 * // Single date selection
 * <EnhancedCalendar
 *   mode="single"
 *   selected={date}
 *   onSelect={setDate}
 * />
 * 
 * @example
 * // Range selection with constraints
 * <EnhancedCalendar
 *   mode="range"
 *   selected={range}
 *   onSelect={setRange}
 *   minDate={new Date()}
 *   maxDate={addMonths(new Date(), 3)}
 * />
 */
export function EnhancedCalendar({
    className,
    mode = "single",
    selected,
    onSelect,
    minDate,
    maxDate,
    disabled,
    showViewSwitcher = true,
    defaultView = "days",
    defaultMonth,
    showWeekNumber = false,
    showOutsideDays = true,
    numberOfMonths = 1,
}: EnhancedCalendarProps) {
    const [view, setView] = React.useState<CalendarView>(defaultView)
    const [month, setMonth] = React.useState<Date>(() => {
        if (defaultMonth) return defaultMonth
        if (mode === "single" && selected instanceof Date) return selected
        if (mode === "range" && selected && "from" in selected && selected.from) return selected.from
        return new Date()
    })

    // Build disabled matcher that enforces min/max constraints
    const disabledMatcher = React.useMemo(() => {
        const matchers: Array<Date | ((date: Date) => boolean)> = []

        if (minDate) {
            const minDateStart = new Date(minDate)
            minDateStart.setHours(0, 0, 0, 0)
            matchers.push((date: Date) => {
                const checkDate = new Date(date)
                checkDate.setHours(0, 0, 0, 0)
                return checkDate < minDateStart
            })
        }

        if (maxDate) {
            const maxDateEnd = new Date(maxDate)
            maxDateEnd.setHours(23, 59, 59, 999)
            matchers.push((date: Date) => {
                const checkDate = new Date(date)
                checkDate.setHours(0, 0, 0, 0)
                return checkDate > maxDateEnd
            })
        }

        if (disabled) {
            if (Array.isArray(disabled)) {
                matchers.push(...disabled)
            } else if (typeof disabled === "function") {
                matchers.push(disabled)
            }
        }

        return matchers.length > 0 ? matchers : undefined
    }, [minDate, maxDate, disabled])

    // Navigation handlers
    const handleYearSelect = (year: number) => {
        setMonth(new Date(year, month.getMonth(), 1))
        setView("months")
    }

    const handleMonthSelect = (monthIndex: number) => {
        setMonth(new Date(month.getFullYear(), monthIndex, 1))
        setView("days")
    }

    const handlePrevYear = () => {
        setMonth(new Date(month.getFullYear() - 1, month.getMonth(), 1))
    }

    const handleNextYear = () => {
        setMonth(new Date(month.getFullYear() + 1, month.getMonth(), 1))
    }

    const handleMonthChange = (newMonth: Date) => {
        if (minDate) {
            const minMonthStart = new Date(minDate.getFullYear(), minDate.getMonth(), 1)
            if (newMonth < minMonthStart) return
        }
        if (maxDate) {
            const maxMonthStart = new Date(maxDate.getFullYear(), maxDate.getMonth(), 1)
            if (newMonth > maxMonthStart) return
        }
        setMonth(newMonth)
    }

    // Navigation disabled states
    const isPrevDisabled = React.useMemo(() => {
        if (!minDate) return false
        const prevMonth = new Date(month.getFullYear(), month.getMonth() - 1, 1)
        const minMonth = new Date(minDate.getFullYear(), minDate.getMonth(), 1)
        return prevMonth < minMonth
    }, [month, minDate])

    const isNextDisabled = React.useMemo(() => {
        if (!maxDate) return false
        const nextMonth = new Date(month.getFullYear(), month.getMonth() + 1, 1)
        const maxMonth = new Date(maxDate.getFullYear(), maxDate.getMonth(), 1)
        return nextMonth > maxMonth
    }, [month, maxDate])

    // Switch to months view handler
    const handleSwitchToMonths = React.useCallback(() => {
        setView("months")
    }, [])

    // Create MonthCaption wrapper with captured props
    const MonthCaptionWrapper = React.useMemo(
        () => createMonthCaptionWrapper(showViewSwitcher, handleSwitchToMonths),
        [showViewSwitcher, handleSwitchToMonths]
    )

    // Common props for DayPicker
    const commonProps = {
        month,
        onMonthChange: handleMonthChange,
        disabled: disabledMatcher,
        showOutsideDays,
        showWeekNumber,
        numberOfMonths,
        className: getCalendarClassName(className),
        classNames: createCalendarClassNames({ showWeekNumber, isPrevDisabled, isNextDisabled }),
        components: {
            Root: CalendarRoot,
            Chevron: CalendarChevron,
            MonthCaption: MonthCaptionWrapper,
            DayButton: CalendarDayButton,
            WeekNumber: CalendarWeekNumber,
        },
    }

    // Render year grid
    if (view === "years") {
        return (
            <div className={cn("bg-background", className)}>
                <YearGrid
                    currentYear={month.getFullYear()}
                    minDate={minDate}
                    maxDate={maxDate}
                    onYearSelect={handleYearSelect}
                    onBack={() => setView("months")}
                />
            </div>
        )
    }

    // Render month grid
    if (view === "months") {
        return (
            <div className={cn("bg-background", className)}>
                <MonthGrid
                    currentYear={month.getFullYear()}
                    currentMonth={month.getMonth()}
                    minDate={minDate}
                    maxDate={maxDate}
                    onMonthSelect={handleMonthSelect}
                    onYearClick={() => setView("years")}
                    onPrevYear={handlePrevYear}
                    onNextYear={handleNextYear}
                />
            </div>
        )
    }

    // Render based on mode with proper typing
    if (mode === "range") {
        const rangeSelected = selected as DateRange | undefined
        const rangeOnSelect = (range: RDPDateRange | undefined) => {
            if (onSelect) {
                onSelect(range ? { from: range.from, to: range.to } : undefined)
            }
        }
        return (
            <DayPicker
                mode="range"
                selected={rangeSelected ? { from: rangeSelected.from, to: rangeSelected.to } : undefined}
                onSelect={rangeOnSelect}
                {...commonProps}
            />
        )
    }

    if (mode === "multiple") {
        const multiSelected = selected as Date[] | undefined
        const multiOnSelect = (dates: Date[] | undefined) => {
            if (onSelect) {
                onSelect(dates)
            }
        }
        return (
            <DayPicker
                mode="multiple"
                selected={multiSelected}
                onSelect={multiOnSelect}
                {...commonProps}
            />
        )
    }

    // Default: single mode
    const singleSelected = selected as Date | undefined
    const singleOnSelect = (date: Date | undefined) => {
        if (onSelect) {
            onSelect(date)
        }
    }
    return (
        <DayPicker
            mode="single"
            selected={singleSelected}
            onSelect={singleOnSelect}
            {...commonProps}
        />
    )
}
