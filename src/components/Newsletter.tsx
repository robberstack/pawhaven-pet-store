import { useState } from "react"
import { App, Button, Form, Input, Typography } from "antd"
import { MailOutlined } from "@ant-design/icons"

const { Title, Text } = Typography

export function Newsletter() {
  const { message } = App.useApp()
  const [form] = Form.useForm<{ email: string }>()
  const [loading, setLoading] = useState(false)

  const subscribe = async ({ email }: { email: string }) => {
    setLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 450))
    setLoading(false)
    form.resetFields()
    message.success(`You're on the list! We sent a welcome note to ${email}.`)
  }

  return (
    <section className="newsletter">
      <div className="newsletter-copy">
        <span className="eyebrow">Join the pack</span>
        <Title level={2}>Pet care tips, new arrivals & 10% off your first order.</Title>
        <Text>One thoughtful email a month. No spam, just very good dogs.</Text>
      </div>
      <Form form={form} name="newsletter" onFinish={subscribe} className="newsletter-form" requiredMark={false}>
        <Form.Item
          name="email"
          rules={[
            { required: true, message: "Please enter your email" },
            { type: "email", message: "Please enter a valid email" },
          ]}
        >
          <Input
            size="large"
            prefix={<MailOutlined />}
            placeholder="you@example.com"
            autoComplete="email"
            aria-label="Email address"
          />
        </Form.Item>
        <Button type="primary" size="large" htmlType="submit" loading={loading}>
          Subscribe
        </Button>
      </Form>
    </section>
  )
}
