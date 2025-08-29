import React from "react";

import { useState } from "react";
import {
  CreditCard,
  Smartphone,
  Wallet,
  Building2,
  Lock,
  ArrowLeft,
  Check,
  Shield,
  Eye,
  EyeOff,
  Star,
  MapPin,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { RadioGroup, RadioGroupItem } from "../components/ui/radio-group";
import { Separator } from "../components/ui/separator";
import { Badge } from "../components/ui/badge";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function PaymentPage({ orderDetails, onPaymentComplete, onBack }) {
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("");
  const [selectedUPIOption, setSelectedUPIOption] = useState("");
  const [selectedWallet, setSelectedWallet] = useState("");
  const [selectedBank, setSelectedBank] = useState("");
  const [showCardDetails, setShowCardDetails] = useState(false);
  const [cardNumber, setCardNumber] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [cvv, setCvv] = useState("");
  const [cardName, setCardName] = useState("");
  const [showCvv, setShowCvv] = useState(false);
  const [upiId, setUpiId] = useState("");
  const [processing, setProcessing] = useState(false);

  // Add flag to simulate commission being ready
  const commissionReady = !!orderDetails;

  const upiOptions = [
    {
      id: "phonepe",
      name: "PhonePe",
      icon: "📱",
      color: "from-purple-500 to-indigo-500",
    },
    {
      id: "googlepay",
      name: "Google Pay",
      icon: "🔵",
      color: "from-blue-500 to-cyan-500",
    },
    {
      id: "paytm",
      name: "Paytm",
      icon: "💙",
      color: "from-blue-600 to-blue-700",
    },
    {
      id: "amazonpay",
      name: "Amazon Pay",
      icon: "🟧",
      color: "from-orange-500 to-yellow-500",
    },
    {
      id: "custom",
      name: "Enter UPI ID",
      icon: "🆔",
      color: "from-gray-500 to-gray-600",
    },
  ];

  const walletOptions = [
    { id: "paytm", name: "Paytm Wallet", icon: "💙", balance: "₹2,450" },
    { id: "mobikwik", name: "MobiKwik", icon: "🔴", balance: "₹1,200" },
    { id: "freecharge", name: "FreeCharge", icon: "🟢", balance: "₹850" },
    { id: "amazonpay", name: "Amazon Pay", icon: "🟧", balance: "₹3,100" },
  ];

  const bankOptions = [
    { id: "sbi", name: "State Bank of India", icon: "🏛️" },
    { id: "hdfc", name: "HDFC Bank", icon: "🏦" },
    { id: "icici", name: "ICICI Bank", icon: "🏛️" },
    { id: "axis", name: "Axis Bank", icon: "🏦" },
    { id: "kotak", name: "Kotak Mahindra Bank", icon: "🏛️" },
    { id: "pnb", name: "Punjab National Bank", icon: "🏦" },
  ];

  const handlePayment = async () => {
    if (!selectedPaymentMethod) return;

    setProcessing(true);

    try {
      setTimeout(() => {
        setProcessing(false);
        if (typeof onPaymentComplete === "function") {
          onPaymentComplete();
        }
      }, 3000);
    } catch (error) {
      console.error("Payment processing error:", error);
      setProcessing(false);
    }
  };

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    const match = v.match(/\d{4,16}/g)?.[0] || "";
    return match.match(/.{1,4}/g)?.join(" ") || v;
  };

  const formatExpiryDate = (value) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    return v.length >= 2 ? v.substring(0, 2) + "/" + v.substring(2, 4) : v;
  };

  const mockCommissionData = orderDetails || {
    artist: {
      name: "Marina Rodriguez",
      avatar:
        "https://images.unsplash.com/photo-1488274319148-051ed60a9404?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      rating: 4.9,
      location: "Barcelona, Spain",
    },
    commission: {
      title: "Custom Oil Paint Portrait",
      description: "A beautiful custom portrait in oil paint medium",
      timeline: "14-21 days",
    },
    size: "A3",
    medium: "Oil Paint",
    numberOfHeads: 2,
    totalPrice: 720,
    deliveryAddress: "123 Art Street, Creative City, AC 12345",
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 pt-24">
      <div className="max-w-6xl mx-auto px-4 pb-20">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button
            variant="outline"
            size="icon"
            onClick={onBack}
            className="backdrop-blur-sm bg-white/20 border-white/30 hover:bg-white/40 text-gray-700 rounded-xl"
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div>
            <h1 className="text-4xl text-gray-900 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Secure Payment
            </h1>
            <p className="text-lg text-gray-700">
              Complete your commission payment safely
            </p>
          </div>
        </div>

        {/* Rest of your layout (same as original code) */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Payment Methods - Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Payment Options */}
            <div className="backdrop-blur-sm bg-white/30 border border-white/40 rounded-3xl p-6 shadow-lg">
              <h2 className="text-2xl text-gray-900 mb-6 flex items-center gap-2">
                <Shield className="w-6 h-6 text-green-600" />
                Choose Payment Method
              </h2>

              <RadioGroup
                value={selectedPaymentMethod}
                onValueChange={setSelectedPaymentMethod}
              >
                {/* UPI Payment */}
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 p-4 backdrop-blur-sm bg-white/20 border border-white/30 rounded-2xl hover:bg-white/30 transition-all duration-300">
                    <RadioGroupItem value="upi" id="upi" />
                    <Label
                      htmlFor="upi"
                      className="flex items-center gap-3 cursor-pointer flex-1"
                    >
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-orange-400 to-pink-400 flex items-center justify-center">
                        <Smartphone className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">
                          UPI Payment
                        </div>
                        <div className="text-sm text-gray-600">
                          Pay using PhonePe, GPay, Paytm & more
                        </div>
                      </div>
                    </Label>
                    <Badge className="bg-green-100 text-green-700">
                      Instant
                    </Badge>
                  </div>

                  {selectedPaymentMethod === "upi" && (
                    <div className="ml-6 space-y-4 backdrop-blur-sm bg-white/10 border border-white/20 rounded-2xl p-4">
                      <div className="grid grid-cols-2 gap-3">
                        {upiOptions.map((option) => (
                          <Button
                            key={option.id}
                            variant="ghost"
                            onClick={() => setSelectedUPIOption(option.id)}
                            className={`h-16 p-4 rounded-2xl border transition-all duration-300 ${
                              selectedUPIOption === option.id
                                ? "backdrop-blur-sm bg-purple-500/20 text-purple-700 border-white/40 shadow-lg"
                                : "backdrop-blur-sm bg-white/20 border-white/30 text-gray-700 hover:bg-white/30"
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <span className="text-xl">{option.icon}</span>
                              <span className="font-medium">{option.name}</span>
                            </div>
                          </Button>
                        ))}
                      </div>

                      {selectedUPIOption === "custom" && (
                        <div>
                          <Label className="text-sm font-medium text-gray-900 mb-2 block">
                            Enter UPI ID
                          </Label>
                          <Input
                            value={upiId}
                            onChange={(e) => setUpiId(e.target.value)}
                            placeholder="yourname@upi"
                            className="h-12 backdrop-blur-sm bg-white/20 border-white/30 rounded-xl"
                          />
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Card Payment */}
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 p-4 backdrop-blur-sm bg-white/20 border border-white/30 rounded-2xl hover:bg-white/30 transition-all duration-300">
                    <RadioGroupItem value="card" id="card" />
                    <Label
                      htmlFor="card"
                      className="flex items-center gap-3 cursor-pointer flex-1"
                    >
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-blue-400 to-indigo-400 flex items-center justify-center">
                        <CreditCard className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">
                          Debit / Credit Card
                        </div>
                        <div className="text-sm text-gray-600">
                          Visa, Mastercard, RuPay accepted
                        </div>
                      </div>
                    </Label>
                    <Badge className="bg-blue-100 text-blue-700">Secure</Badge>
                  </div>

                  {selectedPaymentMethod === "card" && (
                    <div className="ml-6 space-y-4 backdrop-blur-sm bg-white/10 border border-white/20 rounded-2xl p-6">
                      <div className="grid grid-cols-1 gap-4">
                        <div>
                          <Label className="text-sm font-medium text-gray-900 mb-2 block">
                            Card Number
                          </Label>
                          <Input
                            value={cardNumber}
                            onChange={(e) =>
                              setCardNumber(formatCardNumber(e.target.value))
                            }
                            placeholder="1234 5678 9012 3456"
                            maxLength={19}
                            className="h-12 backdrop-blur-sm bg-white/20 border-white/30 rounded-xl"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label className="text-sm font-medium text-gray-900 mb-2 block">
                              Expiry Date
                            </Label>
                            <Input
                              value={expiryDate}
                              onChange={(e) =>
                                setExpiryDate(formatExpiryDate(e.target.value))
                              }
                              placeholder="MM/YY"
                              maxLength={5}
                              className="h-12 backdrop-blur-sm bg-white/20 border-white/30 rounded-xl"
                            />
                          </div>
                          <div>
                            <Label className="text-sm font-medium text-gray-900 mb-2 block">
                              CVV
                            </Label>
                            <div className="relative">
                              <Input
                                type={showCvv ? "text" : "password"}
                                value={cvv}
                                onChange={(e) =>
                                  setCvv(
                                    e.target.value
                                      .replace(/\D/g, "")
                                      .slice(0, 4)
                                  )
                                }
                                placeholder="123"
                                className="h-12 backdrop-blur-sm bg-white/20 border-white/30 rounded-xl pr-10"
                              />
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                onClick={() => setShowCvv(!showCvv)}
                                className="absolute right-2 top-1/2 transform -translate-y-1/2 w-6 h-6 text-gray-500 hover:text-gray-700"
                              >
                                {showCvv ? (
                                  <EyeOff className="w-4 h-4" />
                                ) : (
                                  <Eye className="w-4 h-4" />
                                )}
                              </Button>
                            </div>
                          </div>
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-gray-900 mb-2 block">
                            Cardholder Name
                          </Label>
                          <Input
                            value={cardName}
                            onChange={(e) => setCardName(e.target.value)}
                            placeholder="John Doe"
                            className="h-12 backdrop-blur-sm bg-white/20 border-white/30 rounded-xl"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Wallet Payment */}
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 p-4 backdrop-blur-sm bg-white/20 border border-white/30 rounded-2xl hover:bg-white/30 transition-all duration-300">
                    <RadioGroupItem value="wallet" id="wallet" />
                    <Label
                      htmlFor="wallet"
                      className="flex items-center gap-3 cursor-pointer flex-1"
                    >
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-green-400 to-emerald-400 flex items-center justify-center">
                        <Wallet className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">
                          Digital Wallets
                        </div>
                        <div className="text-sm text-gray-600">
                          Pay from your wallet balance
                        </div>
                      </div>
                    </Label>
                    <Badge className="bg-purple-100 text-purple-700">
                      Quick
                    </Badge>
                  </div>

                  {selectedPaymentMethod === "wallet" && (
                    <div className="ml-6 space-y-3 backdrop-blur-sm bg-white/10 border border-white/20 rounded-2xl p-4">
                      {walletOptions.map((wallet) => (
                        <Button
                          key={wallet.id}
                          variant="ghost"
                          onClick={() => setSelectedWallet(wallet.id)}
                          className={`w-full h-16 p-4 rounded-2xl border transition-all duration-300 ${
                            selectedWallet === wallet.id
                              ? "backdrop-blur-sm bg-purple-500/20 text-purple-700 border-white/40 shadow-lg"
                              : "backdrop-blur-sm bg-white/20 border-white/30 text-gray-700 hover:bg-white/30"
                          }`}
                        >
                          <div className="flex items-center justify-between w-full">
                            <div className="flex items-center gap-3">
                              <span className="text-xl">{wallet.icon}</span>
                              <span className="font-medium">{wallet.name}</span>
                            </div>
                            <span className="text-sm text-green-600 font-semibold">
                              {wallet.balance}
                            </span>
                          </div>
                        </Button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Net Banking */}
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 p-4 backdrop-blur-sm bg-white/20 border border-white/30 rounded-2xl hover:bg-white/30 transition-all duration-300">
                    <RadioGroupItem value="netbanking" id="netbanking" />
                    <Label
                      htmlFor="netbanking"
                      className="flex items-center gap-3 cursor-pointer flex-1"
                    >
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-red-400 to-pink-400 flex items-center justify-center">
                        <Building2 className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">
                          Net Banking
                        </div>
                        <div className="text-sm text-gray-600">
                          Pay directly from your bank account
                        </div>
                      </div>
                    </Label>
                    <Badge className="bg-red-100 text-red-700">Trusted</Badge>
                  </div>

                  {selectedPaymentMethod === "netbanking" && (
                    <div className="ml-6 space-y-3 backdrop-blur-sm bg-white/10 border border-white/20 rounded-2xl p-4">
                      <div className="grid grid-cols-2 gap-3">
                        {bankOptions.map((bank) => (
                          <Button
                            key={bank.id}
                            variant="ghost"
                            onClick={() => setSelectedBank(bank.id)}
                            className={`h-16 p-4 rounded-2xl border transition-all duration-300 ${
                              selectedBank === bank.id
                                ? "backdrop-blur-sm bg-purple-500/20 text-purple-700 border-white/40 shadow-lg"
                                : "backdrop-blur-sm bg-white/20 border-white/30 text-gray-700 hover:bg-white/30"
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <span className="text-xl">{bank.icon}</span>
                              <span className="font-medium text-sm">
                                {bank.name}
                              </span>
                            </div>
                          </Button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </RadioGroup>
            </div>

            {/* Security Info */}
            <div className="backdrop-blur-sm bg-white/20 border border-white/30 rounded-2xl p-4">
              <div className="flex items-center gap-3 text-sm text-gray-700">
                <Lock className="w-4 h-4 text-green-600" />
                <span>Your payment information is encrypted and secure</span>
              </div>
            </div>
          </div>

          {/* Order Summary - Right Column */}
          <div className="space-y-6">
            {/* Commission Details */}
            <div className="backdrop-blur-sm bg-white/30 border border-white/40 rounded-3xl p-6 shadow-lg">
              <h3 className="text-xl text-gray-900 mb-4">Commission Details</h3>

              {/* Artist Info */}
              <div className="flex items-center gap-3 mb-4 p-3 backdrop-blur-sm bg-white/20 border border-white/30 rounded-xl">
                <div className="w-12 h-12 rounded-full border-2 border-white shadow-lg bg-white p-1">
                  <ImageWithFallback
                    src={mockCommissionData.artist.avatar}
                    alt={mockCommissionData.artist.name}
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">
                    {mockCommissionData.artist.name}
                  </div>
                  <div className="flex items-center gap-1 text-sm text-gray-600">
                    <Star className="w-3 h-3 text-yellow-500 fill-current" />
                    <span>{mockCommissionData.artist.rating}</span>
                    <span>•</span>
                    <MapPin className="w-3 h-3" />
                    <span>{mockCommissionData.artist.location}</span>
                  </div>
                </div>
              </div>

              {/* Commission Info */}
              <div className="space-y-3">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">
                    {mockCommissionData.commission.title}
                  </h4>
                  <p className="text-sm text-gray-600 mb-2">
                    {mockCommissionData.commission.description}
                  </p>
                </div>

                <Separator className="bg-white/30" />

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Size:</span>
                    <span className="text-gray-900">
                      {mockCommissionData.size}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Medium:</span>
                    <span className="text-gray-900">
                      {mockCommissionData.medium}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subjects:</span>
                    <span className="text-gray-900">
                      {mockCommissionData.numberOfHeads}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Timeline:</span>
                    <span className="text-gray-900">
                      {mockCommissionData.commission.timeline}
                    </span>
                  </div>
                </div>

                <Separator className="bg-white/30" />

                {/* Price Breakdown */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Commission Price:</span>
                    <span className="text-gray-900">
                      ${mockCommissionData.totalPrice}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Processing Fee:</span>
                    <span className="text-gray-900">$15</span>
                  </div>
                  <Separator className="bg-white/30" />
                  <div className="flex justify-between font-semibold text-lg">
                    <span className="text-gray-900">Total:</span>
                    <span className="text-purple-600">
                      ${mockCommissionData.totalPrice + 15}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Delivery Address */}
            <div className="backdrop-blur-sm bg-white/30 border border-white/40 rounded-3xl p-6 shadow-lg">
              <h3 className="text-lg text-gray-900 mb-3">Delivery Address</h3>
              <div className="backdrop-blur-sm bg-white/20 border border-white/30 rounded-xl p-3">
                <p className="text-sm text-gray-700">
                  {mockCommissionData.deliveryAddress}
                </p>
              </div>
            </div>
            {/* Payment Button */}
            <Button
              onClick={handlePayment}
              disabled={
                !commissionReady || !selectedPaymentMethod || processing
              }
              className="w-full h-14 text-lg bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-2xl shadow-lg shadow-purple-200/30 hover:shadow-xl hover:shadow-purple-200/40 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {processing ? (
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Processing Payment...
                </div>
              ) : (
                <>
                  <Lock className="w-5 h-5 mr-3" />
                  Pay ${mockCommissionData.totalPrice + 15}
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
export default PaymentPage;
