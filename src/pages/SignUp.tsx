import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { GraduationCap, Mail, Lock, User, Building, ArrowLeft } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { registerAndLogin } from "@/lib/utils";

const SignUp = () => {
  const navigate = useNavigate();

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    const firstName = (form.querySelector('#firstName') as HTMLInputElement)?.value || '';
    const lastName = (form.querySelector('#lastName') as HTMLInputElement)?.value || '';
    const email = (form.querySelector('#email') as HTMLInputElement)?.value || '';
    const password = (form.querySelector('#password') as HTMLInputElement)?.value || '';
    const role = 'ALUMNI';
    await registerAndLogin(email, password, role);
    navigate('/profile', { state: { prefill: { first_name: firstName, last_name: lastName, department: (document.getElementById('institution') as HTMLInputElement)?.value || '' } } });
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
            <CardTitle className="text-2xl text-center">Get Started</CardTitle>
            <p className="text-center text-muted-foreground">Create your account</p>
          </CardHeader>
          <CardContent className="space-y-6">
            <form className="space-y-4" onSubmit={onSubmit}>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input 
                      id="firstName" 
                      placeholder="John"
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input 
                    id="lastName" 
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="john@university.edu"
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="institution">Institution</Label>
                <div className="relative">
                  <Building className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input 
                    id="institution" 
                    placeholder="University of Excellence"
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="role">Role</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">Administrator</SelectItem>
                    <SelectItem value="alumni">Alumni</SelectItem>
                    <SelectItem value="staff">Staff Member</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input 
                    id="password" 
                    type="password" 
                    placeholder="Create a strong password"
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input 
                    id="confirmPassword" 
                    type="password" 
                    placeholder="Confirm your password"
                    className="pl-10"
                  />
                </div>
              </div>

              <Button type="submit" className="w-full bg-gradient-to-r from-primary to-primary-light hover:from-primary-dark hover:to-primary">
                Create Account
              </Button>
            </form>

            <Separator />

            <div className="space-y-2">
              <p className="text-center text-sm text-muted-foreground">also can be logged in by</p>
              <Button variant="outline" className="w-full" asChild>
                <a href="/api/auth/google/login" className="flex items-center justify-center gap-2">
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

            <p className="text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link to="/signin" className="text-primary hover:text-primary-dark font-medium">
                Sign in
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SignUp;