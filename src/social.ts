import type { StarlightIcon } from "@astrojs/starlight/types";

/**
 * Social links, shown in the footer band (src/components/PageFrame.astro).
 * Single place to edit them. They are no longer passed to Starlight's `social`
 * option, which would also show them in the header and in the mobile menu.
 */
export const socialLinks: { icon: StarlightIcon; label: string; href: string }[] = [
  { icon: "github", label: "GitHub", href: "https://github.com/CCSDForge/episciences" },
  {
    icon: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/ccsd-science-ouverte",
  },
  {
    icon: "mastodon",
    label: "Mastodon",
    href: "https://social.numerique.gouv.fr/@episciences",
  },
  {
    icon: "blueSky",
    label: "Bluesky",
    href: "https://bsky.app/profile/episciences.bsky.social",
  },
];
