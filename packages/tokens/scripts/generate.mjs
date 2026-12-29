import {mkdir,writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {resolveTheme,emitThemeCSS,managedEditors,stableStringify,tokenDocument,densityNames,createThemePair,emitThemePairCSS,customizationContracts,createPropertyRegistrationPlan,emitPropertyRegistrations} from '../dist/index.js';
const directory = fileURLToPath(new URL('../dist/',import.meta.url));
await mkdir(`${directory}/themes`,{recursive:true});
const theme = resolveTheme();
const defaults = Object.fromEntries(Object.values(theme.tokens).filter(t => !t.id.startsWith('component.')).map(t => [t.cssName.slice(5),t.cssValue]));
await writeFile(`${directory}/defaults.js`,`/** Generated static data. No resolver or DOM dependency. */\nconst values = ${JSON.stringify(defaults)};\nexport const defaultCSSValues = /*#__PURE__*/ (() => Object.freeze(Object.fromEntries(Object.entries(values).map(([k,v]) => ['--en-' + k, v]))))();\nexport function defaultCSSValue(name) { const key = typeof name === 'string' && name.startsWith('--en-') ? name.slice(5) : ''; if (!key || !Object.hasOwn(values,key)) throw new RangeError('Unknown token ' + name); return values[key]; }\n`);
await writeFile(`${directory}/defaults.d.ts`,'export declare const defaultCSSValues: Readonly<Record<string,string>>;\nexport declare function defaultCSSValue(name:string):string;\n');
const defaultPair = createThemePair({name:'default',light:theme,dark:resolveTheme({mode:'dark'})});
const registrations = emitPropertyRegistrations(theme);
await writeFile(`${directory}/properties.css`,registrations);
await writeFile(`${directory}/default.css`,registrations+emitThemePairCSS(defaultPair,{scope:'root'}));
await writeFile(`${directory}/customization.json`,JSON.stringify({schemaVersion:1,contracts:customizationContracts(theme),registration:createPropertyRegistrationPlan(theme)},null,2)+'\n');
const portable = result => tokenDocument(Object.fromEntries(Object.values(result.tokens).map(t => [t.id,{$type:t.type,$value:t.value,$description:t.description}])));
await writeFile(`${directory}/tokens.json`,JSON.stringify(portable(theme),null,2)+'\n');
await writeFile(`${directory}/source.tokens.json`,JSON.stringify(theme.source,null,2)+'\n');
await writeFile(`${directory}/manifest.json`,JSON.stringify({schemaVersion:1,dtcgSubset:'2025.10 nested groups, whole-token aliases; sRGB color subset',version:theme.compilerVersion,tokens:theme.tokens,editors:managedEditors(theme),customization:customizationContracts(theme)},null,2)+'\n');
for (const mode of ['light','dark']) for (const density of densityNames) {
  const result = resolveTheme({mode,density});
  await writeFile(`${directory}/themes/${result.name}.css`,emitThemeCSS(result,{colorScheme:true}));
  await writeFile(`${directory}/themes/${result.name}.tokens.json`,stableStringify(portable(result)));
}
