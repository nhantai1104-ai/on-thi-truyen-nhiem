/* Danh sách 22 bài theo Test Blue-print kiểm tra cuối học phần (áp dụng HK1 2026–2027).
   hieu / vd = số câu mức Hiểu / Vận dụng trong đề (30 câu, mỗi câu 0,33 điểm).
   gt = số bài trong giáo trình ĐH KTYD Đà Nẵng 2020 (đánh số khác).
   Khi soạn xong 1 bài: tạo data/bai-XX.js rồi thêm file: "bai-XX.js" vào dòng tương ứng. */
window.LESSON_DATA = {};
function addLesson(l) { window.LESSON_DATA[l.id] = l; }

window.EXAM = { tong: 30, hieu: 9, vd: 21, diem: "0,33 điểm/câu" };

window.LESSONS_INDEX = [
  { so: 1,  ten: "Đại cương về bệnh truyền nhiễm", gt: 1,  hieu: 1, vd: 0, cdr: 1, file: "bai-01.js" },
  { so: 2,  ten: "Nhiễm khuẩn huyết",              gt: 2,  hieu: 1, vd: 1, cdr: 3, file: "bai-02.js" },
  { so: 3,  ten: "Sốc nhiễm khuẩn",                gt: 3,  hieu: 0, vd: 1, cdr: 3, file: "bai-03.js" },
  { so: 4,  ten: "Nhiễm virus đường hô hấp cấp",   gt: 4,  hieu: 0, vd: 1, cdr: 2, file: "bai-04.js" },
  { so: 5,  ten: "Bệnh thuỷ đậu",                  gt: 5,  hieu: 0, vd: 1, cdr: 2, file: "bai-05.js" },
  { so: 6,  ten: "Bệnh cúm",                       gt: 6,  hieu: 0, vd: 1, cdr: 2, file: "bai-06.js" },
  { so: 7,  ten: "Bệnh quai bị",                   gt: 7,  hieu: 0, vd: 1, cdr: 2, file: "bai-07.js" },
  { so: 8,  ten: "Bệnh ho gà",                     gt: 9,  hieu: 0, vd: 1, cdr: 2, file: "bai-08.js" },
  { so: 9,  ten: "Bệnh bạch hầu",                  gt: 10, hieu: 0, vd: 1, cdr: 3, file: "bai-09.js" },
  { so: 10, ten: "Bệnh thương hàn",                gt: 11, hieu: 1, vd: 1, cdr: 3, file: "bai-10.js" },
  { so: 11, ten: "Bệnh bại liệt",                  gt: 12, hieu: 0, vd: 1, cdr: 2, file: "bai-11.js" },
  { so: 12, ten: "Bệnh tả",                        gt: 13, hieu: 1, vd: 1, cdr: 2, file: "bai-12.js" },
  { so: 13, ten: "Bệnh lỵ trực khuẩn",             gt: 14, hieu: 1, vd: 1, cdr: 3, file: "bai-13.js" },
  { so: 14, ten: "Bệnh lỵ amip",                   gt: 15, hieu: 0, vd: 1, cdr: 3, file: "bai-14.js" },
  { so: 15, ten: "Viêm gan virus cấp",             gt: 16, hieu: 1, vd: 1, cdr: 2, file: "bai-15.js" },
  { so: 16, ten: "Bệnh sốt mò",                    gt: 17, hieu: 0, vd: 1, cdr: 3, file: "bai-16.js" },
  { so: 17, ten: "Bệnh uốn ván",                   gt: 18, hieu: 1, vd: 1, cdr: 3, file: "bai-17.js" },
  { so: 18, ten: "Bệnh dại",                       gt: 19, hieu: 0, vd: 1, cdr: 2, file: "bai-18.js" },
  { so: 19, ten: "Sốt xuất huyết Dengue",          gt: 20, hieu: 1, vd: 1, cdr: 2, file: "bai-19.js" },
  { so: 20, ten: "Viêm màng não mủ",               gt: 22, hieu: 1, vd: 1, cdr: 3, file: "bai-20.js" },
  { so: 21, ten: "Nhiễm HIV/AIDS",                 gt: 23, hieu: 0, vd: 1, cdr: 2, file: "bai-21.js" },
  { so: 22, ten: "Bệnh sốt rét thường",            gt: 24, hieu: 0, vd: 1, cdr: 3, file: "bai-22.js" }
];
