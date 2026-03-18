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
  1: ["Mathematics-I", "Physics", "Chemistry", "English", "Basic Electrical Eng."],
  2: ["Mathematics-II", "Programming in C", "Engineering Graphics", "Environmental Studies", "Workshop"],
  3: ["Data Structures", "Discrete Maths", "Digital Electronics", "OOP with Java", "Computer Organization"],
  4: ["Operating Systems", "DBMS", "Computer Networks", "Theory of Computation", "Microprocessors"],
  5: ["Software Engineering", "Compiler Design", "Machine Learning", "Web Technology", "Elective-I"],
  6: ["Cloud Computing", "Cryptography", "Big Data", "Elective-II", "Minor Project"],
  7: ["AI & Deep Learning", "IoT", "Elective-III", "Elective-IV", "Major Project-I"],
  8: ["Major Project-II", "Seminar", "Industrial Training"],
};

// Google Drive links: driveLinks[branchCode][semester][resourceType][subjectIndex]
// Replace "#PASTE_YOUR_DRIVE_LINK" with actual Google Drive sharing links
const driveLinks: Record<string, Record<number, Record<ResourceType, Record<number, string> & { syllabus?: string }>>> = {
  CSE: {
    1: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "#PASTE_YOUR_DRIVE_LINK" } },
    2: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "#PASTE_YOUR_DRIVE_LINK" } },
    3: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "#PASTE_YOUR_DRIVE_LINK" } },
    4: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "#PASTE_YOUR_DRIVE_LINK" } },
    5: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "#PASTE_YOUR_DRIVE_LINK" } },
    6: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "#PASTE_YOUR_DRIVE_LINK" } },
    7: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "#PASTE_YOUR_DRIVE_LINK" } },
    8: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "#PASTE_YOUR_DRIVE_LINK" } },
  },
  AI: {
    1: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "#PASTE_YOUR_DRIVE_LINK" } },
    2: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "#PASTE_YOUR_DRIVE_LINK" } },
    3: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "#PASTE_YOUR_DRIVE_LINK" } },
    4: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "#PASTE_YOUR_DRIVE_LINK" } },
    5: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "#PASTE_YOUR_DRIVE_LINK" } },
    6: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "#PASTE_YOUR_DRIVE_LINK" } },
    7: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "#PASTE_YOUR_DRIVE_LINK" } },
    8: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "#PASTE_YOUR_DRIVE_LINK" } },
  },
  IT: {
    1: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "#PASTE_YOUR_DRIVE_LINK" } },
    2: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "#PASTE_YOUR_DRIVE_LINK" } },
    3: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "#PASTE_YOUR_DRIVE_LINK" } },
    4: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "#PASTE_YOUR_DRIVE_LINK" } },
    5: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "#PASTE_YOUR_DRIVE_LINK" } },
    6: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "#PASTE_YOUR_DRIVE_LINK" } },
    7: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK", 3: "#PASTE_YOUR_DRIVE_LINK", 4: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "#PASTE_YOUR_DRIVE_LINK" } },
    8: { notes: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK" }, pyq: { 0: "#PASTE_YOUR_DRIVE_LINK", 1: "#PASTE_YOUR_DRIVE_LINK", 2: "#PASTE_YOUR_DRIVE_LINK" }, syllabus: { 0: "#PASTE_YOUR_DRIVE_LINK" } },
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
