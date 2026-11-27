import { FacebookOutlined, GithubOutlined, InstagramOutlined, TwitterOutlined } from "@ant-design/icons"
import { Button, Divider, Space, Typography } from "antd"

const { Text } = Typography

const columns = [
  {
    title: "Shop",
    links: ["All pets", "Dogs", "Cats", "Birds", "Fish & aquatics", "Small pets"],
  },
  {
    title: "Support",
    links: ["Contact us", "Care guides", "Delivery & returns", "Health guarantee", "FAQs"],
  },
  {
    title: "Company",
    links: ["About PawHaven", "Our breeders", "Careers", "Journal", "Press kit"],
  },
]

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <a className="brand" href="#top">
            <span className="brand-mark" aria-hidden="true">🐾</span>
            <span className="brand-name">
              Paw<span>Haven</span>
            </span>
          </a>
          <Text type="secondary">
            A kinder way to bring a pet home. Ethically raised companions, transparent health
            records and lifetime support for every family.
          </Text>
          <div className="footer-social">
            <Space>
              <Button type="text" shape="circle" aria-label="Instagram" icon={<InstagramOutlined />} />
              <Button type="text" shape="circle" aria-label="Twitter" icon={<TwitterOutlined />} />
              <Button type="text" shape="circle" aria-label="Facebook" icon={<FacebookOutlined />} />
              <Button type="text" shape="circle" aria-label="GitHub" icon={<GithubOutlined />} />
            </Space>
          </div>
        </div>

        <div className="footer-links">
          {columns.map((column) => (
            <div key={column.title}>
              <h4>{column.title}</h4>
              {column.links.map((link) => (
                <a key={link} href="#shop">
                  {link}
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>

      <Divider className="footer-divider" />
      <div className="footer-bottom">
        <Text type="secondary">© 2026 PawHaven. Made with care for pets and their people.</Text>
        <Space split={<span className="footer-dot">·</span>}>
          <a href="#top">Privacy</a>
          <a href="#top">Terms</a>
          <a href="#top">Accessibility</a>
        </Space>
      </div>
    </footer>
  )
}
