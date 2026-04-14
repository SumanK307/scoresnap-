import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  BookOpen,
  FileText,
  Download,
  Cpu,
  BrainCircuit,
  Monitor,
  Building2,
  Zap as ZapIcon,
  Cog,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

type Branch = { name: string; code: string; icon: React.ElementType };
type ResourceType = "notes" | "pyq" | "syllabus";

const branches: Branch[] = [
  { name: "Computer Science", code: "CSE", icon: Cpu },
  { name: "Artificial Intelligence", code: "AI", icon: BrainCircuit },
  { name: "Information Technology", code: "IT", icon: Monitor },
  { name: "Civil Engineering", code: "CE", icon: Building2 },
  { name: "Electrical Engineering", code: "EE", icon: ZapIcon },
  { name: "Mechanical Engineering", code: "ME", icon: Cog },
];

const semesters = [1, 2, 3, 4, 5, 6, 7, 8];

// Sample subjects per semester (generic)
const subjectsBySemester: Record<number, string[]> = {
  1: ["Mathematics-I", "Physics", "PPS", "Human Values", "Basic Civil Eng."],
  2: ["Mathematics-II", "Chemistry", "Basic Mechanical Eng.", "Basic Electrical Eng.", "Communication Skills"],
  3: ["Data Structures", "Advanced Mathematics", "Digital Electronics", "OOP with C++", "Technical Communication","Software Engineering"],
  4: ["Discrete Mathematics", "DBMS", "Computer Networks", "Theory of Computation", "Microprocessors","MEFA"],
  5: ["Information Technology", "Compiler Design", "Computer Graphics", "Wireless Communication", "analysis of algorithms","Operating Systems"],
  6: ["Cloud Computing", "Artificial Intelligence", "Machine Learning", "Computer Architecture", "distributed systems","ISS","DIP"],
  7: ["Quality Management", "IoT"],
  8: ["Big Data Analytics", "Soft Computing"],
};

