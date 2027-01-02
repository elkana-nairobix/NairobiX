import Image from "next/image";
import { useState, useRef } from "react";
import { Minus, Plus, ShoppingBag } from "lucide-react";
import { adjust, money, products, totals, type Bag, type Product } from "./products";
import s from "./demo.module.css";

export function ProductPhoto({ product }: { product: Product }) {
  return <div className={s.photo} data-product={product.image}>
    <Image fill sizes="(max-width:600px) 88vw, 390px" alt={product.name}
      src={`/images/solutions/web/${product.image}.webp`}/>
  </div>;
}

export function Store() {
  const [category, filter] = useState("All");
  const [bag, setBag] = useState<Bag>({});
  const [open, showBag] = useState(false);
  const [notice, announce] = useState("");
  const toggle = useRef<HTMLButtonElement>(null);
  const { count, subtotal } = totals(bag);

  function returnToHeader() {
    toggle.current?.focus({preventScroll:true});
    toggle.current?.scrollIntoView({block:"nearest", behavior:"instant"});
  }

  function change(product: Product, delta: number) {
    const next = adjust(bag, product, delta);
    setBag(next);
    const quantity = next[product.image];
    announce(`${product.name} ${quantity ? '× ' + quantity : 'removed'}. Bag subtotal ${money(totals(next).subtotal)}.`);
    if (!quantity) returnToHeader();
  }

  return <div className={s.store}>
    <div className={s.bar}>
      <b className={s.logo}>forma.</b>
      <button ref={toggle} aria-expanded={open} onClick={() => showBag(!open)}>
        <ShoppingBag size={18} aria-hidden/>{open ? "Close bag" : "Bag"} ({count})
      </button>
    </div>
    <p role="status" className="sr-only">{notice}</p>
    {open ? <div className={s.bag}>
      <h4>Shopping bag</h4>
      {!count && <p>Your bag is empty.</p>}
      {products.filter(p => bag[p.image]).map(product => (
        <div key={product.image} className={s.line}>
          <ProductPhoto product={product}/>
          <div>{product.name}<small>{money(product.price)} each</small></div>
          <div className={s.quantity}>
            <button aria-label={`Decrease ${product.name}`} onClick={() => change(product,-1)}><Minus size={16}/></button>
            {bag[product.image]}
            <button aria-label={`Increase ${product.name}`} onClick={() => change(product,1)}><Plus size={16}/></button>
          </div>
          <strong>{money(product.price * bag[product.image])}</strong>
        </div>
      ))}
      <div className={s.total}>Subtotal <strong>{money(subtotal)}</strong></div>
      <button className={s.buy} onClick={() => { showBag(false); returnToHeader(); }}>Continue shopping</button>
    </div> : <>
      <div className={s.collection}><h4>Make room for better living.</h4>Furniture, lighting and everyday objects.</div>
      <div className={s.filter}>
        <strong>Shop the collection.</strong>
        <div>{["All", ...products.map(p => p.category)].map(name => (
          <button key={name} aria-pressed={category === name} onClick={() => filter(name)}>{name}</button>
        ))}</div>
      </div>
      <div className={s.products}>
        {products.filter(p => category === "All" || p.category === category).map(product => (
          <div key={product.image}>
            <ProductPhoto product={product}/>
            <strong>{product.name}</strong>
            {money(product.price)}
            <button className={s.buy} data-demo-action="store" aria-label={`Add to bag — ${product.name}`} onClick={() => change(product,1)}>
              Add to bag {bag[product.image] ? `· ${bag[product.image]} in bag` : <Plus aria-hidden size={16}/>}
            </button>
          </div>
        ))}
      </div>
      {count > 0 && <button className={s.viewBag} onClick={() => {showBag(true); returnToHeader();}}>View bag ({count}) · {money(subtotal)} →</button>}
    </>}
    <small>Demonstration only. No orders or payments are processed.</small>
  </div>;
}
