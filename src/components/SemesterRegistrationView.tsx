export function SemesterRegistrationView() {
  const timeSlots = [
    '07:00 AM - 07:50 AM',
    '08:00 AM - 08:50 AM',
    '09:00 AM - 09:50 AM',
    '10:00 AM - 10:50 AM',
    '11:00 AM - 11:50 AM',
    '12:00 PM - 12:50 PM',
    '01:00 PM - 01:50 PM',
    '02:00 PM - 02:50 PM',
    '03:00 PM - 03:50 PM',
    '04:00 PM - 04:50 PM',
    '05:00 PM - 05:50 PM',
    '06:00 PM - 06:50 PM'
  ];

  // Exact timetable schedule from Image 1
  const scheduleMatrix: Record<string, Record<string, string>> = {
    Monday: {
      '09:00 AM - 09:50 AM': '212CSE3303 (0)',
      '10:00 AM - 10:50 AM': '212CSE3303 (0)',
      '11:00 AM - 11:50 AM': '213CSE3301 (0)',
      '02:00 PM - 02:50 PM': 'CAT101 (8309)',
      '04:00 PM - 04:50 PM': '212CSE3301 (0)'
    },
    Tuesday: {
      '10:00 AM - 10:50 AM': '212CSE3303 (0)',
      '11:00 AM - 11:50 AM': '212CSE3301 (0)',
      '12:00 PM - 12:50 PM': '212CSE3301 (0)',
      '02:00 PM - 02:50 PM': 'CAT101 (8309)',
      '03:00 PM - 03:50 PM': '213CSE3301 (0)',
      '04:00 PM - 04:50 PM': '212CSE3302 (0)'
    },
    Wednesday: {
      '02:00 PM - 02:50 PM': 'CAT101 (8309)',
      '04:00 PM - 04:50 PM': '212CSE3303 (0)'
    },
    Thursday: {
      '10:00 AM - 10:50 AM': '212CSE3302 (0)',
      '01:00 PM - 01:50 PM': '212CSE3302 (0)',
      '02:00 PM - 02:50 PM': '212CSE3302 (0)',
      '03:00 PM - 03:50 PM': '213CSE3301 (0)',
      '04:00 PM - 04:50 PM': '212CSE3301 (0)'
    },
    Friday: {
      '09:00 AM - 09:50 AM': '213CSE3301 (0)',
      '10:00 AM - 10:50 AM': '213CSE3301 (0)',
      '11:00 AM - 11:50 AM': '212CSE3301 (0)',
      '01:00 PM - 01:50 PM': '212CSE3303 (0)',
      '02:00 PM - 02:50 PM': '212CSE3302 (0)'
    }
  };

  // Exact registered courses from Image 1
  const registeredCourses = [
    {
      semester: 'Odd Sem 2026-27',
      code: '212CSE3301',
      name: 'Design and Analysis of Algorithms',
      credits: 4,
      category: 'Program Core Courses',
      typeTheoryOrPractical: 'Integrated Course Theory',
      faculty: 'Mrs. J. BENITA',
      roomNo: '0',
      whatsapp: '',
      coursePlan: '',
      type: 'Regular',
      status: 'approved'
    },
    {
      semester: 'Odd Sem 2026-27',
      code: '212CSE3302',
      name: 'Computer Networks',
      credits: 4,
      category: 'Program Core Courses',
      typeTheoryOrPractical: 'Integrated Course Theory',
      faculty: 'DR.S.DHANASEKARAN',
      roomNo: '0',
      whatsapp: '',
      coursePlan: '',
      type: 'Regular',
      status: 'approved'
    },
    {
      semester: 'Odd Sem 2026-27',
      code: '212CSE3303',
      name: 'Operating Systems',
      credits: 4,
      category: 'Program Core Courses',
      typeTheoryOrPractical: 'Integrated Course Theory',
      faculty: 'Dr. A. PARIVAZHAGAN',
      roomNo: '0',
      whatsapp: '',
      coursePlan: '',
      type: 'Regular',
      status: 'approved'
    },
    {
      semester: 'Odd Sem 2026-27',
      code: '213CSE3301',
      name: 'Deep Learning',
      credits: 4,
      category: 'Program Elective Courses',
      typeTheoryOrPractical: 'Integrated Course Theory',
      faculty: 'Mr. R. MARI SELVAN',
      roomNo: '0',
      whatsapp: '',
      coursePlan: '',
      type: 'Regular',
      status: 'approved'
    },
    {
      semester: 'Odd Sem 2026-27',
      code: 'CAT101',
      name: 'Basic Catering Service',
      credits: 3,
      category: 'University Elective Courses',
      typeTheoryOrPractical: 'Theory',
      faculty: 'MR. R. MAYANDI',
      roomNo: '8309',
      whatsapp: 'Whatsapp Group',
      coursePlan: '',
      type: 'Regular',
      status: 'approved'
    }
  ];

  return (
    <div className="p-4 sm:p-6 bg-[#f4f6f9] min-h-full font-sans text-xs space-y-6">
      {/* 1. Timetable Matrix Grid (Matches Image 1 Top) */}
      <div className="bg-white rounded-xs shadow-xs border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-center text-xs border-collapse">
            <thead>
              <tr className="bg-white border-b border-slate-200 text-slate-800 font-bold text-xs">
                <th className="py-2.5 px-3 border-r border-slate-100 min-w-[90px]">Day</th>
                {timeSlots.map((slot) => (
                  <th key={slot} className="py-2 px-2 border-r border-slate-100 min-w-[85px] leading-tight text-[11px] font-bold">
                    {slot.split(' - ')[0]}<br/>-<br/>{slot.split(' - ')[1]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-800">
              {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map((day) => (
                <tr key={day} className="hover:bg-slate-50/50">
                  <td className="py-3 px-3 font-normal text-slate-800 border-r border-slate-100 bg-white">
                    {day}
                  </td>
                  {timeSlots.map((slot) => {
                    const courseSlot = scheduleMatrix[day]?.[slot];

                    return (
                      <td
                        key={slot}
                        className={`py-3 px-1 border-r border-slate-100 text-[11px] font-normal ${
                          courseSlot ? 'bg-slate-50/40 text-slate-800' : ''
                        }`}
                      >
                        {courseSlot || ''}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 2. Registered Courses Table (Matches Image 1 Bottom) */}
      <div className="bg-white rounded-xs shadow-xs border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-white border-b border-slate-200 text-slate-800 font-bold text-xs">
                <th className="py-2.5 px-3 border-r border-slate-100">Academic Semester</th>
                <th className="py-2.5 px-3 border-r border-slate-100">Course Code</th>
                <th className="py-2.5 px-4 border-r border-slate-100 min-w-[180px]">Course Name</th>
                <th className="py-2.5 px-2.5 border-r border-slate-100 text-center">Credits</th>
                <th className="py-2.5 px-3 border-r border-slate-100">Category</th>
                <th className="py-2.5 px-3 border-r border-slate-100">Theory or Practical</th>
                <th className="py-2.5 px-3 border-r border-slate-100">Faculty</th>
                <th className="py-2.5 px-2.5 border-r border-slate-100 text-center">Room no</th>
                <th className="py-2.5 px-3 border-r border-slate-100">Whatsapp</th>
                <th className="py-2.5 px-3 border-r border-slate-100">Course Plan</th>
                <th className="py-2.5 px-3 border-r border-slate-100">Type</th>
                <th className="py-2.5 px-3 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-800 font-normal">
              {registeredCourses.map((c) => (
                <tr key={c.code} className="hover:bg-slate-50/50">
                  <td className="py-2.5 px-3 border-r border-slate-100">{c.semester}</td>
                  <td className="py-2.5 px-3 border-r border-slate-100">{c.code}</td>
                  <td className="py-2.5 px-4 border-r border-slate-100">{c.name}</td>
                  <td className="py-2.5 px-2.5 border-r border-slate-100 text-center">{c.credits}</td>
                  <td className="py-2.5 px-3 border-r border-slate-100">{c.category}</td>
                  <td className="py-2.5 px-3 border-r border-slate-100">{c.typeTheoryOrPractical}</td>
                  <td className="py-2.5 px-3 border-r border-slate-100">{c.faculty}</td>
                  <td className="py-2.5 px-2.5 border-r border-slate-100 text-center">{c.roomNo}</td>
                  <td className="py-2.5 px-3 border-r border-slate-100">
                    {c.whatsapp ? (
                      <a href="#whatsapp" className="text-blue-600 hover:underline">
                        {c.whatsapp}
                      </a>
                    ) : (
                      ''
                    )}
                  </td>
                  <td className="py-2.5 px-3 border-r border-slate-100">{c.coursePlan}</td>
                  <td className="py-2.5 px-3 border-r border-slate-100">{c.type}</td>
                  <td className="py-2.5 px-3 text-center">
                    <span className="bg-[#00a65a] text-white text-[11px] font-bold px-2 py-0.5 rounded-[2px] inline-block shadow-2xs">
                      {c.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
