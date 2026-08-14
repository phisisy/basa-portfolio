import certificateImage from "../assets/certificates/nc2-computer-systems-servicing.webp"

export type Certification = {
  title: string
  issuer: string
  note: string
  date?: string
  credentialId?: string
  image?: string
  verificationUrl?: string
}

export const certifications: Certification[] = [
  {
    title: "National Certificate II — Computer Systems Servicing",
    issuer: "TESDA",
    note: "Issued April 12, 2025 • Valid until April 11, 2030",
    date: "April 12, 2025",
    credentialId: "25037102003169",
    image: certificateImage,
  },
]
