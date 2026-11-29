"use client";

import { ChevronDownIcon, SearchIcon } from "@primer/octicons-react";
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";

import { Button } from "@/components/ui/Button";
import {
  defaultRepositoryFilters,
  hasActiveRepositoryFilters,
  repositorySortOptions,
  repositoryTypeOptions,
  type RepositoryFilters,
  type RepositorySort,
  type RepositoryType,
} from "@/lib/repositories";

type FilterOption = {
  value: string;
  label: string;
};

type FilterSelectProps = {
  id: string;
  label: string;
  value: string;
  options: readonly FilterOption[];
  onChange: (value: string) => void;
};

const selectClasses =
  "h-9 w-full appearance-none rounded-md border border-border-default bg-bg-subtle pl-3 pr-8 text-sm text-fg-default transition-colors hover:border-fg-muted";

function FilterSelect({ id, label, value, options, onChange }: FilterSelectProps) {
  return (
    <div className="relative">
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={selectClasses}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDownIcon
        size={14}
        aria-hidden="true"
        className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-fg-muted"
      />
    </div>
  );
}

type RepoFiltersProps = {
  filters: RepositoryFilters;
  languages: string[];
  resultCount: number;
  totalCount: number;
  onFiltersChange: (filters: RepositoryFilters) => void;
};

export function RepoFilters({
  filters,
  languages,
  resultCount,
  totalCount,
  onFiltersChange,
}: RepoFiltersProps) {
  const [query, setQuery] = useState(filters.q);
  const filtersRef = useRef(filters);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    filtersRef.current = filters;
  }, [filters]);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  function clearTimer() {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }

  function commit(next: RepositoryFilters) {
    clearTimer();
    filtersRef.current = next;
    onFiltersChange(next);
  }

  function commitQuery(value: string) {
    const trimmed = value.trim();
    if (trimmed === filtersRef.current.q) {
      return;
    }

    commit({ ...filtersRef.current, q: trimmed });
  }

  function handleQueryChange(event: ChangeEvent<HTMLInputElement>) {
    const value = event.target.value;
    setQuery(value);
    clearTimer();
    timerRef.current = setTimeout(() => commitQuery(value), 300);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    commitQuery(query);
  }

  function handleSelect(key: "type" | "lang" | "sort", value: string) {
    const base = { ...filtersRef.current, q: query.trim() };

    if (key === "type") {
      commit({ ...base, type: value as RepositoryType });
      return;
    }

    if (key === "sort") {
      commit({ ...base, sort: value as RepositorySort });
      return;
    }

    commit({ ...base, lang: value });
  }

  function handleClear() {
    clearTimer();
    setQuery("");
    commit(defaultRepositoryFilters);
  }

  const languageOptions: FilterOption[] = [
    { value: "all", label: "All languages" },
    ...languages.map((language) => ({ value: language, label: language })),
  ];

  return (
    <form role="search" onSubmit={handleSubmit} className="space-y-3">
      <div className="flex flex-col gap-2 lg:flex-row lg:items-center">
        <div className="relative min-w-0 flex-1">
          <label htmlFor="repository-search" className="sr-only">
            Find a project
          </label>
          <SearchIcon
            size={16}
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-fg-muted"
          />
          <input
            id="repository-search"
            type="search"
            value={query}
            onChange={handleQueryChange}
            placeholder="Find a project…"
            autoComplete="off"
            className="h-9 w-full rounded-md border border-border-default bg-bg-subtle pl-9 pr-3 text-sm text-fg-default placeholder:text-fg-muted transition-colors hover:border-fg-muted"
          />
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 lg:flex">
          <FilterSelect
            id="repository-type"
            label="Type"
            value={filters.type}
            options={repositoryTypeOptions}
            onChange={(value) => handleSelect("type", value)}
          />
          <FilterSelect
            id="repository-language"
            label="Language"
            value={filters.lang}
            options={languageOptions}
            onChange={(value) => handleSelect("lang", value)}
          />
          <FilterSelect
            id="repository-sort"
            label="Sort"
            value={filters.sort}
            options={repositorySortOptions}
            onChange={(value) => handleSelect("sort", value)}
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-fg-muted">
        <p aria-live="polite">
          {resultCount === totalCount
            ? `${totalCount} repositories`
            : `${resultCount} of ${totalCount} repositories`}
        </p>

        {hasActiveRepositoryFilters(filters) ? (
          <Button variant="invisible" size="sm" onClick={handleClear}>
            Clear filters
          </Button>
        ) : null}
      </div>
    </form>
  );
}
