import { useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useMutation } from "@tanstack/react-query";

interface SignupPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SignupPopup({ isOpen, onClose }: SignupPopupProps) {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const { toast } = useToast();

  const signupMutation = useMutation({
    mutationFn: async (data: { username?: string; email?: string; password: string }) => {
      return await apiRequest("POST", "/api/signup", data);
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Account created successfully!",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/auth/me"] });
      onClose();
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to create account",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier || !password) {
      toast({
        title: "Error",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }
    
    // Detect if identifier is email or username
    const isEmail = identifier.includes("@");
    const data: { username?: string; email?: string; password: string } = {
      password,
    };
    
    if (isEmail) {
      data.email = identifier;
    } else {
      data.username = identifier;
    }
    
    signupMutation.mutate(data);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(0, 0, 0, 0.7)" }}
      data-testid="signup-popup-overlay"
    >
      <div
        className="relative w-full max-w-md bg-black border border-white/20 rounded-md p-6 shadow-[0_0_30px_rgba(255,255,255,0.1)]"
        data-testid="signup-popup"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors"
          data-testid="button-close-popup"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold text-white" data-testid="text-popup-title">
              JOIN 3LEGANCE
            </h2>
            <p className="text-sm text-white/60" data-testid="text-popup-subtitle">
              Create your account to support 3legance
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="identifier" className="text-white/80 text-sm">
                Username or Email
              </Label>
              <Input
                id="identifier"
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                className="bg-black border-white/20 text-white placeholder:text-white/40 focus:border-white/40"
                placeholder="Enter username or email"
                data-testid="input-identifier"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-white/80 text-sm">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-black border-white/20 text-white placeholder:text-white/40 focus:border-white/40"
                placeholder="Create a password"
                data-testid="input-password"
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-white text-black hover:bg-white/90"
              disabled={signupMutation.isPending}
              data-testid="button-signup"
            >
              {signupMutation.isPending ? "Signing up..." : "Sign up"}
            </Button>
          </form>

          <p className="text-xs text-center text-white/40" data-testid="text-terms">
            By signing up, you agree to our Terms of Service
          </p>
        </div>
      </div>
    </div>
  );
}