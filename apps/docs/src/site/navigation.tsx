/** The bar at the top and the search, made of Ocean UI components. The script in Base.astro makes them work. */
import { GithubLogoIcon, ListIcon, MagnifyingGlassIcon, MoonIcon, SunIcon } from "@phosphor-icons/react"
import { Button, buttonVariants } from "@oceanui/react/button"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@oceanui/react/input-group"
import { Kbd } from "@oceanui/react/kbd"

export function MenuButton() {
  return (
    <Button variant="ghost" size="icon" popoverTarget="menu" aria-label="Buka menu" className="-ml-2 lg:hidden">
      <ListIcon className="size-5" />
    </Button>
  )
}

export function BarActions({ repository }: { repository: string }) {
  return (
    <div className="flex items-center gap-1 px-4 lg:ml-auto">
      <a href={repository} aria-label="Ocean UI di GitHub" className={buttonVariants({ variant: "ghost", size: "icon" })}>
        <GithubLogoIcon className="size-5" />
      </a>
      <Button variant="ghost" size="icon" data-theme aria-label="Ganti mode terang atau gelap">
        <SunIcon className="size-5 dark:hidden" />
        <MoonIcon className="hidden size-5 dark:block" />
      </Button>
    </div>
  )
}

export function Search() {
  return (
    <label className="mb-3 block">
      <InputGroup>
        <InputGroupAddon>
          <MagnifyingGlassIcon />
        </InputGroupAddon>
        <InputGroupInput
          type="search"
          data-search
          aria-label="Cari komponen"
          placeholder="Cari komponen"
          autoComplete="off"
          className="[&::-webkit-search-cancel-button]:hidden"
        />
        <InputGroupAddon align="inline-end">
          <Kbd>/</Kbd>
        </InputGroupAddon>
      </InputGroup>
    </label>
  )
}
