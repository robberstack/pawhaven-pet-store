import { ArrowRightOutlined, HeartFilled, SafetyCertificateFilled, StarFilled } from "@ant-design/icons"
import { Avatar, Button, Typography } from "antd"

const { Title, Paragraph } = Typography

type HeroProps = {
  onShop: () => void
  onLearnMore: () => void
}

export function Hero({ onShop, onLearnMore }: HeroProps) {
  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <span className="eyebrow">
          <HeartFilled /> Trusted by 12,000+ pet parents
        </span>
        <Title level={1} className="hero-title">
          Find your new
          <span className="accent"> best friend</span>.
        </Title>
        <Paragraph className="hero-lead">
          Healthy, happy companions raised with love by trusted breeders. Every pet comes
          vet-checked, vaccinated and ready to come home with you.
        </Paragraph>
        <div className="hero-actions">
          <Button type="primary" size="large" shape="round" onClick={onShop}>
            Meet the pets <ArrowRightOutlined />
          </Button>
          <Button size="large" shape="round" onClick={onLearnMore}>
            Why PawHaven
          </Button>
        </div>

        <div className="hero-stats">
          <div>
            <strong>1,800+</strong>
            <span>Happy adoptions</span>
          </div>
          <div>
            <strong>4.9/5</strong>
            <span>Average rating</span>
          </div>
          <div>
            <strong>48h</strong>
            <span>Vet check turnaround</span>
          </div>
        </div>
      </div>

      <div className="hero-art">
        <div className="hero-blob" aria-hidden="true" />
        <img
          src="https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=1200&q=80&auto=format&fit=crop"
          alt="A relaxed dog and cat sitting together"
          loading="eager"
        />
        <div className="floating-card rating-card">
          <Avatar.Group>
            <Avatar style={{ backgroundColor: "#ff6b4a" }}>A</Avatar>
            <Avatar style={{ backgroundColor: "#5b8def" }}>M</Avatar>
            <Avatar style={{ backgroundColor: "#2fa87a" }}>J</Avatar>
          </Avatar.Group>
          <div>
            <div className="stars">
              <StarFilled /> 4.9 out of 5
            </div>
            <span>from 2,400+ reviews</span>
          </div>
        </div>
        <div className="floating-card vet-card">
          <SafetyCertificateFilled />
          <div>
            <strong>Vet-checked</strong>
            <span>Health guaranteed</span>
          </div>
        </div>
      </div>
    </section>
  )
}
