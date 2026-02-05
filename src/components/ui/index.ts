/**
 * UI Component Library
 * 
 * Production-ready UI components for the application.
 */

// Base UI Components
export { Button } from "./button"
export { buttonVariants } from "./button-variants"
export { Popover, PopoverContent, PopoverTrigger, PopoverAnchor } from "./popover"

// Calendar System (re-export from calendar module)
export {
    // Main components
    EnhancedCalendar,
    DatePicker,
    DateRangePicker,

    // Sub-components
    YearGrid,
    MonthGrid,
    CalendarDayButton,
    MonthCaption,
    CalendarRoot,
    CalendarChevron,
    CalendarWeekNumber,

    // Utilities and factories
    createMonthCaptionWrapper,
    createCalendarClassNames,
    getCalendarClassName,
    defaultPresets,
    createPreset,
    filterPresetsByConstraints,
    clampRangeToConstraints,

    // Types
    type DateRange,
    type CalendarView,
    type SelectionMode,
    type DateValidator,
    type DateConstraints,
    type DateRangePreset,
    type BaseCalendarProps,
    type EnhancedCalendarProps,
    type DatePickerProps,
    type DateRangePickerProps,
    type YearGridProps,
    type MonthGridProps,

    // Utility functions
    createDateRange,
    isDateInRange,
    isSameDay,
    clampDate,
} from "./calendar"
