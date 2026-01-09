import { FormEvent, useContext, useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback } from "./ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Input } from "./ui/input";
import {
  GraduationCap,
  Calendar,
  Clock,
  MapPin,
  Phone,
  Mail,
  BookOpen,
  CheckCircle,
  XCircle,
  AlertCircle,
  LogOut,
  Sparkles,
  ArrowRight,
  Settings,
} from "lucide-react";
import Background from "./ui/Background";
import { decodeToken } from "../utils/jwt";
import Header from "./Header.tsx";
import { useNavigate } from "react-router-dom";
import { MentorContext } from "../context/MentorContext.tsx";
const StudentDashboard = () => {
  const [user, setUser] = useState<any>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [isBookingDialogOpen, setIsBookingDialogOpen] = useState(false);
  const [bookingStep, setBookingStep] = useState(1);
  const [selectedDay, setSelectedDay] = useState("");
  const [selectedSlot, setSelectedSlot] = useState("");
  const [bookingPurpose, setBookingPurpose] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [additionalNotes, setAdditionalNotes] = useState("");

  const context = useContext(MentorContext);
  if (!context) {
    throw new Error("MentorContext must be used inside MentorContextAPI");
  }
  const { setSearchName, mentorData, searchMentor, searchName, loading, setMentorData } = context;
  const navigate = useNavigate();
  useEffect(() => {
    const getUser = async () => {
      try {
        const tokenData: any = decodeToken();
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
    getUser();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const HandleBooking = async (e: FormEvent) => {
    e.preventDefault();
    const token = decodeToken();
    const studentId = token?.userId;

    try {
      let res = await fetch("http://localhost:3000/api/booking/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentId: studentId,
          mentorId: mentorData?._id,
          bookingDate: selectedDate,
          bookingDay: selectedDay,
          bookingSlot: selectedSlot,
          bookingPurpose: bookingPurpose,
          additionalNotes: additionalNotes,
        })
      })
      const data = await res.json(); // 👈 THIS IS IMPORTANT
      console.log("Status:", res.status);
      console.log("Response:", data);
    } catch (error) {
      console.log("Error:", error)
    }

  }

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-4 relative overflow-hidden">
        <Background />

        <Header
          userName={user?.username}
          PortalName="Student Portal"
          onLogout={handleLogout}
        />
        <div className="w-full max-w-6xl relative z-10">
          <div className="search w-full my-2">
            <Input
              id="search"
              value={searchName}
              onChange={(e) => {
                setSearchName(e.target.value);
                setMentorData(null);
                setHasSearched(false);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  setHasSearched(true);
                  searchMentor();
                }
              }}
              autoComplete="off"
              placeholder="Search Your Mentor."
              className="h-11 w-[250px] max-w-md sm:max-w-lg md:max-w-3xl border-slate-300 focus:border-blue-500"
            />
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1 space-y-6">

              {loading && <p>Searching mentor...</p>}

              {!loading && hasSearched && !mentorData && (
                <p>No mentor found with this name.</p>
              )}

              {!loading && !hasSearched && (
                <p>Search for a mentor to book an appointment.</p>
              )}
              {
                mentorData && !loading && (
                  <><Card className="border-0 shadow-xl overflow-hidden">
                    <div className="h-24 bg-gradient-to-br from-emerald-500 to-teal-600 relative">
                      <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2">
                        <div className="relative">
                          <div className="absolute inset-0 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-2xl blur-md opacity-50"></div>
                          <Avatar className="relative w-24 h-24 border-4 border-white shadow-xl">
                            <AvatarFallback className="bg-gradient-to-br from-emerald-600 to-teal-600 text-white text-2xl">
                              {mentorData?.username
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
                          {mentorData?.username}
                        </h3>
                        <p className="text-slate-600 font-medium">
                          {mentorData?.departmentName}
                        </p>
                        <Badge className="mt-3 bg-emerald-100 text-emerald-700 border-emerald-200">
                          Your Mentor
                        </Badge>
                      </div>

                      <div className="mb-6">
                        <h4 className="font-semibold text-slate-900 mb-3">
                          Areas of Expertise
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          <div className="border border-slate-300 rounded-lg p-3 focus-within:border-blue-500">
                            <div className="flex flex-wrap gap-2 mb-2">
                              {mentorData?.expertise.map((skill: any, index: any) => (
                                <Badge
                                  key={index}
                                  className="flex items-center gap-1 bg-blue-100 text-blue-700"
                                >
                                  {skill}

                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>

                      <Button
                        className="w-full h-11 cursor-pointer bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 shadow-lg hover:shadow-xl transition-all"
                        onClick={() => setIsBookingDialogOpen(true)}>
                        <Calendar className="w-4 h-4 mr-2" />
                        Book a Session
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </CardContent>
                  </Card>
                    <Card className="border-0 shadow-lg">
                      <CardHeader className="border-b bg-gradient-to-r from-slate-50 to-emerald-50/50">
                        <CardTitle className="text-slate-800 flex items-center gap-2">
                          <Clock className="w-5 h-5 text-emerald-600" />
                          Availability
                        </CardTitle>
                        <CardDescription>Regular office hours</CardDescription>
                      </CardHeader>
                      <CardContent className="p-4 space-y-3">
                        {mentorData?.availability.map((avail: any, idx: any) => (
                          <div
                            key={idx}
                            className="p-3 bg-gradient-to-r from-slate-50 to-emerald-50/30 rounded-lg border border-slate-200"
                          >
                            <div className="font-semibold text-slate-900 mb-2">
                              {avail.day}
                            </div>
                            <div className="font-semibold text-slate-900 mb-2">
                              {avail.date}
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {avail.slots.map((slot: any, slotIdx: any) => (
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
                  </>
                )
              }
            </div>

            <div className="lg:col-span-2 space-y-6">
            </div>
          </div>

        </div>
      </div>

      {/* {Booking Dialog} */}
      <Dialog open={isBookingDialogOpen} onOpenChange={open => {
        setIsBookingDialogOpen(open);
      }}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-xl">
              Book a Mentoring Session
            </DialogTitle>
            <DialogDescription>
              <div className="flex items-center gap-2 mt-2">
                <div className="flex items-center gap-2">
                  {[1, 2, 3].map(step => (
                    <div key={step} className="flex items-center gap-2">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center gap-2 text-2 font-semibold ${step === bookingStep ? "bg-emerald-600 text-white" :
                        step < bookingStep ? "bg-emerald-100 text-emerald-700" :
                          "bg-slate-100 text-slate-400"
                        }`}>
                        {step}
                      </div>
                      {step < 3 && (
                        <div className={`w-9 h-0.5 ${step < bookingStep ? "bg-emerald-600" : "bg-gray-500"
                          }`}></div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              <p className="text-gray-700 text-sm mt-2">
                {
                  bookingStep === 1 ? "Select Day" : bookingStep === 2 ? "Select Time" : "Add Details"
                }
              </p>
            </DialogDescription>
          </DialogHeader>

          {/* {Booking Select Days} */}
          {
            bookingStep === 1 && mentorData && (
              <div className="space-y-4">
                <Label className="text-slate-700 font-medium">
                  Select a day from your mentor's availability
                </Label>
                <div className="grid grid-cols-1 gap-2">
                  {mentorData?.availability?.map((avail: any, idx: any) => (
                    <>
                      <Button key={idx} variant={selectedDay === avail?.day ? "default" : "outline"} className={
                        selectedDay === avail?.day
                          ? "bg-emerald-600 hover:bg-emerald-700 h-12 justify-between cursor-pointer"
                          : "h-12 justify-between border-2 hover:border-emerald-300 cursor-pointer"
                      }
                        onClick={() => { setSelectedDay(avail?.day); setSelectedDate(avail?.date) }}>
                        <span>{avail?.day} {avail?.date}</span>
                        <Badge
                          variant="outline"
                          className="bg-white text-slate-600"
                        >
                          {avail?.slots?.length ?? 0} slots
                        </Badge>
                      </Button>
                    </>
                  ))}
                  <Button onClick={() => { setBookingStep(2) }} disabled={!selectedDay} className="bg-emerald-600 hover:bg-emerald-700 cursor-pointer">
                    Next: Choose Time
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            )
          }

          {/* {Time Select} */}
          {bookingStep === 2 && mentorData && (
            <div className="space-y-4">
              <p className="text-gray-500 font-bold">Selected Day: {selectedDay} {selectedDate}</p>
              <div className="grid grid-cols-1 gap-2">
                {mentorData?.availability?.map((avail: any, idx: any) => (
                  avail?.day === selectedDay && (
                    <div key={idx}>
                      {avail?.slots?.map((slot: any, slotIdx: any) => (
                        <Button
                          key={slotIdx}
                          variant={selectedSlot === slot ? "default" : "outline"}
                          className={
                            selectedSlot === slot
                              ? "bg-emerald-600 hover:bg-emerald-700 w-full h-12 mb-2 cursor-pointer"
                              : "w-full h-12 mb-2 border-2 hover:border-emerald-300 cursor-pointer"
                          }
                          onClick={() => setSelectedSlot(slot)}
                        >
                          {slot}
                        </Button>
                      ))}
                    </div>
                  )
                ))}
                <div className="flex gap-2">
                  <Button className="flex-1 cursor-pointer bg-emerald-600 hover:bg-emerald-700"
                    onClick={() => { setBookingStep(1) }}>Back</Button>

                  <Button className="flex-1 cursor-pointer bg-emerald-600 hover:bg-emerald-700"
                    disabled={!selectedSlot}
                    onClick={() => { setBookingStep(3) }}>Next: Add Details <ArrowRight className="w-4 h-4 ml-2" /></Button>

                </div>
              </div>
            </div>
          )}

          {
            bookingStep === 3 && mentorData && (
              <div className="space-y-4">
                <div className="space-y-3">
                  <Label htmlFor="purpose" className="text-slate-700 font-medium">Pupose of Meeting *</Label>
                  <Input id="purpose" value={bookingPurpose} onChange={(e) => { setBookingPurpose(e.target.value) }} placeholder="e.g., guidance, project overview" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="additional_notes" className="text-slate-700 font-medium">Additional Notes (optional)</Label>
                  <Textarea value={additionalNotes} onChange={(e) => { setAdditionalNotes(e.target.value) }} id="additional_notes" placeholder="Any specific topic or question would like to discuss..." rows={4} />
                </div>

                <div className="p-2 bg-gradient-to-r from-emerald-100 to-teal-50 border-2 border-emerald-400 rounded-2xl">
                  <p className="font-semibold text-emerald-900 mb-2 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    Booking Summary
                  </p>
                  <div className="space-y-1">
                    <p>Day: {selectedDay}</p>
                    <p>Date: {selectedDate}</p>
                    <p>Slot: {selectedSlot}</p>
                  </div>
                </div>
                <div className="flex gap-2 pt-2">
                  <Button onClick={() => { setBookingStep(2) }} className="bg-emerald-500 hover:bg-emerald-600 cursor-pointer flex-1">Back</Button>
                  <Button className="flex-1 bg-emerald-500 hover:bg-emerald-600 cursor-pointer"
                    disabled={!bookingPurpose} onClick={HandleBooking}> <CheckCircle className="w-4 h-4 mr-2" />Confirm Booking</Button>
                </div>
              </div>
            )
          }
        </DialogContent>
      </Dialog>
    </>
  );
};

export default StudentDashboard;
