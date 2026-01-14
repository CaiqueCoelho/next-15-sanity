#!/usr/bin/env node

/**
 * Auto-generates the structure.ts file based on registered document schemas
 * This ensures all document types appear in the Sanity Studio sidebar
 */

import { readFileSync, writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const rootDir = join(__dirname, '../..');

// Read the schema index file
const schemaIndexPath = join(rootDir, 'sanity/schemaTypes/index.ts');
const schemaIndexContent = readFileSync(schemaIndexPath, 'utf-8');

// Extract schema imports and types
const importMatches = schemaIndexContent.matchAll(/import\s+{\s*(\w+)\s*}\s+from\s+['"]\.\/(\w+)['"]/g);
const typesMatch = schemaIndexContent.match(/types:\s*\[([^\]]+)\]/);

if (!typesMatch) {
  console.error('Could not find types array in schema index');
  process.exit(1);
}

const typesArray = typesMatch[1];
const typeNames = typesArray.split(',').map(t => t.trim());

// Read each schema file to get the name and title
const schemas = [];
for (const typeName of typeNames) {
  const schemaFilePath = join(rootDir, `sanity/schemaTypes/${typeName}.ts`);
  
  try {
    const schemaContent = readFileSync(schemaFilePath, 'utf-8');
    
    // Extract name and title from defineType
    const nameMatch = schemaContent.match(/name:\s*['"]([^'"]+)['"]/);
    const titleMatch = schemaContent.match(/title:\s*['"]([^'"]+)['"]/);
    const typeMatch = schemaContent.match(/type:\s*['"]([^'"]+)['"]/);
    
    // Only include document types
    if (typeMatch && typeMatch[1] === 'document' && nameMatch) {
      const name = nameMatch[1];
      const title = titleMatch ? titleMatch[1] : name.charAt(0).toUpperCase() + name.slice(1);
      
      // Pluralize the title for the sidebar
      const pluralTitle = title.endsWith('s') ? title : `${title}s`;
      
      schemas.push({ name, title: pluralTitle });
    }
  } catch (error) {
    console.warn(`Could not read schema file for ${typeName}:`, error.message);
  }
}

// Generate the structure file content
const structureContent = `import type {StructureResolver} from 'sanity/structure'

// https://www.sanity.io/docs/structure-builder-cheat-sheet
// This file is auto-generated. Run 'npm run generate:structure' to regenerate.
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
${schemas.map(s => `      S.documentTypeListItem('${s.name}').title('${s.title}'),`).join('\n')}
    ])
`;

// Write the structure file
const structurePath = join(rootDir, 'sanity/structure.ts');
writeFileSync(structurePath, structureContent, 'utf-8');

console.log(`✅ Generated structure.ts with ${schemas.length} document types:`);
schemas.forEach(s => console.log(`   - ${s.name} (${s.title})`));