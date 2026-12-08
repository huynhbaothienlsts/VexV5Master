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
    ],
    homework: [
      { title: 'Bài tập về nhà Buổi 2', items: ['BTC sẽ cập nhật nội dung và đường dẫn nộp bài sau.'] },
    ],
  },
  3: empty(), 4: empty(), 5: empty(), 6: empty(), 7: empty(),
};
