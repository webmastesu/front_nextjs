"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Upload, CreditCard, Building2, Wallet, Smartphone, X, CheckCircle2, Copy, Check } from "lucide-react"
import { Spinner } from "@/components/ui/spinner"
import { API_BASE_URL } from "@/lib/api"
import { useToast } from "@/hooks/use-toast"
import { useCurrency } from "@/hooks/use-currency"

interface Payment {
  id: number
  type: string
  name: string
  account_info: string
  account_name: string
  order: number
}

interface OrderFormProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  itemId: number
  itemName: string
  itemPrice: number
  itemPriceMMK?: number
  itemPriceTHB?: number
  gameId: number
}

export function OrderForm({ open, onOpenChange, itemId, itemName, itemPrice, itemPriceMMK, itemPriceTHB, gameId }: OrderFormProps) {
  const [payments, setPayments] = useState<Payment[]>([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [gameIdInput, setGameIdInput] = useState("")
  const [accountNameInput, setAccountNameInput] = useState("")
  const [paymentProof, setPaymentProof] = useState<File | null>(null)
  const [paymentProofPreview, setPaymentProofPreview] = useState<string | null>(null)
  const [copiedPaymentId, setCopiedPaymentId] = useState<number | null>(null)
  const { toast } = useToast()
  const { formatPrice, currency } = useCurrency()

  useEffect(() => {
    if (open) {
      fetchPayments()
      setGameIdInput("")
      setAccountNameInput("")
      setPaymentProof(null)
      setPaymentProofPreview(null)
      setCopiedPaymentId(null)
    }
  }, [open])

  const fetchPayments = async () => {
    try {
      setLoading(true)
      const response = await fetch(`${API_BASE_URL}/payments`)
      const data = await response.json()
      setPayments(data.data || [])
    } catch (error) {
      console.error("Error fetching payments:", error)
      toast({
        title: "Error",
        description: "Failed to load payment methods",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // Validate file type
      if (!file.type.startsWith("image/")) {
        toast({
          title: "Invalid file",
          description: "Please upload an image file",
          variant: "destructive",
        })
        return
      }
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        toast({
          title: "File too large",
          description: "Please upload an image smaller than 5MB",
          variant: "destructive",
        })
        return
      }
      setPaymentProof(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setPaymentProofPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const removePaymentProof = () => {
    setPaymentProof(null)
    setPaymentProofPreview(null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!gameIdInput.trim()) {
      toast({
        title: "Validation Error",
        description: "Please enter your Game ID",
        variant: "destructive",
      })
      return
    }

    if (!paymentProof) {
      toast({
        title: "Validation Error",
        description: "Please upload payment proof screenshot",
        variant: "destructive",
      })
      return
    }

    try {
      setSubmitting(true)
      
      // Create FormData for file upload
      const formData = new FormData()
      formData.append("item_id", itemId.toString())
      formData.append("game_id", gameIdInput.trim())
      if (accountNameInput.trim()) {
        formData.append("account_name", accountNameInput.trim())
      }
      formData.append("price", itemPrice.toString())
      formData.append("currency", currency)
      formData.append("payment_proof", paymentProof)

      const response = await fetch(`${API_BASE_URL}/orders`, {
        method: "POST",
        body: formData,
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || "Failed to submit order")
      }

      const data = await response.json()

      toast({
        title: "Order Submitted!",
        description: "Admin မှ စစ်ဆေးနေပါသည်။ မကြာမီချိန်တွင်း ဝယ်ယူထားသည်များ ရောက်ရှိပါမည်။",
        variant: "default",
      })

      // Reset form and close
      setGameIdInput("")
      setAccountNameInput("")
      setPaymentProof(null)
      setPaymentProofPreview(null)
      onOpenChange(false)
    } catch (error: any) {
      console.error("Error submitting order:", error)
      toast({
        title: "Error",
        description: error.message || "Failed to submit order. Please try again.",
        variant: "destructive",
      })
    } finally {
      setSubmitting(false)
    }
  }

  const getPaymentIcon = (type: string) => {
    if (type.includes("bank")) return <Building2 className="h-5 w-5" />
    if (type.includes("pay")) return <Wallet className="h-5 w-5" />
    if (type.includes("mobile")) return <Smartphone className="h-5 w-5" />
    return <CreditCard className="h-5 w-5" />
  }

  const copyToClipboard = async (text: string, paymentId: number) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedPaymentId(paymentId)
      toast({
        title: "Copied!",
        description: "Payment information copied to clipboard",
        variant: "default",
      })
      setTimeout(() => setCopiedPaymentId(null), 2000)
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to copy to clipboard",
        variant: "destructive",
      })
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="glass-card max-w-2xl max-h-[90vh] overflow-y-auto p-0">
        {/* Scrolling Text Banner */}
        <div className="w-full bg-primary border-b border-primary/40 overflow-hidden shadow-[0_0_25px_rgba(0,0,0,0.35)]">
          <div className="flex animate-scroll">
            <div className="flex items-center gap-6 whitespace-nowrap px-6 py-3 text-base md:text-lg font-semibold text-primary-foreground">
              <span className="text-xl">⚡</span>
              <span>အချိန်ကြာနေပါက Contact Button ကို နှိပ်ပီး Admin နှင့်တိုက်ရိုက်ဆက်သွယ်နိုင်ပါသည်</span>
              <span className="text-xl">⚡</span>
              <span>အချိန်ကြာနေပါက Contact Button ကို နှိပ်ပီး Admin နှင့်တိုက်ရိုက်ဆက်သွယ်နိုင်ပါသည်</span>
              <span className="text-xl">⚡</span>
              <span>အချိန်ကြာနေပါက Contact Button ကို နှိပ်ပီး Admin နှင့်တိုက်ရိုက်ဆက်သွယ်နိုင်ပါသည်</span>
            </div>
          </div>
        </div>

        <div className="p-6">
        <DialogHeader>
          <DialogTitle className="text-2xl">Place Order</DialogTitle>
          <div className="mt-2">
            <p className="text-foreground font-medium">{itemName}</p>
            <p className="text-lg font-bold text-primary mt-1">
              {formatPrice({ MMK: itemPriceMMK ?? itemPrice, THB: itemPriceTHB }, itemPrice).text}
            </p>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          {/* Game ID Input */}
          <div className="space-y-2">
            <Label htmlFor="gameId" className="text-base font-semibold">
              Game ID <span className="text-destructive">*</span>
            </Label>
            <Input
              id="gameId"
              type="number"
              placeholder="Enter your Game ID"
              value={gameIdInput}
              onChange={(e) => setGameIdInput(e.target.value)}
              required
              className="h-12"
            />
            <p className="text-xs text-muted-foreground">Enter your in-game ID or username</p>
          </div>

          {/* Account Name Input */}
          <div className="space-y-2">
            <Label htmlFor="accountName" className="text-base font-semibold">
              Account Name
            </Label>
            <Input
              id="accountName"
              type="text"
              placeholder="Enter your Account Name (optional)"
              value={accountNameInput}
              onChange={(e) => setAccountNameInput(e.target.value)}
              className="h-12"
            />
            <p className="text-xs text-muted-foreground">Enter your account name if applicable</p>
          </div>

          {/* Payment Methods */}
          <div className="space-y-2">
            <Label className="text-base font-semibold">Payment Methods</Label>
            {loading ? (
              <div className="flex items-center justify-center py-4">
                <Spinner className="h-6 w-6" />
              </div>
            ) : (
              <Card className="glass-card">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <CreditCard className="h-4 w-4" />
                    Available Payment Options
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {payments.map((payment) => (
                      <div
                        key={payment.id}
                        className="flex items-center gap-3 p-3 rounded-lg glass hover:bg-primary/5 transition-colors"
                      >
                        <div className="p-2 rounded-lg bg-primary/10 text-primary">{getPaymentIcon(payment.type)}</div>
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-sm">{payment.name}</div>
                          <div className="flex items-center gap-2 mt-1">
                            <div className="text-xs text-muted-foreground truncate flex-1">{payment.account_info}</div>
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              className="h-7 w-7 flex-shrink-0"
                              onClick={() => copyToClipboard(payment.account_info, payment.id)}
                              title="Copy payment number"
                            >
                              {copiedPaymentId === payment.id ? (
                                <Check className="h-3.5 w-3.5 text-green-500" />
                              ) : (
                                <Copy className="h-3.5 w-3.5" />
                              )}
                            </Button>
                          </div>
                          {payment.account_name && (
                            <div className="text-xs text-muted-foreground mt-1">{payment.account_name}</div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Payment Proof Upload */}
          <div className="space-y-2">
            <Label className="text-base font-semibold">
              Payment Proof Screenshot <span className="text-destructive">*</span>
            </Label>
            {paymentProofPreview ? (
              <div className="relative">
                <div className="relative w-full h-48 rounded-lg overflow-hidden border-2 border-primary">
                  <img src={paymentProofPreview} alt="Payment proof" className="w-full h-full object-contain" />
                </div>
                <Button
                  type="button"
                  variant="destructive"
                  size="icon"
                  className="absolute top-2 right-2"
                  onClick={removePaymentProof}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <label
                htmlFor="paymentProof"
                className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-primary/50 rounded-lg cursor-pointer hover:border-primary transition-colors glass"
              >
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <Upload className="h-8 w-8 text-primary mb-2" />
                  <p className="mb-2 text-sm text-foreground">
                    <span className="font-semibold">Click to upload</span> or drag and drop
                  </p>
                  <p className="text-xs text-muted-foreground">PNG, JPG, GIF up to 5MB</p>
                </div>
                <input
                  id="paymentProof"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleFileChange}
                  required
                />
              </label>
            )}
            <p className="text-xs text-muted-foreground">Upload a screenshot of your payment transaction</p>
          </div>

          {/* Submit Button */}
          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="flex-1"
              disabled={submitting}
            >
              Cancel
            </Button>
            <Button type="submit" className="flex-1 bg-primary hover:bg-primary/90" disabled={submitting}>
              {submitting ? (
                <>
                  <Spinner className="h-4 w-4 mr-2" />
                  Submitting...
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-4 w-4 mr-2" />
                  Submit Order
                </>
              )}
            </Button>
          </div>
        </form>
        </div>
      </DialogContent>
    </Dialog>
  )
}

