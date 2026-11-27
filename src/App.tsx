import { useEffect, useMemo, useState } from "react"
import { App, Button, ConfigProvider, Empty, Input, Segmented, Select, Typography, theme } from "antd"
import {
  HeartOutlined,
  SafetyCertificateOutlined,
  SearchOutlined,
  TruckOutlined,
  UndoOutlined,
} from "@ant-design/icons"
import { CartDrawer } from "./components/CartDrawer"
import type { CartItem } from "./components/CartDrawer"
import { Footer } from "./components/Footer"
import { Header } from "./components/Header"
import { Hero } from "./components/Hero"
import { Newsletter } from "./components/Newsletter"
import { PetCard } from "./components/PetCard"
import { PetDetailModal } from "./components/PetDetailModal"
import { categories, pets } from "./data/pets"
import type { Category, Pet } from "./data/pets"
import "./App.css"

const { Title, Paragraph, Text } = Typography

type CartState = Record<string, number>
type CategoryFilter = Category | "All"
type SortKey = "featured" | "price-asc" | "price-desc" | "rating"

const CART_KEY = "pawhaven-cart"
const THEME_KEY = "pawhaven-theme"

const features = [
  {
    icon: <SafetyCertificateOutlined />,
    title: "Health guaranteed",
    text: "Every companion is examined by an independent vet and arrives with a complete health record.",
  },
  {
    icon: <TruckOutlined />,
    title: "Free delivery over $50",
    text: "Safe, climate-controlled transport to your door, with live updates from our care team.",
  },
  {
    icon: <HeartOutlined />,
    title: "Lifetime support",
    text: "A dedicated pet advisor for the life of your pet — from first-night nerves to training tips.",
  },
  {
    icon: <UndoOutlined />,
    title: "30-day guarantee",
    text: "If the fit isn't right, we'll help you find a better match or arrange a full refund.",
  },
]

const testimonials = [
  {
    name: "Amelia R.",
    role: "Max's human",
    initials: "AR",
    color: "#ff6b4a",
    quote:
      "We adopted Max three months ago and the team still checks in. The health record was detailed and the handover was calm — it never felt like a transaction.",
  },
  {
    name: "Daniel K.",
    role: "Kiwi's human",
    initials: "DK",
    color: "#5b8def",
    quote:
      "Kiwi arrived already hand-tamed and whistling. PawHaven sent a care guide tailored to his diet. You can tell they actually care about where their birds go.",
  },
  {
    name: "Priya S.",
    role: "Thumper's human",
    initials: "PS",
    color: "#2fa87a",
    quote:
      "The bonded-pair paperwork, the starter hay kit, the follow-up call — everything was thought through. We'd adopt again in a heartbeat.",
  },
]

function loadCart(): CartState {
  try {
    const stored = JSON.parse(localStorage.getItem(CART_KEY) ?? "{}") as unknown
    if (!stored || typeof stored !== "object") return {}
    return Object.entries(stored as Record<string, unknown>).reduce<CartState>(
      (restored, [id, qty]) => {
        if (pets.some((pet) => pet.id === id) && typeof qty === "number" && qty > 0) {
          restored[id] = qty
        }
        return restored
      },
      {},
    )
  } catch {
    return {}
  }
}

export default function PetStoreApp() {
  const [dark, setDark] = useState(() => {
    const stored = localStorage.getItem(THEME_KEY)
    if (stored) return stored === "dark"
    return window.matchMedia("(prefers-color-scheme: dark)").matches
  })

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light"
    document.documentElement.style.colorScheme = dark ? "dark" : "light"
    localStorage.setItem(THEME_KEY, dark ? "dark" : "light")
  }, [dark])

  return (
    <ConfigProvider
      theme={{
        algorithm: dark ? theme.darkAlgorithm : theme.defaultAlgorithm,
        token: {
          colorPrimary: "#ff5c3a",
          colorInfo: "#ff5c3a",
          colorLink: "#ff5c3a",
          borderRadius: 12,
          fontFamily:
            "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        },
        components: {
          Button: { fontWeight: 600 },
          Tag: { borderRadiusSM: 999 },
        },
      }}
    >
      <App>
        <Storefront dark={dark} onToggleTheme={() => setDark((value) => !value)} />
      </App>
    </ConfigProvider>
  )
}

type StorefrontProps = {
  dark: boolean
  onToggleTheme: () => void
}

