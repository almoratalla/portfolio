# Collapsible Sections Feature

This documentation explains the new Collapsible Sections feature added to the blog.

## Overview

Collapsible Sections allow you to organize your blog content into expandable/collapsible sections, making longer posts more readable and navigable. Each section can be individually expanded or collapsed by the reader.

## Features

1. **Customizable Collapsed State**: Choose whether sections start expanded or collapsed
2. **Display Options**: 
   - **Title Only**: Shows just the section title with a clear bottom border and prominent expand indicator
   - **Title + Preview**: Shows the section title plus preview text with a "See more" button
3. **Rich Content**: Each section supports rich text content including headings, lists, and formatting
4. **Style Options**: Choose from multiple visual styles (Default, Minimal, Bordered, Shadowed)

## How to Use

### Adding a Collapsible Section to a Post

1. In the Payload CMS admin panel, edit any post
2. Click the "+" button in the rich text editor
3. Select "Collapsible Section" from the block options
4. Fill in the following fields:
   - **Section Title**: The heading shown for this section
   - **Initial State**: Choose "Collapsed" or "Expanded"
   - **Display Mode When Collapsed**: Choose "Title Only" or "Title + Preview Text"
   - **Preview Text** (if applicable): Brief text shown when collapsed with "See more" button
   - **Content**: The rich text content shown when the section is expanded
   - **Style**: Visual appearance of the section

### Implementation Details

The Collapsible Section is implemented as a custom block with the following components:

1. `src/blocks/CollapsibleSection/config.ts` - Block configuration for Payload CMS
2. `src/blocks/CollapsibleSection/Component.tsx` - Frontend React component
3. `src/blocks/CollapsibleSection/index.ts` - Export file

The block is integrated into the rich text editor in the Posts collection and is fully compatible with the existing content serializer.

## Technical Notes

- Uses React's useState hook to manage expanded/collapsed state
- Fully responsive design
- Dark mode compatible
- No external dependencies other than Lucide React for icons

## Future Enhancements

Potential future improvements could include:

1. Remember expanded/collapsed state between user sessions
2. Add animation for smoother expanding/collapsing
3. Add nested collapsible sections support
4. Add option for accordion-style behavior where only one section can be open at a time
