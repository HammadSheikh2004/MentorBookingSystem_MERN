import { GraduationCap, LogOut } from "lucide-react";
import React from "react";
import { Button } from "./ui/button";

interface UserInfo {
  userName: string;
  PortalName: string;
  onLogout: () => void;
}

const Header = ({ userName, PortalName, onLogout }: UserInfo) => {
  return (
    <>
      <header className="bg-white/80 backdrop-blur-lg border-b border-slate-200/60 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-violet-600 to-purple-600 rounded-xl blur-md opacity-50"></div>
                <div className="relative w-12 h-12 bg-gradient-to-br from-violet-600 to-purple-700 rounded-xl flex items-center justify-center shadow-lg">
                  <GraduationCap className="w-7 h-7 text-white" />
                </div>
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">
                  {PortalName}
                </h1>
                <p className="text-sm text-slate-600">Welcome, {userName}</p>
              </div>
            </div>
            <Button
              variant="outline"
              onClick={onLogout}
              className="border-slate-300 hover:bg-slate-50 cursor-pointer"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
