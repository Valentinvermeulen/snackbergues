interface MenuItemProps {
  name: string;
  description: string;
  price: string;
  image?: string;
}

interface MenuCategoryProps {
  title: string;
  items: MenuItemProps[];
}

const MenuItem = ({ name, description, price, image }: MenuItemProps) => (
  <div className="food-card p-6 group">
    {image && (
      <div className="mb-4 overflow-hidden rounded-xl">
        <img 
          src={image} 
          alt={name}
          className="w-full h-48 object-cover transition-smooth group-hover:scale-110"
        />
      </div>
    )}
    <div className="flex justify-between items-start mb-2">
      <h4 className="font-bold text-lg text-foreground">{name}</h4>
      <span className="font-bold text-lg text-primary ml-4">{price}</span>
    </div>
    <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
  </div>
);

const MenuCategory = ({ title, items }: MenuCategoryProps) => (
  <div className="menu-category">
    <h3 className="text-2xl font-bold text-foreground mb-6 text-center">{title}</h3>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((item, index) => (
        <MenuItem key={index} {...item} />
      ))}
    </div>
  </div>
);

export { MenuItem, MenuCategory };