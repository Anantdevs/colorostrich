import React from "react";
import { useState } from "react";
import {
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  Tag,
  Truck,
  Shield,
} from "lucide-react";
import { Button } from "../components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Separator } from "../components/ui/separator";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const mockCartItems = [
  {
    id: "1",
    type: "course",
    name: "Watercolor Landscapes for Beginners",
    price: 89,
    originalPrice: 120,
    image:
      "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    quantity: 1,
  },
  {
    id: "2",
    type: "stationery",
    name: "Professional Watercolor Set - 24 Colors",
    price: 45.99,
    originalPrice: 59.99,
    image:
      "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    quantity: 2,
    variantName: "24 Colors",
  },
  {
    id: "3",
    type: "stationery",
    name: "Professional Brush Set - 12 Pieces",
    price: 28.5,
    originalPrice: 35.0,
    image:
      "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    quantity: 1,
  },
];

export function CartPage({
  cartItems = mockCartItems,
  onUpdateQuantity,
  onRemoveItem,
  onApplyPromo,
  onCheckout,
}) {
  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState(null);

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const originalTotal = cartItems.reduce(
    (sum, item) => sum + (item.originalPrice || item.price) * item.quantity,
    0
  );
  const savings = originalTotal - subtotal;

  const promoDiscount = appliedPromo
    ? subtotal * (appliedPromo.discount / 100)
    : 0;
  const shipping = subtotal > 50 ? 0 : 9.99;
  const tax = (subtotal - promoDiscount) * 0.08; // 8% tax
  const total = subtotal - promoDiscount + shipping + tax;

  const handleApplyPromo = () => {
    if (promoCode.toLowerCase() === "save10") {
      setAppliedPromo({ code: promoCode, discount: 10 });
      onApplyPromo?.(promoCode);
    } else if (promoCode.toLowerCase() === "art20") {
      setAppliedPromo({ code: promoCode, discount: 20 });
      onApplyPromo?.(promoCode);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 pt-24">
        <div className="max-w-4xl mx-auto px-4 pb-20">
          <div className="text-center">
            <div className="backdrop-blur-md bg-white/40 border border-white/50 rounded-3xl p-12 shadow-xl">
              <ShoppingBag className="w-24 h-24 text-gray-400 mx-auto mb-6" />
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                Your Cart is Empty
              </h1>
              <p className="text-lg text-gray-600 mb-8">
                Start shopping to add courses and art supplies to your cart
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-xl">
                  Browse Courses
                </Button>
                <Button
                  variant="outline"
                  className="backdrop-blur-sm bg-white/40 border-white/60 text-gray-700 hover:bg-white/60 rounded-xl"
                >
                  Shop Art Supplies
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 pt-24">
      <div className="max-w-7xl mx-auto px-4 pb-20">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
            Shopping Cart
          </h1>
          <p className="text-lg text-gray-600">
            {cartItems.length} item{cartItems.length !== 1 ? "s" : ""} in your
            cart
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {savings > 0 && (
              <div className="backdrop-blur-md bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-200/50 rounded-2xl p-4">
                <div className="flex items-center gap-3">
                  <Tag className="w-5 h-5 text-green-600" />
                  <span className="font-semibold text-green-800">
                    You're saving ${savings.toFixed(2)} on this order!
                  </span>
                </div>
              </div>
            )}

            {cartItems.map((item) => (
              <Card
                key={item.id}
                className="backdrop-blur-md bg-white/40 border border-white/50 shadow-lg"
              >
                <CardContent className="p-6">
                  <div className="flex gap-6">
                    <div className="w-24 h-24 flex-shrink-0 rounded-xl overflow-hidden">
                      <ImageWithFallback
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-1">
                            {item.name}
                          </h3>
                          <div className="flex items-center gap-2">
                            <Badge
                              className={
                                item.type === "course"
                                  ? "bg-blue-100 text-blue-700"
                                  : "bg-purple-100 text-purple-700"
                              }
                            >
                              {item.type === "course" ? "Course" : "Art Supply"}
                            </Badge>
                            {item.variantName && (
                              <Badge variant="outline" className="bg-white/50">
                                {item.variantName}
                              </Badge>
                            )}
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => onRemoveItem?.(item.id)}
                          className="text-gray-400 hover:text-red-500"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-lg font-bold text-purple-600">
                            ${item.price}
                          </span>
                          {item.originalPrice &&
                            item.originalPrice > item.price && (
                              <span className="text-sm text-gray-500 line-through">
                                ${item.originalPrice}
                              </span>
                            )}
                        </div>

                        {item.type === "stationery" ? (
                          <div className="flex items-center border border-white/40 rounded-xl backdrop-blur-sm bg-white/30">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() =>
                                onUpdateQuantity?.(
                                  item.id,
                                  Math.max(1, item.quantity - 1)
                                )
                              }
                              className="rounded-l-xl rounded-r-none h-8 w-8 p-0"
                            >
                              <Minus className="w-3 h-3" />
                            </Button>
                            <span className="px-3 py-1 text-sm font-semibold min-w-[40px] text-center">
                              {item.quantity}
                            </span>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() =>
                                onUpdateQuantity?.(item.id, item.quantity + 1)
                              }
                              className="rounded-r-xl rounded-l-none h-8 w-8 p-0"
                            >
                              <Plus className="w-3 h-3" />
                            </Button>
                          </div>
                        ) : (
                          <div className="text-sm text-gray-600">
                            Digital Course • Qty: {item.quantity}
                          </div>
                        )}
                      </div>

                      {item.quantity > 1 && (
                        <div className="mt-2 text-sm text-gray-600">
                          Subtotal: ${(item.price * item.quantity).toFixed(2)}
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Order Summary */}
          <div className="space-y-6">
            {/* Promo Code */}
            <Card className="backdrop-blur-md bg-white/40 border border-white/50 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Tag className="w-5 h-5 text-purple-600" />
                  Promo Code
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="Enter promo code"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="backdrop-blur-sm bg-white/30 border-white/40"
                  />
                  <Button
                    onClick={handleApplyPromo}
                    variant="outline"
                    className="backdrop-blur-sm bg-white/30 border-white/40 hover:bg-white/50"
                  >
                    Apply
                  </Button>
                </div>
                {appliedPromo && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-green-600 font-medium">
                      {appliedPromo.code} applied ({appliedPromo.discount}% off)
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setAppliedPromo(null)}
                      className="text-red-500 hover:text-red-600 p-0 h-auto"
                    >
                      Remove
                    </Button>
                  </div>
                )}
                <div className="text-xs text-gray-600">
                  Try: SAVE10 for 10% off or ART20 for 20% off
                </div>
              </CardContent>
            </Card>

            {/* Order Summary */}
            <Card className="backdrop-blur-md bg-white/40 border border-white/50 shadow-xl">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal:</span>
                    <span className="text-gray-900">
                      ${subtotal.toFixed(2)}
                    </span>
                  </div>

                  {savings > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Savings:</span>
                      <span>-${savings.toFixed(2)}</span>
                    </div>
                  )}

                  {appliedPromo && (
                    <div className="flex justify-between text-green-600">
                      <span>Promo ({appliedPromo.code}):</span>
                      <span>-${promoDiscount.toFixed(2)}</span>
                    </div>
                  )}

                  <div className="flex justify-between">
                    <span className="text-gray-600">Shipping:</span>
                    <span className="text-gray-900">
                      {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-600">Tax:</span>
                    <span className="text-gray-900">${tax.toFixed(2)}</span>
                  </div>

                  <Separator className="bg-white/40" />

                  <div className="flex justify-between text-lg font-semibold">
                    <span className="text-gray-900">Total:</span>
                    <span className="text-purple-600">${total.toFixed(2)}</span>
                  </div>
                </div>

                <Button
                  onClick={onCheckout}
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-xl h-12 font-semibold"
                >
                  Proceed to Checkout
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>

                <div className="pt-4 space-y-3 text-sm">
                  <div className="flex items-center gap-3 text-gray-600">
                    <Truck className="w-4 h-4 text-green-600" />
                    <span>
                      {shipping === 0
                        ? "Free shipping included"
                        : "Free shipping on orders over $50"}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-600">
                    <Shield className="w-4 h-4 text-blue-600" />
                    <span>Secure checkout & money-back guarantee</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="backdrop-blur-md bg-white/40 border border-white/50 shadow-xl">
              <CardContent className="p-6 text-center">
                <h3 className="font-semibold text-gray-900 mb-2">
                  Keep Shopping
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  Discover more courses and art supplies
                </p>
                <div className="space-y-2">
                  <Button
                    variant="outline"
                    className="w-full backdrop-blur-sm bg-white/30 border-white/40 hover:bg-white/50 rounded-xl"
                  >
                    Browse Courses
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full backdrop-blur-sm bg-white/30 border-white/40 hover:bg-white/50 rounded-xl"
                  >
                    Shop Art Supplies
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartPage;
