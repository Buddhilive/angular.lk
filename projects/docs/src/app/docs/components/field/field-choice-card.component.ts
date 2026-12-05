import { Component, signal } from '@angular/core';
import {
  LkField,
  LkFieldContent,
  LkFieldDescription,
  LkFieldGroup,
  LkFieldLabel,
  LkFieldLegend,
  LkFieldSet,
  LkFieldTitle,
  LkRadioGroup,
  LkRadioGroupItem,
} from 'lk';

@Component({
  selector: 'app-field-choice-card',
  imports: [
    LkField,
    LkFieldContent,
    LkFieldDescription,
    LkFieldGroup,
    LkFieldLabel,
    LkFieldLegend,
    LkFieldSet,
    LkFieldTitle,
    LkRadioGroup,
    LkRadioGroupItem,
  ],
  template: `
    <div class="w-full max-w-md">
      <lk-field-group>
        <fieldset lkFieldSet>
          <legend lkFieldLegend variant="label">Compute Environment</legend>
          <p lkFieldDescription>Select the compute environment for your cluster.</p>
          <lk-radio-group [(value)]="environment" aria-label="Compute Environment">
            <label lkFieldLabel for="kubernetes-r2h">
              <lk-field orientation="horizontal">
                <lk-field-content>
                  <lk-field-title>Kubernetes</lk-field-title>
                  <p lkFieldDescription>Run GPU workloads on a K8s configured cluster.</p>
                </lk-field-content>
                <lk-radio-group-item value="kubernetes" id="kubernetes-r2h" />
              </lk-field>
            </label>
            <label lkFieldLabel for="vm-z4k">
              <lk-field orientation="horizontal">
                <lk-field-content>
                  <lk-field-title>Virtual Machine</lk-field-title>
                  <p lkFieldDescription>Access a VM configured cluster to run GPU workloads.</p>
                </lk-field-content>
                <lk-radio-group-item value="vm" id="vm-z4k" />
              </lk-field>
            </label>
          </lk-radio-group>
        </fieldset>
      </lk-field-group>
    </div>
  `,
})
export class FieldChoiceCardComponent {
  readonly environment = signal<string | null>('kubernetes');
}
