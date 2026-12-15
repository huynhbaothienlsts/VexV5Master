export type Page = 'home' | 'roadmap' | 'learning' | 'lab' | 'notebook' | 'resources' | 'teacher' | 'module';
export type ModuleData = {
    id: number;
    verb: string;
    title: string;
    subtitle: string;
    date: string;
    teacher: string;
    color: string;
    mission: string;
    objectives: string[];
    explore: string[];
    challenge: string;
    output: string;
    quiz: {
        q: string;
        options: string[];
        answer: number;
        explain: string;
    }[];
};
export type LearningLink = { label: string; url: string; kind: 'livestream' | 'recording' | 'slide' | 'resource' | 'pdf'; downloadUrl?: string; description?: string; qrUrl?: string };
export type HomeworkTask = { title: string; items: string[]; submissionUrl?: string };
export type ModuleLearning = {
    materials: LearningLink[];
    homework: HomeworkTask[];
    recap?: string[];
    note?: string;
    honors?: string[];
    nextSession?: { title: string; description: string };
};
export type Progress = {
    name: string;
    team: string;
    xp: number;
    completed: number[];
    activities: Record<string, boolean>;
    lastModule: number;
    theme: 'dark' | 'light';
    reducedMotion: boolean;
};
export type Note = {
    id: string;
    module: number;
    date: string;
    members: string;
    title: string;
    problem: string;
    criteria: string;
    ideas: string;
    decision: string;
    evidenceType: 'Thực nghiệm' | 'Mô phỏng' | 'Dự đoán';
    testData: string;
    failure: string;
    improvement: string;
    next: string;
    reflection: string;
    edp: string[];
};
