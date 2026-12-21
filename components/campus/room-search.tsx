"use client";

import { Search, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRef } from "react";
import { Chip } from "@/components/ui/chip";

type RoomSearchProps = {
  query: string;
  suggestions: string[];
  onChange: (query: string) => void;
};

export function RoomSearch({ query, suggestions, onChange }: RoomSearchProps) {
  const t = useTranslations("Campus");
  const input = useRef<HTMLInputElement>(null);

  const clear = () => {
    onChange("");
    input.current?.focus();
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="relative flex items-center">
        <Search
          size={17}
          strokeWidth={1.75}
          aria-hidden="true"
          className="pointer-events-none absolute left-4 text-foreground-muted"
        />
        <input
          ref={input}
          type="search"
          aria-label={t("search")}
          value={query}
          placeholder={t("searchHint")}
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          enterKeyHint="search"
          onChange={(event) => onChange(event.target.value)}
          className="h-12 w-full min-w-0 rounded-full border border-border-strong bg-muted pr-12 pl-11 text-base placeholder:text-foreground-muted focus-visible:-outline-offset-2 [&::-webkit-search-cancel-button]:appearance-none"
        />
        {query && (
          <button
            type="button"
            aria-label={t("clearSearch")}
            onClick={clear}
            className="absolute right-0.5 flex size-11 items-center justify-center rounded-full text-foreground-secondary transition-colors duration-120 ease-out hover:text-foreground motion-reduce:transition-none"
          >
            <X size={17} strokeWidth={1.75} aria-hidden="true" />
          </button>
        )}
      </div>

      {suggestions.length > 0 && (
        <div
          role="group"
          aria-label={t("suggestions")}
          className="flex flex-wrap gap-2"
        >
          {suggestions.map((name) => (
            <Chip
              key={name}
              selected={false}
              className="min-w-0 px-3.5"
              onClick={() => onChange(name)}
            >
              {name}
            </Chip>
          ))}
        </div>
      )}
    </div>
  );
}
