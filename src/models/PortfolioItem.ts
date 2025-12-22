import { DataTypes, Model, Optional } from 'sequelize';
import getSequelize from '@/lib/database';

// Define the attributes interface
interface PortfolioItemAttributes {
  id: number;
  title: string;
  slug: string;
  short_description: string;
  full_description?: string;
  tags: string[];
  category: string;
  year: number;
  featured: boolean;
  client?: string;
  thumbnail?: string;
  created_at?: Date;
  updated_at?: Date;
}

// Define creation attributes (id is auto-generated)
interface PortfolioItemCreationAttributes 
  extends Optional<PortfolioItemAttributes, 'id' | 'created_at' | 'updated_at'> {}

// Define the model class
class PortfolioItem extends Model<PortfolioItemAttributes, PortfolioItemCreationAttributes> 
  implements PortfolioItemAttributes {
  declare id: number;
  declare title: string;
  declare slug: string;
  declare short_description: string;
  declare full_description?: string;
  declare tags: string[];
  declare category: string;
  declare year: number;
  declare featured: boolean;
  declare client?: string;
  declare thumbnail?: string;
  
  // Timestamps
  declare readonly created_at: Date;
  declare readonly updated_at: Date;
}

// Initialize the model
const sequelize = getSequelize();

PortfolioItem.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    title: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    slug: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: true,
    },
    short_description: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    full_description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    tags: {
      type: DataTypes.ARRAY(DataTypes.STRING),
      allowNull: false,
      defaultValue: [],
    },
    category: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    year: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    featured: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    client: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    thumbnail: {
      type: DataTypes.STRING(500),
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'portfolio_items',
    timestamps: true,
    underscored: true,
    indexes: [
      {
        fields: ['slug'],
        unique: true,
      },
      {
        fields: ['category'],
      },
      {
        fields: ['featured'],
      },
    ],
  }
);

export default PortfolioItem;
