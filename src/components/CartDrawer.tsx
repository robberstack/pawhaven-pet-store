import { useState } from "react"
import {
  App,
  Button,
  Divider,
  Drawer,
  Empty,
  Form,
  Input,
  InputNumber,
  Modal,
  Progress,
  Radio,
  Result,
  Space,
  Typography,
} from "antd"
import {
  CheckCircleFilled,
  DeleteOutlined,
  LockOutlined,
  ShoppingOutlined,
  TruckOutlined,
} from "@ant-design/icons"
import type { Pet } from "../data/pets"

const { Text, Title } = Typography

export type CartItem = { pet: Pet; qty: number }

type CartDrawerProps = {
  open: boolean
  items: CartItem[]
  onClose: () => void
  onQuantityChange: (id: string, qty: number) => void
  onRemove: (id: string) => void
  onClear: () => void
}

type CheckoutValues = {
  fullName: string
  email: string
  phone: string
  address: string
  payment: "card" | "cod"
  notes?: string
}

const FREE_SHIPPING = 50
const DELIVERY_FEE = 6.99

export function CartDrawer({ open, items, onClose, onQuantityChange, onRemove, onClear }: CartDrawerProps) {
  const { message } = App.useApp()
  const [form] = Form.useForm<CheckoutValues>()
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [orderId, setOrderId] = useState<string | null>(null)

  const subtotal = items.reduce((sum, item) => sum + item.pet.price * item.qty, 0)
  const count = items.reduce((sum, item) => sum + item.qty, 0)
  const delivery = subtotal === 0 || subtotal >= FREE_SHIPPING ? 0 : DELIVERY_FEE
  const remaining = Math.max(0, FREE_SHIPPING - subtotal)

  const openCheckout = () => {
    setOrderId(null)
    setCheckoutOpen(true)
  }

  const closeCheckout = () => {
    setCheckoutOpen(false)
    setOrderId(null)
  }

  const placeOrder = (values: CheckoutValues) => {
    setOrderId(`PH-${Math.floor(100000 + Math.random() * 900000)}`)
    form.resetFields()
    onClear()
    onClose()
    message.success(`Thanks ${values.fullName.split(" ")[0]} — your pets are on the way!`)
  }

  const finish = () => {
    closeCheckout()
    onClose()
  }

  return (
    <>
      <Drawer
        open={open}
        onClose={onClose}
        width="min(430px, 100vw)"
        className="cart-drawer"
        title={
          <Space>
            <ShoppingOutlined />
            <span>Your cart</span>
            <Text type="secondary" className="cart-count-label">
              {count} {count === 1 ? "pet" : "pets"}
            </Text>
          </Space>
        }
        footer={
          items.length > 0 ? (
            <div className="cart-footer">
              <div className="totals-row">
                <span>Subtotal</span>
                <span>${subtotal.toLocaleString()}</span>
              </div>
              <div className="totals-row">
                <span>Delivery</span>
                <span>{delivery === 0 ? "Free" : `$${delivery.toFixed(2)}`}</span>
              </div>
              <Divider />
              <div className="totals-row total">
                <span>Total</span>
                <span>${(subtotal + delivery).toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
              </div>
              <Button type="primary" size="large" block onClick={openCheckout}>
                Checkout
              </Button>
              <Button
                type="text"
                block
                className="clear-cart"
                onClick={() => {
                  onClear()
                  message.info("Cart cleared")
                }}
              >
                Clear cart
              </Button>
              <Text type="secondary" className="secure-note">
                <LockOutlined /> Secure checkout · 30-day health guarantee
              </Text>
            </div>
          ) : null
        }
      >
        {items.length === 0 ? (
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description="Your cart is empty — there are pets waiting to meet you."
            className="empty-cart"
          >
            <Button type="primary" onClick={onClose}>
              Browse pets
            </Button>
          </Empty>
        ) : (
          <div className="cart-body">
            <div className="shipping-meter">
              <div className="shipping-label">
                <TruckOutlined />
                {remaining > 0 ? (
                  <span>
                    Add <strong>${remaining.toFixed(2)}</strong> more for free delivery
                  </span>
                ) : (
                  <span className="unlocked">
                    <CheckCircleFilled /> Free delivery unlocked
                  </span>
                )}
              </div>
              <Progress
                percent={Math.min(100, Math.round((subtotal / FREE_SHIPPING) * 100))}
                showInfo={false}
                strokeColor="#ff6b4a"
                size="small"
              />
            </div>

            <div className="cart-list">
              {items.map(({ pet, qty }) => (
                <div className="cart-row" key={pet.id}>
                  <img src={pet.image} alt={pet.name} />
                  <div className="cart-row-info">
                    <div className="cart-row-top">
                      <div>
                        <strong>{pet.name}</strong>
                        <span className="cart-row-breed">{pet.breed}</span>
                      </div>
                      <Button
                        type="text"
                        size="small"
                        danger
                        aria-label={`Remove ${pet.name} from cart`}
                        icon={<DeleteOutlined />}
                        onClick={() => onRemove(pet.id)}
                      />
                    </div>
                    <div className="cart-row-bottom">
                      <InputNumber
                        size="small"
                        min={1}
                        max={10}
                        value={qty}
                        aria-label={`Quantity for ${pet.name}`}
                        onChange={(value) => onQuantityChange(pet.id, value ?? 1)}
                      />
                      <strong>${(pet.price * qty).toLocaleString()}</strong>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </Drawer>

      <Modal
        open={checkoutOpen}
        onCancel={closeCheckout}
        title={orderId ? null : "Checkout"}
        footer={null}
        width={580}
        centered
        destroyOnHidden
        className="checkout-modal"
      >
        {orderId ? (
          <Result
            status="success"
            title="Order confirmed!"
            subTitle={
              <span>
                Your order <strong>#{orderId}</strong> is confirmed. A health certificate and
                delivery details are on their way to your inbox.
              </span>
            }
            extra={[
              <Button type="primary" key="continue" onClick={finish}>
                Continue shopping
              </Button>,
              <Button key="close" onClick={closeCheckout}>
                Done
              </Button>,
            ]}
          />
        ) : (
          <Form
            form={form}
            name="checkout"
            layout="vertical"
            requiredMark={false}
            initialValues={{ payment: "card" }}
            onFinish={placeOrder}
          >
            <Title level={4} className="checkout-heading">
              Where should we deliver your new friend?
            </Title>
            <Text type="secondary" className="checkout-summary">
              {count} {count === 1 ? "pet" : "pets"} · ${(subtotal + delivery).toLocaleString(undefined, { minimumFractionDigits: 2 })} total
            </Text>

            <div className="form-grid">
              <Form.Item
                label="Full name"
                name="fullName"
                rules={[{ required: true, message: "Please tell us your name" }]}
              >
                <Input placeholder="Amelia Rivera" autoComplete="name" />
              </Form.Item>
              <Form.Item
                label="Email"
                name="email"
                rules={[
                  { required: true, message: "Please add an email" },
                  { type: "email", message: "That email doesn't look right" },
                ]}
              >
                <Input placeholder="amelia@example.com" autoComplete="email" />
              </Form.Item>
            </div>

            <Form.Item
              label="Phone"
              name="phone"
              rules={[{ required: true, message: "Please add a phone number" }]}
            >
              <Input placeholder="+1 (555) 000-0000" autoComplete="tel" />
            </Form.Item>

            <Form.Item
              label="Delivery address"
              name="address"
              rules={[{ required: true, message: "Please add a delivery address" }]}
            >
              <Input.TextArea
                rows={2}
                placeholder="Street, city, state, ZIP"
                autoComplete="street-address"
              />
            </Form.Item>

            <Form.Item label="Payment method" name="payment">
              <Radio.Group
                optionType="button"
                buttonStyle="solid"
                options={[
                  { label: "Card", value: "card" },
                  { label: "Cash on delivery", value: "cod" },
                ]}
              />
            </Form.Item>

            <Form.Item label="Notes for our team (optional)" name="notes">
              <Input.TextArea rows={2} placeholder="Anything we should know about your home or family?" />
            </Form.Item>

            <div className="checkout-actions">
              <Text type="secondary">
                <LockOutlined /> Demo checkout — no payment will be taken.
              </Text>
              <Button type="primary" size="large" htmlType="submit">
                Place order · ${(subtotal + delivery).toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </Button>
            </div>
          </Form>
        )}
      </Modal>
    </>
  )
}
