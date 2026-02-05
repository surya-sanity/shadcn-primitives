# Project Agent Rules

## Code Quality Standards

Every code change **must** ensure:

1. **Zero TypeScript Errors**
   - Run `npx tsc --noEmit` before considering any change complete
   - All types must be explicit and properly defined
   - No use of `any` type unless absolutely necessary and documented

2. **Zero ESLint Errors**
   - Run `npm run lint` and ensure zero errors
   - All warnings should also be addressed
   - Fast refresh errors must be fixed by separating non-component exports

3. **Fast Refresh Compliance**
   - Component files should only export React components
   - Non-component exports (constants, functions, types) must be in separate files
   - Example: `buttonVariants` goes in `button-variants.ts`, not `button.tsx`

4. **File Organization**
   - Each component should be in its own file
   - Related utilities should be grouped in dedicated files
   - Use barrel exports (index.ts) for clean import paths

## Pre-Commit Checklist

Before finalizing any change:

```bash
# 1. Check TypeScript
npx tsc --noEmit

# 2. Check ESLint
npm run lint

# 3. Verify dev server runs without errors
npm run dev
```

## Component Structure Pattern

```
components/
├── ui/
│   ├── button.tsx           # Only exports Button component
│   ├── button-variants.ts   # Exports buttonVariants (non-component)
│   ├── calendar/
│   │   ├── index.ts         # Barrel exports
│   │   ├── types.ts         # Type definitions
│   │   ├── styles.ts        # Style utilities
│   │   ├── presets.ts       # Non-component exports
│   │   ├── enhanced-calendar.tsx
│   │   ├── date-picker.tsx
│   │   └── ...
```

## Error Resolution Priority

1. TypeScript errors (blocking)
2. ESLint errors (blocking)
3. ESLint warnings (should fix)
4. Console warnings (should address)
