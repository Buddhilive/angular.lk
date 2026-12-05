import { Component } from '@angular/core';
import {
  LkButton,
  LkCard,
  LkCardContent,
  LkCardDescription,
  LkCardFooter,
  LkCardHeader,
  LkCardTitle,
  LkInput,
  LkLabel,
  LkSelect,
  LkSelectContent,
  LkSelectItem,
  LkSelectTrigger,
  LkSelectValue,
} from 'lk';

@Component({
  selector: 'app-card-with-form',
  imports: [
    LkButton,
    LkCard,
    LkCardContent,
    LkCardDescription,
    LkCardFooter,
    LkCardHeader,
    LkCardTitle,
    LkInput,
    LkLabel,
    LkSelect,
    LkSelectContent,
    LkSelectItem,
    LkSelectTrigger,
    LkSelectValue,
  ],
  template: `
    <lk-card class="w-[350px]">
      <lk-card-header>
        <lk-card-title>Create project</lk-card-title>
        <lk-card-description>Deploy your new project in one-click.</lk-card-description>
      </lk-card-header>
      <lk-card-content>
        <form>
          <div class="grid w-full items-center gap-6">
            <div class="flex flex-col gap-3">
              <label lkLabel for="card-project-name">Name</label>
              <input lkInput id="card-project-name" placeholder="Name of your project" />
            </div>
            <div class="flex flex-col gap-3">
              <label lkLabel for="card-framework">Framework</label>
              <lk-select>
                <button lkSelectTrigger id="card-framework" class="w-full" aria-label="Framework">
                  <lk-select-value placeholder="Select" />
                </button>
                <lk-select-content>
                  <lk-select-item value="next">Next.js</lk-select-item>
                  <lk-select-item value="sveltekit">SvelteKit</lk-select-item>
                  <lk-select-item value="astro">Astro</lk-select-item>
                  <lk-select-item value="nuxt">Nuxt.js</lk-select-item>
                </lk-select-content>
              </lk-select>
            </div>
          </div>
        </form>
      </lk-card-content>
      <lk-card-footer class="flex justify-between">
        <button lkButton variant="outline" type="button">Cancel</button>
        <button lkButton type="button">Deploy</button>
      </lk-card-footer>
    </lk-card>
  `,
})
export class CardWithFormComponent {}
