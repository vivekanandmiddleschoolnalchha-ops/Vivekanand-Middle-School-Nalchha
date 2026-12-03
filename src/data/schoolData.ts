export type RoutePage = 'home' | 'academics' | 'admissions' | 'contact';

export const SCHOOL_IMAGES = {
  emblem:
    'https://lh3.googleusercontent.com/aida/ALJJyrAxBo3zIlOST_Cwfh_vSsjKSs2gZb-axOZ9qTd0WlqY03PKw3ClaBCsLlqBnLuDPhnjAuK_Hf7hIlm5xxTM4cblRVlkkyQb1cBUiFBOy1uZjHWQ6krMywjJkfC-FdfGxg0lIDTY4puniXA-D3hiIfT6Rb5Jp_5Q_EbvELTpf_KX4LqQ5CWwdy3GQ0W1b6609vXFImOLNB9xvH5LdhB79H1deOjjf-ZueCFMOiQfpEFkbRqyltB8BfiYuxGj',
  campusCourtyard:
    'https://lh3.googleusercontent.com/aida/ALJJyrAEf4LUjzsQIYgvmV36EInbZQmobLidsXycObpjXY8pZp0rWUVE5L0pfD4hMrtP0KtadlUYPnDkoI5tN_-plTtfszb5VPbFgEBdieYA8jbPQxsohiERHD6bkuWEG0uueQdLvZyWj4tUQ9KlUW1ZnzDR3-FckfX8dLnCfA_79Z6CNUQDnHUsea1ZHX__8yat_GIQSsYbbmefFB1LtHqPz9U0r_xTvyXzA04RbCBnMRq9_STlxh120AS0P-BC',
  kindergarten:
    'https://lh3.googleusercontent.com/aida/ALJJyrBkkH9pxc9Q3_-K2jvBwV7ZUpGLIWcIMgfTO68azUY5Q7U7PLNEA6dU33h48KIIzaSMR13KXnG95teSkifwyuabYZxmf9UO-ZVENxDu_0NyYoQuNZkVzFkXcq_3xj1xj4NZu9H_piKvH54rVK_GKNMPbxqhs1kVYceJuxVb9eTlur7CvjEc4ncDCuPXLgYhvhQr08h1h0737oDFyk05Sa9sEKAgh0KXnYkTtZwuh3NAlXL7Wmi2uQkeP_-7',
  primary:
    'https://lh3.googleusercontent.com/aida/ALJJyrB3z_MGcW8BBP6pnyPl9_A39VlyD34TyDgaMKaYsdUl4lhnCw61K1Q-4jWy6DxXDEaIuoe86XWlSRl6AaTpDTk6q2NDpFJS6F3HriEsOaLuk28N8rClsQaDhpzUFEE62xMyqTDvdkOLZcCtb70UyboTEvu7jlDx2jQOpFIUUnvmVzUYJ0aomAD1v0dbpINkZ8Rk7vV60-fKhCQaxQjG92urIB9ZGIasu7Jyu_4iIL5tuI_ILDR3yzGMADgp',
  middle:
    'https://lh3.googleusercontent.com/aida/ALJJyrA8TF5ZpfOevSzBHh9u8keDOS925Rhfg7f7HsQMoLAswi6ZRLFCQYSyBpKTACjXBTkZf3Wrk7-3YDM-MXNogPXmQMmRWX0OCBTuGhJ7f1BoBGybL5K6vAi8hWrn0Tu0La2fQbud6N1E_QdiVm3Hlvz_NLDK8KHN3-zuaUqqO9hS84NiQoRogHtN4cFkgJUeyLkk17Q9rZxob_XfD19NtVK6oQPI9_oToaL-j5IUG0xcWsTeRXbSe0sBn61O',
  classroomCbse:
    'https://lh3.googleusercontent.com/aida/ALJJyrDf4wqldjq9RSgrqcAfTQ-p6BDhX9uiVqq6P93ZB8tgPz_r4QZKupqUpTpxpVv4nZS8gbyJh1OIyUbKILPfV-DPpbcAofDwXl3tQWOZdtCtyoMIURouQIHdiaEPJ6cZHLYmIA_1iVxrQ2X3mU4ScxhTGGM6fOY_GWHOJdeszcPSw-XQrNtm6HyrFYwSldirh2pw6fhY6lQswijDYREaQLMhAR0AHI1QbjxArHET6nJmvoskG9YOREhp',
} as const;

export const SCHOOL_INFO = {
  name: 'Vivekanand Vidhyasagar Middle School',
  shortName: 'Vivekanand Vidhyasagar',
  locationDesktop: 'Nalchha, District Dhar · Madhya Pradesh',
  locationMobile: 'Nalchha · Dhar (M.P.)',
  fullAddress: 'Nalchha, District Dhar, Madhya Pradesh 454010',
  affiliation: 'Affiliated to Madhya Pradesh Board of Education · Follows CBSE Methodology',
  officeHours: 'Monday to Saturday (09:00 am – 04:00 pm) · Sunday closed',
  officeHoursShort: 'Mon – Sat: 09:00 am – 04:00 pm (Sunday closed)',
  phones: ['9893882609', '8718871550'],
  email: 'vivekanandmiddleschoolnalchha@gmail.com',
  instagramHandle: '@Vivekanandmiddleschool',
  instagramUrl: 'https://instagram.com/Vivekanandmiddleschool',
};

