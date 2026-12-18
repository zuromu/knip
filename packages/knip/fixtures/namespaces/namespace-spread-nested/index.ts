import * as header from './header.ts';
import * as footer from './footer.ts';
import * as sidebar from './sidebar.ts';
import * as toolbar from './toolbar.ts';

const files = [
  { fileName: 'src/Header.tsx', ...header },
  { fileName: 'src/Footer.tsx', ...footer },
];

const themes = ['light'].map(theme => ({ theme, ...sidebar }));

const layout = () => ({ ...toolbar });

console.log(files, themes, layout());
