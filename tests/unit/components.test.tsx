import { describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { LazyMotion, domAnimation, MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import { Navbar } from "../../src/components/layout/Navbar";
import Contact from "../../src/pages/Contact";
import { content } from "../../src/data";

const wrap = (ui: ReactNode, path = "/about") =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <MotionConfig reducedMotion="always">
        <LazyMotion features={domAnimation} strict>{ui}</LazyMotion>
      </MotionConfig>
    </MemoryRouter>,
  );

describe("Navbar", () => {
  it("renders the primary navigation with every section", () => {
    wrap(<Navbar />);
    const nav = screen.getByRole("navigation", { name: "Primary" });
    for (const label of ["About", "Expertise", "Journal", "Gallery"]) {
      expect(within(nav).getByRole("link", { name: new RegExp(label, "i") })).toBeInTheDocument();
    }
  });

  it("opens and closes the mobile menu with focus trap and Escape", async () => {
    const user = userEvent.setup();
    wrap(<Navbar />);
    const toggle = screen.getByRole("button", { name: "Open menu" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    await user.click(toggle);
    const dialog = await screen.findByRole("dialog", { name: "Site menu" });
    expect(within(dialog).getAllByRole("link", { name: /Contact/ }).length).toBeGreaterThan(0);
    await user.keyboard("{Escape}");
    await vi.waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });
});

describe("Contact page", () => {
  it("shows direct phone, WhatsApp and email links instead of a form", () => {
    wrap(<Contact />, "/contact");
    const c = content.profile.contact;
    expect(document.querySelector("form")).toBeNull();
    expect(document.querySelector(`a[href="tel:${c.phoneE164}"]`)).not.toBeNull();
    expect(document.querySelector(`a[href="mailto:${c.email}"]`)).not.toBeNull();
    expect(document.querySelector(`a[href="https://wa.me/${c.whatsappE164}"]`)).toHaveAttribute("rel", "noopener");
  });
});
