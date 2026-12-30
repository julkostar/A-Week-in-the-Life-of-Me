# A week in my life

Julian Raic's personal site: scroll through a week, and the clock and sky follow.

## Run it

```
npm install
npm run dev
```

## Add an activity

1. Add an entry to `src/week/week.ts` (`id`, `day`, `time`, `title`, `stat`).
2. Optional: build its `demo` (interactive) and `illustration` components in `src/activities/` and plug them into the entry.

The page sorts activities by day and time. A day can hold several activities.

**Rule:** every interaction must reveal something.

## Layout

- `src/week/` holds the data (`week.ts`), types, and time logic
- `src/components/` holds the shared layout: Sky, Clock, ActivitySection, GlanceCard
- `src/activities/` holds one folder per activity's demo and illustration
