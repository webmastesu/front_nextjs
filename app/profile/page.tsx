"use client"

import { BottomNav } from "@/components/bottom-nav"
import { PaymentMethods } from "@/components/payment-methods"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { User, MessageCircle, HelpCircle, Shield, Bell } from "lucide-react"

export default function ProfilePage() {
  return (
    <>
      <main className="min-h-screen pb-20 bg-gradient-to-b from-background to-muted/20">
        <div className="max-w-2xl mx-auto px-4 py-8">
          {/* Profile Header */}
          <div className="text-center mb-8 glass-card p-8 rounded-2xl">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent mx-auto mb-4 flex items-center justify-center">
              <User className="h-10 w-10 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-bold mb-1">Welcome, Gamer!</h1>
            <p className="text-muted-foreground">Manage your account and preferences</p>
          </div>

          {/* Menu Items */}
          <div className="space-y-3">
            <Card className="glass-card hover:shadow-lg transition-all duration-200 hover:scale-[1.01]">
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  Contact Support
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">Get help from our 24/7 support team</p>
                <Button variant="outline" className="w-full bg-transparent">
                  Chat Now
                </Button>
              </CardContent>
            </Card>

            <PaymentMethods />

            <Card className="glass-card hover:shadow-lg transition-all duration-200 hover:scale-[1.01]">
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary">
                    <Bell className="h-5 w-5" />
                  </div>
                  Notifications
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">Manage your notification preferences</p>
              </CardContent>
            </Card>

            <Card className="glass-card hover:shadow-lg transition-all duration-200 hover:scale-[1.01]">
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-accent/10 text-accent">
                    <Shield className="h-5 w-5" />
                  </div>
                  Security & Privacy
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">Your data is protected with encryption</p>
              </CardContent>
            </Card>

            <Card className="glass-card hover:shadow-lg transition-all duration-200 hover:scale-[1.01]">
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary">
                    <HelpCircle className="h-5 w-5" />
                  </div>
                  Help & FAQ
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">Find answers to common questions</p>
              </CardContent>
            </Card>
          </div>

          {/* Trust Badges */}
          <div className="mt-8 p-6 glass-card rounded-2xl text-center space-y-2">
            <p className="text-sm font-medium">Trusted by 10,000+ gamers</p>
            <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
              <span>🔒 Secure</span>
              <span>⚡ Fast</span>
              <span>✅ Verified</span>
            </div>
          </div>
        </div>
      </main>

      <BottomNav />
    </>
  )
}
