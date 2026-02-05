import type { DateRange, DateRangePreset } from "./types"

/**
 * Default preset ranges for the DateRangePicker.
 * Separated from the component file for ESLint compliance.
 */
export const defaultPresets: DateRangePreset[] = [
    {
        label: "Today",
        getValue: () => {
            const today = new Date()
            return { from: today, to: today }
        },
    },
    {
        label: "Yesterday",
        getValue: () => {
            const yesterday = new Date()
            yesterday.setDate(yesterday.getDate() - 1)
            return { from: yesterday, to: yesterday }
        },
    },
    {
        label: "Last 7 days",
        getValue: () => {
            const today = new Date()
            const lastWeek = new Date()
            lastWeek.setDate(lastWeek.getDate() - 6)
            return { from: lastWeek, to: today }
        },
    },
    {
        label: "Last 30 days",
        getValue: () => {
            const today = new Date()
            const lastMonth = new Date()
            lastMonth.setDate(lastMonth.getDate() - 29)
            return { from: lastMonth, to: today }
        },
    },
    {
        label: "This month",
        getValue: () => {
            const today = new Date()
            const firstOfMonth = new Date(today.getFullYear(), today.getMonth(), 1)
            return { from: firstOfMonth, to: today }
        },
    },
    {
        label: "Last month",
        getValue: () => {
            const today = new Date()
            const firstOfLastMonth = new Date(today.getFullYear(), today.getMonth() - 1, 1)
            const lastOfLastMonth = new Date(today.getFullYear(), today.getMonth(), 0)
            return { from: firstOfLastMonth, to: lastOfLastMonth }
        },
    },
]

/**
 * Creates a preset that returns a specific date range.
 */
export function createPreset(label: string, from: Date, to: Date): DateRangePreset {
    return {
        label,
        getValue: () => ({ from, to }),
    }
}

/**
 * Filters presets based on min/max date constraints.
 */
export function filterPresetsByConstraints(
    presets: DateRangePreset[],
    minDate?: Date,
    maxDate?: Date
): DateRangePreset[] {
    if (!minDate && !maxDate) return presets

    return presets.filter((preset) => {
        const range = preset.getValue()
        if (!range.from) return false

        // Check if preset range overlaps with allowed range
        if (minDate && range.to && range.to < minDate) return false
        if (maxDate && range.from > maxDate) return false

        return true
    })
}

/**
 * Clamps a date range to be within min/max bounds.
 */
export function clampRangeToConstraints(
    range: DateRange,
    minDate?: Date,
    maxDate?: Date
): DateRange {
    let result = { ...range }

    if (minDate) {
        if (result.from && result.from < minDate) {
            result = { ...result, from: minDate }
        }
        if (result.to && result.to < minDate) {
            result = { ...result, to: minDate }
        }
    }

    if (maxDate) {
        if (result.from && result.from > maxDate) {
            result = { ...result, from: maxDate }
        }
        if (result.to && result.to > maxDate) {
            result = { ...result, to: maxDate }
        }
    }

    return result
}
