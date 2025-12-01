import { useState } from "react";
import ItemGrid from "../components/ItemGrid";
import type { Item } from "../data/items";
import { ITEMS } from "../data/items";

export default function SpendPage() {
  const STARTING_BALANCE = 456_000_000;
  const [balance, setBalance] = useState<number>(STARTING_BALANCE);
  const [ownedItems, setOwnedItems] = useState<Record<string, boolean>>({});

  const handleBuy = (item: Item) => {
    if (ownedItems[item.id]) {
      alert("You already own this item! Sell it first to buy again.");
      return;
    }
    if (item.price > balance) {
      alert("Not enough balance to buy this item.");
      return;
    }
    setBalance((b) => b - item.price);
    setOwnedItems((prev) => ({ ...prev, [item.id]: true }));
  };

  const handleSell = (item: Item) => {
    if (!ownedItems[item.id]) {
      alert("You don’t own this item!");
      return;
    }
    setBalance((b) => b + item.price);
    setOwnedItems((prev) => ({ ...prev, [item.id]: false }));
  };

  const percent = Math.max(0, Math.min(100, Math.round((balance / STARTING_BALANCE) * 100)));

  return (
    <main className="panel">
      <header className="balance-header">
        <h1>Spend Billionaire’s Money</h1>
        <div className="balance-bar-container">
          <div className="balance-amount">${balance.toLocaleString()}</div>
          <div className="balance-meter">
            <div className="fill" style={{ width: `${percent}%` }} />
          </div>
        </div>
      </header>

      <ItemGrid
        items={ITEMS}
        ownedItems={ownedItems}
        onBuy={handleBuy}
        onSell={handleSell}
      />
    </main>
  );
}
