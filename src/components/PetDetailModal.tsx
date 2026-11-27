import { Button, Divider, Modal, Rate, Space, Tag, Typography } from "antd"
import {
  CheckCircleOutlined,
  HeartFilled,
  HeartOutlined,
  SafetyCertificateOutlined,
  TruckOutlined,
} from "@ant-design/icons"
import type { Pet } from "../data/pets"

const { Title, Paragraph, Text } = Typography

type PetDetailModalProps = {
  pet: Pet | null
  saved: boolean
  onClose: () => void
  onAdd: (pet: Pet) => void
  onToggleSaved: (id: string) => void
}

export function PetDetailModal({ pet, saved, onClose, onAdd, onToggleSaved }: PetDetailModalProps) {
  return (
    <Modal
      open={Boolean(pet)}
      onCancel={onClose}
      footer={null}
      width={860}
      centered
      className="pet-detail-modal"
    >
      {pet && (
        <div className="detail-grid">
          <div className="detail-image" style={{ backgroundColor: pet.accent }}>
            <img src={pet.image} alt={`${pet.breed} named ${pet.name}`} />
            {pet.badge && <Tag color={pet.badgeColor}>{pet.badge}</Tag>}
          </div>
          <div className="detail-content">
            <Text className="detail-species">
              {pet.species.replace(/s$/, "")} · {pet.age}
            </Text>
            <div className="detail-title-row">
              <Title level={2}>{pet.name}</Title>
              <Button
                type="text"
                shape="circle"
                aria-label={saved ? "Remove from favourites" : "Save to favourites"}
                icon={saved ? <HeartFilled className="saved-heart" /> : <HeartOutlined />}
                onClick={() => onToggleSaved(pet.id)}
              />
            </div>
            <Text type="secondary" className="detail-breed">
              {pet.breed}
            </Text>
            <div className="pet-rating detail-rating">
              <Rate disabled allowHalf value={pet.rating} />
              <Text type="secondary">
                {pet.rating} · {pet.reviews} happy families
              </Text>
            </div>
            <Paragraph className="detail-description">{pet.description}</Paragraph>
            <Space wrap className="detail-traits">
              {pet.traits.map((trait) => (
                <Tag key={trait}>{trait}</Tag>
              ))}
            </Space>
            <Divider />
            <div className="detail-price-row">
              <div>
                <Text type="secondary">Adoption fee</Text>
                <strong>${pet.price.toLocaleString()}</strong>
              </div>
              <Button
                type="primary"
                size="large"
                onClick={() => {
                  onAdd(pet)
                  onClose()
                }}
              >
                Add to cart
              </Button>
            </div>
            <div className="detail-perks">
              <span>
                <SafetyCertificateOutlined /> Vet-checked & vaccinated
              </span>
              <span>
                <TruckOutlined /> Free delivery over $50
              </span>
              <span>
                <CheckCircleOutlined /> 30-day health guarantee
              </span>
            </div>
          </div>
        </div>
      )}
    </Modal>
  )
}
