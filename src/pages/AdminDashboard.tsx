import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Users, 
  TrendingUp, 
  Calendar, 
  DollarSign, 
  Search, 
  Plus,
  Filter,
  Download,
  Mail,
  Settings,
  Bell
} from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { apiFetch } from "@/lib/utils";
import { useEffect, useReducer } from "react";

const AdminDashboard = () => {
  const { toast } = useToast();
  const [notificationsOn, setNotificationsOn] = useState(false);
  const [, force] = useReducer((x) => x + 1, 0);
  const [dialogOpen, setDialogOpen] = useState(false);
  type AlumniRow = { id?: number; first_name?: string; last_name?: string; graduation_year?: number; department?: string; current_position?: string; company?: string; bio?: string; name: string; dept: string };
  const [alumni, setAlumni] = useState<Array<AlumniRow>>([]);
  const [viewOpen, setViewOpen] = useState(false);
  const [selected, setSelected] = useState<AlumniRow | null>(null);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  function AlumniListRefresh() {
    useEffect(() => {
      const load = async () => {
        try {
          const data = await apiFetch<Array<any>>('/api/public-alumni');
          setAlumni((data || []).map((d) => ({ ...d, name: `${d.first_name || ''} ${d.last_name || ''}`.trim(), dept: d.department || '—' })));
        } catch {
          // ignore if backend not ready
        }
      };
      load();
      const handler = () => load();
      document.addEventListener('alumni-added', handler);
      return () => document.removeEventListener('alumni-added', handler);
    }, []);
    return null;
  }

  const stats = [
    { label: "Total Alumni", value: "2,547", change: "+12%", icon: Users, color: "text-primary" },
    { label: "Active Members", value: "1,892", change: "+8%", icon: TrendingUp, color: "text-success" },
    { label: "Upcoming Events", value: "7", change: "0", icon: Calendar, color: "text-secondary" },
    { label: "This Month Donations", value: "$45,200", change: "+23%", icon: DollarSign, color: "text-primary" }
  ];

  const recentActivities = [
    { action: "New alumni registered", user: "Sarah Johnson", time: "2 minutes ago" },
    { action: "Event RSVP", user: "Michael Chen", time: "15 minutes ago" },
    { action: "Profile updated", user: "Emily Rodriguez", time: "1 hour ago" },
    { action: "Mentorship request", user: "David Thompson", time: "2 hours ago" },
    { action: "Donation received", user: "Lisa Anderson", time: "3 hours ago" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-accent/20 via-background to-muted/20" onClickCapture={() => {}}>
      {/* Header */}
     <div className="border-b bg-card/50 backdrop-blur">
        <div className="container py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link to="/" className="text-2xl font-bold text-primary hover:text-primary-dark transition-colors">
                AlumniConnect
              </Link>
              <Badge variant="outline">Admin Panel</Badge>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setNotificationsOn((prev) => {
                    const next = !prev;
                    toast({
                      title: next ? "Notifications on" : "Notifications off",
                      description: next
                        ? "You will receive alerts about activity."
                        : "Alerts are muted until you turn them on again.",
                    });
                    return next;
                  });
                }}
                aria-pressed={notificationsOn}
              >
                <Bell className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Settings className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-8 space-y-8">
        {/* Welcome Section */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold">Welcome back, Admin!</h1>
          <p className="text-muted-foreground">Here's what's happening with your alumni network today.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="shadow-soft border-0 bg-gradient-to-br from-card to-accent/5">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-xs text-success">
                      {stat.change !== "0" && `${stat.change} from last month`}
                    </p>
                  </div>
                  <stat.icon className={`h-8 w-8 ${stat.color}`} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4">
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-primary to-primary-light">
                <Plus className="mr-2 h-4 w-4" />
                Add Alumni
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add Alumni</DialogTitle>
              </DialogHeader>
              <form
                className="space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  const form = e.currentTarget as HTMLFormElement;
                  const data = {
                    first_name: (form.querySelector('#first_name') as HTMLInputElement)?.value || '',
                    last_name: (form.querySelector('#last_name') as HTMLInputElement)?.value || '',
                    graduation_year: Number((form.querySelector('#graduation_year') as HTMLInputElement)?.value || new Date().getFullYear()),
                    department: (form.querySelector('#department') as HTMLInputElement)?.value || '',
                    current_position: (form.querySelector('#current_position') as HTMLInputElement)?.value || '',
                    company: (form.querySelector('#company') as HTMLInputElement)?.value || '',
                    bio: (form.querySelector('#bio') as HTMLInputElement)?.value || '',
                  };
                  const errors: Record<string, string> = {};
                  if (!data.first_name.trim()) errors.first_name = 'First name is required';
                  if (!data.last_name.trim()) errors.last_name = 'Last name is required';
                  if (!data.department.trim()) errors.department = 'Department is required';
                  if (!Number.isFinite(data.graduation_year) || data.graduation_year < 1900 || data.graduation_year > 2100) {
                    errors.graduation_year = 'Enter a valid year (1900-2100)';
                  }
                  if (data.company && data.company.length > 100) errors.company = 'Max 100 characters';
                  if (data.bio && data.bio.length > 300) errors.bio = 'Max 300 characters';
                  setFormErrors(errors);
                  if (Object.keys(errors).length > 0) {
                    return;
                  }
                  setSubmitting(true);
                  // Send to backend public directory, then refresh list
                  apiFetch('/api/public-alumni', { method: 'POST', body: data })
                    .then(() => {
                      document.dispatchEvent(new CustomEvent('alumni-added'));
                      setDialogOpen(false);
                    })
                    .catch(async (err) => {
                      console.error(err);
                      // fallback to local add if backend not available
                      // @ts-ignore
                      window.__addAlumniMock?.(data);
                      setDialogOpen(false);
                    })
                    .finally(() => setSubmitting(false));
                }}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="first_name">First Name</Label>
                    <Input id="first_name" required aria-invalid={!!formErrors.first_name} className={formErrors.first_name ? 'border-destructive' : ''} />
                    {formErrors.first_name && (<p className="text-xs text-destructive">{formErrors.first_name}</p>)}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="last_name">Last Name</Label>
                    <Input id="last_name" required aria-invalid={!!formErrors.last_name} className={formErrors.last_name ? 'border-destructive' : ''} />
                    {formErrors.last_name && (<p className="text-xs text-destructive">{formErrors.last_name}</p>)}
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="graduation_year">Graduation Year</Label>
                    <Input id="graduation_year" type="number" defaultValue={new Date().getFullYear()} required aria-invalid={!!formErrors.graduation_year} className={formErrors.graduation_year ? 'border-destructive' : ''} />
                    {formErrors.graduation_year && (<p className="text-xs text-destructive">{formErrors.graduation_year}</p>)}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="department">Department</Label>
                    <Input id="department" required aria-invalid={!!formErrors.department} className={formErrors.department ? 'border-destructive' : ''} />
                    {formErrors.department && (<p className="text-xs text-destructive">{formErrors.department}</p>)}
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="current_position">Current Position</Label>
                    <Input id="current_position" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="company">Company</Label>
                    <Input id="company" aria-invalid={!!formErrors.company} className={formErrors.company ? 'border-destructive' : ''} />
                    {formErrors.company && (<p className="text-xs text-destructive">{formErrors.company}</p>)}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bio">Bio</Label>
                  <Input id="bio" aria-invalid={!!formErrors.bio} className={formErrors.bio ? 'border-destructive' : ''} />
                  {formErrors.bio && (<p className="text-xs text-destructive">{formErrors.bio}</p>)}
                </div>
                <DialogFooter>
                  <Button type="submit" disabled={submitting} className="bg-gradient-to-r from-primary to-primary-light disabled:opacity-60">
                    {submitting ? 'Saving…' : 'Add'}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
          <Button variant="outline">
            <Calendar className="mr-2 h-4 w-4" />
            Create Event
          </Button>
          <Button variant="outline">
            <Mail className="mr-2 h-4 w-4" />
            Send Newsletter
          </Button>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export Data
          </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Alumni Management */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="shadow-soft border-0 bg-gradient-to-br from-card to-accent/5">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Alumni Directory</CardTitle>
                  <Button variant="ghost" size="sm">
                    <Filter className="h-4 w-4" />
                  </Button>
                </div>
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search alumni..." className="pl-10" />
                </div>
              </CardHeader>
              <CardContent>
                <AlumniListRefresh />
                <div className="space-y-4">
                  {(() => {
                    // Prefer backend list; if empty, fall back to sample items
                    const sample = [1, 2, 3, 4, 5].map((n) => ({ name: `Alumni Member ${n}`, dept: `Class of 202${n} • Engineering` }));
                    // expose fallback adder for no-backend scenario
                    // @ts-ignore
                    window.__addAlumniMock = (data: any) => {
                      setAlumni((prev) => [{ name: `${data.first_name} ${data.last_name}`.trim() || 'New Alumni', dept: data.department || '—' }, ...prev]);
                    };
                    return (alumni.length ? alumni : sample);
                  })().map((i: AlumniRow, idx: number) => (
                    <div key={idx} className="flex items-center justify-between p-3 rounded-lg border bg-gradient-to-r from-card to-accent/5">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                          <Users className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">{i.name}</p>
                          <p className="text-sm text-muted-foreground">{i.dept}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant="outline">Active</Badge>
                        <Button variant="ghost" size="sm" onClick={() => { setSelected(i); setViewOpen(true); }}>View</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Activity */}
          <div className="space-y-6">
            <Card className="shadow-soft border-0 bg-gradient-to-br from-card to-accent/5">
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivities.map((activity, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                      <div className="space-y-1">
                        <p className="text-sm font-medium">{activity.action}</p>
                        <p className="text-xs text-muted-foreground">{activity.user}</p>
                        <p className="text-xs text-muted-foreground">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="shadow-soft border-0 bg-gradient-to-br from-card to-accent/5">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  <Users className="mr-2 h-4 w-4" />
                  Manage Alumni
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Calendar className="mr-2 h-4 w-4" />
                  Event Calendar
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <TrendingUp className="mr-2 h-4 w-4" />
                  Analytics
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Settings className="mr-2 h-4 w-4" />
                  Settings
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        <Dialog open={viewOpen} onOpenChange={setViewOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Alumni Details</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-muted-foreground">First Name</p>
                <p className="font-medium">{selected?.first_name || selected?.name?.split(' ')?.[0] || '—'}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Last Name</p>
                <p className="font-medium">{selected?.last_name || selected?.name?.split(' ')?.slice(1).join(' ') || '—'}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Graduation Year</p>
                <p className="font-medium">{selected?.graduation_year ?? '—'}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Department</p>
                <p className="font-medium">{selected?.department || selected?.dept || '—'}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Current Position</p>
                <p className="font-medium">{selected?.current_position || '—'}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Company</p>
                <p className="font-medium">{selected?.company || '—'}</p>
              </div>
              <div className="md:col-span-2">
                <p className="text-xs text-muted-foreground">Bio</p>
                <p className="font-medium">{selected?.bio || '—'}</p>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default AdminDashboard;