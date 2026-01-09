import { createContext, ReactNode, useState } from "react";
import AppRoutes from "../components/AppRoutes";

interface MentorContextType {
    setSearchName: (name: string) => void;
    mentorData: any;
    searchMentor: () => Promise<void>;
    searchName: string;
    loading: boolean;
    setMentorData: (data: any) => void;
}
export const MentorContext = createContext<MentorContextType | null>(null);

const MentorContextAPI = ({ children }: { children: ReactNode }) => {
    const [searchName, setSearchName] = useState("");
    const [mentorData, setMentorData] = useState<any>(null);
    const [loading, setLoading] = useState(false);

    const searchMentor = async () => {
        if (!searchName) return;
        setLoading(true);
        try {
            const role = "mentor";
            const res = await fetch(`http://localhost:3000/api/mentor/getMentorByRole/${searchName}/${role}`,
                {
                    method: "GET",
                });
            const data = await res.json();

            if (!res.ok) {
                console.log(data.message);
                return;
            }
            console.log("Mentor Data:", data);
            setMentorData(data);
        } catch (error) {
            setLoading(false);
            console.error("Error fetching mentor:", error);
        } finally {
            setLoading(false);
        }
    };
    return (
        <>
            <MentorContext.Provider value={{ setSearchName, mentorData, searchMentor, searchName, loading, setMentorData }}>
                {children}
            </MentorContext.Provider>
        </>
    )
}

export default MentorContextAPI;