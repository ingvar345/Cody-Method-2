## Problem

My previous fix capped the image height with `2xl:bg-[length:auto_115vh]`, which broke `bg-cover` on ultra-wide screens — that's why the black void appears on the right of Cody. The image stops scaling with width, so the right side of the section has no background.

## Fix

In `src/components/HeroSection.tsx`, restore proper `bg-cover` behavior (image always fills the entire section, no black gaps) and only use background-position to control where Cody sits:

- Remove the `2xl:bg-[length:auto_115vh]` size override entirely.
- Keep `bg-cover` so the image always covers the full hero on every viewport.
- Use position to keep Cody centered/lower so his head doesn't collide with the navbar:
  - mobile: `bg-[position:55%_center]`
  - md+: `bg-[position:75%_30%]` (shifts focus right toward Cody and slightly down so head clears the nav)
  - xl+: `bg-[position:70%_35%]` for ultra-wide

Keep the top gradient overlay for navbar legibility.