// Google Drive links: driveLinks[branchCode][semester][resourceType][subjectIndex]
// Replace "#PASTE_YOUR_DRIVE_LINK" with actual Google Drive sharing links
const driveLinks: Record<string, Record<number, Record<ResourceType, Record<number, string> & { syllabus?: string }>>> = {
  CSE: {
   1: { notes: { 0: "https://drive.google.com/drive/folders/1wY3eDaHJkk0AQA7AUToI3lalJfQB5sWP?usp=drive_link", 1: "https://drive.google.com/drive/folders/1uNCen854R9UnHL7YSAq9zIXHn5GfPpXX?usp=drive_link", 2: "https://drive.google.com/drive/folders/1bpTKVUoFLNKaPGa7dlCudt7zfvhoX1AY?usp=drive_link", 3: "https://drive.google.com/drive/folders/13ZVoa_Y6NkXdRAOTpwDhm4yZlPcPPuLr?usp=drive_link", 4: "https://drive.google.com/drive/folders/1UcKfhIaoiAjkcbFx2uNovzrvJVA0x0lM?usp=drive_link" }, pyq: { 0: "https://drive.google.com/drive/folders/1V3psdvPFbD6FSgHRvOLEVUQ_LFTZ9pQu?usp=drive_link", 1: "https://drive.google.com/drive/folders/1V3psdvPFbD6FSgHRvOLEVUQ_LFTZ9pQu?usp=drive_link", 2: "https://drive.google.com/drive/folders/1V3psdvPFbD6FSgHRvOLEVUQ_LFTZ9pQu?usp=drive_link", 3: "https://drive.google.com/drive/folders/1V3psdvPFbD6FSgHRvOLEVUQ_LFTZ9pQu?usp=drive_link", 4: "https://drive.google.com/drive/folders/1V3psdvPFbD6FSgHRvOLEVUQ_LFTZ9pQu?usp=drive_link" }, syllabus: { 0: "https://drive.google.com/drive/folders/1SxRxy34YWkb8M3ZwI95MIzSpU_Kcb7sW?usp=drive_link" } },
    2: { notes: { 0: "https://drive.google.com/drive/folders/1Yh5bQbE1W7qEjfHoZ_9Lb6ifMwBCsI7j?usp=drive_link", 1:"https://drive.google.com/drive/folders/1nCk_OYd0hijMAlD_k9bk4oFS8S0z-Lwd?usp=drive_link" , 2:"https://drive.google.com/drive/folders/13a7Yzi8MLlk66YUlKKEsEAQOyMTTBafc?usp=drive_link", 3: "https://drive.google.com/drive/folders/1Bl5JEG0IIpdKw9nB_Z6lJpUZDhWB8GAd?usp=drive_link", 4: "https://drive.google.com/drive/folders/1jchebV5gYjMjQipQz09_yC6a012fJYjU?usp=drive_link" }, pyq: { 0: "https://drive.google.com/drive/folders/1JbI2ILew6SkrXDHwtsUcWIhdog74WA0M?usp=drive_link", 1: "https://drive.google.com/drive/folders/1JbI2ILew6SkrXDHwtsUcWIhdog74WA0M?usp=drive_link", 2: "https://drive.google.com/drive/folders/1JbI2ILew6SkrXDHwtsUcWIhdog74WA0M?usp=drive_link", 3: "https://drive.google.com/drive/folders/1JbI2ILew6SkrXDHwtsUcWIhdog74WA0M?usp=drive_link", 4: "https://drive.google.com/drive/folders/1JbI2ILew6SkrXDHwtsUcWIhdog74WA0M?usp=drive_link" }, syllabus: { 0: "https://drive.google.com/file/d/1_vaGbqlJj-VCLEiBnmG9uiQceCF7JEol/view?usp=drive_link" } },
    3: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "https://drive.google.com/drive/folders/1Q_laGUnhVvLQ4S-QtnwDdDslmeDzIPdU?usp=drive_link", 1: "https://drive.google.com/drive/folders/1Q_laGUnhVvLQ4S-QtnwDdDslmeDzIPdU?usp=drive_link", 2: "https://drive.google.com/drive/folders/1Q_laGUnhVvLQ4S-QtnwDdDslmeDzIPdU?usp=drive_link", 3: "https://drive.google.com/drive/folders/1Q_laGUnhVvLQ4S-QtnwDdDslmeDzIPdU?usp=drive_link", 4: "https://drive.google.com/drive/folders/1Q_laGUnhVvLQ4S-QtnwDdDslmeDzIPdU?usp=drive_link" }, syllabus: { 0: "https://drive.google.com/file/d/1koM5bRHZFT-MKbhFwecUJhpnUv0LaNi1/view?usp=drive_link" } },
    4: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "https://drive.google.com/file/d/1koM5bRHZFT-MKbhFwecUJhpnUv0LaNi1/view?usp=drive_link" } },
    5: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "https://drive.google.com/file/d/1-esgzcg-t5-TjX9WF88HVWGXXTpr_WXb/view?usp=drive_link" } },
    6: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "https://drive.google.com/drive/folders/1sP0GAUzmWAKKQwNiv37QtjSFCJS2ktF5?usp=drive_link", 1: "https://drive.google.com/drive/folders/1sP0GAUzmWAKKQwNiv37QtjSFCJS2ktF5?usp=drive_link", 2: "https://drive.google.com/drive/folders/1sP0GAUzmWAKKQwNiv37QtjSFCJS2ktF5?usp=drive_link", 3: "https://drive.google.com/drive/folders/1sP0GAUzmWAKKQwNiv37QtjSFCJS2ktF5?usp=drive_link", 4: "https://drive.google.com/drive/folders/1sP0GAUzmWAKKQwNiv37QtjSFCJS2ktF5?usp=drive_link" }, syllabus: { 0: "https://drive.google.com/file/d/1-esgzcg-t5-TjX9WF88HVWGXXTpr_WXb/view?usp=drive_link" } },
    7: { notes: { 0: "https://drive.google.com/drive/folders/1hLZddFFf1P2TiTgYL3ngNaoy6CrgGrbE?usp=drive_link", 1: "https://drive.google.com/drive/folders/1VmVZxME1DL8LcXihxtcGDNcuCDFcHLRe?usp=drive_link" }, pyq: { 0: "https://drive.google.com/drive/folders/1i_nrWmnSJcM52hMlU2h38OcGinQ_EzBt?usp=drive_link", 1: "https://drive.google.com/drive/folders/1wcTgC28oXNR4N1tcXZwZoccCa1I2x2n_?usp=drive_link"}, syllabus: { 0: "https://drive.google.com/file/d/1F6JTPxB4_e8vVnk25hOjREBzmcoY9Pwc/view?usp=drive_link" } },
    8: { notes: { 0: "https://drive.google.com/drive/folders/15RZ9crnkzQF8zQQ9T6_j5tBX42Pmsn1U?usp=drive_link", 1: "https://drive.google.com/drive/folders/14HN3tGeksjmL6LoAetTqi2fZya3OfoXI?usp=drive_link"}, pyq: { 0: "https://drive.google.com/drive/folders/1Q-YVNlFpy2uUzIiqAPjm8ja2aGRcv-zg?usp=drive_link", 1: "https://drive.google.com/drive/folders/11pyhuP2k_OvGFOiaommBApwqi7aRrElt?usp=drive_link" }, syllabus: { 0: "https://drive.google.com/file/d/1F6JTPxB4_e8vVnk25hOjREBzmcoY9Pwc/view?usp=drive_link" } },
  },
  AI: {
    1: { notes: { 0: "https://drive.google.com/drive/folders/1wY3eDaHJkk0AQA7AUToI3lalJfQB5sWP?usp=drive_link", 1: "https://drive.google.com/drive/folders/1uNCen854R9UnHL7YSAq9zIXHn5GfPpXX?usp=drive_link", 2: "https://drive.google.com/drive/folders/1bpTKVUoFLNKaPGa7dlCudt7zfvhoX1AY?usp=drive_link", 3: "https://drive.google.com/drive/folders/13ZVoa_Y6NkXdRAOTpwDhm4yZlPcPPuLr?usp=drive_link", 4: "https://drive.google.com/drive/folders/1UcKfhIaoiAjkcbFx2uNovzrvJVA0x0lM?usp=drive_link" }, pyq: { 0: "https://drive.google.com/drive/folders/1V3psdvPFbD6FSgHRvOLEVUQ_LFTZ9pQu?usp=drive_link", 1: "https://drive.google.com/drive/folders/1V3psdvPFbD6FSgHRvOLEVUQ_LFTZ9pQu?usp=drive_link", 2: "https://drive.google.com/drive/folders/1V3psdvPFbD6FSgHRvOLEVUQ_LFTZ9pQu?usp=drive_link", 3: "https://drive.google.com/drive/folders/1V3psdvPFbD6FSgHRvOLEVUQ_LFTZ9pQu?usp=drive_link", 4: "https://drive.google.com/drive/folders/1V3psdvPFbD6FSgHRvOLEVUQ_LFTZ9pQu?usp=drive_link" }, syllabus: { 0: "https://drive.google.com/drive/folders/1SxRxy34YWkb8M3ZwI95MIzSpU_Kcb7sW?usp=drive_link" } },
    2: { notes: { 0: "https://drive.google.com/drive/folders/1Yh5bQbE1W7qEjfHoZ_9Lb6ifMwBCsI7j?usp=drive_link", 1:"https://drive.google.com/drive/folders/1nCk_OYd0hijMAlD_k9bk4oFS8S0z-Lwd?usp=drive_link" , 2:"https://drive.google.com/drive/folders/13a7Yzi8MLlk66YUlKKEsEAQOyMTTBafc?usp=drive_link", 3: "https://drive.google.com/drive/folders/1Bl5JEG0IIpdKw9nB_Z6lJpUZDhWB8GAd?usp=drive_link", 4: "https://drive.google.com/drive/folders/1jchebV5gYjMjQipQz09_yC6a012fJYjU?usp=drive_link" }, pyq: { 0: "https://drive.google.com/drive/folders/1JbI2ILew6SkrXDHwtsUcWIhdog74WA0M?usp=drive_link", 1: "https://drive.google.com/drive/folders/1JbI2ILew6SkrXDHwtsUcWIhdog74WA0M?usp=drive_link", 2: "https://drive.google.com/drive/folders/1JbI2ILew6SkrXDHwtsUcWIhdog74WA0M?usp=drive_link", 3: "https://drive.google.com/drive/folders/1JbI2ILew6SkrXDHwtsUcWIhdog74WA0M?usp=drive_link", 4: "https://drive.google.com/drive/folders/1JbI2ILew6SkrXDHwtsUcWIhdog74WA0M?usp=drive_link" }, syllabus: { 0: "https://drive.google.com/file/d/1_vaGbqlJj-VCLEiBnmG9uiQceCF7JEol/view?usp=drive_link" } },
    3: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "https://drive.google.com/drive/folders/1Q_laGUnhVvLQ4S-QtnwDdDslmeDzIPdU?usp=drive_link", 1: "https://drive.google.com/drive/folders/1Q_laGUnhVvLQ4S-QtnwDdDslmeDzIPdU?usp=drive_link", 2: "https://drive.google.com/drive/folders/1Q_laGUnhVvLQ4S-QtnwDdDslmeDzIPdU?usp=drive_link", 3: "https://drive.google.com/drive/folders/1Q_laGUnhVvLQ4S-QtnwDdDslmeDzIPdU?usp=drive_link", 4: "https://drive.google.com/drive/folders/1Q_laGUnhVvLQ4S-QtnwDdDslmeDzIPdU?usp=drive_link" }, syllabus: { 0: "https://drive.google.com/file/d/1koM5bRHZFT-MKbhFwecUJhpnUv0LaNi1/view?usp=drive_link" } },
    4: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "https://drive.google.com/file/d/1koM5bRHZFT-MKbhFwecUJhpnUv0LaNi1/view?usp=drive_link" } },
    5: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "https://drive.google.com/file/d/1-esgzcg-t5-TjX9WF88HVWGXXTpr_WXb/view?usp=drive_link" } },
    6: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "https://drive.google.com/drive/folders/1sP0GAUzmWAKKQwNiv37QtjSFCJS2ktF5?usp=drive_link", 1: "https://drive.google.com/drive/folders/1sP0GAUzmWAKKQwNiv37QtjSFCJS2ktF5?usp=drive_link", 2: "https://drive.google.com/drive/folders/1sP0GAUzmWAKKQwNiv37QtjSFCJS2ktF5?usp=drive_link", 3: "https://drive.google.com/drive/folders/1sP0GAUzmWAKKQwNiv37QtjSFCJS2ktF5?usp=drive_link", 4: "https://drive.google.com/drive/folders/1sP0GAUzmWAKKQwNiv37QtjSFCJS2ktF5?usp=drive_link" }, syllabus: { 0: "https://drive.google.com/file/d/1-esgzcg-t5-TjX9WF88HVWGXXTpr_WXb/view?usp=drive_link" } },
    7: { notes: { 0: "https://drive.google.com/drive/folders/1hLZddFFf1P2TiTgYL3ngNaoy6CrgGrbE?usp=drive_link", 1: "https://drive.google.com/drive/folders/1VmVZxME1DL8LcXihxtcGDNcuCDFcHLRe?usp=drive_link" }, pyq: { 0: "https://drive.google.com/drive/folders/1i_nrWmnSJcM52hMlU2h38OcGinQ_EzBt?usp=drive_link", 1: "https://drive.google.com/drive/folders/1wcTgC28oXNR4N1tcXZwZoccCa1I2x2n_?usp=drive_link"}, syllabus: { 0: "https://drive.google.com/file/d/1F6JTPxB4_e8vVnk25hOjREBzmcoY9Pwc/view?usp=drive_link" } },
    8: { notes: { 0: "https://drive.google.com/drive/folders/15RZ9crnkzQF8zQQ9T6_j5tBX42Pmsn1U?usp=drive_link", 1: "https://drive.google.com/drive/folders/14HN3tGeksjmL6LoAetTqi2fZya3OfoXI?usp=drive_link"}, pyq: { 0: "https://drive.google.com/drive/folders/1Q-YVNlFpy2uUzIiqAPjm8ja2aGRcv-zg?usp=drive_link", 1: "https://drive.google.com/drive/folders/11pyhuP2k_OvGFOiaommBApwqi7aRrElt?usp=drive_link" }, syllabus: { 0: "https://drive.google.com/file/d/1F6JTPxB4_e8vVnk25hOjREBzmcoY9Pwc/view?usp=drive_link" } },
  },
  IT: {
    1: { notes: { 0: "https://drive.google.com/drive/folders/1wY3eDaHJkk0AQA7AUToI3lalJfQB5sWP?usp=drive_link", 1: "https://drive.google.com/drive/folders/1uNCen854R9UnHL7YSAq9zIXHn5GfPpXX?usp=drive_link", 2: "https://drive.google.com/drive/folders/1bpTKVUoFLNKaPGa7dlCudt7zfvhoX1AY?usp=drive_link", 3: "https://drive.google.com/drive/folders/13ZVoa_Y6NkXdRAOTpwDhm4yZlPcPPuLr?usp=drive_link", 4: "https://drive.google.com/drive/folders/1UcKfhIaoiAjkcbFx2uNovzrvJVA0x0lM?usp=drive_link" }, pyq: { 0: "https://drive.google.com/drive/folders/1V3psdvPFbD6FSgHRvOLEVUQ_LFTZ9pQu?usp=drive_link", 1: "https://drive.google.com/drive/folders/1V3psdvPFbD6FSgHRvOLEVUQ_LFTZ9pQu?usp=drive_link", 2: "https://drive.google.com/drive/folders/1V3psdvPFbD6FSgHRvOLEVUQ_LFTZ9pQu?usp=drive_link", 3: "https://drive.google.com/drive/folders/1V3psdvPFbD6FSgHRvOLEVUQ_LFTZ9pQu?usp=drive_link", 4: "https://drive.google.com/drive/folders/1V3psdvPFbD6FSgHRvOLEVUQ_LFTZ9pQu?usp=drive_link" }, syllabus: { 0: "https://drive.google.com/drive/folders/1SxRxy34YWkb8M3ZwI95MIzSpU_Kcb7sW?usp=drive_link" } },
    2: { notes: { 0: "https://drive.google.com/drive/folders/1Yh5bQbE1W7qEjfHoZ_9Lb6ifMwBCsI7j?usp=drive_link", 1:"https://drive.google.com/drive/folders/1nCk_OYd0hijMAlD_k9bk4oFS8S0z-Lwd?usp=drive_link" , 2:"https://drive.google.com/drive/folders/13a7Yzi8MLlk66YUlKKEsEAQOyMTTBafc?usp=drive_link", 3: "https://drive.google.com/drive/folders/1Bl5JEG0IIpdKw9nB_Z6lJpUZDhWB8GAd?usp=drive_link", 4: "https://drive.google.com/drive/folders/1jchebV5gYjMjQipQz09_yC6a012fJYjU?usp=drive_link" }, pyq: { 0: "https://drive.google.com/drive/folders/1JbI2ILew6SkrXDHwtsUcWIhdog74WA0M?usp=drive_link", 1: "https://drive.google.com/drive/folders/1JbI2ILew6SkrXDHwtsUcWIhdog74WA0M?usp=drive_link", 2: "https://drive.google.com/drive/folders/1JbI2ILew6SkrXDHwtsUcWIhdog74WA0M?usp=drive_link", 3: "https://drive.google.com/drive/folders/1JbI2ILew6SkrXDHwtsUcWIhdog74WA0M?usp=drive_link", 4: "https://drive.google.com/drive/folders/1JbI2ILew6SkrXDHwtsUcWIhdog74WA0M?usp=drive_link" }, syllabus: { 0: "https://drive.google.com/file/d/1_vaGbqlJj-VCLEiBnmG9uiQceCF7JEol/view?usp=drive_link" } },
    3: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "https://drive.google.com/drive/folders/1Q_laGUnhVvLQ4S-QtnwDdDslmeDzIPdU?usp=drive_link", 1: "https://drive.google.com/drive/folders/1Q_laGUnhVvLQ4S-QtnwDdDslmeDzIPdU?usp=drive_link", 2: "https://drive.google.com/drive/folders/1Q_laGUnhVvLQ4S-QtnwDdDslmeDzIPdU?usp=drive_link", 3: "https://drive.google.com/drive/folders/1Q_laGUnhVvLQ4S-QtnwDdDslmeDzIPdU?usp=drive_link", 4: "https://drive.google.com/drive/folders/1Q_laGUnhVvLQ4S-QtnwDdDslmeDzIPdU?usp=drive_link" }, syllabus: { 0: "https://drive.google.com/file/d/1koM5bRHZFT-MKbhFwecUJhpnUv0LaNi1/view?usp=drive_link" } },
    4: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "https://drive.google.com/file/d/1koM5bRHZFT-MKbhFwecUJhpnUv0LaNi1/view?usp=drive_link" } },
    5: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "https://drive.google.com/file/d/1-esgzcg-t5-TjX9WF88HVWGXXTpr_WXb/view?usp=drive_link" } },
    6: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "https://drive.google.com/drive/folders/1sP0GAUzmWAKKQwNiv37QtjSFCJS2ktF5?usp=drive_link", 1: "https://drive.google.com/drive/folders/1sP0GAUzmWAKKQwNiv37QtjSFCJS2ktF5?usp=drive_link", 2: "https://drive.google.com/drive/folders/1sP0GAUzmWAKKQwNiv37QtjSFCJS2ktF5?usp=drive_link", 3: "https://drive.google.com/drive/folders/1sP0GAUzmWAKKQwNiv37QtjSFCJS2ktF5?usp=drive_link", 4: "https://drive.google.com/drive/folders/1sP0GAUzmWAKKQwNiv37QtjSFCJS2ktF5?usp=drive_link" }, syllabus: { 0: "https://drive.google.com/file/d/1-esgzcg-t5-TjX9WF88HVWGXXTpr_WXb/view?usp=drive_link" } },
    7: { notes: { 0: "https://drive.google.com/drive/folders/1hLZddFFf1P2TiTgYL3ngNaoy6CrgGrbE?usp=drive_link", 1: "https://drive.google.com/drive/folders/1VmVZxME1DL8LcXihxtcGDNcuCDFcHLRe?usp=drive_link" }, pyq: { 0: "https://drive.google.com/drive/folders/1i_nrWmnSJcM52hMlU2h38OcGinQ_EzBt?usp=drive_link", 1: "https://drive.google.com/drive/folders/1wcTgC28oXNR4N1tcXZwZoccCa1I2x2n_?usp=drive_link"}, syllabus: { 0: "https://drive.google.com/file/d/1F6JTPxB4_e8vVnk25hOjREBzmcoY9Pwc/view?usp=drive_link" } },
    8: { notes: { 0: "https://drive.google.com/drive/folders/15RZ9crnkzQF8zQQ9T6_j5tBX42Pmsn1U?usp=drive_link", 1: "https://drive.google.com/drive/folders/14HN3tGeksjmL6LoAetTqi2fZya3OfoXI?usp=drive_link"}, pyq: { 0: "https://drive.google.com/drive/folders/1Q-YVNlFpy2uUzIiqAPjm8ja2aGRcv-zg?usp=drive_link", 1: "https://drive.google.com/drive/folders/11pyhuP2k_OvGFOiaommBApwqi7aRrElt?usp=drive_link" }, syllabus: { 0: "https://drive.google.com/file/d/1F6JTPxB4_e8vVnk25hOjREBzmcoY9Pwc/view?usp=drive_link" } },
  },
  CE: {
    1: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "#PASTE_YOUR_DRIVE_LINK" } },
    2: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "#PASTE_YOUR_DRIVE_LINK" } },
    3: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "#PASTE_YOUR_DRIVE_LINK" } },
    4: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "#PASTE_YOUR_DRIVE_LINK" } },
    5: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "#PASTE_YOUR_DRIVE_LINK" } },
    6: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "#PASTE_YOUR_DRIVE_LINK" } },
    7: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "#PASTE_YOUR_DRIVE_LINK" } },
    8: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "#PASTE_YOUR_DRIVE_LINK" } },
  },
  EE: {
    1: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "#PASTE_YOUR_DRIVE_LINK" } },
    2: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "#PASTE_YOUR_DRIVE_LINK" } },
    3: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "#PASTE_YOUR_DRIVE_LINK" } },
    4: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "#PASTE_YOUR_DRIVE_LINK" } },
    5: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "#PASTE_YOUR_DRIVE_LINK" } },
    6: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "#PASTE_YOUR_DRIVE_LINK" } },
    7: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "#PASTE_YOUR_DRIVE_LINK" } },
    8: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "#PASTE_YOUR_DRIVE_LINK" } },
  },
  ME: {
    1: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "#PASTE_YOUR_DRIVE_LINK" } },
    2: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "#PASTE_YOUR_DRIVE_LINK" } },
    3: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "#PASTE_YOUR_DRIVE_LINK" } },
    4: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "#PASTE_YOUR_DRIVE_LINK" } },
    5: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "#PASTE_YOUR_DRIVE_LINK" } },
    6: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "#PASTE_YOUR_DRIVE_LINK" } },
    7: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "#PASTE_YOUR_DRIVE_LINK" } },
    8: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "#PASTE_YOUR_DRIVE_LINK" } },
  },
};


