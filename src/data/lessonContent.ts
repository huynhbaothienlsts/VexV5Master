import type { ModuleLearning } from '../types';

const empty = (): ModuleLearning => ({ materials: [], homework: [] });

export const lessonContent: Record<number, ModuleLearning> = {
  1: {
    materials: [
      { label: 'Xem lại livestream trên Fanpage VREC', url: 'https://www.facebook.com/vexrc.vn', kind: 'livestream' },
      { label: 'Video ghi hình buổi học', url: 'https://drive.google.com/file/d/1a2P_m_459ATtGA12FiIJekb7tt2DpaRc/view?usp=sharing', kind: 'recording' },
      { label: 'Slide bài giảng Buổi 1', url: 'https://drive.google.com/file/d/10ttWx1xQeN_kP7ixwlNQqcT3r5fTFfyX/view?usp=sharing', kind: 'slide' },
    ],
    homework: [
      { title: 'Nhiệm vụ 1: Thiết lập Sổ tay Kỹ thuật (Engineering Notebook)', items: ['Mỗi học sinh tạo một Sổ tay Kỹ thuật bằng Google Docs, Canva hoặc Google Slides.', 'Ghi chép lại nội dung kiến thức của Buổi 1.'], submissionUrl: 'https://forms.gle/LFMV7ETnRsqW6wMHA' },
      { title: 'Nhiệm vụ 2: Thực hành lắp ráp robot', items: ['Hoàn thiện robot của đội hoặc lắp ráp Hero Bot theo tài liệu hướng dẫn của VEX.', 'Chụp ảnh quá trình lắp ráp và ghi chép vào Sổ tay Kỹ thuật.', 'Chuẩn bị robot hoàn chỉnh để tham gia Buổi 3 của khóa học.'] },
    ],
  },
  2: {
    materials: [
      { label: 'Slide bài giảng Buổi 2 – Quy trình thiết kế kỹ thuật & Sổ tay kỹ thuật', url: 'https://canva.link/sqekf0xelhtufuf', kind: 'slide' },
      { label: 'Xem lại livestream trên Fanpage VREC', url: 'https://www.facebook.com/vexrc.vn', kind: 'livestream' },
      { label: 'Website học tập VEX V5 MASTER 2026', url: 'https://huynhbaothienlsts.github.io/VexV5Master/', kind: 'resource' },
    ],
    homework: [
      { title: 'Nhiệm vụ 1: Tiếp tục xây dựng Sổ tay Kỹ thuật', items: ['Ghi chép kiến thức Buổi 2 về quy trình thiết kế kỹ thuật EDP.', 'Lưu lại các ý tưởng, phương án và quá trình tư duy thiết kế của nhóm.'] },
      { title: 'Nhiệm vụ 2: Vận dụng EDP vào thử thách V5RC OVERRIDE', items: ['ASK: Phân tích đề bài, xác định vấn đề và yêu cầu của thử thách.', 'RESEARCH: Tìm hiểu luật chơi, nghiên cứu chiến thuật và các giải pháp có thể áp dụng.', 'IMAGINE: Đề xuất, phác thảo ý tưởng thiết kế robot và phương án thi đấu.', 'Ghi chép đầy đủ toàn bộ quá trình thực hiện vào Sổ tay Kỹ thuật.'] },
    ],
    recap: ['Tìm hiểu quy trình Engineering Design Process gồm 7 bước.', 'Vận dụng EDP vào VEX Robotics thông qua 3 giai đoạn.', 'Phân tích thử thách mùa giải V5RC OVERRIDE.', 'Phát triển và phác thảo các ý tưởng thiết kế robot.'],
    note: 'Buổi 2 mới giới thiệu tổng quan về Engineering Notebook. Tại Buổi 3, giảng viên sẽ hướng dẫn chi tiết cách xây dựng, trình bày và ghi chép Sổ tay Kỹ thuật một cách khoa học, hiệu quả.',
    honors: ['Nguyễn Minh Phúc', 'Thiên Kim', 'Vân Anh', 'Bảo Khánh', 'Phong Lâm'],
    nextSession: { title: 'Buổi 3: Xây dựng mô hình Hero Bot & Cơ cấu Cơ khí Cơ bản', description: 'Thực hành xây dựng mô hình Hero Bot, tìm hiểu các cơ cấu cơ khí cơ bản và được hướng dẫn chuyên sâu về Sổ tay Kỹ thuật.' },
  },
  3: {
    materials: [
      { label: 'Slide bài giảng Buổi 3 – Engineering Notebook & Cơ khí robot', url: 'https://canva.link/v2fj1eir2o2p7ui', kind: 'slide' },
      { label: 'Engineering Notebook mẫu – V5RC Override (PDF, 8 trang)', url: './resources/Engineering_Notebook_Override_Example_A4.pdf', downloadUrl: './resources/Engineering_Notebook_Override_Example_A4.pdf', kind: 'pdf' },
      {
        label: 'Khám phá 3 Engineering Notebook tiêu biểu mùa giải 2025–2026',
        url: 'https://dinhthienly-my.sharepoint.com/:f:/g/personal/lead_ict_lsts_edu_vn/IgBiyNd9r4q5TpBJMJFLJD-5AfJOg6IRV3KvoH_efbDLj4A?e=WeyAXC',
        kind: 'resource',
        description: 'Notebook của 50922T LSTS MAKO MANIACS, 50922S LSTS VERTEX và 27908V LSTS SINGULARITY.',
        qrUrl: './resources/session-3-top-notebooks-qr.png',
      },
    ],
    homework: [],
  },
  4: empty(), 5: empty(), 6: empty(), 7: empty(),
};
