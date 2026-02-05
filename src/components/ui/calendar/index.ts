/**
 * Enterprise Calendar Component Library
 * 
 * A comprehensive, production-ready calendar system.
 * 
 * @packageDocumentation
 */

// Main Components
export { EnhancedCalendar } from "./enhanced-calendar"
export { DatePicker } from "./date-picker"
export { DateRangePicker } from "./date-range-picker"

// Sub-components (for advanced customization)
export { YearGrid } from "./year-grid"
export { MonthGrid } from "./month-grid"
export { CalendarDayButton } from "./day-button"
export { MonthCaption } from "./month-caption"
export { CalendarRoot, CalendarChevron, CalendarWeekNumber } from "./components"

// Utilities and factories (non-component exports)
export { createMonthCaptionWrapper } from "./month-caption-wrapper"
export { createCalendarClassNames, getCalendarClassName } from "./styles"
export {
    defaultPresets,
    createPreset,
    filterPresetsByConstraints,
    clampRangeToConstraints
} from "./presets"

// Types
export type {
    // Core types
    DateRange,
    CalendarView,
    SelectionMode,
    DateValidator,
    DateConstraints,
    DateRangePreset,

    // Component props
    BaseCalendarProps,
    EnhancedCalendarProps,
    DatePickerProps,
    DateRangePickerProps,
    YearGridProps,
    MonthGridProps,
} from "./types"

// Utility functions
export {
    createDateRange,
    isDateInRange,
    isSameDay,
    clampDate,
} from "./types"
