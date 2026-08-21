import { Link } from 'react-router-dom';
import { FileText } from 'lucide-react';

const generalInfo = [
  { id: 1, label: "NAME OF THE SCHOOL", value: "KIDDY'S CORNER PUBLIC SCHOOL" },
  { id: 2, label: "AFFILIATION NO. (IF APPLICABLE)", value: "1030100" },
  { id: 3, label: "SCHOOL CODE (IF APPLICABLE)", value: "50045" },
  { id: 4, label: "COMPLETE ADDRESS WITH PIN CODE", value: "UNIVERSITY ROAD, THATIPUR, GWALIOR - 474011" },
  { id: 5, label: "PRINCIPAL NAME & QUALIFICATION", value: "JITENDRA SINGH RAJPUT" },
  { id: 6, label: "SCHOOL EMAIL ID", value: "gargvarun78@yahoo.com" },
  { id: 7, label: "CONTACT DETAILS (LANDLINE/MOBILE)", value: "0751-2346093" },
];

const documentInfo = [
  { id: 1, label: "COPIES OF AFFILIATION/UPGRADATION LETTER AND RECENT EXTENSION OF AFFILIATION, IF ANY", link: "/documents/GRANT LETTER-23-24.pdf" },
  { id: 2, label: "COPIES OF SOCIETIES/TRUST/COMPANY REGISTRATION/RENEWAL CERTIFICATE, AS APPLICABLE", link: "/documents/Society Member.pdf" },
  { id: 3, label: "COPY OF NO OBJECTION CERTIFICATE (NOC) ISSUED, IF APPLICABLE, BY THE STATE GOVT./UT", link: "/documents/NOC-MP.pdf" },
  { id: 4, label: "COPIES OF RECOGNITION CERTIFICATE UNDER RTE ACT, 2009, AND IT'S RENEWAL IF APPLICABLE", link: "/documents/RTE Reca..pdf" },
  { id: 5, label: "COPY OF VALID BUILDING SAFETY CERTIFICATE AS PER THE NATIONAL BUILDING CODE", link: "/documents/Building certificate.pdf" },
  { id: 6, label: "COPY OF VALID FIRE SAFETY CERTIFICATE ISSUED BY THE COMPETENT AUTHORITY", link: "/documents/new fire certificate.pdf" },
  { id: 7, label: "COPY OF THE DEO CERTIFICATE SUBMITTED BY THE SCHOOL FOR AFFILIATION/UPGRADATION/EXTENSION OF AFFILIATIONOR SELF CERTIFICATION BY SCHOOL", link: "#" },
  { id: 8, label: "COPIES OF VALID DRINKING WATER, HEALTH AND SANITATION CERTIFICATES AND WATER TESTING REPORT", link: "/documents/water certificate.pdf" },
];

const academicDocs = [
  { id: 1, label: "FEE STRUCTURE OF THE SCHOOL", link: "/documents/FEE STR.pdf" },
  { id: 2, label: "ANNUAL ACADEMIC CALANDER.", link: "/documents/YEARLLY CALENDAR.pdf-FINAL.pdf" },
  { id: 3, label: "LIST OF SCHOOL MANAGEMENT COMMITTEE (SMC)", link: "/documents/SMC.pdf" },
  { id: 4, label: "LIST OF PARENTS TEACHERS ASSOCIATION (PTA) MEMBERS", link: "/documents/PARENT TEACHER ASS..pdf" },
  { id: 5, label: "LAST THREE-YEAR RESULT OF THE BOARD EXAMINATION (AS PER APPLICABILITY)", link: "/documents/CLASS X-RESULT.pdf" },
];

const classXResults = [
  { id: 1, year: "2023-24", percentage: "97.9", remarks: "PASS" },
  { id: 2, year: "2024-25", percentage: "98.5", remarks: "PASS" },
  { id: 3, year: "2025-26", percentage: "97.7", remarks: "PASS" },
];

