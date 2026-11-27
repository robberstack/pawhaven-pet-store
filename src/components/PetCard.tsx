import { HeartFilled, HeartOutlined, PlusOutlined, EyeOutlined } from "@ant-design/icons"
import { Button, Card, Rate, Tag, Tooltip, Typography } from "antd"
import type { Pet } from "../data/pets"

const { Text } = Typography

type PetCardProps = {
  pet: Pet
  saved: boolean
  onAdd: (pet: Pet) => void
  onView: (pet: Pet) => void
  onToggleSaved: (id: string) => void
}

export function PetCard({ pet, saved, onAdd, onView, onToggleSaved }: PetCardProps) {
  return (
    <Card
      hoverable
      variant="borderless"
      className="pet-card"
      styles={{ body: { padding: 18 } }}
      cover={
        <div className="pet-cover" style={{ backgroundColor: pet.accent }}>
          <img src={pet.image} alt={`${pet.breed} named ${pet.name}`} loading="lazy" />
          {pet.badge && (
            <Tag color={pet.badgeColor} className="pet-badge">
              {pet.badge}
            </Tag>
          )}
          <Tooltip title={saved ? "Remove from favourites" : "Save to favourites"}>
            <Button
              className="save-button"
              type="text"
              shape="circle"
              aria-label={saved ? `Remove ${pet.name} from favourites` : `Save ${pet.name} to favourites`}
              icon={saved ? <HeartFilled className="saved-heart" /> : <HeartOutlined />}
              onClick={() => onToggleSaved(pet.id)}
            />
          </Tooltip>
          <Button
            className="quick-view"
            icon={<EyeOutlined />}
            onClick={() => onView(pet)}
          >
            Quick view
          </Button>
        </div>
      }
    >
      <div className="pet-meta">
        <Text className="pet-species">{pet.species.replace(/s$/, "")}</Text>
        <Text className="pet-age">{pet.age}</Text>
      </div>
      <h3 className="pet-name">
        {pet.name}
        <span>{pet.breed}</span>
      </h3>
      <div className="pet-rating">
        <Rate disabled allowHalf value={pet.rating} />
        <Text type="secondary">
          {pet.rating} ({pet.reviews})
        </Text>
      </div>
      <div className="pet-footer">
        <div className="pet-price">
          <small>Adoption fee</small>
          <strong>${pet.price.toLocaleString()}</strong>
        </div>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => onAdd(pet)}>
          Add
        </Button>
      </div>
    </Card>
  )
}
