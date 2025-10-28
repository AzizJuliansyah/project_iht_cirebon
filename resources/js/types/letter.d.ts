import { User } from ".";
import { LetterType } from "./letter-type";
import { UniversityOfficial } from "./university-official";

export interface Letter {
    id: number;
    user_id: string;
    subject: string;
    description: string;
    letter_type_id: string;
    file_pdf: string | null;
    uuid: string;
    status: string;
    university_official_id: string;
    approved_at: string;

    letter_type: LetterType;
    user: User;
    university_official: UniversityOfficial;
}

export interface LetterProps {
    letters: Letter[];
    letter: Letter;
    status: string;

    letterTypes: LetterType[];
    universityOfficials: UniversityOfficial[];
}