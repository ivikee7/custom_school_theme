(function (Drupal, once, drupalSettings) {
  Drupal.behaviors.customSchoolTheme = {
    attach(context) {
      const settings = (drupalSettings && drupalSettings.customSchoolTheme) || {};

      once('customSchoolThemeScrollState', 'body', context).forEach(() => {
        const root = document.documentElement;

        if (settings.cssVariables && typeof settings.cssVariables === 'object') {
          Object.entries(settings.cssVariables).forEach(([name, value]) => {
            if (typeof name === 'string' && typeof value === 'string') {
              root.style.setProperty(name, value);
            }
          });
        }

        const toggleScrolledClass = () => {
          if (window.scrollY > 12) {
            root.classList.add('is-scrolled');
          }
          else {
            root.classList.remove('is-scrolled');
          }
        };

        toggleScrolledClass();
        window.addEventListener('scroll', toggleScrolledClass, { passive: true });
      });

      if (settings.externalLinksNewTab !== false) {
        once('customSchoolThemeExternalLinks', '.site-main a[href^="http"]', context).forEach((link) => {
          if (link.hostname !== window.location.hostname) {
            link.setAttribute('rel', 'noopener noreferrer');
            link.setAttribute('target', '_blank');
          }
        });
      }
    },
  };
})(Drupal, once, drupalSettings);
