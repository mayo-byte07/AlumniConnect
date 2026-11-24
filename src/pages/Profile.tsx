import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { apiFetch } from "@/lib/utils";

type Alumni = {
  id: number;
  user_id: number;
  first_name: string;
  last_name: string;
  graduation_year: number;
  department: string;
  current_position?: string | null;
  company?: string | null;
  bio?: string | null;
};

export default function Profile() {
  const location = useLocation() as any;
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<Partial<Alumni>>({});
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const data = await apiFetch<Alumni>("/api/alumni/me");
        if (!mounted) return;
        setProfile(data);
      } catch (e: any) {
        if (String(e.message || "").includes("Profile not found")) {
          const prefill = location?.state?.prefill || {};
          setProfile(prefill);
        } else {
          setError("Failed to load profile");
        }
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    try {
      const body = {
        first_name: profile.first_name || "",
        last_name: profile.last_name || "",
        graduation_year: Number(profile.graduation_year) || new Date().getFullYear(),
        department: profile.department || "",
        current_position: profile.current_position || "",
        company: profile.company || "",
        bio: profile.bio || "",
      };
      const method = profile.id ? "PUT" : "POST";
      const path = "/api/alumni/me";
      const updated = await apiFetch<Alumni>(path, { method, body });
      setProfile(updated);
    } catch (e: any) {
      setError(e.message || "Save failed");
    }
  }

  if (loading) return <div className="container py-8">Loading…</div>;

  return (
    <div className="container max-w-3xl py-8">
      <Card className="border-0 shadow-elegant">
        <CardHeader>
          <CardTitle>My Profile</CardTitle>
        </CardHeader>
        <CardContent>
          {error && <div className="text-sm text-red-600 mb-4">{error}</div>}
          <form className="space-y-6" onSubmit={onSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="first_name">First name</Label>
                <Input id="first_name" value={profile.first_name || ""} onChange={(e) => setProfile({ ...profile, first_name: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="last_name">Last name</Label>
                <Input id="last_name" value={profile.last_name || ""} onChange={(e) => setProfile({ ...profile, last_name: e.target.value })} />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="graduation_year">Graduation year</Label>
                <Input id="graduation_year" type="number" value={profile.graduation_year ?? ""} onChange={(e) => setProfile({ ...profile, graduation_year: Number(e.target.value) })} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="department">Department</Label>
                <Input id="department" value={profile.department || ""} onChange={(e) => setProfile({ ...profile, department: e.target.value })} />
              </div>
            </div>
            <Separator />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="current_position">Current position</Label>
                <Input id="current_position" value={profile.current_position || ""} onChange={(e) => setProfile({ ...profile, current_position: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="company">Company</Label>
                <Input id="company" value={profile.company || ""} onChange={(e) => setProfile({ ...profile, company: e.target.value })} />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="bio">Bio</Label>
              <Input id="bio" value={profile.bio || ""} onChange={(e) => setProfile({ ...profile, bio: e.target.value })} />
            </div>
            <Button type="submit" className="w-full">{profile.id ? "Update Profile" : "Create Profile"}</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}


