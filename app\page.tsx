// app/page.tsx
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useState } from "react";

declare global {
  interface Window {
    Stripe?: any;
  }
}

export default function Home() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const handlePayment = async () => {
    setLoading(true);
    const res = await fetch("/api/checkout", { method: "POST", body: JSON.stringify({ email }) });
    const { url } = await res.json();
    window.location.href = url;
  };

  if (done) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">RDV confirmé !</CardTitle>
            <CardDescription>Vous recevrez un email avec le lien Zoom dans 2 minutes.</CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold">JuniorKiller</CardTitle>
          <CardDescription className="text-lg">
            30 min de consulting IA & croissance<br/>
            <span className="text-2xl font-bold text-green-600">97 €</span>
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="email">Votre email</Label>
            <Input
              id="email"
              type="email"
              placeholder="vous@exemple.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <Button 
            size="lg" 
            className="w-full text-lg py-6" 
            onClick={handlePayment}
            disabled={loading || !email}
          >
            {loading ? "Redirection…" : "Payer & réserver mon créneau"}
          </Button>
          <p className="text-center text-sm text-muted-foreground">
            Paiement 100 % sécurisé via Stripe<br/>
            Carte test : 4242 4242 4242 4242
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
