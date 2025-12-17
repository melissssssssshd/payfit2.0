import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Users2 } from "lucide-react"

const orgChart = {
  ceo: { name: "Marie Dupont", role: "CEO", initials: "MD" },
  departments: [
    {
      name: "Marketing",
      manager: { name: "Sophie Laurent", initials: "SL" },
      members: 8,
    },
    {
      name: "Développement",
      manager: { name: "Thomas Bernard", initials: "TB" },
      members: 12,
    },
    {
      name: "Ventes",
      manager: { name: "Julien Martin", initials: "JM" },
      members: 3,
    },
  ],
}

export default function OrganigrammePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Organigramme</h1>
        <p className="text-muted-foreground">Visualisez la structure de votre organisation</p>
      </div>

      <div className="flex justify-center">
        <Card className="w-64">
          <CardContent className="pt-6 text-center">
            <Avatar className="mx-auto mb-3 h-16 w-16">
              <AvatarFallback className="bg-primary text-lg text-primary-foreground">
                {orgChart.ceo.initials}
              </AvatarFallback>
            </Avatar>
            <p className="font-semibold">{orgChart.ceo.name}</p>
            <p className="text-sm text-muted-foreground">{orgChart.ceo.role}</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {orgChart.departments.map((dept) => (
          <Card key={dept.name}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users2 className="h-5 w-5" />
                {dept.name}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="mb-4 flex items-center gap-3">
                <Avatar>
                  <AvatarFallback className="bg-primary/10 text-primary">{dept.manager.initials}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">{dept.manager.name}</p>
                  <p className="text-sm text-muted-foreground">Manager</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                {dept.members} employé{dept.members > 1 ? "s" : ""}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
