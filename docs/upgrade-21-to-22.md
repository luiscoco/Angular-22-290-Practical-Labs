# Angular 21 to 22 upgrade exercise

The supplied application is the verified Angular 22 target. Use a separate clean Angular 21 checkout for the migration itself.

1. Commit and test the baseline. Read https://angular.dev/update-guide?v=21.0-22.0 and the installed package engine requirements.
2. Select a supported Node version, then run `npx ng update @angular/core@22 @angular/cli@22`.
3. Update Material/CDK and third-party peers deliberately; resolve TypeScript and builder compatibility before changing application behavior.
4. Review default change-detection, zoneless notification paths, deprecated APIs and schematic diffs. Do not silence strict template diagnostics.
5. Run production builds, unit and browser workflows, SSR/hydration and accessibility checks. Compare bundle budgets and deployment artifacts.

Run `npm run upgrade:inspect` here to generate a report from actual installed packages. The report is evidence of the target environment, not a claim that an arbitrary legacy application has already been migrated.
