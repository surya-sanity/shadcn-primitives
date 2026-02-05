"use client"

import { useState } from "react"
import { addDays, subDays, addMonths, subMonths } from "date-fns"
import {
  DatePicker,
  DateRangePicker,
  EnhancedCalendar,
  type DateRange,
} from "@/components/ui"

export default function App() {
  // Single date picker state
  const [singleDate, setSingleDate] = useState<Date | undefined>(new Date())

  // Date range picker state
  const [dateRange, setDateRange] = useState<DateRange | undefined>({
    from: subDays(new Date(), 7),
    to: new Date(),
  })

  // Constrained date picker state (with min/max)
  const [constrainedDate, setConstrainedDate] = useState<Date | undefined>()
  const minDate = subDays(new Date(), 30)
  const maxDate = addDays(new Date(), 30)

  // Constrained range picker state
  const [constrainedRange, setConstrainedRange] = useState<
    DateRange | undefined
  >()
  const rangeMinDate = subMonths(new Date(), 3)
  const rangeMaxDate = addMonths(new Date(), 3)

  // Standalone calendar state
  const [calendarDate, setCalendarDate] = useState<Date | undefined>(
    new Date()
  )

  return (
    <div className="min-h-screen w-full bg-background">
      {/* Decorative background */}
      <div className="fixed inset-0 -z-10 h-full w-full bg-white [background:radial-gradient(125%_125%_at_50%_10%,#fff_40%,#63e_100%)] dark:[background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)]" />

      {/* Header */}
      <header className="border-b bg-background/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/60">
            Enterprise Calendar
          </h1>
          <p className="text-muted-foreground mt-1">
            Production-ready date selection components
          </p>
        </div>
      </header>

      {/* Main content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Single Date Picker */}
          <section className="space-y-4 p-6 rounded-2xl border bg-card/50 backdrop-blur-xl shadow-lg">
            <div className="space-y-1">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <span className="size-2 rounded-full bg-primary animate-pulse" />
                Single Date Picker
              </h2>
              <p className="text-sm text-muted-foreground">
                Input-triggered calendar with year/month grid selection
              </p>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground">
                Select Date
              </label>
              <DatePicker
                value={singleDate}
                onChange={setSingleDate}
                placeholder="Pick a date"
                className="max-w-sm"
              />
            </div>

            {singleDate && (
              <div className="p-3 rounded-lg bg-muted/50 text-sm">
                <span className="font-medium">Selected:</span>{" "}
                <span className="text-muted-foreground">
                  {singleDate.toLocaleDateString("en-US", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
              </div>
            )}
          </section>

          {/* Date Range Picker */}
          <section className="space-y-4 p-6 rounded-2xl border bg-card/50 backdrop-blur-xl shadow-lg">
            <div className="space-y-1">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <span className="size-2 rounded-full bg-chart-2 animate-pulse" />
                Date Range Picker
              </h2>
              <p className="text-sm text-muted-foreground">
                Two-month view with quick presets
              </p>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground">
                Select Date Range
              </label>
              <DateRangePicker
                value={dateRange}
                onChange={setDateRange}
                placeholder="Pick a date range"
                className="max-w-md"
              />
            </div>

            {dateRange?.from && (
              <div className="p-3 rounded-lg bg-muted/50 text-sm">
                <span className="font-medium">Selected:</span>{" "}
                <span className="text-muted-foreground">
                  {dateRange.from.toLocaleDateString()}{" "}
                  {dateRange.to && `→ ${dateRange.to.toLocaleDateString()}`}
                </span>
              </div>
            )}
          </section>

          {/* Constrained Date Picker */}
          <section className="space-y-4 p-6 rounded-2xl border bg-card/50 backdrop-blur-xl shadow-lg">
            <div className="space-y-1">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <span className="size-2 rounded-full bg-chart-3 animate-pulse" />
                Constrained Date Picker
              </h2>
              <p className="text-sm text-muted-foreground">
                Min/max date constraints enforced
              </p>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground">
                Select Date (±30 days)
              </label>
              <DatePicker
                value={constrainedDate}
                onChange={setConstrainedDate}
                minDate={minDate}
                maxDate={maxDate}
                placeholder="Select within allowed range"
                className="max-w-sm"
              />
              <p className="text-xs text-muted-foreground">
                Allowed range: {minDate.toLocaleDateString()} -{" "}
                {maxDate.toLocaleDateString()}
              </p>
            </div>

            {constrainedDate && (
              <div className="p-3 rounded-lg bg-muted/50 text-sm">
                <span className="font-medium">Selected:</span>{" "}
                <span className="text-muted-foreground">
                  {constrainedDate.toLocaleDateString()}
                </span>
              </div>
            )}
          </section>

          {/* Constrained Range Picker */}
          <section className="space-y-4 p-6 rounded-2xl border bg-card/50 backdrop-blur-xl shadow-lg">
            <div className="space-y-1">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <span className="size-2 rounded-full bg-chart-4 animate-pulse" />
                Constrained Range Picker
              </h2>
              <p className="text-sm text-muted-foreground">
                Range selection with boundaries
              </p>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground">
                Select Range (±3 months)
              </label>
              <DateRangePicker
                value={constrainedRange}
                onChange={setConstrainedRange}
                minDate={rangeMinDate}
                maxDate={rangeMaxDate}
                placeholder="Select range within bounds"
                className="max-w-md"
              />
              <p className="text-xs text-muted-foreground">
                Allowed range: {rangeMinDate.toLocaleDateString()} -{" "}
                {rangeMaxDate.toLocaleDateString()}
              </p>
            </div>

            {constrainedRange?.from && (
              <div className="p-3 rounded-lg bg-muted/50 text-sm">
                <span className="font-medium">Selected:</span>{" "}
                <span className="text-muted-foreground">
                  {constrainedRange.from.toLocaleDateString()}{" "}
                  {constrainedRange.to &&
                    `→ ${constrainedRange.to.toLocaleDateString()}`}
                </span>
              </div>
            )}
          </section>

          {/* Standalone Enhanced Calendar */}
          <section className="lg:col-span-2 space-y-4 p-6 rounded-2xl border bg-card/50 backdrop-blur-xl shadow-lg">
            <div className="space-y-1">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <span className="size-2 rounded-full bg-chart-5 animate-pulse" />
                Standalone Calendar
              </h2>
              <p className="text-sm text-muted-foreground">
                Click the month/year to access grid selection
              </p>
            </div>

            <div className="flex flex-col md:flex-row gap-6 items-start">
              <div className="rounded-lg border bg-background shadow-md">
                <EnhancedCalendar
                  mode="single"
                  selected={calendarDate}
                  onSelect={(value) => setCalendarDate(value as Date | undefined)}
                  minDate={subMonths(new Date(), 6)}
                  maxDate={addMonths(new Date(), 6)}
                  showViewSwitcher
                />
              </div>

              <div className="flex-1 space-y-4">
                <div className="p-4 rounded-lg bg-muted/50">
                  <h3 className="font-medium mb-2">Features</h3>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>✓ Click month label for month grid</li>
                    <li>✓ Click year in month grid for year grid</li>
                    <li>✓ Navigate between decades</li>
                    <li>✓ Min/max date constraints</li>
                    <li>✓ Keyboard accessible</li>
                  </ul>
                </div>

                {calendarDate && (
                  <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
                    <span className="font-medium text-primary">Selected: </span>
                    <span className="text-foreground">
                      {calendarDate.toLocaleDateString("en-US", {
                        weekday: "long",
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>

        {/* Footer */}
        <footer className="mt-12 py-8 border-t">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-muted-foreground/50 font-medium uppercase tracking-widest">
              Built with React 19 + Tailwind v4 + Shadcn/ui
            </p>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span>TypeScript Ready</span>
              <span className="size-1 rounded-full bg-muted-foreground/50" />
              <span>Accessible</span>
              <span className="size-1 rounded-full bg-muted-foreground/50" />
              <span>Production Grade</span>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}
