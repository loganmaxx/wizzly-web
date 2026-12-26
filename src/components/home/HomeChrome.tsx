"use client";

import React, { useState } from "react";
import { WIZZLY_META } from "@/data/wizzlyData";
import { SmartLink } from "@/components/home/HomeParts";
import type { HomeCopy } from "@/components/home/homeCopy";
import { getLanguageMeta, isValidLang, SUPPORTED_LANGUAGES, type Lang } from "@/lib/i18n";

function Brand() {
  return (
    <a className="brand" href="#top">
      <img src="/images/wizzly-icon-224.webp" alt="" width={30} height={30} />
      Wizzly
    </a>
  );
}

/** The menu, shaped like the Notch. */
export function HomeHeader({
  copy,
  lang,
  onSelectLang,
}: {
  copy: HomeCopy;
  lang: Lang;
  onSelectLang: (lang: Lang) => void;
}) {
  const [open, setOpen] = useState(false);
  const { nav } = copy;
  const links = [
    ["#preview", nav.preview],
    ["#features", nav.features],
    ["#pro", "Pro"],
    ["#whats-new", nav.releases],
    ["/tutorial/", nav.guide],
    ["/bug-report/", nav.bug],
    ["#donate", nav.support],
  ];

  return (
    <header
      className={open ? "notch open" : "notch"}
      onKeyDown={(event) => event.key === "Escape" && setOpen(false)}
    >
      <Brand />
      <nav id="home-menu" aria-label={nav.label}>
        {links.map(([href, label]) => (
          <SmartLink key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </SmartLink>
        ))}
      </nav>
      <button
        type="button"
        className="more"
        aria-expanded={open}
        aria-controls="home-menu"
        onClick={() => setOpen((value) => !value)}
      >
        {nav.menu}
      </button>
      <label className="lang">
        <span aria-hidden="true">{getLanguageMeta(lang).shortLabel}</span>
        <select
          aria-label={nav.language}
          value={lang}
          onChange={(event) => {
            if (isValidLang(event.target.value)) onSelectLang(event.target.value);
          }}
        >
          {SUPPORTED_LANGUAGES.map((item) => (
            <option key={item.code} value={item.code}>
              {item.nativeName}
            </option>
          ))}
        </select>
      </label>
      <a className="btn" href="#download" onClick={() => setOpen(false)}>
        {nav.download}
      </a>
    </header>
  );
}

export function HomeFooter({ copy }: { copy: HomeCopy }) {
  const { nav, footer } = copy;
  const columns = [
    {
      title: footer.product,
      links: [
        ["#preview", nav.preview],
        ["#features", nav.features],
        ["/pro/", "Wizzly Pro"],
        ["#whats-new", nav.releases],
        ["#download", nav.download],
      ],
    },
    {
      title: footer.help,
      links: [
        ["/tutorial/", nav.guide],
        ["/bug-report/", nav.bug],
        ["/survey/", footer.survey],
        ["#donate", footer.supportWizzly],
      ],
    },
    {
      title: footer.info,
      links: [
        ["/about/", footer.aboutLink],
        ["/privacy/", footer.privacy],
        ["/terms/", footer.terms],
        ["/contact/", footer.contact],
        [WIZZLY_META.githubUrl, "GitHub"],
      ],
    },
  ];

  return (
    <footer>
      <div className="in kaki">
        <div>
          <Brand />
          <p>{footer.about}</p>
        </div>
        {columns.map((column) => (
          <div key={column.title}>
            <b>{column.title}</b>
            {column.links.map(([href, label]) => (
              <SmartLink key={href} href={href}>
                {label}
              </SmartLink>
            ))}
          </div>
        ))}
      </div>
    </footer>
  );
}
