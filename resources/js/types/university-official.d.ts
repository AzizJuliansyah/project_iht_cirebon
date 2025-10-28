import universityOfficial from "@/routes/admin/university-official";

export interface UniversityOfficial {
    id: number;
    name: string;
    position: string;
    faculty: string;
}

export interface UniversityOfficialProps {
    universityOfficials: universityOfficial[];
}