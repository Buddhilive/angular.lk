import { Component } from '@angular/core';
import {
  LkPackageInfo,
  LkPackageInfoDependencies,
  LkPackageInfoDependency,
} from 'lk';

@Component({
  selector: 'app-package-info-demo',
  imports: [LkPackageInfo, LkPackageInfoDependencies, LkPackageInfoDependency],
  template: `
    <div class="flex w-full max-w-xl flex-col gap-3">
      <lk-package-info
        name="shiki"
        currentVersion="3.2.0"
        newVersion="4.6.0"
        changeType="major"
        description="Fine-grained dual-theme syntax highlighter with JS regex engine support."
      >
        <lk-package-info-dependencies>
          <lk-package-info-dependency name="@shikijs/core" version="^4.6.0" />
          <lk-package-info-dependency name="marked" version="^18.4.0" />
        </lk-package-info-dependencies>
      </lk-package-info>
    </div>
  `,
})
export class PackageInfoDemoComponent {}