function Storefront({ dark, onToggleTheme }: StorefrontProps) {
  const { message } = App.useApp()
  const [cart, setCart] = useState<CartState>(loadCart)
  const [category, setCategory] = useState<CategoryFilter>("All")
  const [query, setQuery] = useState("")
  const [sort, setSort] = useState<SortKey>("featured")
  const [cartOpen, setCartOpen] = useState(false)
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null)
  const [saved, setSaved] = useState<string[]>([])

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart))
  }, [cart])

  const cartItems = useMemo<CartItem[]>(
    () =>
      Object.entries(cart).flatMap(([id, qty]) => {
        const pet = pets.find((item) => item.id === id)
        return pet && qty > 0 ? [{ pet, qty }] : []
      }),
    [cart],
  )

  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0)

  const visiblePets = useMemo(() => {
    const term = query.trim().toLowerCase()
    const filtered = pets.filter(
      (pet) =>
        (category === "All" || pet.species === category) &&
        (!term || `${pet.name} ${pet.breed} ${pet.species}`.toLowerCase().includes(term)),
    )
    if (sort === "price-asc") return [...filtered].sort((a, b) => a.price - b.price)
    if (sort === "price-desc") return [...filtered].sort((a, b) => b.price - a.price)
    if (sort === "rating") return [...filtered].sort((a, b) => b.rating - a.rating)
    return filtered
  }, [category, query, sort])

  const categoryOptions = useMemo(
    () => [
      { label: `All pets · ${pets.length}`, value: "All" as const },
      ...categories.map((item) => ({
        label: `${item} · ${pets.filter((pet) => pet.species === item).length}`,
        value: item,
      })),
    ],
    [],
  )

  const addToCart = (pet: Pet) => {
    setCart((current) => ({
      ...current,
      [pet.id]: Math.min((current[pet.id] ?? 0) + 1, 10),
    }))
    message.success(`${pet.name} added to your cart`)
  }

  const updateQuantity = (id: string, qty: number) => {
    setCart((current) => ({ ...current, [id]: Math.max(1, Math.min(10, qty)) }))
  }

  const removeFromCart = (id: string) => {
    setCart((current) => {
      const next = { ...current }
      delete next[id]
      return next
    })
  }

  const toggleSaved = (id: string) => {
    setSaved((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    )
  }

  const scrollToShop = () => {
    document.getElementById("shop")?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <div className="app">
      <Header
        cartCount={cartCount}
        dark={dark}
        onToggleTheme={onToggleTheme}
        onOpenCart={() => setCartOpen(true)}
        onSelectCategory={setCategory}
      />

      <main>
        <Hero
          onShop={scrollToShop}
          onLearnMore={() =>
            document.getElementById("why")?.scrollIntoView({ behavior: "smooth", block: "start" })
          }
        />

        <section id="shop" className="shop-section">
          <div className="section-head">
            <div>
              <span className="eyebrow">Available this week</span>
              <Title level={2}>Meet your newest family member</Title>
            </div>
            <Paragraph>
              Every listing includes a full health record, vaccination history and a starter
              care kit. Filter by species, then come say hello.
            </Paragraph>
          </div>

          <div className="category-row">
            <Segmented<CategoryFilter>
              className="category-switch"
              size="large"
              options={categoryOptions}
              value={category}
              onChange={setCategory}
            />
          </div>

          <div className="shop-toolbar">
            <Input
              className="shop-search"
              size="large"
              allowClear
              prefix={<SearchOutlined />}
              placeholder="Search by name or breed…"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              aria-label="Search pets"
            />
            <div className="toolbar-right">
              <Text type="secondary">
                {visiblePets.length} {visiblePets.length === 1 ? "pet" : "pets"}
              </Text>
              <Select<SortKey>
                value={sort}
                onChange={setSort}
                aria-label="Sort pets"
                style={{ width: 190 }}
                options={[
                  { label: "Featured", value: "featured" },
                  { label: "Price: low to high", value: "price-asc" },
                  { label: "Price: high to low", value: "price-desc" },
                  { label: "Top rated", value: "rating" },
                ]}
              />
            </div>
          </div>

          {visiblePets.length > 0 ? (
            <div className="pet-grid">
              {visiblePets.map((pet) => (
                <PetCard
                  key={pet.id}
                  pet={pet}
                  saved={saved.includes(pet.id)}
                  onAdd={addToCart}
                  onView={setSelectedPet}
                  onToggleSaved={toggleSaved}
                />
              ))}
            </div>
          ) : (
            <Empty
              className="empty-results"
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description="No pets match that search just yet. Try a different name or species."
            >
              <Button
                type="primary"
                onClick={() => {
                  setQuery("")
                  setCategory("All")
                }}
              >
                Clear filters
              </Button>
            </Empty>
          )}
        </section>

        <section id="why" className="why-section">
          <div className="section-head center">
            <span className="eyebrow">The PawHaven promise</span>
            <Title level={2}>A healthier start for every pet</Title>
            <Paragraph>
              We work with a small circle of home breeders, never puppy mills. Fewer litters,
              more care — and a transparent paper trail you can actually read.
            </Paragraph>
          </div>

          <div className="feature-grid">
            {features.map((feature) => (
              <div className="feature-card" key={feature.title}>
                <span className="feature-icon">{feature.icon}</span>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </div>
            ))}
          </div>

          <div className="testimonial-grid">
            {testimonials.map((testimonial) => (
              <figure className="testimonial-card" key={testimonial.name}>
                <blockquote>“{testimonial.quote}”</blockquote>
                <figcaption>
                  <span className="testimonial-avatar" style={{ backgroundColor: testimonial.color }}>
                    {testimonial.initials}
                  </span>
                  <div>
                    <strong>{testimonial.name}</strong>
                    <span>{testimonial.role}</span>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <Newsletter />
      </main>

      <Footer />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onQuantityChange={updateQuantity}
        onRemove={removeFromCart}
        onClear={() => setCart({})}
      />

      <PetDetailModal
        pet={selectedPet}
        saved={selectedPet ? saved.includes(selectedPet.id) : false}
        onClose={() => setSelectedPet(null)}
        onAdd={addToCart}
        onToggleSaved={toggleSaved}
      />
    </div>
  )
}
