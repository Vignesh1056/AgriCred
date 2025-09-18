"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ROLES } from "@/lib/constants";

export function LoginForm() {
  const [role, setRole] = useState(ROLES.FARMER);
  const router = useRouter();

  const handleLogin = (e: React.FormEvent, dashboardPath: string) => {
    e.preventDefault();
    router.push(dashboardPath);
  };

  return (
    <Tabs
      defaultValue={ROLES.FARMER}
      className="w-full"
      onValueChange={(value) => setRole(value)}
    >
      <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto">
        <TabsTrigger value={ROLES.FARMER}>👩‍🌾 Farmer</TabsTrigger>
        <TabsTrigger value={ROLES.FPO}>🏢 FPO</TabsTrigger>
        <TabsTrigger value={ROLES.GOVERNMENT}>🏛️ Government</TabsTrigger>
        <TabsTrigger value={ROLES.CONSUMER}>🛒 Consumer</TabsTrigger>
      </TabsList>
      
      <TabsContent value={ROLES.FARMER}>
        <form className="space-y-4 mt-4" onSubmit={(e) => handleLogin(e, '/farmer/dashboard')}>
          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number</Label>
            <div className="flex gap-2">
              <Input id="phone" type="tel" placeholder="Enter your phone number" required />
              <Button type="button" variant="secondary">Send OTP</Button>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="otp">OTP</Label>
            <Input id="otp" type="text" placeholder="Enter your OTP" required />
          </div>
          <Button type="submit" className="w-full font-bold">Sign In as Farmer</Button>
        </form>
      </TabsContent>
      
      <TabsContent value={ROLES.FPO}>
        <form className="space-y-4 mt-4" onSubmit={(e) => handleLogin(e, '/fpo/dashboard')}>
          <div className="space-y-2">
            <Label htmlFor="fpo-email">Email</Label>
            <Input id="fpo-email" type="email" placeholder="fpo@example.com" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="fpo-password">Password</Label>
            <Input id="fpo-password" type="password" required />
          </div>
          <Button type="submit" className="w-full font-bold">Sign In as FPO</Button>
        </form>
      </TabsContent>
      
      <TabsContent value={ROLES.GOVERNMENT}>
        <form className="space-y-4 mt-4" onSubmit={(e) => handleLogin(e, '/gov/dashboard')}>
          <div className="space-y-2">
            <Label htmlFor="gov-email">Email</Label>
            <Input id="gov-email" type="email" placeholder="gov@example.gov" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="gov-password">Password</Label>
            <Input id="gov-password" type="password" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="gov-key">Government Auth Key</Label>
            <Input id="gov-key" type="text" placeholder="Enter your auth key" required />
          </div>
          <Button type="submit" className="w-full font-bold">Sign In as Government</Button>
        </form>
      </TabsContent>

      <TabsContent value={ROLES.CONSUMER}>
        <form className="space-y-4 mt-4" onSubmit={(e) => handleLogin(e, '/consumer/dashboard')}>
          <div className="space-y-2">
            <Label htmlFor="consumer-email">Email</Label>
            <Input id="consumer-email" type="email" placeholder="you@example.com" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="consumer-password">Password</Label>
            <Input id="consumer-password" type="password" required />
          </div>
          <Button type="submit" className="w-full font-bold">Sign In as Consumer</Button>
        </form>
      </TabsContent>
    </Tabs>
  );
}
