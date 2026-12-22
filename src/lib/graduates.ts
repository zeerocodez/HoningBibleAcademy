export interface Graduate {
  name: string;
  certificateNumber: string;
  award: string;
  programme: string;
  dateAwarded: string;
}

/**
 * Official graduate register. Add each graduate here as certificates are
 * issued; the graduates page, verification search and QR codes all read
 * from this list, so it is the single source of truth.
 */
export const GRADUATES: Graduate[] = [
  {
    name: 'Emmanuel Effiong',
    certificateNumber: 'HBA/DIP/26/0300',
    award: 'Diploma',
    programme: 'Christian Ministry and Leadership',
    dateAwarded: '3 December 2026',
  },
  {
    name: 'Blessing Pius Stephen',
    certificateNumber: 'HBA/DIP/26/030',
    award: 'Diploma',
    programme: 'Christian Ministry and Leadership',
    dateAwarded: '3 December 2026',
  },
];

export function normalizeCertificateNumber(value: string): string {
  return value.trim().toUpperCase().replace(/\s+/g, '');
}

export function findGraduate(certificateNumber: string): Graduate | undefined {
  const target = normalizeCertificateNumber(certificateNumber);
  return GRADUATES.find(
    (g) => normalizeCertificateNumber(g.certificateNumber) === target,
  );
}

export function verificationUrl(certificateNumber: string): string {
  return `https://www.honingbibleacademy.org.ng/graduates/verify?cert=${encodeURIComponent(certificateNumber)}`;
}
