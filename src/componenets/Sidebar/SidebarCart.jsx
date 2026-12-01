import products from "@/data/products";
import { DollarSignIcon, Minus, Plus, X } from "lucide-react";
import { useEffect, useState } from "react";

function addToCart(category, productID, quantity, selectedColor, setCart) {
  const product = products[category].find(
    (product) => product.id === productID,
  );

  setCart((prev) => [
    ...prev,
    {
      product: product,
      selectedColor: selectedColor,
      productImages: product.images.find(
        (setOfImages) => setOfImages.color === selectedColor,
      ).files,
      quantity: quantity,
      totalPrice: product.price * quantity,
    },
  ]);
}

function getOmittedPrice(product) {
  return product.discountRate ? product.price : null;
}

function getDiscountPercentage(product) {
  return product.discountRate ? product.discountRate * 100 + "% OFF" : null;
}

function updateCartQuantity(setCart, itemIndex, changeBy) {
  setCart((currentCart) =>
    currentCart.map((cartItem, index) =>
      index === itemIndex
        ? {
            ...cartItem,
            quantity: Math.max(1, cartItem.quantity + changeBy),
          }
        : cartItem,
    ),
  );
}

export default function SidebarCart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    addToCart("dairy", "red-velvet-cupcake", 3, null, setCart);
    addToCart("jewelry", "gold-crystal-chain-bracelet", 3, null, setCart);
    addToCart("fruits", "cherry", 4, null, setCart);
    addToCart("fruits", "raspberry", 4, null, setCart);
    addToCart("shirts", "classic-crew-t-shirt", 1, "mint", setCart);
    addToCart("jewelry", "geometric-gold-pendant-necklace", 4, null, setCart);
    addToCart("fruits", "avocado", 1, null, setCart);
    addToCart("sneakers", "nike-multicolor-air-runner", 4, "white", setCart);
    addToCart("vegetables", "broccoli", 4, null, setCart);
    addToCart("headphones", "jbl-over-ear", 3, "white", setCart);
  }, []);

  return (
    <section className="scrollbar min-h-0 h-[calc(100vh-60px)] w-full text-header-dropdown-foreground overflow-y-auto overscroll-contain [--scrollbar-track:transparent] [--scrollbar-thumb:currentColor] [scrollbar-gutter:stable]! flex flex-col items-center">
      {cart.map((cartItem, index) => {
        const product = cartItem.product;
        const price = product.discountRate
          ? product.price * (1 - product.discountRate)
          : product.price;
        const omittedPrice = getOmittedPrice(product);
        const discountPercentage = getDiscountPercentage(product);

        return (
          <div
            key={`${product.id}-${cartItem.selectedColor}-${index}`}
            className="w-full h-[90rem] shrink-0 flex flex-row bg-header-dropdown-background border-b border-r border-footer-foreground/20"
          >
            <div className="h-full shrink-0 p-[23px] bg-card-background/40 border-r border-footer-foreground/20 ">
              <img
                src={cartItem.productImages[0]?.thumbnail}
                alt={product.name}
                className="h-full w-auto aspect-square text-[0.2em]"
              />
            </div>
            <div className="flex flex-col text-[0.13em] font-normal font-Poppins w-full h-full p-[1em]">
              <div className="w-full h-[80%] flex flex-col">
                <div className="w-full h-[30%] flex flex-row">
                  <div className="w-[92%] h-full bg-[blue]">
                    <p className="text-[1.4em] line-clamp-1">{product.name}</p>
                  </div>
                  <div className="w-[8%] h-full bg-[red]">
                    <X className="w-full h-auto aspect-auto" />
                  </div>
                </div>
                <div className="w-full h-[70%] flex flex-row">
                  <div className="w-[92%] h-full bg-[yellow] flex items-center">
                    <p className="line-clamp-3">{product.description}</p>
                  </div>
                  <div className="w-[8%] h-full bg-[purple] flex flex-col justify-center px-[4px]">
                    <div className="w-full aspect-[1/3] flex flex-col justify-between">
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${product.name}`}
                        onClick={() => updateCartQuantity(setCart, index, 1)}
                        className="w-full aspect-square flex items-center justify-center p-0"
                      >
                        <Plus className="w-full h-auto aspect-square" />
                      </button>
                      <div className="w-full aspect-square flex items-center justify-center">
                        {cartItem.quantity}
                      </div>
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${product.name}`}
                        onClick={() => updateCartQuantity(setCart, index, -1)}
                        className="w-full aspect-square flex items-center justify-center p-0"
                      >
                        <Minus className="w-full h-auto aspect-square" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-row h-[20%]">
                <div className="w-[60%] h-full bg-[pink] flex flex-row justify-between items-end">
                  <div className="flex flex-row gap-[0.5em]">
                    {omittedPrice && (
                      <p className="text-current/50 text-[1em] line-through">
                        ${omittedPrice.toFixed(2)}
                      </p>
                    )}
                    <p className="italic">
                      {price != null ? `$${price.toFixed(2)}` : "pending..."}
                    </p>
                  </div>
                  {discountPercentage && (
                    <span className="h-full flex items-center bg-alert-background text-alert-foreground text-[0.85em] py-1 px-4 rounded">
                      {discountPercentage}
                    </span>
                  )}
                </div>
                <div className="text-[1.3em] w-[40%] h-full bg-[green] flex items-end justify-end">
                  <div className="flex items-center">
                    {price != null ? (
                      <>
                        <DollarSignIcon className="w-[0.8em] h-auto aspect-square" />
                        <span>{(cartItem.quantity * price).toFixed(2)}</span>
                      </>
                    ) : (
                      <span>pending...</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}
