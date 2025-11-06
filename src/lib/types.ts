export type Term = 'HT24' | 'VT25' | 'HT25';
export type Event = 'SOK' | 'URV1' | 'URV2';
export type UniversityKey = 'BTH' | 'KTH' | 'LNU' | 'SU' | 'UU' | 'LU';
export type ApplicationType = 'Program' | 'Fristående kurs';

export type University = {
  id: UniversityKey;
  name: string;
};

export type Course = {
  id: string;
  university: UniversityKey;
  code: string;
  title: string;
  term: Term;
  event: Event;
  type: ApplicationType;
  applicants: number;
  eligible: number;
  admitted: number;
  reserves: number;
  meritBI: number | null;
  meritHP: number | null;
};
