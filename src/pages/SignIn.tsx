import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { GraduationCap, Mail, Lock, ArrowLeft } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { loginAndStoreToken } from "@/lib/utils";

const SignIn = () => {
  const navigate = useNavigate();

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    const email = (form.querySelector('#email') as HTMLInputElement)?.value || '';
    const password = (form.querySelector('#password') as HTMLInputElement)?.value || '';
    await loginAndStoreToken(email, password);
    navigate('/alumni-dashboard');
  }
  return (
    <div className="min-h-screen bg-gradient-to-br from-accent via-background to-primary/5 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <Link to="/" className="inline-flex items-center space-x-2 text-primary hover:text-primary-dark transition-colors">
            <ArrowLeft className="h-4 w-4" />
            <span className="text-sm">Back to Home</span>
          </Link>
          <div className="flex items-center justify-center space-x-2">
            <GraduationCap className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold">AlumniConnect</span>
          </div>
        </div>

        <Card className="shadow-elegant border-0 bg-gradient-to-br from-card to-accent/10">
          <CardHeader>
            <CardTitle className="text-2xl text-center">Welcome Back</CardTitle>
            <p className="text-center text-muted-foreground">Sign in to your account</p>
          </CardHeader>
          <CardContent className="space-y-6">
            <form className="space-y-4" onSubmit={onSubmit}>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="Enter your email"
                    className="pl-10"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input 
                    id="password" 
                    type="password" 
                    placeholder="Enter your password"
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center space-x-2 text-sm">
                  <input type="checkbox" className="rounded" />
                  <span>Remember me</span>
                </label>
                <Link to="/forgot-password" className="text-sm text-primary hover:text-primary-dark">
                  Forgot password?
                </Link>
              </div>

              <Button type="submit" className="w-full bg-gradient-to-r from-primary to-primary-light hover:from-primary-dark hover:to-primary">
                Sign In
              </Button>
            </form>

            <Separator />

            <div className="space-y-2">
              <p className="text-center text-sm text-muted-foreground">
                also can be logged in by
              </p>
              {/* Google Identity Services button containers */}
              <div
                id="g_id_onload"
                data-client_id="791936315684-44brmc8l63h4kuolkn1uniahclp9826c.apps.googleusercontent.com"
                data-login_uri="http://127.0.0.1:5000/api/auth/google/callback"
                data-auto_prompt="false"
              />
              <div className="g_id_signin" />

              <Button
                variant="outline"
                className="w-full"
                asChild
              >
                <a href="http://127.0.0.1:5000/api/auth/google/login" className="flex items-center justify-center gap-2" rel="noreferrer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 533.5 544.3" className="h-4 w-4" aria-hidden="true" focusable="false">
                    <path fill="#4285F4" d="M533.5 278.4c0-18.5-1.7-36.4-4.9-53.7H272v101.5h147.1c-6.3 34.1-25.2 63-53.8 82.3v68h86.9c50.8-46.8 80.3-115.8 80.3-198.1z"/>
                    <path fill="#34A853" d="M272 544.3c72.9 0 134.2-24.1 178.9-65.8l-86.9-68c-24.1 16.2-55 25.8-92 25.8-70.6 0-130.5-47.7-151.9-111.9h-89.9v70.3c44.5 88 136.6 149.6 241.8 149.6z"/>
                    <path fill="#FBBC04" d="M120.1 324.4c-10.3-30.6-10.3-64 0-94.6v-70.3H30.2C10.9 196.2 0 234.2 0 272.2s10.9 76 30.2 112.7l89.9-70.5z"/>
                    <path fill="#EA4335" d="M272 107.7c39.6-.6 77.6 14.6 106.6 41.6l79.6-79.6C404.9 25 343.6.9 272 1 166.7 1 74.6 62.6 30.2 150.6l89.9 70.3C141.5 156.6 201.4 108.9 272 107.7z"/>
                  </svg>
                  <span>Continue with Google</span>
                </a>
              </Button>
            </div>

            <div className="text-center space-y-4">
              <p className="text-sm text-muted-foreground">
                Don't have an account?{" "}
                <Link to="/signup" className="text-primary hover:text-primary-dark font-medium">
                  Sign up
                </Link>
              </p>
              
              <div className="space-y-2">
                <Button variant="outline" className="w-full">
                  <Link to="/admin-dashboard" className="flex items-center justify-center w-full">
                    Continue as Administrator
                  </Link>
                </Button>
                <Button variant="outline" className="w-full">
                  <Link to="/alumni-dashboard" className="flex items-center justify-center w-full">
                    Continue as Alumni
                  </Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SignIn;