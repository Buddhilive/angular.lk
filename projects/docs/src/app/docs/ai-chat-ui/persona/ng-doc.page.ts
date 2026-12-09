import { NgDocPage } from '@ng-doc/core';
import AiChatUiCategory from '../ng-doc.category';
import { PersonaDemoComponent } from './persona-demo.component';

const PersonaPage: NgDocPage = {
  title: 'Persona',
  mdFile: './index.md',
  category: AiChatUiCategory,
  order: 26,
  demos: { PersonaDemoComponent },
};

export default PersonaPage;
