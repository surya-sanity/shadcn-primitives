/**
 * Calendar Types
 * 
 * Type definitions for the enterprise calendar component system.
 */

// ============================================================================
// CORE TYPES
// ============================================================================

/**
 * Represents a date range with optional start and end dates.
 */
export interface DateRange {
    from: Date | undefined
    to?: Date | undefined
}

/**
 * View modes for the calendar.
 */
export type CalendarView = "days" | "months" | "years"

/**
 * Selection modes for the calendar.
 */
export type SelectionMode = "single" | "range" | "multiple"

// ============================================================================
// CONSTRAINT TYPES
// ============================================================================

/**
 * Date validation function type.
 */
export type DateValidator = (date: Date) => boolean

/**
 * Date constraints configuration.
 */
export interface DateConstraints {
    /** Minimum selectable date */
    minDate?: Date
    /** Maximum selectable date */
    maxDate?: Date
    /** Custom disabled dates or matcher function */
    disabled?: Date[] | DateValidator
}

// ============================================================================
// PRESET TYPES
// ============================================================================

/**
 * Preset date range configuration.
 */
export interface DateRangePreset {
    /** Display label for the preset */
    label: string
    /** Function that returns the date range for this preset */
    getValue: () => DateRange
}

// ============================================================================
// COMPONENT PROPS
// ============================================================================

/**
 * Base calendar props shared across all calendar components.
 */
export interface BaseCalendarProps extends DateConstraints {
    /** Additional CSS class names */
    className?: string
    /** Default month to display */
    defaultMonth?: Date
    /** Number of months to display */
    numberOfMonths?: number
    /** Whether to show week numbers */
    showWeekNumber?: boolean
    /** Whether to show days outside the current month */
    showOutsideDays?: boolean
}

/**
 * Props for the EnhancedCalendar component.
 */
export interface EnhancedCalendarProps extends BaseCalendarProps {
    /** Selection mode */
    mode?: SelectionMode
    /** Currently selected value(s) */
    selected?: Date | DateRange | Date[]
    /** Selection change handler */
    onSelect?: (value: Date | DateRange | Date[] | undefined) => void
    /** Whether to show the month/year view switcher */
    showViewSwitcher?: boolean
    /** Default view to display */
    defaultView?: CalendarView
}

/**
 * Props for the DatePicker component.
 */
export interface DatePickerProps extends DateConstraints {
    /** Selected date value */
    value?: Date
    /** Change handler */
    onChange?: (date: Date | undefined) => void
    /** Placeholder text */
    placeholder?: string
    /** Whether the picker is disabled */
    isDisabled?: boolean
    /** Custom date formatter */
    formatDate?: (date: Date) => string
    /** Number of months to display */
    numberOfMonths?: number
    /** Default month to display */
    defaultMonth?: Date
    /** Additional CSS class names */
    className?: string
}

/**
 * Props for the DateRangePicker component.
 */
export interface DateRangePickerProps extends DateConstraints {
    /** Selected range value */
    value?: DateRange
    /** Change handler */
    onChange?: (range: DateRange | undefined) => void
    /** Placeholder text */
    placeholder?: string
    /** Whether the picker is disabled */
    isDisabled?: boolean
    /** Custom date formatter */
    formatDate?: (date: Date) => string
    /** Number of months to display */
    numberOfMonths?: number
    /** Preset ranges */
    presets?: DateRangePreset[]
    /** Whether to show presets panel */
    showPresets?: boolean
    /** Popover alignment */
    align?: "start" | "center" | "end"
    /** Additional CSS class names */
    className?: string
}

// ============================================================================
// INTERNAL COMPONENT PROPS
// ============================================================================

/**
 * Props for the YearGrid component.
 */
export interface YearGridProps {
    currentYear: number
    minDate?: Date
    maxDate?: Date
    onYearSelect: (year: number) => void
    onBack: () => void
}

/**
 * Props for the MonthGrid component.
 */
export interface MonthGridProps {
    currentYear: number
    currentMonth: number
    minDate?: Date
    maxDate?: Date
    onMonthSelect: (month: number) => void
    onYearClick: () => void
    onPrevYear: () => void
    onNextYear: () => void
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Creates a DateRange object.
 */
export function createDateRange(from: Date | undefined, to?: Date): DateRange {
    return { from, to }
}

/**
 * Checks if a date is within a range.
 */
export function isDateInRange(date: Date, range: DateRange): boolean {
    if (!range.from) return false
    const dateTime = date.getTime()
    const fromTime = range.from.getTime()
    const toTime = range.to?.getTime() ?? fromTime
    return dateTime >= fromTime && dateTime <= toTime
}

/**
 * Checks if two dates are the same day.
 */
export function isSameDay(date1: Date | undefined, date2: Date | undefined): boolean {
    if (!date1 || !date2) return false
    return (
        date1.getFullYear() === date2.getFullYear() &&
        date1.getMonth() === date2.getMonth() &&
        date1.getDate() === date2.getDate()
    )
}

/**
 * Clamps a date to be within min/max bounds.
 */
export function clampDate(date: Date, minDate?: Date, maxDate?: Date): Date {
    let result = date
    if (minDate && date < minDate) result = minDate
    if (maxDate && date > maxDate) result = maxDate
    return result
}
