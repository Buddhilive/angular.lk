import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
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
} from './commit';

describe('LkCommit', () => {
  it('renders commit short hash, message, metadata, and file changes', async () => {
    @Component({
      imports: [
        LkCommit,
        LkCommitHeader,
        LkCommitHash,
        LkCommitMessage,
        LkCommitMetadata,
        LkCommitAuthor,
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
        <lk-commit hash="abcdef1234567890" [open]="true">
          <lk-commit-header>
            <lk-commit-hash />
            <div class="min-w-0 flex-1">
              <lk-commit-message>feat: add AI elements</lk-commit-message>
              <lk-commit-metadata>
                <lk-commit-author>Ada</lk-commit-author>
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
                <lk-commit-file-path>src/shimmer.ts</lk-commit-file-path>
                <lk-commit-file-changes [additions]="26" [deletions]="0" />
              </lk-commit-file>
            </lk-commit-files>
          </lk-commit-content>
        </lk-commit>
      `,
    })
    class Host {}

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('abcdef1');
    expect(root.textContent).toContain('feat: add AI elements');
    expect(root.textContent).toContain('+26');
  });
});
