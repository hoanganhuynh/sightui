# Icon sources
1. The drawings are in `src/`, one file per topic. `geom.swift` cuts the bulk and bold shapes, so you need macOS with `swiftc`.
2. Look while you draw: `node scripts/icon-source/src/sheet.mjs people,signal sheet.png big 4 "smoke,fall"`.
3. Write the icon data and components: `node scripts/icon-source/src/export.mjs`.
4. Write the SVG files: `node scripts/build-icons.ts`, then test: `npx vitest run --project unit tests/unit/icons.test.ts`.
