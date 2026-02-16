import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { Calendar, MapPin, ListTodo } from 'lucide-react'

export function CalendarPage() {
  const isLoading = false

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Calendar & Travel</h1>
        <p className="text-muted-foreground mt-1">Events, tasks, routines, and trip planning.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Calendar
            </CardTitle>
            <CardDescription>Day / week / month view. Connect Google Calendar in Settings.</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? <Skeleton className="h-64 w-full" /> : (
              <p className="text-sm text-muted-foreground">No calendar connected. Add Google Calendar in Settings.</p>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ListTodo className="h-5 w-5" />
              Tasks & routines
            </CardTitle>
            <CardDescription>Recurring tasks and reminders.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" size="sm" className="w-full">Add task</Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            Trip board
          </CardTitle>
          <CardDescription>Plan trip with AI; get itinerary and calendar events.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="outline">Plan trip</Button>
        </CardContent>
      </Card>
    </div>
  )
}
