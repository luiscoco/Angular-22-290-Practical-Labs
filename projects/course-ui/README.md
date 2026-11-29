# Course UI: supported Angular library API

This library is shared by the learning studio and the separate administration application. Its supported entry point exports only `CourseUiBadge` and `CourseUiCounter`.

```typescript
import { CourseUiBadge, CourseUiCounter } from 'course-ui';
```

The badge exposes a typed `label` Signal input. The counter exposes a `value` model, so a consumer can bind a writable Signal in both directions:

```html
<course-ui-badge label="Administration" /> <course-ui-counter [(value)]="count" />
```

From the workspace root, run `npm run build:library` to generate Angular Package Format output in `dist/course-ui`. The package declares Angular peer dependencies and uses partial compilation; consumers provide their compatible Angular runtime. Avoid deep imports into private source files.

Run `npm run test:library` for the public counter contract. Run `npm run library:rehearsal` to build, pack, install the tarball and build the separate admin consumer with source aliases disabled. This verifies the distributable package rather than relying only on workspace source sharing. The tarball is saved under `artifacts/`.

The normal development workspace maps `course-ui` to its public source entry point for convenient live editing. The packed consumer configuration explicitly clears that mapping so resolution must use the installed package. Review `package.json`, generated package exports and the rehearsal script before planning a compatible release.
