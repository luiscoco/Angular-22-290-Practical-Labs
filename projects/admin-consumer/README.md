# Separate library consumer application

Run `npm run admin` from the workspace root and open http://localhost:4201. This is a separate Angular application that imports the public `course-ui` entry point. Its counter model remains owned by the admin component.

```typescript
readonly count = signal(0);
```

```html
<course-ui-counter [(value)]="count" />
<p>Admin-owned value: {{count()}}</p>
```

For development, the shared workspace resolves the library's public source entry point. Run `npm run library:rehearsal` for the distribution exercise: it installs an actual tarball, clears source path aliases with `tsconfig.packed.json`, and builds this consumer using the packaged library. The resulting production files are in `dist/admin-consumer/browser`.

The prompt 9 and 261–265 READMEs explain multi-project structure, public APIs, peer dependencies, Angular Package Format, packaging and compatibility tests.