// Helper to get a drive link
const getDriveLink = (branchCode: string, semester: number, type: ResourceType, subjectIndex: number = 0): string => {
  return driveLinks[branchCode]?.[semester]?.[type]?.[subjectIndex] || "#PASTE_YOUR_DRIVE_LINK";
};

const slideIn = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -20 },
  transition: { duration: 0.2, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] },
};

const ResourcesPage = () => {
  const [selectedBranch, setSelectedBranch] = useState<Branch | null>(null);
  const [selectedSemester, setSelectedSemester] = useState<number | null>(null);
  const [selectedType, setSelectedType] = useState<ResourceType | null>(null);

  const subjects = selectedSemester ? subjectsBySemester[selectedSemester] || [] : [];

  const goBack = () => {
    if (selectedType) setSelectedType(null);
    else if (selectedSemester) setSelectedSemester(null);
    else if (selectedBranch) setSelectedBranch(null);
  };

  const breadcrumb = [
    selectedBranch?.code,
    selectedSemester ? `Sem ${selectedSemester}` : null,
    selectedType ? selectedType.toUpperCase() : null,
  ].filter(Boolean);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex items-center gap-4 mb-8">
            {selectedBranch && (
              <button
                onClick={goBack}
                className="p-2 rounded-xl bg-secondary hover:bg-accent active:scale-95 transition-all duration-200"
              >
                <ArrowLeft className="h-5 w-5 text-foreground" />
              </button>
            )}
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                {!selectedBranch
                  ? "Select Your Branch"
                  : !selectedSemester
                  ? "Select Semester"
                  : !selectedType
                  ? "Select Resource Type"
                  : `${selectedType === "syllabus" ? "Syllabus" : "Subjects"}`}
              </h1>
              {breadcrumb.length > 0 && (
                <p className="mt-1 text-sm text-muted-foreground font-body tabular-nums">
                  {breadcrumb.join(" → ")}
                </p>
              )}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {/* Step 1: Branch */}
            {!selectedBranch && (
              <motion.div key="branches" {...slideIn} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {branches.map((branch) => (
                  <button
                    key={branch.code}
                    onClick={() => setSelectedBranch(branch)}
                    className="group relative flex flex-col items-center p-6 bg-card rounded-2xl shadow-card hover:shadow-card-hover active:scale-95 transition-all duration-200"
                  >
                    <div className="mb-4 p-3 rounded-xl bg-secondary text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-200">
                      <branch.icon className="h-6 w-6" />
                    </div>
                    <span className="font-semibold text-sm text-foreground text-center">{branch.code}</span>
                    <span className="text-xs text-muted-foreground font-body mt-1 text-center">{branch.name}</span>
                  </button>
                ))}
              </motion.div>
            )}

            {/* Step 2: Semester */}
            {selectedBranch && !selectedSemester && (
              <motion.div key="semesters" {...slideIn} className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {semesters.map((sem) => (
                  <button
                    key={sem}
                    onClick={() => setSelectedSemester(sem)}
                    className="group flex flex-col items-center p-6 bg-card rounded-2xl shadow-card hover:shadow-card-hover active:scale-95 transition-all duration-200"
                  >
                    <span className="text-2xl font-bold text-primary tabular-nums">{sem}</span>
                    <span className="text-sm text-muted-foreground font-body mt-1">Semester {sem}</span>
                  </button>
                ))}
              </motion.div>
            )}

            {/* Step 3: Resource type */}
            {selectedBranch && selectedSemester && !selectedType && (
              <motion.div key="types" {...slideIn} className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {([
                  { type: "notes" as ResourceType, icon: BookOpen, title: "Notes", desc: "Subject-wise study notes" },
                  { type: "pyq" as ResourceType, icon: FileText, title: "PYQ", desc: "Previous year question papers" },
                  { type: "syllabus" as ResourceType, icon: Download, title: "Syllabus", desc: "Download semester syllabus" },
                ]).map((rt) => (
                  <button
                    key={rt.type}
                    onClick={() => setSelectedType(rt.type)}
                    className="group flex flex-col items-start p-8 bg-card rounded-2xl shadow-card hover:shadow-card-hover active:scale-95 transition-all duration-200 text-left"
                  >
                    <div className="mb-4 p-3 rounded-xl bg-secondary text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-200">
                      <rt.icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-semibold text-foreground text-lg">{rt.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground font-body">{rt.desc}</p>
                  </button>
                ))}
              </motion.div>
            )}

            {/* Step 4: Subject list or Syllabus */}
            {selectedBranch && selectedSemester && selectedType && (
              <motion.div key="subjects" {...slideIn}>
                {selectedType === "syllabus" ? (
                  <div className="bg-card rounded-2xl shadow-card p-8 text-center max-w-md mx-auto">
                    <Download className="h-12 w-12 text-primary mx-auto mb-4" />
                    <h3 className="font-semibold text-foreground text-lg">
                      {selectedBranch.code} — Semester {selectedSemester} Syllabus
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground font-body">
                      Download the complete syllabus for this semester.
                    </p>
                    <a
                      href={getDriveLink(selectedBranch.code, selectedSemester, "syllabus")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm active:scale-95 transition-all duration-200"
                    >
                      <Download className="h-4 w-4" />
                      Download Syllabus
                    </a>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {subjects.map((subject, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between p-4 bg-card rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-200"
                      >
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-secondary text-primary">
                            {selectedType === "notes" ? (
                              <BookOpen className="h-4 w-4" />
                            ) : (
                              <FileText className="h-4 w-4" />
                            )}
                          </div>
                          <span className="font-medium text-foreground text-sm">{subject}</span>
                        </div>
                        <a
                          href={getDriveLink(selectedBranch.code, selectedSemester, selectedType, i)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-semibold active:scale-95 transition-all duration-200"
                        >
                          <Download className="h-3.5 w-3.5" />
                          Download
                        </a>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ResourcesPage;









