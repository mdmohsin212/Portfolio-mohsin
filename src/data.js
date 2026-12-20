export const identity = {
  name: 'Md Mohsin',
  role: 'AI/ML Engineer',
  specialty: 'Computer Vision & Multimodal Systems',
  location: 'Narayanganj, Bangladesh',
  email: 'siam.mohsin2005@gmail.com',
  resume: 'https://drive.google.com/file/d/1-7BIFw_a2W-_scd9AXcuJfBP9MZvCO4N/view?usp=sharing',
  profiles: {
    GitHub: 'https://github.com/mdmohsin212',
    LinkedIn: 'https://www.linkedin.com/in/mohsin416/',
    'Hugging Face': 'https://huggingface.co/mohsin416',
  },
}

export const navigation = ['Projects', 'Skills', 'About', 'Contact']

export const rules = [
  {
    label: 'Blue box',
    quote: 'Use a blue box.',
    result: 'Mismatch',
    icon: 'cross',
    reason: 'The box is orange instead of blue.',
  },
  {
    label: 'Orange box',
    quote: 'Use an orange box.',
    result: 'Match',
    icon: 'check',
    reason: 'The orange box matches the guide.',
  },
  {
    label: 'No color rule',
    result: 'Insufficient evidence',
    icon: 'question',
    reason: 'Video alone can’t establish a match.',
  },
]

const wasteRepo = 'https://github.com/mdmohsin212/WasteScope'
const pageRepo = 'https://github.com/mdmohsin212/PageToFrame'

export const wasteScope = {
  id: 'wastescope',
  number: '01',
  name: 'WasteScope',
  subject: 'Urban waste monitoring',
  description: 'A bin hidden briefly by a car can get counted twice. I built WasteScope to detect seven types of waste containers, count unique containers in street videos and segment overflowing waste.',
  decision: 'I use YOLO26n for detection and BoT-SORT for tracking. I reconnect interrupted tracks and filter out short ones to reduce duplicate counts.',
  code: wasteRepo,
  demo: 'https://mohsin416m--wastescope-web.us-east.modal.run/',
  demoLabel: 'Live demo',
  reports: wasteRepo + '/tree/main/reports',
  counts: wasteRepo + '/blob/main/reports/tracking/T3_botsort/test/per_sequence.csv',
}

export const pageToFrame = {
  id: 'pagetoframe',
  number: '02',
  name: 'PageToFrame',
  subject: 'Document-guided video verification',
  description: 'I built PageToFrame to check whether an object’s color or visible count in a short video meets a PDF requirement. Reviewers can read the cited rule on its page and play the relevant interval.',
  decision: 'I keep the expected answer hidden from the video model. The document reader extracts the requirement, while the video observer gets a neutral question. I check both sources before comparing them.',
  code: pageRepo,
  demo: 'https://mdmohsin212.github.io/PageToFrame/',
  demoLabel: 'Interactive replay',
  cases: pageRepo + '/tree/main/reports/joint',
  benchmark: pageRepo + '/tree/main/reports/video',
}

export const projects = [wasteScope, pageToFrame]

// Source: wasteScope.counts, in CSV order. Error is predicted minus reference.
export const clips = [
  ['0009_1', 3, 3],
  ['0035_1', 1, 1],
  ['0037_1', 2, 2],
  ['0041_1', 1, 1],
  ['0043_1', 3, 4],
  ['0045_1', 3, 2],
  ['0064_1', 7, 7],
  ['0074_1', 5, 6],
  ['0090_1', 6, 7],
  ['0093_1', 2, 2],
  ['0108_1', 2, 0],
  ['0115_1', 9, 11],
  ['0118_1', 6, 6],
  ['0124_1', 5, 5],
].map(([id, reference, predicted]) => ({ id, reference, predicted, error: predicted - reference }))

export const absoluteError = clips.reduce((sum, clip) => sum + Math.abs(clip.error), 0)
export const meanError = absoluteError / clips.length
export const countAtError = distance => clips.filter(clip => Math.abs(clip.error) === distance).length

export const study = { cases: 18, guides: 12, clips: 9, correct: 18, supported: 15, missing: 6 }

export const earlierWork = [
  {
    name: 'AutoCatalogAI',
    description: 'Multi-task fashion product cataloging',
    code: 'https://github.com/mdmohsin212/AutoCatalogAI',
    demo: 'https://mohsin416-autocatalogai.hf.space/',
  },
  {
    name: 'Visual Product Search',
    description: 'Image and text retrieval across 44,065 fashion products',
    code: 'https://github.com/mdmohsin212/Visual-Product-Search',
    demo: 'https://mohsin416-visual-products.hf.space',
  },
  {
    name: 'Lawverse',
    description: 'Retrieval-based legal document assistant',
    code: 'https://github.com/mdmohsin212/Lawverse',
    demo: 'https://mohsin416-lawverse.hf.space',
  },
]

export const skills = {
  'Computer vision': 'OpenCV, YOLO26, BoT-SORT, object detection, multi-object tracking, instance segmentation',
  'Multimodal AI': 'Qwen3-VL, SigLIP2, CLIP, Grounding DINO, image retrieval, video question answering',
  'Machine learning': 'PyTorch, Hugging Face Transformers, scikit-learn, transfer learning, QLoRA',
  Evaluation: 'COCO AP, F1, HOTA, IDF1, error analysis, latency benchmarking',
  'Programming and data': 'Python, C++, C, NumPy, pandas, Matplotlib',
  'Deployment and tools': 'FastAPI, Docker, Modal, ONNX Runtime, Git, pytest',
}

export const education = [
  {
    degree: 'B.Sc. in Computer Science and Engineering',
    school: 'Hamdard University Bangladesh',
    dates: '2026–present',
  },
  {
    degree: 'Diploma in Computer Science and Technology',
    school: 'Narayanganj Polytechnic Institute',
    dates: '2022–2026',
    grade: 'CGPA 3.44',
  },
]

export const codingProfiles = {
  Codeforces: 'https://codeforces.com/profile/mohsin416',
  LeetCode: 'https://leetcode.com/u/mohsin416/',
  CodeChef: 'https://www.codechef.com/users/mohsin416',
  HackerRank: 'https://www.hackerrank.com/profile/siam_mohsin2005',
}
