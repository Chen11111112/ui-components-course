// 假資料：之後接 API 時只要換掉這個檔案
export type StudyGroup = {
    id: string;
    name: string;
    schedule: string;
    description: string;
    progress: string;
    capacity: number;
    members: string[];
    joinedMessage: string;
};

export const studyGroups: StudyGroup[] = [
    {
        id: "nextjs",
        name: "Next.js 讀書會",
        schedule: "每週三 19:30・線上（Google Meet）",
        description: "一起讀官方文件，每週輪流導讀一章，最後一起做一個小專案。",
        progress: "第 4 章 Data Fetching：Server Component 怎麼拿資料、什麼時候會被快取。導讀：林佳穎",
        capacity: 10,
        members: ["王小明", "林佳穎", "陳怡君", "李承恩", "張志豪", "黃品妍", "吳柏翰", "蔡宜庭"],
        joinedMessage: "會議連結已寄到你的信箱，週三見！",
    },
];

export function getStudyGroup(id: string) {
    return studyGroups.find((group) => group.id === id);
}