export interface AcademicStageData {
  id: 'kindergarten' | 'primary' | 'middle';
  tabLabelDesktop: string;
  tabLabelMobile: string;
  wingTitle: string;
  kicker: string;
  headlineDesktop: string;
  headlineMobile: string;
  descriptionDesktop: string;
  descriptionMobile: string;
  wingSummaryDesktop: string;
  wingSummaryMobile: string;
  wingFocus: string;
  image: string;
  imageAlt: string;
  highlights: { title: string; description: string }[];
}

export const ACADEMIC_STAGES: AcademicStageData[] = [
  {
    id: 'kindergarten',
    tabLabelDesktop: 'Kindergarten (Nursery – UKG)',
    tabLabelMobile: 'Kindergarten',
    wingTitle: 'Kindergarten Wing',
    kicker: 'AGES 3 – 6 · FOUNDATIONAL',
    headlineDesktop: 'Joyful discovery in Nursery, LKG & UKG',
    headlineMobile: 'Joyful discovery & early phonics',
    descriptionDesktop:
      'Early learners build phonics, number sense, and social confidence through guided play, bilingual storytelling in Hindi and English, art, and motor-skill activities.',
    descriptionMobile:
      'Guided play, bilingual Hindi-English storytelling, art, and number readiness in a caring environment.',
    wingSummaryDesktop:
      'Phonics, number sense, bilingual Hindi-English storytelling, art, and joyful motor-skill play.',
    wingSummaryMobile:
      'Phonics, number sense, bilingual Hindi-English storytelling, art, and joyful motor-skill play.',
    wingFocus: 'Focus: Reading readiness & social confidence',
    image: SCHOOL_IMAGES.kindergarten,
    imageAlt: 'Kindergarten students in cultural performance attire with their teacher',
    highlights: [
      {
        title: 'Play-Way & Phonics',
        description: 'Tactile blocks, picture books, and gentle reading readiness',
      },
      {
        title: 'Safe Caring Classrooms',
        description: 'Dedicated early-years teachers and child-friendly furniture',
      },
    ],
  },
  {
    id: 'primary',
    tabLabelDesktop: 'Primary (Classes I – V)',
    tabLabelMobile: 'Primary',
    wingTitle: 'Primary School',
    kicker: 'CLASSES I – V · PREPARATORY',
    headlineDesktop: 'Strong foundations in language, math & curiosity',
    headlineMobile: 'Strong language & math foundations',
    descriptionDesktop:
      'Students transition into structured reading, mental mathematics, environmental studies, and computer literacy using interactive CBSE-style worksheets and project work.',
    descriptionMobile:
      'English, Hindi, Mathematics, Environmental Studies, and basic computing taught with CBSE worksheets.',
    wingSummaryDesktop:
      'English, Hindi, Mathematics, Environmental Studies, and basic computing taught with CBSE worksheets.',
    wingSummaryMobile:
      'English, Hindi, Mathematics, EVS, and basic computing taught with CBSE-style worksheets.',
    wingFocus: 'Focus: Core literacy, numeracy & curiosity',
    image: SCHOOL_IMAGES.primary,
    imageAlt: 'Primary school students celebrating with medals and cultural performance attire',
    highlights: [
      {
        title: 'Core Subjects',
        description: 'English, Hindi, Mathematics, EVS & Basic Computing',
      },
      {
        title: 'Continuous Assessment',
        description: 'Regular parent updates and skill-based evaluations',
      },
    ],
  },
  {
    id: 'middle',
    tabLabelDesktop: 'Middle (Classes VI – VIII)',
    tabLabelMobile: 'Middle',
    wingTitle: 'Middle School',
    kicker: 'CLASSES VI – VIII · MIDDLE WING',
    headlineDesktop: 'Analytical thinking, science labs & NCERT depth',
    headlineMobile: 'Analytical thinking & science labs',
    descriptionDesktop:
      'Our Middle School wing builds independent study habits, scientific inquiry, and problem-solving through practical lab sessions, debates, and NCERT-aligned coursework.',
    descriptionMobile:
      'Weekly lab experiments, NCERT-aligned depth, debates, and house activities for holistic growth.',
    wingSummaryDesktop:
      'Science, Mathematics, Social Science, Languages, and lab projects preparing students for secondary schooling.',
    wingSummaryMobile:
      'Science, Mathematics, Social Science, Languages, and lab projects building analytical depth.',
    wingFocus: 'Focus: Analytical thinking & NCERT depth',
    image: SCHOOL_IMAGES.middle,
    imageAlt: 'Middle school students and teachers on an educational excursion in Indore',
    highlights: [
      {
        title: 'Science & Math Labs',
        description: 'Weekly experiments that turn abstract concepts concrete',
      },
      {
        title: 'Values & Leadership',
        description: 'Morning assemblies, house activities, and community service',
      },
    ],
  },
];
