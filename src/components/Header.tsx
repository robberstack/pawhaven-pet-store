import { MoonOutlined, ShoppingCartOutlined, SunOutlined } from "@ant-design/icons"
import { Badge, Button, Tooltip } from "antd"
import type { Category } from "../data/pets"

type HeaderProps = {
  cartCount: number
  dark: boolean
  onToggleTheme: () => void
  onOpenCart: () => void
  onSelectCategory: (category: Category | "All") => void
}

export function Header({ cartCount, dark, onToggleTheme, onOpenCart, onSelectCategory }: HeaderProps) {
  const goToShop = (category: Category | "All") => {
    onSelectCategory(category)
    document.getElementById("shop")?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <a
          className="brand"
          href="#top"
          onClick={(event) => {
            event.preventDefault()
            window.scrollTo({ top: 0, behavior: "smooth" })
          }}
        >
          <span className="brand-mark" aria-hidden="true">🐾</span>
          <span className="brand-name">
            Paw<span>Haven</span>
          </span>
        </a>

        <nav className="site-nav" aria-label="Main navigation">
          <button type="button" onClick={() => goToShop("All")}>All pets</button>
          <button type="button" onClick={() => goToShop("Dogs")}>Dogs</button>
          <button type="button" onClick={() => goToShop("Cats")}>Cats</button>
          <button type="button" onClick={() => goToShop("Birds")}>Birds</button>
          <button
            type="button"
            onClick={() => document.getElementById("why")?.scrollIntoView({ behavior: "smooth" })}
          >
            Why us
          </button>
        </nav>

        <div className="header-actions">
          <Tooltip title={dark ? "Switch to light mode" : "Switch to dark mode"}>
            <Button
              type="text"
              shape="circle"
              aria-label="Toggle colour theme"
              icon={dark ? <SunOutlined /> : <MoonOutlined />}
              onClick={onToggleTheme}
            />
          </Tooltip>
          <Tooltip title="Open cart">
            <Badge count={cartCount} size="small" offset={[-2, 4]}>
              <Button
                type="primary"
                shape="circle"
                aria-label="Open cart"
                icon={<ShoppingCartOutlined />}
                onClick={onOpenCart}
              />
            </Badge>
          </Tooltip>
        </div>
      </div>
    </header>
  )
}
