import { Component, signal } from '@angular/core';
import {
  LkCheckbox,
  LkField,
  LkFieldContent,
  LkFieldDescription,
  LkFieldGroup,
  LkFieldLabel,
  LkFieldLegend,
  LkFieldSeparator,
  LkFieldSet,
} from 'lk';

@Component({
  selector: 'app-field-checkbox',
  imports: [
    LkCheckbox,
    LkField,
    LkFieldContent,
    LkFieldDescription,
    LkFieldGroup,
    LkFieldLabel,
    LkFieldLegend,
    LkFieldSeparator,
    LkFieldSet,
  ],
  template: `
    <div class="w-full max-w-md">
      <lk-field-group>
        <fieldset lkFieldSet>
          <legend lkFieldLegend variant="label">Show these items on the desktop</legend>
          <p lkFieldDescription>Select the items you want to show on the desktop.</p>
          <lk-field-group class="gap-3">
            <lk-field orientation="horizontal">
              <lk-checkbox id="finder-hard-disks" [(checked)]="hardDisks" />
              <label lkFieldLabel for="finder-hard-disks" class="font-normal">Hard disks</label>
            </lk-field>
            <lk-field orientation="horizontal">
              <lk-checkbox id="finder-external-disks" [(checked)]="externalDisks" />
              <label lkFieldLabel for="finder-external-disks" class="font-normal">External disks</label>
            </lk-field>
            <lk-field orientation="horizontal">
              <lk-checkbox id="finder-cds" [(checked)]="cds" />
              <label lkFieldLabel for="finder-cds" class="font-normal">CDs, DVDs, and iPods</label>
            </lk-field>
            <lk-field orientation="horizontal">
              <lk-checkbox id="finder-servers" [(checked)]="servers" />
              <label lkFieldLabel for="finder-servers" class="font-normal">Connected servers</label>
            </lk-field>
          </lk-field-group>
        </fieldset>
        <lk-field-separator />
        <lk-field orientation="horizontal">
          <lk-checkbox id="finder-sync-folders" [(checked)]="syncFolders" />
          <lk-field-content>
            <label lkFieldLabel for="finder-sync-folders">Sync Desktop &amp; Documents folders</label>
            <p lkFieldDescription>
              Your Desktop &amp; Documents folders are being synced with iCloud Drive. You can
              access them from other devices.
            </p>
          </lk-field-content>
        </lk-field>
      </lk-field-group>
    </div>
  `,
})
export class FieldCheckboxComponent {
  readonly hardDisks = signal(true);
  readonly externalDisks = signal(false);
  readonly cds = signal(false);
  readonly servers = signal(false);
  readonly syncFolders = signal(true);
}
