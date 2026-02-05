"use client"

import * as React from "react"
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import type { YearGridProps } from "./types"

/**
 * YearGrid Component
 * 
 * Displays a grid of years for navigation within the calendar.
 * Allows users to quickly jump to a specific year.
 */
export function YearGrid({
    currentYear,
    minDate,
    maxDate,
    onYearSelect,
    onBack,
}: YearGridProps) {
    const [startYear, setStartYear] = React.useState(() => Math.floor(currentYear / 12) * 12)
    const years = Array.from({ length: 12 }, (_, i) => startYear + i)

    const minYear = minDate?.getFullYear() ?? -Infinity
    const maxYear = maxDate?.getFullYear() ?? Infinity

    const goToPrevDecade = () => {
        const newStart = startYear - 12
        if (newStart + 11 >= minYear) {
            setStartYear(newStart)
        }
    }

    const goToNextDecade = () => {
        const newStart = startYear + 12
        if (newStart <= maxYear) {
            setStartYear(newStart)
        }
    }

    const handleYearClick = (year: number) => {
        onYearSelect(year)
    }

    return (
        <div className="p-3 w-[280px]">
            <div className="flex items-center justify-between mb-4">
                <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    onClick={goToPrevDecade}
                    disabled={startYear <= minYear}
                    aria-label="Previous decade"
                >
                    <ChevronLeftIcon className="size-4" />
                </Button>
                <button
                    type="button"
                    onClick={onBack}
                    className="text-sm font-medium hover:text-primary transition-colors"
                >
                    {startYear} - {startYear + 11}
                </button>
                <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    onClick={goToNextDecade}
                    disabled={startYear + 12 > maxYear}
                    aria-label="Next decade"
                >
                    <ChevronRightIcon className="size-4" />
                </Button>
            </div>
            <div className="grid grid-cols-4 gap-2">
                {years.map((year) => {
                    const isDisabled = year < minYear || year > maxYear
                    const isCurrent = year === new Date().getFullYear()
                    const isSelected = year === currentYear

                    return (
                        <Button
                            key={year}
                            type="button"
                            variant={isSelected ? "default" : isCurrent ? "secondary" : "ghost"}
                            size="sm"
                            disabled={isDisabled}
                            onClick={() => handleYearClick(year)}
                            className={cn(
                                "h-9 font-normal",
                                isDisabled && "opacity-50 cursor-not-allowed"
                            )}
                        >
                            {year}
                        </Button>
                    )
                })}
            </div>
        </div>
    )
}
