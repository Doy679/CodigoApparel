import Link from "next/link";
import { Banknote } from "lucide-react";
import { Container } from "@/components/ui/Section";
import SocialIcon from "@/components/ui/SocialIcon";
import FooterLinkGroup from "@/components/FooterLinkGroup";
import {
  FOOTER_LINK_GROUPS,
  SOCIAL_LINKS,
  getActiveSocialLinks,
  getVisibleFooterGroups
} from "@/data/site-links";

const GROUP_TITLE = "text-2xs font-black uppercase tracking-[0.3em] text-neutral-500";

export default function Footer() {
  const linkGroups = getVisibleFooterGroups(FOOTER_LINK_GROUPS);
  const socialLinks = getActiveSocialLinks(SOCIAL_LINKS);

  return (
    // Extra bottom padding on phones keeps the last row clear of the chat bubble.
    <footer className="border-t border-neutral-200 bg-white pt-16 pb-28 text-black md:pb-16">
      <Container>
        <div className="flex flex-col gap-10 md:flex-row md:gap-16">
          <div className="flex flex-col gap-6 md:w-2/5">
            <Link
              href="/"
              className="inline-flex min-h-11 items-center self-start font-display text-3xl font-black uppercase italic leading-none tracking-tighter"
            >
              Codigo
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-neutral-500">
              Street and Culture. Redefining style for the modern individual. Inspired by the
              streets, crafted for the world.
            </p>
          </div>

          {linkGroups.length > 0 && (
            <div className="flex flex-1 flex-col border-t border-neutral-200 md:flex-row md:gap-16 md:border-0">
              {linkGroups.map((group) => (
                <div key={group.title} className="md:flex-1">
                  <FooterLinkGroup title={group.title} links={group.links} />
                </div>
              ))}
            </div>
          )}

          {/*
            TODO(newsletter): the signup form is hidden until it is connected to a real mailing
            list. It had no submit handler, so it collected nothing. Restore it here once the
            backend exists.
          */}

          {socialLinks.length > 0 && (
            <div className="flex flex-col gap-3 md:flex-1">
              <p className={GROUP_TITLE}>Follow</p>
              <div className="flex items-center gap-3">
                {socialLinks.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Codigo on ${link.label}`}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-neutral-200 transition-colors hover:bg-black hover:text-white"
                  >
                    <SocialIcon id={link.id} />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-neutral-200 pt-8 md:mt-16 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-neutral-500">
            © 2026 Codigo Street and Culture. All rights reserved.
          </p>
          <p className="flex items-center gap-2 text-sm text-neutral-500">
            <Banknote size={18} aria-hidden="true" />
            Cash on Delivery
          </p>
        </div>
      </Container>
    </footer>
  );
}
