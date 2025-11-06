import type { Course, University, UniversityKey, Term, Event, ApplicationType } from './types';

export const universities: University[] = [
  { id: 'BTH', name: 'Blekinge Tekniska Högskola' },
  { id: 'KTH', name: 'Kungliga Tekniska högskolan' },
  { id: 'LNU', name: 'Linnéuniversitetet' },
  { id: 'SU', name: 'Stockholms universitet' },
  { id: 'UU', name: 'Uppsala universitet' },
  { id: 'LU', name: 'Lunds universitet' },
];

const courseTitles: { [key: string]: string[] } = {
  BTH: ['Webbprogrammering', 'Spelprogrammering', 'Data Science', 'Sjuksköterskeprogrammet'],
  KTH: ['Civilingenjör i Datateknik', 'Arkitektutbildning', 'Industriell ekonomi', 'Bioteknik'],
  LNU: ['Interaktionsdesigner', 'Systemvetare', 'Ekonomprogrammet', 'Polishögskolan'],
  SU: ['Juristprogrammet', 'Psykologprogrammet', 'Företagsekonomi I', 'Kandidatprogram i data- och systemvetenskap'],
  UU: ['Läkarlinjen', 'Master i Inbyggda System', 'Ämneslärarprogrammet', 'Datavetenskapligt program'],
  LU: ['Civilekonomprogrammet', 'Läkare', 'Industridesign', 'Systemvetenskapliga programmet']
};

const terms: Term[] = ['HT24', 'VT25', 'HT25'];
const events: Event[] = ['SOK', 'URV1', 'URV2'];
const types: ApplicationType[] = ['Program', 'Fristående kurs'];

let courseIdCounter = 1;
export const courses: Course[] = [];

universities.forEach(uni => {
  terms.forEach(term => {
    courseTitles[uni.id].forEach(title => {
      const isProgram = Math.random() > 0.3;
      const type = isProgram ? 'Program' : 'Fristående kurs';
      const code = `${uni.id}-${Math.floor(10000 + Math.random() * 90000)}`;

      let lastApplicants = Math.floor(50 + Math.random() * 800);
      let lastEligible = Math.floor(lastApplicants * (0.6 + Math.random() * 0.35));
      let lastAdmitted = Math.floor(lastEligible * (0.2 + Math.random() * 0.4));
      
      events.forEach(event => {
        let applicants = lastApplicants;
        let eligible = lastEligible;
        let admitted = lastAdmitted;

        if (event === 'URV1') {
          applicants = Math.floor(lastApplicants * (0.95 + Math.random() * 0.1));
          eligible = Math.floor(lastEligible * (0.95 + Math.random() * 0.1));
          admitted = Math.floor(lastAdmitted * (0.98 + Math.random() * 0.04));
        } else if (event === 'URV2') {
          applicants = Math.floor(lastApplicants * (0.9 + Math.random() * 0.05));
          eligible = Math.floor(lastEligible * (0.9 + Math.random() * 0.05));
          admitted = Math.floor(lastAdmitted * (0.95 + Math.random() * 0.1));
        }

        const reserves = Math.floor(admitted * (1.5 + Math.random()));
        const meritBI = isProgram ? 18 + Math.random() * 4 : null;
        const meritHP = isProgram ? 0.8 + Math.random() * 0.8 : null;

        courses.push({
          id: `c${courseIdCounter++}`,
          university: uni.id,
          code,
          title,
          term,
          event,
          type,
          applicants,
          eligible,
          admitted,
          reserves,
          meritBI: meritBI ? parseFloat(meritBI.toFixed(2)) : null,
          meritHP: meritHP ? parseFloat(meritHP.toFixed(2)) : null,
        });

        lastApplicants = applicants;
        lastEligible = eligible;
        lastAdmitted = admitted;
      });
    });
  });
});
