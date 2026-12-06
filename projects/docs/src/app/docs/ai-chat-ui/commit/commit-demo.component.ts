import { Component } from '@angular/core';
import {
  LkCommit,
  LkCommitActions,
  LkCommitAuthor,
  LkCommitContent,
  LkCommitCopyButton,
  LkCommitFile,
  LkCommitFileChanges,
  LkCommitFilePath,
  LkCommitFiles,
  LkCommitFileStatus,
  LkCommitHash,
  LkCommitHeader,
  LkCommitMessage,
  LkCommitMetadata,
  LkCommitTimestamp,
} from 'lk';

@Component({
  selector: 'app-commit-demo',
  imports: [
    LkCommit,
    LkCommitHeader,
    LkCommitHash,
    LkCommitMessage,
    LkCommitMetadata,
    LkCommitAuthor,
    LkCommitTimestamp,
    LkCommitActions,
    LkCommitCopyButton,
    LkCommitContent,
    LkCommitFiles,
    LkCommitFile,
    LkCommitFileStatus,
    LkCommitFilePath,
    LkCommitFileChanges,
  ],
  template: `
    <div class="w-full max-w-xl">
      <lk-commit hash="9f84b21c6a0d47e12" [open]="true">
        <lk-commit-header>
          <lk-commit-hash />
          <div class="min-w-0 flex-1">
            <lk-commit-message>feat(ai): implement complete Shadcn AI Elements suite</lk-commit-message>
            <lk-commit-metadata>
              <lk-commit-author>Ada Lovelace</lk-commit-author>
              <lk-commit-timestamp>2 hours ago</lk-commit-timestamp>
            </lk-commit-metadata>
          </div>
          <lk-commit-actions>
            <button lkCommitCopyButton></button>
          </lk-commit-actions>
        </lk-commit-header>
        <lk-commit-content>
          <lk-commit-files>
            <lk-commit-file>
              <lk-commit-file-status status="added" />
              <lk-commit-file-path>projects/lk/src/lib/components/shimmer/shimmer.ts</lk-commit-file-path>
              <lk-commit-file-changes [additions]="48" [deletions]="0" />
            </lk-commit-file>
            <lk-commit-file>
              <lk-commit-file-status status="modified" />
              <lk-commit-file-path>projects/lk/src/public-api.ts</lk-commit-file-path>
              <lk-commit-file-changes [additions]="44" [deletions]="2" />
            </lk-commit-file>
          </lk-commit-files>
        </lk-commit-content>
      </lk-commit>
    </div>
  `,
})
export class CommitDemoComponent {}
