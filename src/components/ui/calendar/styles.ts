import { getDefaultClassNames } from "react-day-picker"
import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button-variants"

/**
 * Get default class names once at module level for performance.
 */
const defaultClassNames = getDefaultClassNames()

/**
 * Creates the classNames object for DayPicker.
 * Extracted for reusability and maintainability.
 */
export function createCalendarClassNames(options: {
    showWeekNumber: boolean
    isPrevDisabled: boolean
    isNextDisabled: boolean
}) {
    const { showWeekNumber, isPrevDisabled, isNextDisabled } = options

    return {
        root: cn("w-fit", defaultClassNames.root),
        months: cn(
            "flex gap-4 flex-col md:flex-row relative",
            defaultClassNames.months
        ),
        month: cn("flex flex-col w-full gap-4", defaultClassNames.month),
        nav: cn(
            "flex items-center gap-1 w-full absolute top-0 inset-x-0 justify-between pointer-events-none",
            defaultClassNames.nav
        ),
        button_previous: cn(
            buttonVariants({ variant: "ghost" }),
            "size-(--cell-size) p-0 select-none pointer-events-auto",
            isPrevDisabled ? "opacity-50 pointer-events-none" : "",
            defaultClassNames.button_previous
        ),
        button_next: cn(
            buttonVariants({ variant: "ghost" }),
            "size-(--cell-size) p-0 select-none pointer-events-auto",
            isNextDisabled ? "opacity-50 pointer-events-none" : "",
            defaultClassNames.button_next
        ),
        month_caption: cn(
            "flex items-center justify-center h-(--cell-size) w-full px-(--cell-size)",
            defaultClassNames.month_caption
        ),
        caption_label: cn(
            "select-none font-medium text-sm",
            defaultClassNames.caption_label
        ),
        dropdowns: cn(
            "w-full flex items-center text-sm font-medium justify-center h-(--cell-size) gap-1.5",
            defaultClassNames.dropdowns
        ),
        dropdown_root: cn(
            "relative has-focus:border-ring border border-input shadow-xs has-focus:ring-ring/50 has-focus:ring-[3px] rounded-md",
            defaultClassNames.dropdown_root
        ),
        dropdown: cn(
            "absolute bg-popover inset-0 opacity-0",
            defaultClassNames.dropdown
        ),
        table: "w-full border-collapse",
        weekdays: cn("flex", defaultClassNames.weekdays),
        weekday: cn(
            "text-muted-foreground rounded-md flex-1 font-normal text-[0.8rem] select-none",
            defaultClassNames.weekday
        ),
        week: cn("flex w-full mt-2", defaultClassNames.week),
        week_number_header: cn(
            "select-none w-(--cell-size)",
            defaultClassNames.week_number_header
        ),
        week_number: cn(
            "text-[0.8rem] select-none text-muted-foreground",
            defaultClassNames.week_number
        ),
        day: cn(
            "relative w-full h-full p-0 text-center [&:last-child[data-selected=true]_button]:rounded-r-md group/day aspect-square select-none",
            showWeekNumber
                ? "[&:nth-child(2)[data-selected=true]_button]:rounded-l-md"
                : "[&:first-child[data-selected=true]_button]:rounded-l-md",
            defaultClassNames.day
        ),
        range_start: cn("rounded-l-md bg-accent", defaultClassNames.range_start),
        range_middle: cn("rounded-none", defaultClassNames.range_middle),
        range_end: cn("rounded-r-md bg-accent", defaultClassNames.range_end),
        today: cn(
            "bg-accent text-accent-foreground rounded-md data-[selected=true]:rounded-none",
            defaultClassNames.today
        ),
        outside: cn(
            "text-muted-foreground aria-selected:text-muted-foreground opacity-50",
            defaultClassNames.outside
        ),
        disabled: cn(
            "text-muted-foreground opacity-30 cursor-not-allowed",
            defaultClassNames.disabled
        ),
        hidden: cn("invisible", defaultClassNames.hidden),
    }
}

/**
 * Base className for the calendar container.
 */
export function getCalendarClassName(className?: string) {
    return cn(
        "bg-background group/calendar p-3 [--cell-size:--spacing(8)] [[data-slot=card-content]_&]:bg-transparent [[data-slot=popover-content]_&]:bg-transparent",
        String.raw`rtl:**:[.rdp-button\_next>svg]:rotate-180`,
        String.raw`rtl:**:[.rdp-button\_previous>svg]:rotate-180`,
        className
    )
}
