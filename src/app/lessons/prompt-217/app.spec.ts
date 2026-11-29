import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { TestBed } from '@angular/core/testing';
import { MatCheckboxHarness } from '@angular/material/checkbox/testing';
import { expect, it } from 'vitest';
import { Example } from './app';
it('checks the Material control through its public harness', async () => {
  TestBed.configureTestingModule({ imports: [Example] });
  const fixture = TestBed.createComponent(Example);
  await fixture.whenStable();
  const loader = TestbedHarnessEnvironment.loader(fixture);
  const checkbox = await loader.getHarness(
    MatCheckboxHarness.with({ label: 'Accept course terms' }),
  );
  await checkbox.check();
  expect(await checkbox.isChecked()).toBe(true);
  expect(fixture.componentInstance.accepted()).toBe(true);
});