const staffInfo = [
  { id: 1, label: "PRINCIPAL", value: "1", details: "JITENDRA SINGH RAJPUT " },
  { id: 2, label: "VICE PRINCIPAL", value: "1", details: "RAJANI MITRA " },
  { id: 3, label: "TOTAL NO. OF TEACHERS", value: "29", details: "SEE BREAKDOWN BELOW", isExpandable: true },
  { id: 4, label: "TEACHERS SECTION RATIO", value: "1:40", details: "" },
  { id: 5, label: "DETAILS OF SPECIAL EDUCATOR", value: "1", details: "POONAM YADAV" },
  { id: 6, label: "DETAILS OF COUNSELLOR & WELLNESS TEACHER", value: "1", details: "NEELMANI VYAS" },
];

const teacherBreakdown = [
  { type: "TGT", count: 13, names: "Staff details available via link" },
  { type: "PRT", count: 14, names: "Staff details available via link" },
];

const infrastructureInfo = [
  { id: 1, label: "TOTAL CAMPUS AREA OF THE SCHOOL (IN SQR MTR)", value: "78750" },
  { id: 2, label: "NO. AND SIZE OF THE CLASSROOM (IN SQR MTR)", value: "41 & 500" },
  { id: 3, label: "NO. AND SIZE OF LABORATORIES INCLUDING COMPUTER LABS (IN SQR MTR)", value: "2 & 1000" },
  { id: 4, label: "NO. AND SIZE OF LIBRARY (IN SQR MTR)", value: "1 & 1000" },
  { id: 5, label: "INTERNET FACILITY (YES/NO)", value: "YES" },
  { id: 6, label: "NO. OF GIRLS TOILETS", value: "13" },
  { id: 7, label: "NO. OF BOYS TOILETS", value: "13" },
  { id: 8, label: "NO. OF CWSN TOILETS", value: "1" },
  { id: 9, label: "LINK OF YOUTUBE VIDEO OF THE INSPECTION OF SCHOOL", value: "VIEW INSPECTION VIDEO", link: "https://youtu.be/Zjsiz44vo-Q", isLink: true },
];

