# Sanity Schema Types Guide

This guide explains how to add new document types to your Sanity Studio.

## Quick Start

To add a new document type to Sanity, follow these 3 steps:

1. **Create the schema file** in `sanity/schemaTypes/`
2. **Register it** in `sanity/schemaTypes/index.ts`
3. **Run the dev server** - the structure file will be auto-generated!

## Step-by-Step Instructions

### 1. Create a New Schema File

Create a new file in `sanity/schemaTypes/` with your schema definition:

**Example: `sanity/schemaTypes/product.ts`**

```typescript
import {defineField, defineType} from 'sanity'

export const product = defineType({
  name: 'product',
  title: 'Product',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {
        source: 'title',
      },
    }),
    defineField({
      name: 'description',
      type: 'text',
    }),
    defineField({
      name: 'price',
      type: 'number',
    }),
  ],
  preview: {
    select: {
      title: 'title',
    },
  },
})
```

### 2. Register the Schema

Add your schema to `sanity/schemaTypes/index.ts`:

```typescript
import { type SchemaTypeDefinition } from 'sanity'
import { author } from './author'
import { startup } from './startup'
import { playlist } from './playlist'
import { product } from './product'  // 👈 Add import

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [author, startup, playlist, product],  // 👈 Add to array
}
```

### 3. That's It! 🎉

When you run `npm run dev` or `npm run build`, the structure file will be automatically generated, and your new document type will appear in the Sanity Studio sidebar.

## How It Works

### Automatic Structure Generation

The project includes an automated script (`sanity/scripts/generate-structure.mjs`) that:

- ✅ Reads all registered schemas from `schemaTypes/index.ts`
- ✅ Filters for document types (ignores non-document types)
- ✅ Generates `sanity/structure.ts` with all document types
- ✅ Automatically pluralizes titles (e.g., "Product" → "Products")

### When Structure is Generated

The structure file is automatically regenerated when you run:

- `npm run dev` (via `predev` hook)
- `npm run build` (via `prebuild` hook)
- `npm run typegen` (includes structure generation)
- `npm run generate:structure` (manual generation)

## Schema Examples

### Basic Document Type

```typescript
export const myType = defineType({
  name: 'myType',
  title: 'My Type',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
    }),
  ],
})
```

### Document with References

```typescript
export const myType = defineType({
  name: 'myType',
  title: 'My Type',
  type: 'document',
  fields: [
    defineField({
      name: 'author',
      type: 'reference',
      to: [{ type: 'author' }],
    }),
    defineField({
      name: 'tags',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'tag' }] }],
    }),
  ],
})
```

### Document with Custom Icon

```typescript
import { ShoppingBagIcon } from 'lucide-react'

export const product = defineType({
  name: 'product',
  title: 'Product',
  type: 'document',
  icon: ShoppingBagIcon,  // 👈 Add icon
  fields: [
    // ... fields
  ],
})
```

## Field Types Reference

Common field types you can use:

- `string` - Text input
- `text` - Multi-line text area
- `number` - Number input
- `boolean` - Checkbox
- `url` - URL input
- `email` - Email input
- `date` - Date picker
- `datetime` - Date and time picker
- `image` - Image upload
- `file` - File upload
- `slug` - URL-friendly slug
- `reference` - Reference to another document
- `array` - Array of fields
- `object` - Nested object
- `markdown` - Markdown editor (requires `sanity-plugin-markdown`)

## Validation

Add validation rules to your fields:

```typescript
defineField({
  name: 'title',
  type: 'string',
  validation: (Rule) => 
    Rule.required()
      .min(3)
      .max(100)
      .error('Title must be between 3 and 100 characters'),
})
```

## Preview Configuration

Customize how documents appear in the Studio list:

```typescript
preview: {
  select: {
    title: 'title',
    subtitle: 'author.name',
    media: 'image',
  },
  prepare({ title, subtitle, media }) {
    return {
      title,
      subtitle: `By ${subtitle}`,
      media,
    }
  },
}
```

## Troubleshooting

### Schema doesn't appear in Studio

1. ✅ Make sure the schema file is in `sanity/schemaTypes/`
2. ✅ Check that it's imported in `sanity/schemaTypes/index.ts`
3. ✅ Verify it's added to the `types` array
4. ✅ Ensure `type: 'document'` is set (not `'object'` or other types)
5. ✅ Run `npm run generate:structure` manually to regenerate

### Structure file not updating

- The structure file is auto-generated - **don't edit it manually**
- Run `npm run generate:structure` to regenerate it
- Check the console output for any errors

### TypeScript types not updating

- Run `npm run typegen` to regenerate TypeScript types
- This happens automatically on `npm run dev` and `npm run build`

## Best Practices

1. **One schema per file** - Keep each schema type in its own file
2. **Use `defineField`** - Always wrap fields with `defineField` for better type safety
3. **Add validation** - Validate required fields and data formats
4. **Set previews** - Configure previews for better Studio UX
5. **Use references** - Link related documents instead of duplicating data
6. **Name consistently** - Use lowercase, singular names for schema `name` (e.g., `'product'`)

## File Structure

```
sanity/
├── schemaTypes/
│   ├── index.ts          # Register all schemas here
│   ├── author.ts         # Example schema
│   ├── startup.ts        # Example schema
│   └── playlist.ts       # Example schema
├── structure.ts          # Auto-generated (don't edit manually)
├── types.ts              # Auto-generated TypeScript types
└── scripts/
    └── generate-structure.mjs  # Auto-generation script
```

## Additional Resources

- [Sanity Schema Documentation](https://www.sanity.io/docs/schema-types)
- [Sanity Field Types](https://www.sanity.io/docs/schema-types)
- [Sanity Structure Builder](https://www.sanity.io/docs/structure-builder-introduction)
