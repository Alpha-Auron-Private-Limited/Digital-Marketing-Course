export const FREE_CERTIFICATES = [
  { title: "Certificate of Enrollment", basis: "Issued based on joining an AAU course." },
  { title: "Certificate of Participation", basis: "Issued based on participating in course classes." },
  { title: "Certificate of Workshop Participation", basis: "Issued based on attending AAU workshops." },
  { title: "Certificate of Seminar Participation", basis: "Issued based on attending seminars." },
  { title: "Certificate of Learning Engagement", basis: "Issued based on completing learning activities." },
  { title: "Certificate of Practical Participation", basis: "Issued based on participating in practical sessions." },
  { title: "Certificate of Community Participation", basis: "Issued based on participating in AAU student activities." },
  { title: "Certificate of Event Participation", basis: "Issued based on participating in AAU events and competitions." },
];

export const FREE_POLICY = [
  "All eight certificates are free.",
  "Certificates are issued only when the relevant activity is completed.",
  "Students receive digital certificates with unique IDs and QR verification.",
  "No examination or performance guarantee is attached to participation certificates.",
  "Course completion, achievement, proficiency and competency certificates remain separate assessment-based credentials.",
];

export const AAU_PROMISE =
  "Students don't have to pay extra to receive recognition for participating in their learning journey.";

export const PAID_CERTIFICATES = [
  { title: "Course Completion Certificate", requirement: "Complete course + final examination", fee: 150×3 },
  { title: "Certificate of Achievement", requirement: "Pass achievement assessment", fee: 150 },
  { title: "Skill Proficiency Certificate", requirement: "Practical skill examination", fee: 150 },
  { title: "Project Completion Certificate", requirement: "Submit and pass project evaluation", fee: 150 },
  { title: "Certificate of Competency", requirement: "Pass comprehensive competency test", fee: 150 },
  { title: "Certificate of Excellence", requirement: "Meet outstanding performance criteria", fee: 150 },
  { title: "Professional Development Certificate", requirement: "Complete advanced assessment", fee: 150 },
];

export const PAID_TOTAL = PAID_CERTIFICATES.reduce((sum, c) => sum + c.fee, 0);
