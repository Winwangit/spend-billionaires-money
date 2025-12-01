import type { Item } from "../data/items";

type Props = {
  items: Item[];
  ownedItems: Record<string, boolean>;
  onBuy: (item: Item) => void;
  onSell: (item: Item) => void;
};

export default function ItemGrid({ items, ownedItems, onBuy, onSell }: Props) {
  return (
    <div className="grid">
      {items.map((item) => (
        <div key={item.id} className="item-card">
          <div className="item-icon">{item.icon}</div>
          <div className="item-meta">
            <div className="item-title">{item.title}</div>
            <div className="item-desc">{item.description}</div>
            <div className="item-price">${item.price.toLocaleString()}</div>
            {ownedItems[item.id] ? (
              <button className="btn sell" onClick={() => onSell(item)}>
                Sell
              </button>
            ) : (
              <button className="btn buy" onClick={() => onBuy(item)}>
                Buy
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
