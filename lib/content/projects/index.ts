import type { Project } from '../types'
const repo = (name: string) => 'https://github.com/TheForgeCode/' + name
const demo = (name: string) => 'https://theforgecode.github.io/' + name + '/'

export const projects: Project[] = [
  {
    slug: 'rvision', title: 'RVision', category: 'Computer architecture',
    summary: 'An interactive RISC-V assembler and instruction-level simulator that makes processor state visible through a 3D datapath and a step-by-step debugger.',
    stack: ['Python', 'Three.js', 'Pyodide', 'JavaScript'],
    role: 'Academic project, extended toolchain and web showcase',
    github: repo('riscv-assembler-simulator'), live: demo('riscv-assembler-simulator'),
    image: '/projects/rvision.png', imageAlt: 'RVision simulator with assembly source, processor datapath and register state', imageCaption: 'Simulator screenshot from the project source archive.',
    gallery: [{src:'/projects/rvision-home.png',alt:'RVision home view with a 3D processor model',caption:'The interactive processor model.'}],
    flow: ['Assembly source', 'Assembler & decoder', 'Execution engine', '3D / SVG views'],
    details: [
      { title: 'What it does', text: 'Assembles an RV32I subset into 32-bit instructions, disassembles machine words and executes programs with registers, branch decisions and memory inspection.' },
      { title: 'Interactive architecture', text: 'The web interface runs the Python engine through Pyodide and a Web Worker. It shows the PC as an address dial, registers as drawers, the ALU as a calculator and memory as a stack.' },
      { title: 'Debugging and scope', text: 'Step, run, reverse recent steps, set breakpoints and inspect instruction encodings and execution statistics. This is an instruction-level educational model, not a cycle-accurate pipelined processor.' },
    ]
  },
  {
    slug: 'airpointer', title: 'AirPointer', category: 'Computer vision / HCI',
    summary: 'A webcam-driven mouse prototype that maps hand gestures to pointer movement, clicks and scrolling, with a browser practice exercise.',
    stack: ['Python', 'OpenCV', 'MediaPipe', 'JavaScript', 'Tkinter'],
    role: 'Personal prototype',
    github: repo('airpointer'), live: demo('airpointer'),
    image: '/projects/airpointer.png', imageAlt: 'AirPointer browser exercise with webcam disabled and a target practice area', imageCaption: 'Earlier browser demo screenshot from the project source archive (camera off).',
    gallery: [{src:'/projects/airpointer-full.png',alt:'AirPointer full browser exercise and gesture descriptions',caption:'Original full screenshot from the source archive.'}],
    flow: ['RGB webcam', '21 hand landmarks', 'Gesture recognition', 'Cursor & clicks'],
    details: [
      { title: 'Interaction', text: 'Uses a pretrained MediaPipe landmark model and custom gesture logic. Pointing moves the cursor, thumb pinches trigger clicks, two fingers scroll and a held open palm pauses or resumes control.' },
      { title: 'Calibration', text: 'The desktop prototype provides mapping, smoothing and pinch sensitivity controls, plus a camera preview. The browser demonstration uses a simulated pointer and five-target practice task.' },
      { title: 'Constraints', text: 'Designed for short hands-free interaction. It requires a camera and suitable permissions; accuracy and responsiveness depend on the environment and hardware. Browser camera frames are processed locally.' },
    ]
  },
  {
    slug: 'speaker-verification', title: 'Phase-Based Speaker Verification', category: 'Machine learning / Audio',
    summary: 'A text-dependent verification pipeline using phase-based features and Gaussian mixture models to compare speech against an enrolled speaker.',
    stack: ['Python', 'PyTorch', 'GMM-UBM', 'NumPy'],
    role: 'Academic machine learning project',
    github: repo('gmm-ubm-speaker-verification'),
    flow: ['Audio recording', 'Phase features', 'GMM-UBM / MAP', 'Likelihood score'],
    details: [
      { title: 'Pipeline', text: 'Uses expectation-maximization to fit Gaussian mixture models, MAP adaptation for speaker enrollment and likelihood-ratio scoring for verification.' },
      { title: 'Course result', text: 'The original project used 3,601 recordings and achieved 1.60% equal error rate on the private course Kaggle leaderboard, as reported in my CV. This is a course-specific result, not a general benchmark.' },
      { title: 'Extensions', text: 'Added evaluation tools for noise robustness and sensitivity to enrollment size in the upgraded pipeline.' },
    ]
  },
  {
    slug: 'network-analyzer', title: 'Network Traffic Analysis Toolkit', category: 'Systems / Networking',
    summary: 'A Linux packet analyzer built with raw sockets and manual protocol decoding, with flow statistics, filters and PCAP export.',
    stack: ['C++17', 'Linux', 'Raw sockets', 'PCAP'],
    role: 'Independent toolchain upgrade',
    github: repo('network-traffic-analyzer'),
    flow: ['Raw socket', 'Ethernet / IPv4', 'TCP / UDP decode', 'Flows & export'],
    details: [
      { title: 'Packet processing', text: 'Decodes Ethernet, IPv4, TCP and UDP headers without external packet-processing libraries.' },
      { title: 'Traffic analysis', text: 'Groups traffic by five-tuple and provides compound packet filtering, aggregate statistics and PCAP export.' },
      { title: 'Correctness', text: 'Includes automated parser tests. Live capture requires appropriate Linux permissions.' },
    ]
  },
  {
    slug: 'railbook', title: 'RailBook', category: 'Databases / Full stack',
    summary: 'A railway reservation application with train search, seat selection, booking and cancellation, backed by a relational database.',
    stack: ['Flask', 'MySQL', 'Jinja2', 'Bootstrap', 'Chart.js'],
    role: 'Academic team project',
    github: repo('RailBook'),
    flow: ['Train search', 'Seat selection', 'Booking transaction', 'MySQL'],
    details: [
      { title: 'Passenger and admin flows', text: 'Supports searching trains, checking availability, selecting seats, simulated payments and cancellation. Admin views cover train and route management and booking analytics.' },
      { title: 'Database design', text: 'Uses a nine-table relational schema, database triggers and row-level locking with SELECT FOR UPDATE to handle seat conflicts in booking transactions.' },
      { title: 'Deployment scope', text: 'Designed as a local Flask and MySQL application. The repository provides setup instructions and database scripts; payments are simulated.' },
    ]
  },
  {
    slug: 'university-erp', title: 'University ERP System', category: 'Database application',
    summary: 'A Java desktop application with role-specific academic workflows for students, instructors and administrators.',
    stack: ['Java', 'Swing', 'JDBC', 'H2', 'Maven'],
    role: 'Academic software project',
    github: repo('university-erp-system'),
    flow: ['Swing interface', 'Service layer', 'DAO / JDBC', 'H2 database'],
    details: [
      { title: 'Student workflows', text: 'Students can browse courses, enroll or drop sections, and view schedules and grades.' },
      { title: 'Instructor and administrator workflows', text: 'Instructors manage grades; administrators manage users, courses, sections and instructor assignments.' },
      { title: 'Structure', text: 'The application separates domain models, data access, services and Swing UI. It uses an embedded, file-based H2 database and initializes its schema on startup.' },
    ]
  }
]
export const getProject = (slug: string) => projects.find(p => p.slug === slug)
export const getAdjacentProjects = (slug: string) => {
  const i = projects.findIndex(p => p.slug === slug)
  return {prev: projects[i-1], next: projects[i+1]}
}
