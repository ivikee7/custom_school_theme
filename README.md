# Custom School Theme (Drupal 11)

This directory contains a complete custom Drupal 11 theme scaffold named `custom_school_theme`.

## Included files

- `custom_school_theme.info.yml`: Theme definition and regions.
- `custom_school_theme.libraries.yml`: CSS/JS library declarations.
- `custom_school_theme.breakpoints.yml`: Responsive breakpoints.
- `custom_school_theme.theme`: Preprocess hooks and theme settings form.
- `config/install/custom_school_theme.settings.yml`: Default theme settings.
- `config/schema/custom_school_theme.schema.yml`: Settings schema.
- `templates/*.twig`: Page, html, menu, block, node, and views templates.
- `css/` and `js/`: Full frontend styling and Drupal behaviors.

## Install in Drupal 11

1. Copy this folder to your Drupal project at:
   - `web/themes/custom/custom_school_theme`
2. Clear Drupal cache:
   - `drush cr`
3. Enable theme:
   - `drush theme:enable custom_school_theme`
4. Set as default theme:
   - `drush config:set system.theme default custom_school_theme -y`
5. Clear cache again:
   - `drush cr`

## Configure theme settings

In Drupal admin:

- Go to `Appearance`.
- Click `Settings` for `Custom School Theme`.
- Configure:
  - Show top bar region
  - Show breadcrumbs
  - School tagline
  - Footer note

## Regions

- Top Bar
- Header
- Primary Menu
- Highlighted
- Breadcrumb
- Content
- Sidebar First
- Sidebar Second
- Footer First
- Footer Second
- Footer Third
- Footer Bottom

## Notes

- This theme is standalone (no base theme required).
- You can add additional template suggestions (for example, `page--front.html.twig`) as needed.
- If Twig template changes do not appear, run `drush cr`.
