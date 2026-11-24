import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Users } from "lucide-react";
import { apiFetch } from "@/lib/utils";

type PublicAlumni = {
  id: number;
  first_name: string;
  last_name: string;
  department?: string;
  current_position?: string;
  company?: string;
};

const PublicAlumniShowcase = () => {
  const [items, setItems] = useState<PublicAlumni[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const data = await apiFetch<PublicAlumni[]>("/api/public-alumni");
        if (!alive) return;
        setItems((data || []).slice(0, 6));
      } catch (e: any) {
        if (!alive) return;
        setError("Unable to load alumni from the database");
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  return (
    <section className="py-16 bg-gradient-to-b from-background to-accent/10">
      <div className="container">
        <div className="mb-8 text-center space-y-2">
          <h3 className="text-2xl lg:text-3xl font-bold">Recently Added Alumni</h3>
          <p className="text-muted-foreground">Directly fetched from the database via the API</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading && (
            <Card className="border-0 shadow-soft">
              <CardContent className="p-6">Loading…</CardContent>
            </Card>
          )}
          {error && (
            <Card className="border-0 shadow-soft">
              <CardContent className="p-6 text-destructive text-sm">{error}</CardContent>
            </Card>
          )}
          {!loading && !error && items.length === 0 && (
            <Card className="border-0 shadow-soft sm:col-span-2 lg:col-span-3">
              <CardContent className="p-6 text-sm text-muted-foreground">No alumni yet. Add one from the Admin dashboard.</CardContent>
            </Card>
          )}
          {items.map((a) => {
            const initials = `${a.first_name?.[0] || ''}${a.last_name?.[0] || ''}`.toUpperCase();
            return (
              <Card key={a.id} className="border-0 shadow-soft bg-gradient-to-br from-card to-accent/5">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <Avatar className="w-10 h-10">
                      <AvatarFallback className="bg-primary/10 text-primary text-sm">
                        {initials || <Users className="h-4 w-4" />}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-base">
                        {a.first_name} {a.last_name}
                      </CardTitle>
                      <p className="text-xs text-muted-foreground">{a.department || "—"}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0 text-sm text-muted-foreground">
                  {a.current_position && (
                    <p>
                      {a.current_position}
                      {a.company ? ` at ${a.company}` : ''}
                    </p>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PublicAlumniShowcase;


