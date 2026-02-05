"use client"

import * as React from "react"
import { ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Chevron Component
 * 
 * Custom chevron icons for calendar navigation.
 */
export function CalendarChevron({
    className: chevronClassName,
    orientation,
    ...props
}: {
    className?: string
    orientation?: string
} & React.SVGAttributes<SVGElement>) {
    if (orientation === "left") {
        return <ChevronLeftIcon className={cn("size-4", chevronClassName)} {...props} />
    }
    if (orientation === "right") {
        return <ChevronRightIcon className={cn("size-4", chevronClassName)} {...props} />
    }
    return <ChevronDownIcon className={cn("size-4", chevronClassName)} {...props} />
}

/**
 * Root Component
 * 
 * Custom root wrapper for the calendar.
 */
export function CalendarRoot({
    className: rootClassName,
    rootRef,
    ...props
}: {
    className?: string
    rootRef?: React.Ref<HTMLDivElement>
} & React.HTMLAttributes<HTMLDivElement>) {
    return (
        <div
            data-slot="calendar"
            ref={rootRef}
            className={cn(rootClassName)}
            {...props}
        />
    )
}

/**
 * WeekNumber Component
 * 
 * Displays week numbers in the calendar.
 */
export function CalendarWeekNumber({
    children,
    ...props
}: {
    children?: React.ReactNode
} & React.TdHTMLAttributes<HTMLTableCellElement>) {
    return (
        <td {...props}>
            <div className="flex size-(--cell-size) items-center justify-center text-center">
                {children}
            </div>
        </td>
    )
}
