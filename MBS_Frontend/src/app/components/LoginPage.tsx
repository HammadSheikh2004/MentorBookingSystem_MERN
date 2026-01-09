import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { UserCircle, GraduationCap, Shield, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { decodeToken } from "../utils/jwt";
import Swal from "sweetalert2";

type UserRole = "admin" | "mentor" | "student";

interface LoginPageProps {
  onLogin: (role: UserRole, userId: string) => void;
}

export function LoginPage() {
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRole) {
      return;
    }
    const res = await fetch("http://localhost:3000/api/auth/authenticate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username,
        password,
        role: selectedRole,
      }),
    });
    const data = await res.json();

    Swal.fire({
      title: "Success!",
      text: data.message,
      icon: "success",
      confirmButtonText: "OK",
    });

    console.log(data);
    if (!res.ok) {
      alert(data.message);
      return;
    }
    const role = data?.data?.user?.role;
    localStorage.setItem("token", data.data.token);
    // ✅ THIS WAS MISSING
    navigate(`/${role}`);
  };
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    const token = decodeToken();

    if (token) {
      navigate(`/${token.role}`, { replace: true });
    } else {
      setCheckingAuth(false);
    }
  }, [navigate]);

  if (checkingAuth) return null;

  const roles = [
    {
      type: "mentor" as UserRole,
      title: "Faculty Mentor",
      description: "Manage availability and student sessions",
      icon: GraduationCap,
      gradient: "from-violet-500 to-purple-600",
      bgColor: "bg-gradient-to-br from-violet-50 to-purple-50",
      iconBg: "bg-gradient-to-br from-violet-500 to-purple-600",
    },
    {
      type: "student" as UserRole,
      title: "Student",
      description: "Book mentoring sessions",
      icon: UserCircle,
      gradient: "from-emerald-500 to-teal-600",
      bgColor: "bg-gradient-to-br from-emerald-50 to-teal-50",
      iconBg: "bg-gradient-to-br from-emerald-500 to-teal-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="w-full max-w-6xl relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl blur-lg opacity-50"></div>
              <div className="relative w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl flex items-center justify-center shadow-xl">
                <GraduationCap className="w-9 h-9 text-white" />
              </div>
            </div>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 bg-clip-text text-transparent">
              UniMentor
            </h1>
          </div>
          <p className="text-xl text-slate-600 font-medium">
            University Mentor Booking System
          </p>
          <p className="text-sm text-slate-500 mt-2">
            Connect. Learn. Grow Together.
          </p>
        </div>

        {!selectedRole ? (
          <div>
            <h2 className="text-3xl font-semibold text-center mb-10 text-slate-800">
              Welcome Back
            </h2>
            <div className="grid md:grid-cols-2 gap-6 mx-auto">
              {roles.map(role => (
                <div
                  key={role.type}
                  onClick={() => setSelectedRole(role.type)}
                  className="group cursor-pointer"
                >
                  <Card className="border-2 border-slate-200 hover:border-blue-400 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 bg-white overflow-hidden">
                    <div className={`h-2 ${role.bgColor}`}></div>
                    <CardHeader className="text-center pb-8 pt-8">
                      <div className="mx-auto mb-6 relative">
                        <div
                          className={`absolute inset-0 ${role.iconBg} rounded-2xl blur-md opacity-50 group-hover:opacity-70 transition-opacity`}
                        ></div>
                        <div
                          className={`relative w-20 h-20 ${role.iconBg} rounded-2xl flex items-center justify-center shadow-lg`}
                        >
                          <role.icon className="w-10 h-10 text-white" />
                        </div>
                      </div>
                      <CardTitle className="text-2xl mb-3 text-slate-800">
                        {role.title}
                      </CardTitle>
                      <CardDescription className="text-base text-slate-600 leading-relaxed">
                        {role.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="pb-6">
                      <Button className="w-full bg-slate-900 hover:bg-slate-800 shadow-md group-hover:shadow-lg transition-all cursor-pointer">
                        Continue as {role.title}
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <Card className="max-w-md mx-auto border-2 shadow-2xl bg-white/95 backdrop-blur">
            <CardHeader className="space-y-4 pb-8">
              <div className="mx-auto">
                {(() => {
                  const selectedRoleData = roles.find(
                    r => r.type === selectedRole
                  );
                  if (!selectedRoleData) return null;
                  return (
                    <div className="relative">
                      <div
                        className={`absolute inset-0 ${selectedRoleData.iconBg} rounded-2xl blur-md opacity-50`}
                      ></div>
                      <div
                        className={`relative w-16 h-16 ${selectedRoleData.iconBg} rounded-2xl flex items-center justify-center shadow-lg`}
                      >
                        <selectedRoleData.icon className="w-8 h-8 text-white" />
                      </div>
                    </div>
                  );
                })()}
              </div>
              <CardTitle className="text-2xl text-center text-slate-800">
                {roles.find(r => r.type === selectedRole)?.title} Portal
              </CardTitle>
              <CardDescription className="text-center text-base">
                Enter your credentials to access your dashboard
              </CardDescription>
            </CardHeader>
            <CardContent className="pb-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="username" className="text-slate-700">
                    Username
                  </Label>
                  <Input
                    id="username"
                    placeholder="Enter your username"
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                    required
                    className="h-11 border-slate-300 focus:border-blue-500"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-slate-700">
                    Password
                  </Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                    className="h-11 border-slate-300 focus:border-blue-500"
                  />
                </div>
                <div className="space-y-3 pt-4">
                  <Button
                    type="submit"
                    className="w-full h-11 cursor-pointer bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg hover:shadow-xl transition-all"
                  >
                    Sign In
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full h-11 cursor-pointer border-slate-300 hover:bg-slate-50"
                    onClick={() => {
                      setSelectedRole(null);
                      setUsername("");
                      setPassword("");
                    }}
                  >
                    Back to Role Selection
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
