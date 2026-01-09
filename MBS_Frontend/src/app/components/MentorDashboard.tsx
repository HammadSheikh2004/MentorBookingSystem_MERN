import { cloneElement, FormEvent, useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Switch } from "./ui/switch";
import { Label } from "./ui/label";
import {
  GraduationCap,
  Calendar,
  Clock,
  Users,
  CheckCircle,
  XCircle,
  Settings,
  BookOpen,
  AlertCircle,
  LogOut,
  TrendingUp,
  Award,
  Bell,
  ArrowRight,
} from "lucide-react";
import Background from "./ui/Background";
import { decodeToken } from "../utils/jwt";
import Header from "./Header.tsx";
import { useNavigate } from "react-router-dom";
import { Input } from "./ui/input.tsx";
import Swal from "sweetalert2";
interface AvailabilitySlot {
  day: string;
  slots: string[];
}
const MentorDashboard = () => {
  const [user, setUser] = useState<any>(null);
  const [departmentname, setDepartmentName] = useState('');
  const [isAvailabilityDialogOpen, setIsAvailabilityDialogOpen] = useState(false);
  const [isAProfileDialogOpen, setIsProfileDialogOpen] = useState(false);
  const [expertise, setExpertise] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState("");
  const [mentorProfileData, setMentorProfileData] = useState<any>([]);
  const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  const [availability, setAvailability] = useState<any[]>([]);
  const [selectedTime, setSelectedTime] = useState("09:00");
  const [selectedDate, setSelectedDate] = useState("");
  const [getAvailability, setGetAvailability] = useState<any>([]);
  const navigate = useNavigate();



  useEffect(() => {
    const tokenData: any = decodeToken();
    const getUser = async () => {
      try {
        if (!tokenData) return;

        const userId = tokenData.userId;

        const res = await fetch(
          `http://localhost:3000/api/auth/getUser/${userId}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );
        const data = await res.json();
        setUser(data);
      } catch (error) {
        console.log("Error:", error);
      }
    };

    const getMentorProfile = async () => {
      try {
        if (!tokenData) return;

        const userId = tokenData.userId;

        const res = await fetch(
          `http://localhost:3000/api/auth/getMentorProfile/${userId}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );
        const data = await res.json();
        if (data.length > 0) {
          setMentorProfileData(data[0]);
          setDepartmentName(data[0].departmentName);
        }
      } catch (error) {
        console.log("Error:", error);
      }
    };

    const availableSlots = async () => {
      try {
        if (!tokenData) return;

        const userId = tokenData.userId;

        const res = await fetch(
          `http://localhost:3000/api/mentor/getAvailability/${userId}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );
        const data = await res.json();
        setGetAvailability(data);
      } catch (error) {
        console.log("Error:", error);
      }
    }
    getUser();
    getMentorProfile();
    availableSlots();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const handleSkillAdd = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && skillInput.trim()) {
      e.preventDefault();

      if (!expertise.includes(skillInput.trim())) {
        setExpertise([...expertise, skillInput.trim()]);
      }

      setSkillInput("");
    }
  };

  const handleProfileData = async (e: FormEvent) => {
    e.preventDefault();

    if (expertise.length === 0) {
      Swal.fire("Error", "Please add at least one expertise", "error");
      return;
    }

    try {
      const res = await fetch("http://localhost:3000/api/auth/mentorProfile", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          departmentName: departmentname,
          expertise: expertise,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        Swal.fire("Error", data.message || "Something went wrong", "error");
        return;
      }
      Swal.fire({
        title: "Success!",
        text: data.message,
        icon: "success",
        confirmButtonText: "OK",
      });

    } catch (error) {
      console.error(error);
      Swal.fire("Error", "Server error", "error");
    }
  };

  const toggleDays = (day: string) => {
    setAvailability((prev) => {
      const exist = prev.find(d => d.day === day)
      if (exist) {
        return prev.filter(d => d.day !== day)
      } else {
        return [...prev, { day, slots: [], date: selectedDate }]
      }
    })
  };

  const addTimeSlot = (day: string, startTime: string) => {
    const [h, m] = startTime.split(":").map(Number);

    const end = new Date();
    end.setHours(h);
    end.setMinutes(m + 90);

    const endTime = end
      .toTimeString()
      .slice(0, 5);

    const slot = `${startTime} - ${endTime}`;

    setAvailability(prev =>
      prev.map(d =>
        d.day === day
          ? { ...d, slots: [...d.slots, slot] }
          : d
      )
    );
  };

  const updateDayDate = (day: string, date: string) => {
    setAvailability(prev =>
      prev.map(d =>
        d.day === day ? { ...d, date } : d
      )
    );
  };

  const saveAvailability = async () => {
    const res = await fetch("http://localhost:3000/api/mentor/saveAvailability", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify({ availability }),
    });

    const data = await res.json();
    alert(data.message);
  };

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-4 relative overflow-hidden">
        <Background />

        <Header userName={user?.username} PortalName="Faculty Mentor Portal" onLogout={handleLogout} />
        <main className="max-w-7xl mx-auto px-6 py-8">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Left Column - Profile & Stats */}
            <div className="lg:col-span-1 space-y-6">
              <Card className="border-0 shadow-xl overflow-hidden">
                <div className="h-24 bg-gradient-to-br from-violet-500 to-purple-600 relative">
                  <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2">
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-violet-600 to-purple-600 rounded-2xl blur-md opacity-50"></div>
                      <Avatar className="relative w-24 h-24 border-4 border-white shadow-xl">
                        <AvatarFallback className="bg-gradient-to-br from-violet-600 to-purple-600 text-white text-2xl">
                          {user?.username
                            .split(" ")
                            .map((n: any[]) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                    </div>
                  </div>
                </div>
                <CardContent className="pt-16 pb-6">
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold text-slate-900 mb-1">
                      {user?.username}
                    </h3>
                    <p className="text-slate-600 font-medium">
                      {
                        mentorProfileData && mentorProfileData?.isProfileUpdated ? mentorProfileData.departmentName : ""
                      }
                    </p>

                    <div>
                      <Dialog
                        open={isAProfileDialogOpen}
                        onOpenChange={setIsProfileDialogOpen}
                      >
                        <DialogTrigger asChild>
                          <Button
                            variant="outline"
                            className="h-11 my-2 border-2 cursor-pointer border-violet-200 hover:bg-violet-50 hover:border-violet-300"
                          >
                            <Users className="w-4 h-4 mr-2" />
                            Manage Profile
                          </Button>
                        </DialogTrigger>

                        <DialogContent className="sm:max-w-lg">
                          <DialogHeader>
                            <DialogTitle className="text-xl">
                              Manage Profile
                            </DialogTitle>
                          </DialogHeader>

                          <div className="space-y-3 py-4">
                            <form onSubmit={handleProfileData} className="space-y-5">
                              <div className="space-y-2">
                                <Label htmlFor="departentname" className="text-slate-700">
                                  Department
                                </Label>
                                <Input
                                  id="departentname"
                                  placeholder="Enter your Department"
                                  value={departmentname}
                                  onChange={(e) => setDepartmentName(e.target.value)}
                                  required
                                  className="h-11 border-slate-300 focus:border-blue-500"
                                />
                              </div>
                              <div className="space-y-2">
                                <Label className="font-medium">Expertise / Skills</Label>

                                <div className="border border-slate-300 rounded-lg p-3 focus-within:border-blue-500">
                                  <div className="flex flex-wrap gap-2 mb-2">
                                    {expertise.map((skill, index) => (
                                      <Badge
                                        key={index}
                                        className="flex items-center gap-1 bg-blue-100 text-blue-700"
                                      >
                                        {skill}
                                        <button
                                          type="button"
                                          onClick={() =>
                                            setExpertise(expertise.filter((_, i) => i !== index))
                                          }
                                          className="ml-1 text-blue-600 hover:text-red-500"
                                        >
                                          ✕
                                        </button>
                                      </Badge>
                                    ))}
                                  </div>

                                  <Input
                                    type="text"
                                    placeholder="Type a skill and press Enter"
                                    value={skillInput}
                                    onChange={(e) => setSkillInput(e.target.value)}
                                    onKeyDown={handleSkillAdd}
                                    className="border-0 focus:ring-0 h-10"
                                  />
                                </div>
                              </div>
                              <Button type="submit" className="w-full cursor-pointer h-11 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 shadow-md mt-4">
                                Save Your Profile
                              </Button>
                            </form>

                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>


                    <Badge className="mt-3 bg-violet-100 text-violet-700 border-violet-200">
                      Faculty Mentor
                    </Badge>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-6 pb-6 border-b border-slate-200">
                    <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl text-center">
                      <div className="text-2xl font-bold text-blue-700">
                        {/* {assignedStudents.length} */}
                      </div>
                      <div className="text-xs text-blue-600 mt-1">Students</div>
                    </div>
                    <div className="p-4 bg-gradient-to-br from-amber-50 to-amber-100 rounded-xl text-center">
                      <div className="text-2xl font-bold text-amber-700">
                        {/* {pendingRequests.length} */}
                      </div>
                      <div className="text-xs text-amber-600 mt-1">Pending</div>
                    </div>

                    {/* <div className="p-4 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl text-center">
                      <div className="text-2xl font-bold text-emerald-700">
                        {
                          bookings.filter(
                            b => b.mentorId === userId && b.status === "confirmed"
                          ).length
                        }
                      </div>
                      <div className="text-xs text-emerald-600 mt-1">
                        Upcoming
                      </div>
                    </div>
                    <div className="p-4 bg-gradient-to-br from-violet-50 to-purple-100 rounded-xl text-center">
                      <div className="text-2xl font-bold text-violet-700">
                        {
                          bookings.filter(
                            b => b.mentorId === userId && b.status === "completed"
                          ).length
                        }
                      </div>
                      <div className="text-xs text-violet-600 mt-1">
                        Completed
                      </div>
                    </div> */}
                  </div>

                  <div className="space-y-2 mb-6 pb-6 border-b border-slate-200">
                    <h4 className="font-semibold text-slate-900 flex items-center gap-2">
                      <Award className="w-4 h-4 text-violet-600" />
                      Expertise
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {mentorProfileData?.isProfileUpdated
                        ? mentorProfileData.expertise?.map((exp: any, idx: any) => (
                          <Badge
                            key={idx}
                            variant="outline"
                            className="bg-violet-50 text-violet-700 border-violet-200"
                          >
                            {exp}
                          </Badge>
                        ))
                        : "First Update Your Profile!"
                      }
                    </div>
                  </div>

                  <Dialog
                    open={isAvailabilityDialogOpen}
                    onOpenChange={setIsAvailabilityDialogOpen}
                  >
                    <DialogTrigger asChild>
                      {
                        mentorProfileData && mentorProfileData.isProfileUpdated ?
                          (<Button
                            variant="outline"
                            className="w-full cursor-pointer h-11 border-2 border-violet-200 hover:bg-violet-50 hover:border-violet-300">
                            <Settings className="w-4 h-4 mr-2" />
                            Manage Availability
                          </Button>) : (<Button
                            variant="outline"
                            disabled
                            className="w-full cursor-pointer h-11 border-2 border-violet-200 hover:bg-violet-50 hover:border-violet-300">
                            <Settings className="w-4 h-4 mr-2" />
                            Complete profile before managing availability.
                          </Button>)
                      }
                    </DialogTrigger>

                    <DialogContent className="sm:max-w-lg max-h-[80vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle className="text-xl">
                          Manage Availability
                        </DialogTitle>
                        <DialogDescription>
                          Set your available days and time slots for student bookings
                        </DialogDescription>
                      </DialogHeader>

                      <div className="space-y-3 py-4">
                        {DAYS.map(day => {
                          const dayAvailability = availability.find(d => d.day === day);

                          return (
                            <div
                              key={day}
                              className="p-4 bg-slate-50 rounded-lg border border-slate-200 space-y-2"
                            >
                              <div className="flex items-center justify-between">
                                <Label className="font-medium">{day}</Label>

                                <Switch
                                  checked={!!dayAvailability}
                                  onCheckedChange={() => toggleDays(day)}
                                />
                              </div>

                              {dayAvailability && (
                                <>
                                  <div className="flex items-center gap-2">
                                    <input
                                      type="time"
                                      value={selectedTime}
                                      onChange={(e) => setSelectedTime(e.target.value)}
                                      className="border rounded px-2 py-1"
                                    />

                                    <Input type="date" value={dayAvailability?.date || ""}
                                      onChange={(e) => updateDayDate(day, e.target.value)} className="border rounded px-2 py-1" />

                                    <Button
                                      size="sm"
                                      onClick={() => addTimeSlot(day, selectedTime)}
                                    >
                                      + Add 1.5h Slot
                                    </Button>
                                  </div>

                                  <div className="flex flex-wrap gap-2 mt-2">
                                    {dayAvailability.slots.map((slot: any, idx: any) => (
                                      <span
                                        key={idx}
                                        className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded"
                                      >
                                        {slot}
                                      </span>
                                    ))}
                                  </div>
                                </>
                              )}
                            </div>
                          );
                        })}

                        <Button onClick={saveAvailability} className="w-full h-11 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 shadow-md mt-4">
                          Save Changes
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>

                </CardContent>
              </Card>

              {/* Quick Availability View */}
              <Card className="border-0 shadow-lg">
                <CardHeader className="border-b bg-gradient-to-r from-slate-50 to-violet-50/50">
                  <CardTitle className="text-slate-800 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-violet-600" />
                    Your Schedule
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-4 space-y-2">
                  {getAvailability?.availability?.map((avail: any, idx: any) => (
                    <div
                      key={idx}
                      className="p-3 bg-gradient-to-r from-slate-50 to-violet-50/30 rounded-lg border border-slate-200"
                    >
                      <div className="font-semibold text-slate-900 text-sm mb-2">
                        {avail.day}
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {avail?.slots?.map((slot: any, slotIdx: any) => (
                          <Badge
                            key={slotIdx}
                            variant="outline"
                            className="text-xs bg-white"
                          >
                            {slot}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Main Content */}
            {/* <div className="lg:col-span-2 space-y-6">
              <Tabs defaultValue="requests" className="space-y-6">
                <TabsList className="bg-white border border-slate-200 shadow-sm p-1">
                  <TabsTrigger
                    value="requests"
                    className="gap-2 data-[state=active]:bg-violet-600 data-[state=active]:text-white relative"
                  >
                    <Bell className="w-4 h-4" />
                    Requests
                    {pendingRequests.length > 0 && (
                      <Badge className="ml-1 bg-amber-500 text-white border-0 h-5 min-w-5 px-1.5">
                        {pendingRequests.length}
                      </Badge>
                    )}
                  </TabsTrigger>
                  <TabsTrigger
                    value="sessions"
                    className="gap-2 data-[state=active]:bg-violet-600 data-[state=active]:text-white"
                  >
                    <Calendar className="w-4 h-4" />
                    My Sessions
                  </TabsTrigger>
                  <TabsTrigger
                    value="students"
                    className="gap-2 data-[state=active]:bg-violet-600 data-[state=active]:text-white"
                  >
                    <Users className="w-4 h-4" />
                    My Students
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="requests">
                  <Card className="border-0 shadow-lg">
                    <CardHeader className="border-b bg-gradient-to-r from-slate-50 to-violet-50/50">
                      <CardTitle className="text-slate-800 flex items-center gap-2">
                        <AlertCircle className="w-5 h-5 text-amber-600" />
                        Pending Session Requests
                      </CardTitle>
                      <CardDescription>
                        Review and respond to student booking requests
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="p-6">
                      {pendingRequests.length === 0 ? (
                        <div className="text-center py-12">
                          <div className="mx-auto w-16 h-16 bg-gradient-to-br from-emerald-100 to-teal-200 rounded-2xl flex items-center justify-center mb-4">
                            <CheckCircle className="w-8 h-8 text-emerald-600" />
                          </div>
                          <p className="text-slate-600 font-medium">
                            No pending requests
                          </p>
                          <p className="text-sm text-slate-500 mt-1">
                            All caught up!
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          {pendingRequests.map(booking => {
                            const student = assignedStudents.find(
                              s => s.id === booking.studentId
                            );
                            return (
                              <div
                                key={booking.id}
                                className="p-5 border-2 border-amber-200 bg-gradient-to-br from-amber-50/50 to-orange-50/30 rounded-xl"
                              >
                                <div className="flex items-start justify-between mb-4">
                                  <div>
                                    <h4 className="font-semibold text-slate-900 text-lg">
                                      {student?.name}
                                    </h4>
                                    <p className="text-sm text-slate-600">
                                      {student?.program} • {student?.studentId}
                                    </p>
                                  </div>
                                  {getStatusBadge(booking.status)}
                                </div>
                                <div className="space-y-3 mb-5">
                                  <div className="flex items-center gap-3 p-3 bg-white rounded-lg">
                                    <Calendar className="w-4 h-4 text-slate-500" />
                                    <span className="text-slate-700 font-medium">
                                      {booking.date}
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-3 p-3 bg-white rounded-lg">
                                    <Clock className="w-4 h-4 text-slate-500" />
                                    <span className="text-slate-700 font-medium">
                                      {booking.time}
                                    </span>
                                  </div>
                                  <div className="flex items-start gap-3 p-3 bg-white rounded-lg">
                                    <BookOpen className="w-4 h-4 text-slate-500 mt-0.5" />
                                    <div className="flex-1">
                                      <p className="text-slate-700 font-medium">
                                        {booking.purpose}
                                      </p>
                                      {booking.notes && (
                                        <p className="text-sm text-slate-600 mt-2 p-2 bg-slate-50 rounded">
                                          <span className="font-medium">
                                            Notes:
                                          </span>{" "}
                                          {booking.notes}
                                        </p>
                                      )}
                                    </div>
                                  </div>
                                </div>
                                <div className="flex gap-3">
                                  <Button
                                    className="flex-1 h-11 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 shadow-md"
                                    onClick={() =>
                                      handleAcceptBooking(booking.id)
                                    }
                                  >
                                    <CheckCircle className="w-4 h-4 mr-2" />
                                    Accept Request
                                  </Button>
                                  <Button
                                    variant="outline"
                                    className="flex-1 h-11 text-rose-600 border-2 border-rose-200 hover:bg-rose-50"
                                    onClick={() =>
                                      handleRejectBooking(booking.id)
                                    }
                                  >
                                    <XCircle className="w-4 h-4 mr-2" />
                                    Decline
                                  </Button>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="sessions">
                  <div className="space-y-6">
                    <Card className="border-0 shadow-lg">
                      <CardHeader className="border-b bg-gradient-to-r from-slate-50 to-emerald-50/50">
                        <CardTitle className="text-slate-800">
                          Upcoming Sessions
                        </CardTitle>
                        <CardDescription>
                          Confirmed mentoring sessions
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="p-6">
                        {upcomingBookings.filter(b => b.status === "confirmed")
                          .length === 0 ? (
                          <div className="text-center py-12">
                            <div className="mx-auto w-16 h-16 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl flex items-center justify-center mb-4">
                              <Calendar className="w-8 h-8 text-slate-400" />
                            </div>
                            <p className="text-slate-600">No upcoming sessions</p>
                          </div>
                        ) : (
                          <div className="space-y-4">
                            {upcomingBookings
                              .filter(b => b.status === "confirmed")
                              .map(booking => {
                                const student = assignedStudents.find(
                                  s => s.id === booking.studentId
                                );
                                return (
                                  <div
                                    key={booking.id}
                                    className="p-5 border-2 border-slate-200 rounded-xl hover:border-violet-300 hover:shadow-md transition-all bg-white"
                                  >
                                    <div className="flex items-start justify-between mb-4">
                                      <div>
                                        <h4 className="font-semibold text-slate-900">
                                          {student?.name}
                                        </h4>
                                        <p className="text-sm text-slate-600">
                                          {student?.program}
                                        </p>
                                      </div>
                                      {getStatusBadge(booking.status)}
                                    </div>
                                    <div className="space-y-3 mb-4">
                                      <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                                        <Calendar className="w-4 h-4 text-slate-500" />
                                        <span className="text-slate-700 font-medium">
                                          {booking.date}
                                        </span>
                                      </div>
                                      <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                                        <Clock className="w-4 h-4 text-slate-500" />
                                        <span className="text-slate-700 font-medium">
                                          {booking.time}
                                        </span>
                                      </div>
                                      <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                                        <BookOpen className="w-4 h-4 text-slate-500" />
                                        <span className="text-slate-700 font-medium">
                                          {booking.purpose}
                                        </span>
                                      </div>
                                    </div>
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      className="w-full h-10 text-blue-600 border-2 border-blue-200 hover:bg-blue-50"
                                      onClick={() =>
                                        handleCompleteBooking(booking.id)
                                      }
                                    >
                                      <CheckCircle className="w-4 h-4 mr-2" />
                                      Mark as Completed
                                    </Button>
                                  </div>
                                );
                              })}
                          </div>
                        )}
                      </CardContent>
                    </Card>

                    <Card className="border-0 shadow-lg">
                      <CardHeader className="border-b bg-gradient-to-r from-slate-50 to-blue-50/50">
                        <CardTitle className="text-slate-800">
                          Session History
                        </CardTitle>
                        <CardDescription>Past mentoring sessions</CardDescription>
                      </CardHeader>
                      <CardContent className="p-0">
                        {pastBookings.length === 0 ? (
                          <div className="text-center py-8 text-slate-500">
                            <p>No past sessions</p>
                          </div>
                        ) : (
                          <Table>
                            <TableHeader>
                              <TableRow className="bg-slate-50 hover:bg-slate-50">
                                <TableHead className="font-semibold">
                                  Student
                                </TableHead>
                                <TableHead className="font-semibold">
                                  Date & Time
                                </TableHead>
                                <TableHead className="font-semibold">
                                  Purpose
                                </TableHead>
                                <TableHead className="font-semibold">
                                  Status
                                </TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {pastBookings.map(booking => {
                                const student = assignedStudents.find(
                                  s => s.id === booking.studentId
                                );
                                return (
                                  <TableRow
                                    key={booking.id}
                                    className="hover:bg-violet-50/30"
                                  >
                                    <TableCell className="font-medium text-slate-900">
                                      {student?.name}
                                    </TableCell>
                                    <TableCell>
                                      <div className="text-sm">
                                        <div className="text-slate-700">
                                          {booking.date}
                                        </div>
                                        <div className="text-slate-500">
                                          {booking.time}
                                        </div>
                                      </div>
                                    </TableCell>
                                    <TableCell className="text-sm text-slate-700">
                                      {booking.purpose}
                                    </TableCell>
                                    <TableCell>
                                      {getStatusBadge(booking.status)}
                                    </TableCell>
                                  </TableRow>
                                );
                              })}
                            </TableBody>
                          </Table>
                        )}
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="students">
                  <Card className="border-0 shadow-lg">
                    <CardHeader className="border-b bg-gradient-to-r from-slate-50 to-violet-50/50">
                      <CardTitle className="text-slate-800">
                        Assigned Students
                      </CardTitle>
                      <CardDescription>
                        Students under your mentorship
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="p-6">
                      {assignedStudents.length === 0 ? (
                        <div className="text-center py-12">
                          <div className="mx-auto w-16 h-16 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl flex items-center justify-center mb-4">
                            <Users className="w-8 h-8 text-slate-400" />
                          </div>
                          <p className="text-slate-600">No assigned students</p>
                        </div>
                      ) : (
                        <div className="grid md:grid-cols-2 gap-4">
                          {assignedStudents.map(student => {
                            const studentBookings = bookings.filter(
                              b => b.studentId === student.id
                            );
                            const completedSessions = studentBookings.filter(
                              b => b.status === "completed"
                            ).length;
                            return (
                              <Card
                                key={student.id}
                                className="border-2 border-slate-200 hover:border-violet-300 transition-all hover:shadow-md"
                              >
                                <CardContent className="pt-6">
                                  <div className="flex items-start gap-3">
                                    <Avatar className="w-12 h-12">
                                      <AvatarFallback className="bg-gradient-to-br from-violet-100 to-purple-200 text-violet-700 font-semibold">
                                        {student.name
                                          .split(" ")
                                          .map(n => n[0])
                                          .join("")}
                                      </AvatarFallback>
                                    </Avatar>
                                    <div className="flex-1 min-w-0">
                                      <h4 className="font-semibold text-slate-900 truncate">
                                        {student.name}
                                      </h4>
                                      <p className="text-sm text-slate-600">
                                        {student.program}
                                      </p>
                                      <p className="text-xs text-slate-500 mt-1">
                                        {student.studentId}
                                      </p>
                                      <div className="mt-4 pt-4 border-t border-slate-200 space-y-2">
                                        <div className="flex justify-between text-sm">
                                          <span className="text-slate-600">
                                            Total Sessions
                                          </span>
                                          <Badge
                                            variant="outline"
                                            className="bg-slate-100 text-slate-700 border-slate-200"
                                          >
                                            {studentBookings.length}
                                          </Badge>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                          <span className="text-slate-600">
                                            Completed
                                          </span>
                                          <Badge
                                            variant="outline"
                                            className="bg-blue-50 text-blue-700 border-blue-200"
                                          >
                                            {completedSessions}
                                          </Badge>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </CardContent>
                              </Card>
                            );
                          })}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div> */}

          </div>
        </main>
      </div>
    </>
  );
};

export default MentorDashboard;
