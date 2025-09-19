// src/pages/HireMePage.jsx
import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import {
  Star,
  Upload,
  Info,
  Calculator,
  Send,
  MapPin,
  Clock,
  Award,
  Plus,
  Minus,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "../components/ui/dialog";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { authFetch } from "../lib/authFetch.js"; // your helper that sets token

import { submitCommission } from "../lib/commissionFlow.js";

// keep your mockArtist & pricing data (unchanged)
const mockArtist = {
  id: "1",
  name: "Marina Rodriguez",
  avatar:
    "https://images.unsplash.com/photo-1488274319148-051ed60a9404?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
  rating: 4.9,
  reviews: 156,
  responseTime: "2 hours",
  completedOrders: 234,
  location: "Barcelona, Spain",
  isVerified: true,
};

const sizePricing = {
  A5: { base: 150, label: 'A5 (5.8" × 8.3")' },
  A4: { base: 200, label: 'A4 (8.3" × 11.7")' },
  A3: { base: 300, label: 'A3 (11.7" × 16.5")' },
  A2: { base: 450, label: 'A2 (16.5" × 23.4")' },
  A1: { base: 650, label: 'A1 (23.4" × 33.1")' },
  A0: { base: 900, label: 'A0 (33.1" × 46.8")' },
};

const mediumMultipliers = {
  Charcoal: 1.0,
  Watercolor: 1.2,
  Canvas: 1.5,
  Sketch: 0.8,
  "Digital Art": 1.3,
  "Oil Paint": 1.8,
};

const pastProjects = [
  /* your list (unchanged) */
  {
    id: "1",
    title: "Custom Portrait",
    image:
      "https://images.unsplash.com/photo-1575995874161-325b260c9b1c?q=80&w=1080",
    medium: "Oil Paint",
    size: "A3",
  },
];

export function HireMePage({ onClose, onProceedToPayment }) {
  const navigate = useNavigate();
  const location = useLocation();
  const qc = useQueryClient();

  // If About page did: navigate('/hire', { state: { artist } })
  const preloadedArtist = location?.state?.artist ?? null;
  const artistId =
    preloadedArtist?.id ??
    new URLSearchParams(window.location.search).get("artistId");

  // React Query: hydrate with initialData to render instantly, but still fetch/validate
  const {
    data: artistData,
    isLoading: artistLoading,
    isError: artistError,
  } = useQuery({
    queryKey: ["artist", artistId],
    queryFn: async ({ queryKey }) => {
      const [, id] = queryKey;
      // authFetch will add token header internally
      return await authFetch(`/api/artists/${id}`, { method: "GET" });
    },
    enabled: !!artistId,
    initialData: preloadedArtist ?? undefined, // instant UI if available
    staleTime: 1000 * 20, // 20s "fresh" window (tweak for your product)
    refetchOnMount: "ifStale", // revalidate if stale
  });
  // console.log(artistData.__raw.userId._id);user id

  // Local form state
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedMedium, setSelectedMedium] = useState("");
  const [numberOfHeads, setNumberOfHeads] = useState(1);
  const [referenceImage, setReferenceImage] = useState(null);
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [summary, setSummary] = useState("");
  const [showSizeChart, setShowSizeChart] = useState(false);
  const [formError, setFormError] = useState(null);

  // Compute price helper
  const calculatePrice = () => {
    if (!selectedSize || !selectedMedium) return 0;
    const basePrice = sizePricing[selectedSize]?.base || 0;
    const mediumMultiplier = mediumMultipliers[selectedMedium] || 1;
    const headsMultiplier =
      numberOfHeads <= 1 ? 1 : 1 + (numberOfHeads - 1) * 0.5;
    return Math.round(basePrice * mediumMultiplier * headsMultiplier);
  };

  // File input handler
  const handleFileUpload = (event) => {
    const file = event.target.files?.[0];
    if (file) setReferenceImage(file);
  };

  // --------- Upload reference image to backend (which uploads to Cloudinary) ----------
  // This function expects your backend to expose a POST /api/uploads endpoint that accepts
  // multipart/form-data and returns { url: 'https://res.cloudinary.com/...', publicId: '...' }.
  // If your backend uses a different path, change it here.
  const uploadReferenceImage = async (file) => {
    if (!file) return null;
    const fd = new FormData();
    fd.append("file", file);
    // Do not set Content-Type header — browser will set proper boundary for FormData
    const token = localStorage.getItem("token");
    const res = await fetch(`/api/uploads`, {
      method: "POST",
      body: fd,
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    if (!res.ok) {
      const txt = await res.text().catch(() => null);
      throw new Error(
        `Upload failed: ${res.status} ${res.statusText} ${txt || ""}`
      );
    }
    const json = await res.json();
    // Expecting json.url or json.secure_url
    return json.url ?? json.secure_url ?? json.secureUrl ?? null;
  };

  // --------- Mutation: create hire request ----------
  const createHireMutation = useMutation({
    mutationFn: async (payload) => {
      // payload should be JSON serializable (reference image already uploaded)
      return await authFetch("/api/hire", {
        method: "POST",
        body: JSON.stringify(payload),
      });
    },
    onSuccess: (data) => {
      // optional: invalidate queries or prefetch new requests, notify user, etc.
      qc.invalidateQueries({ queryKey: ["hireRequests"] }); // example
    },
  });

  // Submit flow:
  // 1) validate form fields client-side
  // 2) if referenceImage exists -> upload to /api/uploads
  // 3) send POST /api/hire with JSON payload including uploadedUrl
  const handleSubmit = async () => {
    setFormError(null);
    try {
      // prepare a minimal formData object
      const fd = {
        title: `Commission: ${selectedMedium} (${selectedSize})`,
        description: summary,
        size: selectedSize,
        medium: selectedMedium,
        numberOfHeads,
        deliveryAddress,
        totalPrice: calculatePrice(),
        currency: "INR",
      };
      const resolveOwnerId = (a, fallback) => {
        // a might be:
        // - ArtistProfile with populated userId object (a.userId._id OR a.__raw.userId._id)
        // - ArtistProfile with userId as string
        // - User object directly (a._id)
        // - legacy a.id
        if (!a) return fallback;
        // optional nested raw wrapper
        if (a.__raw && a.__raw.userId && a.__raw.userId._id)
          return String(a.__raw.userId._id);
        if (a.userId && typeof a.userId === "object" && a.userId._id)
          return String(a.userId._id);
        if (a.userId && typeof a.userId === "string") return String(a.userId);
        if (a.user && a.user._id) return String(a.user._id);
        if (a._id) return String(a._id);
        if (a.id) return String(a.id);
        return fallback;
      };
      const resolvedOwnerId = resolveOwnerId(artist, artistId);

      if (!resolvedOwnerId) {
        throw new Error("Cannot determine artist owner id — aborting");
      }
      // show a progress bar either by setState from onUploadProgress
      const result = await submitCommission({
        artistId: resolvedOwnerId,
        artistObj: artist,     // artist from preloaded query
        file: referenceImage, // may be null
        formData: fd,
        onUploadProgress: (p) => {
          // update UI: setUploadPercent(p);
          console.log("upload", p);
        },
      });

      console.log("Hire created:", result);
      // navigate or show success
      navigate("/request?status=submitted");
    } catch (err) {
      console.error("submit failed", err);
      setFormError(err.message || "Failed to submit");
    }
  };

  // Use artistData (server or preloaded). Fallback to mockArtist for visual safety.
  const artist = artistData ?? preloadedArtist ?? mockArtist;

  // ---------- UI Render (kept mostly as your original layout, but using `artist`) ----------
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 pt-24">
      <div className="max-w-7xl mx-auto px-4 pb-20">
        {/* Header / any error */}
        {createHireMutation.isError && (
          <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700">
            Failed to create hire request: {createHireMutation.error?.message}
          </div>
        )}
        {formError && (
          <div className="mb-4 p-3 rounded-lg bg-yellow-50 border border-yellow-200 text-yellow-700">
            {formError}
          </div>
        )}

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            {/* Artist Profile */}
            <div className="backdrop-blur-sm bg-white/30 border border-white/40 rounded-3xl p-6 shadow-lg">
              <div className="flex items-center gap-4 mb-4">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full border-3 border-white shadow-lg bg-white p-1">
                    <ImageWithFallback
                      src={artist.avatar}
                      alt={artist.name}
                      className="w-full h-full rounded-full object-cover"
                    />
                  </div>
                  {artist.isVerified && (
                    <div className="absolute -bottom-1 -right-1 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-full p-1 border-2 border-white shadow-lg">
                      <Star className="w-3 h-3 text-white fill-current" />
                    </div>
                  )}
                </div>
                <div>
                  <h2 className="text-xl text-gray-900">{artist.name}</h2>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="font-semibold">
                        {Number(artist.rating ?? 0).toFixed(1)}
                      </span>
                      <span>
                        ({artist.reviews ?? artist.completedOrders ?? 0}{" "}
                        reviews)
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-gray-600 mt-1">
                    <MapPin className="w-3 h-3" />
                    <span>{artist.location}</span>
                  </div>
                </div>
              </div>
{/* ${API_BASE} */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/20">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-green-600 mb-1">
                    <Clock className="w-4 h-4" />
                    <span className="font-semibold">
                      {artist.responseTime ?? mockArtist.responseTime}
                    </span>
                  </div>
                  <div className="text-xs text-gray-600">Avg. Response</div>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-blue-600 mb-1">
                    <Award className="w-4 h-4" />
                    <span className="font-semibold">
                      {artist.completedOrders ?? mockArtist.completedOrders}
                    </span>
                  </div>
                  <div className="text-xs text-gray-600">Completed Orders</div>
                </div>
              </div>
            </div>

            {/* Size Selection */}
            <div className="backdrop-blur-sm bg-white/30 border border-white/40 rounded-3xl p-6 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <Label className="text-lg text-gray-900">Select Size</Label>
                <Dialog open={showSizeChart} onOpenChange={setShowSizeChart}>
                  <DialogTrigger asChild>
                    <Button
                      variant="outline"
                      size="sm"
                      className="backdrop-blur-sm bg-white/20 border-white/30 hover:bg-white/40 text-gray-700 rounded-xl"
                    >
                      <Info className="w-4 h-4 mr-2" />
                      Size Chart
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="backdrop-blur-xl bg-white/40 border border-white/50">
                    <DialogHeader>
                      <DialogTitle>Size Chart Reference</DialogTitle>
                      <DialogDescription>
                        Choose the perfect size for your custom artwork
                        commission.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-3">
                      {Object.entries(sizePricing).map(([size, details]) => (
                        <div
                          key={size}
                          className="flex justify-between items-center p-3 backdrop-blur-sm bg-white/20 border border-white/30 rounded-xl"
                        >
                          <span className="font-semibold">{size}</span>
                          <span className="text-gray-600">{details.label}</span>
                        </div>
                      ))}
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {Object.entries(sizePricing).map(([size, details]) => (
                  <Button
                    key={size}
                    variant="ghost"
                    onClick={() => setSelectedSize(size)}
                    className={`p-4 h-auto rounded-2xl border transition-all duration-300 ${
                      selectedSize === size
                        ? "backdrop-blur-sm bg-purple-500/20 text-purple-700 border-white/40 shadow-lg"
                        : "backdrop-blur-sm bg-white/20 border-white/30 text-gray-700 hover:bg-white/30"
                    }`}
                  >
                    <div className="text-center">
                      <div className="font-semibold mb-1">{size}</div>
                      <div className="text-xs opacity-70">${details.base}</div>
                    </div>
                  </Button>
                ))}
              </div>
            </div>

            {/* Medium Selection */}
            <div className="backdrop-blur-sm bg-white/30 border border-white/40 rounded-3xl p-6 shadow-lg">
              <Label className="text-lg text-gray-900 mb-4 block">
                Select Medium
              </Label>
              <Select value={selectedMedium} onValueChange={setSelectedMedium}>
                <SelectTrigger className="h-12 backdrop-blur-sm bg-white/20 border-white/30 rounded-2xl">
                  <SelectValue placeholder="Choose your preferred medium" />
                </SelectTrigger>
                <SelectContent className="backdrop-blur-xl bg-white/40 border border-white/50">
                  {Object.entries(mediumMultipliers).map(
                    ([medium, multiplier]) => (
                      <SelectItem
                        key={medium}
                        value={medium}
                        className="hover:bg-white/30"
                      >
                        <div className="flex justify-between items-center w-full">
                          <span>{medium}</span>
                          <span className="text-sm text-gray-600 ml-4">
                            +{Math.round((multiplier - 1) * 100)}%
                          </span>
                        </div>
                      </SelectItem>
                    )
                  )}
                </SelectContent>
              </Select>
            </div>

            {/* Reference Image Upload */}
            <div className="backdrop-blur-sm bg-white/30 border border-white/40 rounded-3xl p-6 shadow-lg">
              <Label className="text-lg text-gray-900 mb-4 block">
                Reference Image
              </Label>
              <div
                className="border-2 border-dashed border-white/40 rounded-2xl p-8 text-center backdrop-blur-sm bg-white/10 hover:bg-white/20 transition-all duration-300 cursor-pointer"
                onClick={() => document.getElementById("file-upload")?.click()}
              >
                <Upload className="w-12 h-12 text-gray-500 mx-auto mb-4" />
                {referenceImage ? (
                  <div>
                    <p className="text-gray-700 mb-1">
                      File uploaded: {referenceImage.name}
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      className="backdrop-blur-sm bg-white/20 border-white/30 hover:bg-white/40 text-gray-700 rounded-xl"
                    >
                      Change File
                    </Button>
                  </div>
                ) : (
                  <div>
                    <p className="text-gray-700 mb-2">
                      Upload your reference image
                    </p>
                    <p className="text-sm text-gray-500">
                      Click to browse or drag and drop
                    </p>
                  </div>
                )}
                <input
                  id="file-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </div>
            </div>

            {/* Number of Heads */}
            <div className="backdrop-blur-sm bg-white/30 border border-white/40 rounded-3xl p-6 shadow-lg">
              <Label className="text-lg text-gray-900 mb-4 block">
                Number of Heads/Subjects
              </Label>
              <div className="flex items-center gap-4">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() =>
                    setNumberOfHeads(Math.max(1, numberOfHeads - 1))
                  }
                  className="backdrop-blur-sm bg-white/20 border-white/30 hover:bg-white/40 text-gray-700 rounded-xl"
                >
                  <Minus className="w-4 h-4" />
                </Button>
                <div className="flex-1 text-center">
                  <div className="backdrop-blur-sm bg-white/20 border border-white/30 rounded-xl p-3">
                    <span className="text-xl font-semibold text-gray-900">
                      {numberOfHeads}
                    </span>
                    <p className="text-sm text-gray-600">
                      {numberOfHeads > 1 &&
                        `+${Math.round(
                          (numberOfHeads - 1) * 50
                        )}% additional cost`}
                    </p>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() =>
                    setNumberOfHeads(Math.min(6, numberOfHeads + 1))
                  }
                  className="backdrop-blur-sm bg-white/20 border-white/30 hover:bg-white/40 text-gray-700 rounded-xl"
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Delivery Address */}
            <div className="backdrop-blur-sm bg-white/30 border border-white/40 rounded-3xl p-6 shadow-lg">
              <Label className="text-lg text-gray-900 mb-4 block">
                Delivery Address
              </Label>
              <Input
                value={deliveryAddress}
                onChange={(e) => setDeliveryAddress(e.target.value)}
                placeholder="Enter your complete delivery address"
                className="h-12 backdrop-blur-sm bg-white/20 border-white/30 rounded-2xl placeholder:text-gray-500"
              />
            </div>

            {/* Summary */}
            <div className="backdrop-blur-sm bg-white/30 border border-white/40 rounded-3xl p-6 shadow-lg">
              <Label className="text-lg text-gray-900 mb-4 block">
                Additional Notes & Requirements
              </Label>
              <Textarea
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Describe your vision, any specific requirements, preferred timeline, or special instructions..."
                className="min-h-[120px] backdrop-blur-sm bg-white/20 border-white/30 rounded-2xl placeholder:text-gray-500 resize-none"
              />
            </div>

            {/* Estimated Price */}
            <div className="backdrop-blur-sm bg-white/30 border border-white/40 rounded-3xl p-6 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-gray-600" />
                  <Label className="text-lg text-gray-900">
                    Estimated Price
                  </Label>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-gray-900 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    ${calculatePrice().toLocaleString()}
                  </div>
                  <p className="text-sm text-gray-600">Final price may vary</p>
                </div>
              </div>

              {selectedSize && selectedMedium && (
                <div className="backdrop-blur-sm bg-white/20 border border-white/30 rounded-xl p-4">
                  <h4 className="font-semibold text-gray-900 mb-2">
                    Price Breakdown:
                  </h4>
                  <div className="space-y-1 text-sm text-gray-700">
                    <div className="flex justify-between">
                      <span>Base price ({selectedSize}):</span>
                      <span>${sizePricing[selectedSize]?.base || 0}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Medium ({selectedMedium}):</span>
                      <span>
                        {Math.round(
                          (mediumMultipliers[selectedMedium] - 1) * 100
                        )}
                        % multiplier
                      </span>
                    </div>
                    {numberOfHeads > 1 && (
                      <div className="flex justify-between">
                        <span>Additional subjects ({numberOfHeads - 1}):</span>
                        <span>+{Math.round((numberOfHeads - 1) * 50)}%</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Send Request Button */}
            <Button
              onClick={handleSubmit}
              disabled={
                !selectedSize ||
                !selectedMedium ||
                !deliveryAddress ||
                createHireMutation.isLoading
              }
              className="w-full h-14 text-lg bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-2xl shadow-lg shadow-purple-200/30 hover:shadow-xl hover:shadow-purple-200/40 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-5 h-5 mr-3" />
              {createHireMutation.isLoading
                ? "Sending..."
                : "Send Commission Request"}
            </Button>
          </div>

          {/* Right Column - Gallery and Stats */}
          <div className="backdrop-blur-sm bg-white/30 border border-white/40 rounded-3xl p-6 shadow-lg">
            <h3 className="text-2xl text-gray-900 mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Past Projects by {artist.name}
            </h3>

            <div className="grid grid-cols-2 gap-6">
              {pastProjects.map((project) => (
                <div key={project.id} className="group relative">
                  <div className="backdrop-blur-sm bg-white/20 border border-white/30 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
                    <div className="relative overflow-hidden">
                      <ImageWithFallback
                        src={project.image}
                        alt={project.title}
                        className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-4">
                      <h4 className="text-gray-900 text-sm font-medium">
                        {project.title}
                      </h4>
                      <div className="flex justify-between text-xs text-gray-600 mt-1">
                        <span>{project.medium}</span>
                        <span>{project.size} size</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="mt-8 backdrop-blur-sm bg-white/20 border border-white/30 rounded-2xl p-6">
              <h4 className="text-lg text-gray-900 mb-4">
                Why Choose {artist.name}?
              </h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600 mb-1">
                    234
                  </div>
                  <div className="text-sm text-gray-600">Happy Customers</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-pink-600 mb-1">
                    4.9★
                  </div>
                  <div className="text-sm text-gray-600">Average Rating</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600 mb-1">
                    2hrs
                  </div>
                  <div className="text-sm text-gray-600">Response Time</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600 mb-1">
                    100%
                  </div>
                  <div className="text-sm text-gray-600">Satisfaction</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HireMePage;