const MandatoryDisclosure = () => {
  return (
    <div className="min-h-screen pt-32 pb-20 px-4 md:px-6 bg-soft-bg">
      <div className="max-w-6xl mx-auto">

        {/* Section A: General Information */}
        <div className="mb-20 group/section">
          <div className="flex items-center space-x-4 mb-8">
            <div className="w-14 h-14 bg-primary text-white rounded-2xl flex items-center justify-center text-2xl font-fredoka font-bold shadow-lg shadow-primary/20 rotate-3 group-hover/section:rotate-0 transition-transform duration-300">
              A
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-fredoka font-bold text-secondary uppercase tracking-tight">
                General Information
              </h2>
              <div className="h-1 w-20 bg-primary/20 rounded-full mt-1 overflow-hidden">
                <div className="h-full w-1/2 bg-primary rounded-full"></div>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl shadow-sm border border-slate-100">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-primary text-white">
                  <th className="py-4 px-6 text-left font-fredoka font-bold text-sm uppercase w-24">SR NO.</th>
                  <th className="py-4 px-6 text-left font-fredoka font-bold text-sm uppercase">INFORMATION</th>
                  <th className="py-4 px-6 text-left font-fredoka font-bold text-sm uppercase">DETAILS</th>
                </tr>
              </thead>
              <tbody>
                {generalInfo.map((item, idx) => (
                  <tr key={item.id} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                    <td className="py-4 px-6 font-quicksand font-bold text-secondary text-sm">{item.id}.</td>
                    <td className="py-4 px-6 font-quicksand font-bold text-secondary text-sm uppercase">{item.label}</td>
                    <td className="py-4 px-6 font-quicksand font-bold text-secondary/70 text-sm">{item.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Section B: Documents & Information */}
        <div className="mb-20 group/section">
          <div className="flex items-center space-x-4 mb-8">
            <div className="w-14 h-14 bg-secondary text-white rounded-2xl flex items-center justify-center text-2xl font-fredoka font-bold shadow-lg shadow-secondary/20 -rotate-3 group-hover/section:rotate-0 transition-transform duration-300">
              B
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-fredoka font-bold text-secondary uppercase tracking-tight">
                Documents and Information
              </h2>
              <div className="h-1 w-20 bg-secondary/20 rounded-full mt-1 overflow-hidden">
                <div className="h-full w-1/2 bg-secondary rounded-full"></div>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl shadow-sm border border-slate-100">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-primary text-white">
                  <th className="py-4 px-6 text-left font-fredoka font-bold text-sm uppercase w-24">SR NO.</th>
                  <th className="py-4 px-6 text-left font-fredoka font-bold text-sm uppercase">DOCUMENTS / INFORMATION</th>
                  <th className="py-4 px-6 text-left font-fredoka font-bold text-sm uppercase">UPLOAD DOCUMENTS</th>
                </tr>
              </thead>
              <tbody>
                {documentInfo.map((doc, idx) => (
                  <tr key={doc.id} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                    <td className="py-4 px-6 font-quicksand font-bold text-secondary text-sm">{doc.id}.</td>
                    <td className="py-4 px-6 font-quicksand font-bold text-secondary text-sm uppercase leading-relaxed">{doc.label}</td>
                    <td className="py-6 px-6">
                      <a
                        href={doc.link}
                        className="group flex items-center space-x-3 text-primary transition-all hover:scale-105 active:scale-95"
                      >
                        <div className="w-10 h-12 border-2 border-primary rounded-lg flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                          <FileText size={20} />
                        </div>
                        <div className="flex flex-col leading-none">
                          <span className="font-fredoka font-bold text-[10px] tracking-wider uppercase opacity-80">View</span>
                          <span className="font-fredoka font-bold text-xs tracking-tight uppercase">Document</span>
                        </div>
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Section C: Result and Academics */}
        <div className="mb-20 group/section">
          <div className="flex items-center space-x-4 mb-8">
            <div className="w-14 h-14 bg-accent text-white rounded-2xl flex items-center justify-center text-2xl font-fredoka font-bold shadow-lg shadow-accent/20 rotate-3 group-hover/section:rotate-0 transition-transform duration-300" style={{ backgroundColor: '#FFCE3E' }}>
              C
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-fredoka font-bold text-secondary uppercase tracking-tight">
                Result and Academics
              </h2>
              <div className="h-1 w-20 bg-accent/20 rounded-full mt-1 overflow-hidden" style={{ backgroundColor: '#FFCE3E33' }}>
                <div className="h-full w-1/2 bg-accent rounded-full" style={{ backgroundColor: '#FFCE3E' }}></div>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl shadow-sm border border-slate-100 mb-12">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-primary text-white">
                  <th className="py-4 px-6 text-left font-fredoka font-bold text-sm uppercase w-24">S.NO.</th>
                  <th className="py-4 px-6 text-left font-fredoka font-bold text-sm uppercase">DOCUMENTS / INFORMATION</th>
                  <th className="py-4 px-6 text-left font-fredoka font-bold text-sm uppercase">UPLOAD DOCUMENTS</th>
                </tr>
              </thead>
              <tbody>
                {academicDocs.map((doc, idx) => (
                  <tr key={doc.id} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                    <td className="py-4 px-6 font-quicksand font-bold text-secondary text-sm">{doc.id}.</td>
                    <td className="py-4 px-6 font-quicksand font-bold text-secondary text-sm uppercase leading-relaxed">{doc.label}</td>
                    <td className="py-6 px-6">
                      <a
                        href={doc.link}
                        className="group flex items-center space-x-3 text-primary transition-all hover:scale-105 active:scale-95"
                      >
                        <div className="w-10 h-12 border-2 border-primary rounded-lg flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                          <FileText size={20} />
                        </div>
                        <div className="flex flex-col leading-none">
                          <span className="font-fredoka font-bold text-[10px] tracking-wider uppercase opacity-80">View</span>
                          <span className="font-fredoka font-bold text-xs tracking-tight uppercase">Document</span>
                        </div>
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Result Class X Table */}
          <div className="mb-12">
            <h3 className="text-xl font-fredoka font-bold text-secondary mb-6 uppercase tracking-tight flex items-center">
              <span className="w-8 h-8 bg-secondary text-white rounded-lg flex items-center justify-center text-xs mr-3">X</span>
              RESULT CLASS: X
            </h3>
            <div className="overflow-x-auto rounded-2xl shadow-sm border border-slate-100">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-secondary text-white">
                    <th className="py-4 px-6 text-left font-fredoka  font-bold text-[10px] md:text-xs uppercase">S.NO.</th>
                    <th className="py-4 px-6 text-left font-fredoka font-bold text-[10px] md:text-xs uppercase">YEAR</th>
                    <th className="py-4 px-6 text-center font-fredoka font-bold text-[10px] md:text-xs uppercase">PASSING PERCENTAGE</th>
                  </tr>
                </thead>
                <tbody>
                  {classXResults.map((res, idx) => (
                    <tr key={res.id} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                      <td className="py-4 px-6 font-quicksand font-bold text-secondary text-sm">{res.id}</td>
                      <td className="py-4 px-6 font-quicksand font-bold text-secondary text-sm">{res.year}</td>
                      <td className="py-4 px-6 font-quicksand font-bold text-center text-secondary text-sm">{res.percentage}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* Section D: Staff (Teaching) */}
        <div className="mb-20 group/section">
          <div className="flex items-center space-x-4 mb-8">
            <div className="w-14 h-14 bg-green-500 text-white rounded-2xl flex items-center justify-center text-2xl font-fredoka font-bold shadow-lg shadow-green-500/20 -rotate-3 group-hover/section:rotate-0 transition-transform duration-300">
              D
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-fredoka font-bold text-secondary uppercase tracking-tight">
                Staff (Teaching)
              </h2>
              <div className="h-1 w-20 bg-green-500/20 rounded-full mt-1 overflow-hidden">
                <div className="h-full w-1/2 bg-green-500 rounded-full"></div>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl shadow-sm border border-slate-100 mb-8">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-primary text-white">
                  <th className="py-4 px-6 text-left font-fredoka font-bold text-sm uppercase w-24">S.NO.</th>
                  <th className="py-4 px-6 text-left font-fredoka font-bold text-sm uppercase">INFORMATION</th>
                  <th className="py-4 px-6 font-fredoka font-bold text-sm uppercase text-center">NUMBER/STRENGTH</th>
                  <th className="py-4 px-6 text-left font-fredoka font-bold text-sm uppercase">DETAILS / LIST</th>
                </tr>
              </thead>
              <tbody>
                {staffInfo.map((item, idx) => (
                  <tr key={item.id} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                    <td className="py-4 px-6 font-quicksand font-bold text-secondary text-sm">{item.id}.</td>
                    <td className="py-4 px-6 font-quicksand font-bold text-secondary text-sm uppercase">{item.label}</td>
                    <td className="py-4 px-6 font-quicksand font-bold text-secondary text-sm text-center">{item.value}</td>
                    <td className="py-4 px-6 font-quicksand font-bold text-secondary/70 text-sm">
                      {item.isExpandable ? (
                        <div className="grid grid-cols-1 gap-2 mt-4">
                          {teacherBreakdown.map((t, tIdx) => (
                            <Link key={t.type} to={`/staff/${t.type}`} className="flex items-center justify-between p-4 bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-md transition-all cursor-pointer group/btn mb-3 last:mb-0 border-l-4"
                              style={{ borderLeftColor: tIdx === 0 ? '#F16334' : tIdx === 1 ? '#2D3436' : '#FFCE3E' }}>
                              <div className="flex items-center space-x-4">
                                <div className="w-12 h-12 rounded-xl flex flex-col items-center justify-center font-fredoka font-bold text-xs shadow-inner"
                                  style={{ backgroundColor: tIdx === 0 ? '#F1633415' : tIdx === 1 ? '#2D343615' : '#FFCE3E15', color: tIdx === 0 ? '#F16334' : tIdx === 1 ? '#2D3436' : '#EAB308' }}>
                                  <span className="text-[10px] opacity-60 uppercase">Post</span>
                                  {t.type}
                                </div>
                                <div>
                                  <p className="text-sm font-fredoka font-bold text-secondary uppercase tracking-tight">{t.count} Faculty Members</p>
                                  <p className="text-[11px] text-slate-400 font-quicksand font-bold italic">{t.names}</p>
                                </div>
                              </div>
                              <div className="flex items-center space-x-3 bg-slate-50 px-3 py-2 rounded-xl group-hover/btn:bg-primary group-hover/btn:text-white transition-all">
                                <div className="flex flex-col leading-tight">
                                  <span className="text-[9px] font-bold uppercase opacity-60">View</span>
                                  <span className="text-[11px] font-bold uppercase tracking-tighter">Details</span>
                                </div>
                                <FileText size={14} />
                              </div>
                            </Link>
                          ))}
                        </div>
                      ) : (
                        <span className="font-quicksand font-bold text-secondary tracking-wide">{item.details}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Section E: School Infrastructure */}
        <div className="mb-20 group/section">
          <div className="flex items-center space-x-4 mb-8">
            <div className="w-14 h-14 bg-blue-500 text-white rounded-2xl flex items-center justify-center text-2xl font-fredoka font-bold shadow-lg shadow-blue-500/20 rotate-3 group-hover/section:rotate-0 transition-transform duration-300">
              E
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-fredoka font-bold text-secondary uppercase tracking-tight">
                School Infrastructure
              </h2>
              <div className="h-1 w-20 bg-blue-500/20 rounded-full mt-1 overflow-hidden">
                <div className="h-full w-1/2 bg-blue-500 rounded-full"></div>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl shadow-sm border border-slate-100">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-primary text-white">
                  <th className="py-4 px-6 text-left font-fredoka font-bold text-sm uppercase w-24">S.NO.</th>
                  <th className="py-4 px-6 text-left font-fredoka font-bold text-sm uppercase">INFORMATION</th>
                  <th className="py-4 px-6 text-left font-fredoka font-bold text-sm uppercase">DETAILS</th>
                </tr>
              </thead>
              <tbody>
                {infrastructureInfo.map((item, idx) => (
                  <tr key={item.id} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                    <td className="py-4 px-6 font-quicksand font-bold text-secondary text-sm">{item.id}.</td>
                    <td className="py-4 px-6 font-quicksand font-bold text-secondary text-sm uppercase">{item.label}</td>
                    <td className="py-4 px-6 font-quicksand font-bold text-secondary text-sm">
                      {item.isLink ? (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary font-fredoka font-bold text-sm hover:underline flex items-center space-x-2"
                        >
                          <FileText size={16} />
                          <span>{item.value}</span>
                        </a>
                      ) : (
                        <span className="font-quicksand font-bold text-secondary/70">{item.value}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Note Area */}
        <div className="mt-12 text-center border-t border-slate-100 pt-8">
          <p className="text-slate-400 font-quicksand font-bold text-sm italic">
            Note: All the documents are in PDF format. Please use a PDF viewer to read them.
          </p>
        </div>
      </div>
    </div>
  );
};

export default MandatoryDisclosure;
