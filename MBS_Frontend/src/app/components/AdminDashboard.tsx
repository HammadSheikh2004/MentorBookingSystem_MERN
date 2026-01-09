import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import {
  Users,
  GraduationCap,
  Calendar,
  CheckCircle,
  XCircle,
  Clock,
  UserPlus,
  Settings,
  BarChart3,
  LogOut,
  TrendingUp,
  Activity,
} from 'lucide-react';
import { mockStudents, mockMentors, mockBookings, type Booking, type Student, type Mentor } from '../data/mockData';

interface AdminDashboardProps {
  onLogout: () => void;
}

export function AdminDashboard() {
  const [bookings, setBookings] = useState<Booking[]>(mockBookings);
  const [students, setStudents] = useState<Student[]>(mockStudents);
  const [mentors, setMentors] = useState<Mentor[]>(mockMentors);
  const [isAssignDialogOpen, setIsAssignDialogOpen] = useState(false);

  const stats = {
    totalStudents: students.length,
    totalMentors: mentors.length,
    activeBookings: bookings.filter(b => b.status === 'confirmed' || b.status === 'pending').length,
    completedSessions: bookings.filter(b => b.status === 'completed').length,
  };

  const handleApproveBooking = (bookingId: string) => {
    setBookings(bookings.map(b => 
      b.id === bookingId ? { ...b, status: 'confirmed' as const } : b
    ));
  };

  const handleCancelBooking = (bookingId: string) => {
    setBookings(bookings.map(b => 
      b.id === bookingId ? { ...b, status: 'cancelled' as const } : b
    ));
  };

  const getStatusBadge = (status: Booking['status']) => {
    const variants = {
      pending: 'bg-amber-100 text-amber-700 border-amber-200',
      confirmed: 'bg-emerald-100 text-emerald-700 border-emerald-200',
      completed: 'bg-blue-100 text-blue-700 border-blue-200',
      cancelled: 'bg-rose-100 text-rose-700 border-rose-200',
    };
    return <Badge className={variants[status]} variant="outline">{status}</Badge>;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/30">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-lg border-b border-slate-200/60 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl blur-md opacity-50"></div>
                <div className="relative w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center shadow-lg">
                  <GraduationCap className="w-7 h-7 text-white" />
                </div>
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">Admin Dashboard</h1>
                <p className="text-sm text-slate-600">University Mentor Management</p>
              </div>
            </div>
            <Button 
              variant="outline" 
              className="border-slate-300 hover:bg-slate-50"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-500 to-blue-600 text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
            <CardHeader className="pb-3 relative">
              <CardDescription className="flex items-center gap-2 text-blue-100">
                <Users className="w-5 h-5" />
                Total Students
              </CardDescription>
            </CardHeader>
            <CardContent className="relative">
              <div className="text-4xl font-bold">{stats.totalStudents}</div>
              <p className="text-sm text-blue-100 mt-1 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                Active enrollments
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-gradient-to-br from-violet-500 to-purple-600 text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
            <CardHeader className="pb-3 relative">
              <CardDescription className="flex items-center gap-2 text-violet-100">
                <GraduationCap className="w-5 h-5" />
                Total Mentors
              </CardDescription>
            </CardHeader>
            <CardContent className="relative">
              <div className="text-4xl font-bold">{stats.totalMentors}</div>
              <p className="text-sm text-violet-100 mt-1 flex items-center gap-1">
                <Activity className="w-3 h-3" />
                Faculty members
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-gradient-to-br from-amber-500 to-orange-600 text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
            <CardHeader className="pb-3 relative">
              <CardDescription className="flex items-center gap-2 text-amber-100">
                <Calendar className="w-5 h-5" />
                Active Bookings
              </CardDescription>
            </CardHeader>
            <CardContent className="relative">
              <div className="text-4xl font-bold">{stats.activeBookings}</div>
              <p className="text-sm text-amber-100 mt-1 flex items-center gap-1">
                <Clock className="w-3 h-3" />
                In progress
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-gradient-to-br from-emerald-500 to-teal-600 text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
            <CardHeader className="pb-3 relative">
              <CardDescription className="flex items-center gap-2 text-emerald-100">
                <CheckCircle className="w-5 h-5" />
                Completed Sessions
              </CardDescription>
            </CardHeader>
            <CardContent className="relative">
              <div className="text-4xl font-bold">{stats.completedSessions}</div>
              <p className="text-sm text-emerald-100 mt-1 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                All time
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="bookings" className="space-y-6">
          <TabsList className="bg-white border border-slate-200 shadow-sm p-1">
            <TabsTrigger value="bookings" className="gap-2 data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <Calendar className="w-4 h-4" />
              Manage Bookings
            </TabsTrigger>
            <TabsTrigger value="students" className="gap-2 data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <Users className="w-4 h-4" />
              Students
            </TabsTrigger>
            <TabsTrigger value="mentors" className="gap-2 data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <GraduationCap className="w-4 h-4" />
              Mentors
            </TabsTrigger>
            <TabsTrigger value="reports" className="gap-2 data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <BarChart3 className="w-4 h-4" />
              Reports
            </TabsTrigger>
          </TabsList>

          {/* Bookings Management */}
          <TabsContent value="bookings">
            <Card className="border-0 shadow-lg">
              <CardHeader className="border-b bg-gradient-to-r from-slate-50 to-blue-50/50">
                <CardTitle className="text-slate-800">Booking Management</CardTitle>
                <CardDescription>Review and manage all mentoring session bookings</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-slate-50 hover:bg-slate-50">
                      <TableHead className="font-semibold">Student</TableHead>
                      <TableHead className="font-semibold">Mentor</TableHead>
                      <TableHead className="font-semibold">Date & Time</TableHead>
                      <TableHead className="font-semibold">Status</TableHead>
                      <TableHead className="font-semibold">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {bookings.map((booking) => {
                      const student = students.find(s => s.id === booking.studentId);
                      const mentor = mentors.find(m => m.id === booking.mentorId);
                      return (
                        <TableRow key={booking.id} className="hover:bg-blue-50/50">
                          <TableCell className="font-medium text-slate-900">{student?.name}</TableCell>
                          <TableCell className="text-slate-700">{mentor?.name}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2 text-slate-700">
                              <Clock className="w-4 h-4 text-slate-400" />
                              <span>{booking.date} at {booking.time}</span>
                            </div>
                          </TableCell>
                          <TableCell>{getStatusBadge(booking.status)}</TableCell>
                          <TableCell>
                            <div className="flex gap-2">
                              {booking.status === 'pending' && (
                                <>
                                  <Button
                                    size="sm"
                                    className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm"
                                    onClick={() => handleApproveBooking(booking.id)}
                                  >
                                    <CheckCircle className="w-4 h-4 mr-1" />
                                    Approve
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    className="text-rose-600 border-rose-200 hover:bg-rose-50"
                                    onClick={() => handleCancelBooking(booking.id)}
                                  >
                                    <XCircle className="w-4 h-4 mr-1" />
                                    Reject
                                  </Button>
                                </>
                              )}
                              {booking.status === 'confirmed' && (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="text-rose-600 border-rose-200 hover:bg-rose-50"
                                  onClick={() => handleCancelBooking(booking.id)}
                                >
                                  Cancel
                                </Button>
                              )}
                            </div>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Students Management */}
          <TabsContent value="students">
            <Card className="border-0 shadow-lg">
              <CardHeader className="border-b bg-gradient-to-r from-slate-50 to-blue-50/50">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-slate-800">Student Management</CardTitle>
                    <CardDescription>Assign mentors to students and manage student profiles</CardDescription>
                  </div>
                  <Dialog open={isAssignDialogOpen} onOpenChange={setIsAssignDialogOpen}>
                    <DialogTrigger asChild>
                      <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-md">
                        <UserPlus className="w-4 h-4 mr-2" />
                        Assign Mentor
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-lg">
                      <DialogHeader>
                        <DialogTitle className="text-xl">Assign Mentor to Student</DialogTitle>
                        <DialogDescription>
                          Select a student and assign them a designated faculty mentor
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label className="text-slate-700">Student</Label>
                          <Select>
                            <SelectTrigger className="h-11">
                              <SelectValue placeholder="Select student" />
                            </SelectTrigger>
                            <SelectContent>
                              {students.map(student => (
                                <SelectItem key={student.id} value={student.id}>
                                  {student.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label className="text-slate-700">Mentor</Label>
                          <Select>
                            <SelectTrigger className="h-11">
                              <SelectValue placeholder="Select mentor" />
                            </SelectTrigger>
                            <SelectContent>
                              {mentors.map(mentor => (
                                <SelectItem key={mentor.id} value={mentor.id}>
                                  {mentor.name} - {mentor.department}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <Button className="w-full h-11 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-md mt-4">
                          Assign Mentor
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-slate-50 hover:bg-slate-50">
                      <TableHead className="font-semibold">Name</TableHead>
                      <TableHead className="font-semibold">Student ID</TableHead>
                      <TableHead className="font-semibold">Program</TableHead>
                      <TableHead className="font-semibold">Assigned Mentor</TableHead>
                      <TableHead className="font-semibold">Total Sessions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {students.map((student) => {
                      const mentor = mentors.find(m => m.id === student.mentorId);
                      const sessionCount = bookings.filter(b => b.studentId === student.id).length;
                      return (
                        <TableRow key={student.id} className="hover:bg-blue-50/50">
                          <TableCell className="font-medium text-slate-900">{student.name}</TableCell>
                          <TableCell className="text-slate-700">{student.studentId}</TableCell>
                          <TableCell className="text-slate-700">{student.program}</TableCell>
                          <TableCell>
                            {mentor ? (
                              <span className="text-slate-700 font-medium">{mentor.name}</span>
                            ) : (
                              <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
                                Not Assigned
                              </Badge>
                            )}
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline" className="bg-slate-100 text-slate-700 border-slate-200">
                              {sessionCount}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Mentors Management */}
          <TabsContent value="mentors">
            <Card className="border-0 shadow-lg">
              <CardHeader className="border-b bg-gradient-to-r from-slate-50 to-blue-50/50">
                <CardTitle className="text-slate-800">Mentor Management</CardTitle>
                <CardDescription>Manage faculty mentors and their availability</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-slate-50 hover:bg-slate-50">
                      <TableHead className="font-semibold">Name</TableHead>
                      <TableHead className="font-semibold">Department</TableHead>
                      <TableHead className="font-semibold">Expertise</TableHead>
                      <TableHead className="font-semibold">Assigned Students</TableHead>
                      <TableHead className="font-semibold">Upcoming Sessions</TableHead>
                      <TableHead className="font-semibold">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mentors.map((mentor) => {
                      const assignedCount = students.filter(s => s.mentorId === mentor.id).length;
                      const upcomingCount = bookings.filter(
                        b => b.mentorId === mentor.id && (b.status === 'confirmed' || b.status === 'pending')
                      ).length;
                      return (
                        <TableRow key={mentor.id} className="hover:bg-blue-50/50">
                          <TableCell className="font-medium text-slate-900">{mentor.name}</TableCell>
                          <TableCell className="text-slate-700">{mentor.department}</TableCell>
                          <TableCell>
                            <div className="flex gap-1 flex-wrap">
                              {mentor.expertise.slice(0, 2).map((exp, idx) => (
                                <Badge key={idx} variant="outline" className="text-xs bg-blue-50 text-blue-700 border-blue-200">
                                  {exp}
                                </Badge>
                              ))}
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline" className="bg-slate-100 text-slate-700 border-slate-200">
                              {assignedCount}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
                              {upcomingCount}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Button size="sm" variant="outline" className="border-slate-300 hover:bg-slate-50">
                              <Settings className="w-4 h-4 mr-1" />
                              Manage
                            </Button>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Reports */}
          <TabsContent value="reports">
            <Card className="border-0 shadow-lg">
              <CardHeader className="border-b bg-gradient-to-r from-slate-50 to-blue-50/50">
                <CardTitle className="text-slate-800">Mentoring Reports</CardTitle>
                <CardDescription>View detailed analytics and reports</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                      <BarChart3 className="w-5 h-5 text-blue-600" />
                      Session Statistics
                    </h3>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-4 bg-gradient-to-r from-slate-50 to-slate-100 rounded-lg border border-slate-200">
                        <span className="text-slate-700 font-medium">Total Sessions</span>
                        <span className="font-bold text-slate-900 text-xl">{bookings.length}</span>
                      </div>
                      <div className="flex justify-between items-center p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-lg border border-emerald-200">
                        <span className="text-emerald-700 font-medium">Completed</span>
                        <span className="font-bold text-emerald-900 text-xl">{stats.completedSessions}</span>
                      </div>
                      <div className="flex justify-between items-center p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg border border-amber-200">
                        <span className="text-amber-700 font-medium">Pending Approval</span>
                        <span className="font-bold text-amber-900 text-xl">
                          {bookings.filter(b => b.status === 'pending').length}
                        </span>
                      </div>
                      <div className="flex justify-between items-center p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                        <span className="text-blue-700 font-medium">Confirmed</span>
                        <span className="font-bold text-blue-900 text-xl">
                          {bookings.filter(b => b.status === 'confirmed').length}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                      <Activity className="w-5 h-5 text-violet-600" />
                      Mentor Activity
                    </h3>
                    <div className="space-y-3">
                      {mentors.slice(0, 5).map(mentor => {
                        const mentorBookings = bookings.filter(b => b.mentorId === mentor.id);
                        return (
                          <div key={mentor.id} className="p-4 bg-gradient-to-r from-slate-50 to-blue-50 rounded-lg border border-slate-200">
                            <div className="flex justify-between items-center">
                              <div>
                                <p className="text-slate-900 font-semibold">{mentor.name}</p>
                                <p className="text-xs text-slate-600">{mentor.department}</p>
                              </div>
                              <div className="text-right">
                                <p className="text-xl font-bold text-blue-600">{mentorBookings.length}</p>
                                <p className="text-xs text-slate-600">sessions</p>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}