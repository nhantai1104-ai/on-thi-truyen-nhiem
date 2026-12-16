/* ============================================================
   BÀI 8 – BỆNH HO GÀ (giáo trình: Bài 9)
   Nguồn chính: slide ThS.BS. Đoàn Ngọc Tú (36 slide)
   Bổ sung: Giáo trình Truyền nhiễm ĐH KTYD Đà Nẵng 2020, tr. 53–57
   [GT] = ý lấy từ giáo trình · [!] = slide và giáo trình khác nhau / cần lưu ý
   ============================================================ */
addLesson({
  id: "bai-08",
  so: 8,
  ten: "Bệnh ho gà",
  nguon: "Slide (36 slide) + Giáo trình tr. 53–57",
  mucTieu: [
    "Trình bày được nguyên nhân, đường lây, triệu chứng lâm sàng và biến chứng của bệnh ho gà.",
    "Trình bày được chẩn đoán xác định và chẩn đoán phân biệt bệnh ho gà.",
    "Trình bày được điều trị và phương pháp phòng bệnh ho gà."
  ],

  phan: [
    {
      h: "1. Đại cương và lịch sử",
      blocks: [
        { t: "list", items: [
          "Bệnh truyền nhiễm **cấp tính** do **trực khuẩn ho gà** (Bordetella pertussis) gây nên.",
          "Lây theo ==đường hô hấp==; biểu hiện bằng những **cơn ho dữ dội, đặc biệt** và có **nhiều biến chứng**.",
          "Xảy ra **quanh năm**, mang tính **lưu hành địa phương**; vẫn tồn tại khắp thế giới và ==có xu hướng tăng lên== gần đây.",
          "[GT] Nhờ vaccine, tỷ lệ mắc giảm hẳn nhưng ==tử vong còn cao, nhất là trẻ sơ sinh==."
        ]},
        { t: "timeline", items: [
          { k: "1640", v: "Bệnh được mô tả đầu tiên; gọi là “ho gà” vì **cơn ho rũ rượi, thở rít vào**." },
          { k: "1906", v: "**Bordet – Gengou** phân lập trực khuẩn ho gà (slide/GT ghi “1990” – lỗi đánh máy [!])." },
          { k: "1997", v: "Thế giới có **> 45 triệu ca**, **409.000 tử vong**." },
          { k: "2018", v: "**151.074 ca** được báo cáo; ước tính **89.000 tử vong** (2008); độ phủ **DTP3 86%**." }
        ]},
        { t: "list", title: "Ho gà tại Việt Nam (slide)", items: [
          "2017: miền Bắc ghi nhận **gia tăng ca bệnh**, nhiều trẻ biến chứng nặng, **tử vong** (BV Nhi Trung ương).",
          "TP.HCM (2019–2020): 30 ca; ==90% trẻ < 5 tuổi, 40% trẻ < 2 tháng== – **chưa đến tuổi tiêm** chủng.",
          "Khu vực phía Nam, 5 tháng đầu 2024: **46 ca**, trong đó ==67,5% trẻ < 3 tháng== và **75,7% chưa tiêm hoặc chưa đủ tuổi tiêm** vaccine."
        ]},
        { t: "note", kind: "key", text: "Thông điệp dịch tễ: nhóm nguy cơ cao nhất hiện nay là ==trẻ nhỏ chưa đến tuổi tiêm hoặc chưa tiêm đủ== → lý do **tiêm Tdap cho phụ nữ mang thai** (kháng thể qua nhau thai bảo vệ trẻ sơ sinh)." }
      ]
    },

    {
      h: "2. Mầm bệnh và dịch tễ",
      blocks: [
        { t: "list", title: "Mầm bệnh", items: [
          "Trực khuẩn ho gà, họ **Parvobacteriaceae** (slide ghi “Pavrobacteriaceae”).",
          "**Gram (−)**, ==ưa khí==, **không di động**, **không sinh nha bào**.",
          "==Kém chịu đựng với nhiệt độ==: dưới ánh nắng mặt trời **chết sau 1 giờ**; **55 °C chết sau 30 phút**."
        ]},
        { t: "list", title: "Nguồn bệnh", items: [
          "Là **bệnh nhân ho gà**.",
          "==Lây mạnh nhất trong tuần đầu== – khi có **viêm long đường hô hấp** và **những cơn ho đầu tiên** (giai đoạn khởi phát, khi chưa nghĩ tới ho gà).",
          "Đặc biệt chú ý **trường hợp không điển hình**, BN **không được cách ly**.",
          "==Chưa xác định có người lành mang khuẩn=="
        ]},
        { t: "list", title: "Đường lây", items: [
          "Khả năng lây ==rất cao==.",
          "**Đường hô hấp**: vi khuẩn trong **hạt nước bọt** bắn ra khi **ho, hắt hơi**, **trực tiếp** sang người lành.",
          "Phạm vi lây ==dưới 3 mét==."
        ]},
        { t: "list", title: "Cơ thể cảm thụ", items: [
          "Mọi lứa tuổi, giới, dân tộc, vùng địa lý đều có thể mắc, nhưng ==chủ yếu trẻ 1–6 tuổi==.",
          "==Trẻ càng ít tuổi bệnh càng nặng==.",
          "Sau mắc bệnh: **miễn dịch bền vững suốt đời**, rất hiếm mắc lại."
        ]}
      ]
    },

    {
      h: "3. Cơ chế bệnh sinh (kiến thức nền để hiểu)",
      blocks: [
        { t: "note", kind: "gt", text: "Slide và giáo trình không có mục cơ chế; sơ đồ dưới đây là kiến thức nền giúp giải thích các triệu chứng và xét nghiệm có trong bài." },
        { t: "flow", title: "VI KHUẨN Ở NIÊM MẠC HÔ HẤP → CƠN HO + TĂNG LYMPHO", steps: [
          { h: "Hít giọt bắn → vi khuẩn bám vào tế bào có lông chuyển đường hô hấp", d: ["Không xâm nhập máu"] },
          { h: "Giai đoạn đầu: viêm long, vi khuẩn nhiều nhất", d: ["→ ho khan, hắt hơi, sổ mũi giống cảm thường", "→ ==lây mạnh nhất== và ==cấy dương tính cao nhất (tuần đầu)=="] },
          { h: "Độc tố phá huỷ lông chuyển, tăng tiết nhầy đặc dính", d: ["→ đờm **trong, dính như lòng trắng trứng** khó tống ra", "→ kích thích phản xạ ho thành **cơn** dài"] },
          { h: "Cơn ho liên tiếp không kịp hít vào", d: ["→ thiếu oxy, **tím tái**, có lúc như ngừng thở", "→ cuối cơn hít mạnh qua thanh môn hẹp = ==thở rít như gà gáy==", "→ tăng áp lực ngực – bụng: **tĩnh mạch cổ nổi**, mặt phù, **xuất huyết kết mạc**, **lồng ruột, thoát vị, sa trực tràng, tràn khí**"] },
          { h: "Độc tố ho gà tác động lên bạch cầu", d: ["→ ==BC tăng 20.000–30.000/mm³, lympho 60–80%=="] }
        ]}
      ]
    },

    {
      h: "4. Lâm sàng",
      blocks: [
        { t: "table", title: "Phân chia thể lâm sàng", head: ["Tiêu chí", "Thể", "Đặc điểm"], rows: [
          ["**Theo tuổi**", "Ho gà **trẻ sơ sinh**", "==Diễn biến nặng, tỷ lệ tử vong cao=="],
          ["**Theo tuổi**", "Ho gà **người lớn**", "**Ít gặp**; nhẹ, **ho dai dẳng** nhưng thở vào **không rít lắm**, **ít nôn**"],
          ["**Theo mức độ**", "**Thể thô sơ**", "**Không ho**, chỉ **hắt hơi nhiều**"],
          ["**Theo mức độ**", "**Thể nhẹ**", "Cơn ho nhẹ, ngắn, **không điển hình**, ít đờm; gặp ở ==trẻ đã tiêm vaccine nhưng kháng thể thấp, tồn lưu ngắn==; **khó chẩn đoán**"],
          ["**Theo mức độ**", "**Thể điển hình**", "Có các **cơn ho điển hình, đặc biệt**"]
        ]},
        { t: "flow", title: "THỂ THÔNG THƯỜNG ĐIỂN HÌNH – 4 THỜI KỲ", steps: [
          { h: "NUNG BỆNH: 2–30 ngày (TB 5–12 ngày)" },
          { h: "KHỞI PHÁT (giai đoạn xuất tiết, viêm long): 3–14 ngày", d: ["**Sốt nhẹ**, từ từ tăng dần", "**Viêm long hô hấp**: ho khan, hắt hơi, chảy nước mũi, rát họng", "Ho khan ==dần dần chuyển thành ho cơn=="] },
          { h: "TOÀN PHÁT (giai đoạn co thắt, ho cơn): 1–2 tuần", d: ["**Cơn ho gà điển hình**: bất chợt, vô cớ, cả ngày đêm, ==ho nhiều về đêm=="] },
          { h: "LUI BỆNH VÀ HỒI PHỤC: 2–4 tuần", d: ["Cơn ho giảm số lượng, ngắn lại, nhẹ đi, ít đờm → hết", "Một số trẻ còn **ho phản xạ kéo dài 1–2 tháng**"] }
        ]},
        { t: "flow", title: "CƠN HO GÀ – 3 GIAI ĐOẠN", steps: [
          { h: "① HO", d: [
            "Ho **rũ rượi, thành cơn**, mỗi cơn ==15–20 tiếng ho liên tiếp==, càng về sau càng yếu",
            "Trẻ thở yếu dần, có lúc **như ngừng thở**, **mặt tím tái**, **mắt đỏ**, **tĩnh mạch cổ nổi**, chảy nước mắt nước mũi"
          ]},
          { h: "② THỞ RÍT VÀO", d: ["Cuối cơn ho hoặc xen kẽ sau mỗi tiếng ho", "Nghe ==như tiếng gà rít=="] },
          { h: "③ KHẠC ĐỜM", d: ["Đờm ==trong, dính như lòng trắng trứng== = **kết thúc một cơn**", "Trong đờm **có trực khuẩn ho gà**"] }
        ]},
        { t: "list", title: "Sau mỗi cơn ho và triệu chứng kèm theo", items: [
          "Trẻ **bơ phờ, mệt mỏi**, có thể **nôn**, vã mồ hôi, mạch nhanh, thở nhanh.",
          "**Sốt nhẹ hoặc không sốt**.",
          "**Mặt và mi mắt nặng (phù)**.",
          "==Loét hãm lưỡi== (lưỡi cọ vào răng cửa dưới khi thè lưỡi ho).",
          "Nghe phổi trong cơn ho: ran phế quản (**ran rít, ngáy**)."
        ]}
      ]
    },

    {
      h: "5. Cận lâm sàng",
      blocks: [
        { t: "table", head: ["Xét nghiệm", "Kết quả – ý nghĩa"], rows: [
          ["**Công thức máu**", "==BC tăng cao 20.000–30.000/mm³, chủ yếu lympho (60–80%)=="],
          ["**Cấy nhầy mũi, họng**", "Tìm trực khuẩn; ==kết quả muộn (7–14 ngày)==; nên cấy **trong tuần đầu**"],
          ["**PCR**", "Phát hiện vi khuẩn (nhanh hơn cấy)"],
          ["**X quang phổi**", "**Bóng mờ đi từ rốn phổi tới cơ hoành**; có thể mờ góc sườn hoành, mờ đáy phổi, **xẹp phổi**"]
        ]}
      ]
    },

    {
      h: "6. Chẩn đoán",
      blocks: [
        { t: "table", title: "Chẩn đoán xác định", head: ["Căn cứ", "Nội dung"], rows: [
          ["**Lâm sàng**", "==Cơn ho điển hình== (ho – thở rít – khạc đờm)"],
          ["**Xét nghiệm**", "**BC máu ngoại vi tăng cao, chủ yếu lympho**; **cấy nhầy họng trong tuần đầu** tìm vi khuẩn"],
          ["**Dịch tễ**", "Tuổi dễ mắc **1–6 tuổi**, **nhiều trẻ cùng bị trong một tập thể**"]
        ]},
        { t: "table", title: "Chẩn đoán phân biệt", head: ["Bệnh", "Điểm khác ho gà"], rows: [
          ["**Viêm khí phế quản co thắt** (hen)", "**Khó thở về đêm**, ho **ít khạc đờm**, có **tiền sử dị ứng**, hay **tái phát**"],
          ["**Viêm khí phế quản, viêm phổi do virus**", "==Ho không thành cơn==, ==BC không tăng==, diễn biến nhanh, khỏi sau **7–10 ngày**"],
          ["**Nhiễm khuẩn hô hấp do vi khuẩn**", "Viêm phế quản, viêm phổi, viêm phổi – phế quản"],
          ["**Lao hạch khí – phế quản trẻ em**", "Phát hiện qua **chụp phổi, xét nghiệm đờm, phản ứng Mantoux**"]
        ]}
      ]
    },

    {
      h: "7. Biến chứng",
      blocks: [
        { t: "table", title: "Biến chứng hô hấp", head: ["Biến chứng", "Đặc điểm"], rows: [
          ["**Viêm phế quản**", "Sốt cao, nhiều ran rít, ngáy; có thể khạc **đờm mủ**; ==BC đa nhân trung tính tăng cao== (bội nhiễm)"],
          ["**Giãn phế quản**", "Hậu quả **bội nhiễm phế quản – phổi**; khó thấy trên X quang thường; chụp cản quang **50%** giãn hình trụ/ống; ==hết khi khỏi ho gà=="],
          ["**Viêm phổi – phế quản**", "==Hay gặp nhất==, nhất là **trẻ sơ sinh, suy dinh dưỡng**; sốt cao, khó thở, **ran ẩm, ran nổ**; X quang **nốt mờ rải rác 2 bên**; tử vong cao do **suy hô hấp**"]
        ]},
        { t: "list", title: "Biến chứng khác", items: [
          "**Thần kinh – viêm não**: biến chứng **nặng**, tử vong cao; sốt rất cao, li bì, hôn mê, **co giật**; di chứng: liệt nửa người, liệt chi, liệt dây sọ, rối loạn tâm thần.",
          "**Cơ học** (do tăng áp lực khi ho): ==lồng ruột, thoát vị, sa trực tràng==; nặng: **vỡ phế nang, tràn khí trung thất, tràn khí màng phổi**.",
          "**Khác**: ==xuất huyết võng mạc, kết mạc mắt==, rối loạn nước – điện giải (nôn), bội nhiễm vi khuẩn khác."
        ]},
        { t: "note", kind: "tip", text: "Gợi ý phân biệt: BC **lympho** tăng = bản thân ho gà; BC **đa nhân trung tính** tăng + sốt cao + đờm mủ = **bội nhiễm**." }
      ]
    },

    {
      h: "8. Điều trị",
      blocks: [
        { t: "table", title: "Kháng sinh đặc hiệu (slide)", head: ["Thuốc", "Liều"], rows: [
          ["**Azithromycin** – trẻ **< 6 tháng**", "==10 mg/kg/ngày × 5 ngày=="],
          ["**Azithromycin** – trẻ **≥ 6 tháng** và người lớn", "**Ngày 1: 10 mg/kg** (tối đa 500 mg); **ngày 2–5: 5 mg/kg/ngày** (tối đa 250 mg)"],
          ["**Erythromycin**", "**30–50 mg/kg/ngày × 7–14 ngày**"],
          ["Khác", "**Clarithromycin**, **trimethoprim-sulfamethoxazole (cotrimoxazol)**"]
        ]},
        { t: "note", kind: "warn", text: "[!] Giáo trình (cũ): ampicilin 75–100 mg/kg/ngày × 7–10 ngày; erythromycin 30–50 mg/kg/ngày × **7–10 ngày**; roxithromycin 5–8 mg/kg/ngày; clarithromycin, azithromycin 7–10 ngày. Slide (mới) ưu tiên **azithromycin 5 ngày** – theo slide." },
        { t: "list", title: "Điều trị triệu chứng", items: [
          "**Giảm, cắt cơn ho**: kháng histamin tổng hợp – **dimedrol 0,1%** 5–10 ml/lần × 2–3 lần/ngày hoặc **siro phenergan** 10–20 ml/ngày; **seduxen 1–2 mg/kg/ngày** hoặc **gardenal 2–3 mg/kg/ngày**; siro ho gà đông y; Antitus, Antussin, Solmux broncho, Theralen 10–20 ml/ngày.",
          "**Nôn nhiều**: Primperan 0,5–1 ml/ngày.",
          "**Khó thở**: ==móc, hút đờm dãi, thở oxy==.",
          "**Trợ tim mạch**: Coramin 0,25% 20–30 giọt/ngày."
        ]},
        { t: "list", title: "Khi có biến chứng", items: [
          "**Bội nhiễm hô hấp**: kháng sinh **đường tiêm** theo kháng sinh đồ, hoặc **Lincocin + Gentamycin**, **Cephalosporin + Gentamycin**; sốt cao co giật → **gardenal** hoặc **aminazin**.",
          "**Viêm não**: tích cực **chống phù não**, đề phòng và cắt cơn co giật; ==corticoid còn nhiều ý kiến chưa thống nhất==."
        ]},
        { t: "list", title: "Nuôi dưỡng – săn sóc", items: [
          "Cho trẻ ==ăn nhiều bữa== (nôn sau cơn ho); nôn nhiều → ăn qua **sonde** hoặc nuôi **tĩnh mạch**.",
          "Nơi **thoáng mát, tránh gió lùa**.",
          "Thêm vitamin **A, D, C, B1, B6**.",
          "**Theo dõi sát mạch, hô hấp**.",
          "**Gamma globulin đặc hiệu** thời kỳ đầu: tiêm dưới da 2–3 ml/lần, cách 48 giờ (2–4 lần); ==hiện có tác giả khuyên không dùng== vì hiệu quả không rõ, có tác dụng phụ."
        ]}
      ]
    },

    {
      h: "9. Phòng bệnh",
      blocks: [
        { t: "list", title: "Phòng bệnh chung", items: [
          "==Cách ly trẻ bị ho gà ít nhất 4 tuần kể từ khi có cơn ho điển hình==.",
          "**Trẻ tiếp xúc**: tiêm **gamma globulin đặc hiệu 0,3 ml/kg/lần**, **2 lần cách nhau 48–72 giờ** (bảo vệ **60%** – Combe và Fauchier); ==đặc biệt chú ý trẻ sơ sinh và trẻ suy dinh dưỡng==.",
          "Có thể dùng **kháng sinh dự phòng** (GT: **erythromycin**) cho trẻ tiếp xúc."
        ]},
        { t: "table", title: "Phòng bệnh đặc hiệu – vaccine (slide CDC + TCMR)", head: ["Đối tượng", "Vaccine – lịch"], rows: [
          ["**Trẻ nhỏ**", "**DTaP**: **2, 4, 6 tháng**; **15–18 tháng**; **4–6 tuổi** (Việt Nam TCMR: vaccine phối hợp 5 trong 1 / 6 trong 1 lúc 2, 3, 4 tháng, nhắc 18 tháng)"],
          ["**Thiếu niên**", "**Tdap** lúc **11–12 tuổi**"],
          ["**Phụ nữ mang thai**", "==Tdap tuần 27–36 của MỖI lần mang thai== → kháng thể qua nhau thai bảo vệ trẻ sơ sinh chưa đến tuổi tiêm"],
          ["**Người lớn**", "**Tdap** cho người **chưa từng tiêm**"]
        ]},
        { t: "list", items: [
          "Vaccine thường dùng: **kết hợp ho gà – bạch hầu – uốn ván (DTaP)**; chế phẩm: Boostrix, Hexaxim, Infanrix…",
          "[GT] Tiêm vaccine ho gà cho trẻ theo **chương trình tiêm chủng mở rộng**."
        ]}
      ]
    }
  ],

  tam2: [
    { h: "Mầm bệnh – dịch tễ", d: [
      "Trực khuẩn **Gram (−), ưa khí, không di động, không nha bào**; chết dưới nắng 1 giờ, 55 °C/30 phút",
      "Nguồn: **chỉ bệnh nhân**, chưa xác định người lành mang khuẩn",
      "**Lây mạnh nhất tuần đầu** (viêm long, ho đầu tiên); giọt bắn, **< 3 mét**",
      "Chủ yếu **1–6 tuổi**; **càng nhỏ càng nặng**; miễn dịch **suốt đời** sau mắc"
    ]},
    { h: "4 thời kỳ", d: [
      "Nung bệnh **2–30 ngày (TB 5–12)**",
      "Khởi phát (viêm long) **3–14 ngày**: sốt nhẹ, ho khan → **ho cơn**",
      "Toàn phát (ho cơn) **1–2 tuần**: ho **nhiều về đêm**",
      "Lui bệnh **2–4 tuần**; ho phản xạ có thể **1–2 tháng**"
    ]},
    { h: "Cơn ho gà – 3 giai đoạn", d: [
      "**Ho**: 15–20 tiếng liên tiếp, tím tái, mắt đỏ, TM cổ nổi",
      "**Thở rít vào** như **gà rít**",
      "**Khạc đờm** trong, dính như **lòng trắng trứng** (có vi khuẩn)",
      "Sau cơn: **nôn**, bơ phờ; **phù mi**, **loét hãm lưỡi**"
    ]},
    { h: "Xét nghiệm", d: [
      "**BC 20.000–30.000, lympho 60–80%**",
      "**Cấy nhầy họng tuần đầu** (kết quả 7–14 ngày); **PCR**",
      "X quang: **bóng mờ rốn phổi → cơ hoành**, xẹp phổi"
    ]},
    { h: "Thể lâm sàng", d: [
      "**Sơ sinh**: nặng, tử vong cao",
      "**Người lớn**: ho dai dẳng, **ít rít, ít nôn**",
      "**Thô sơ**: chỉ **hắt hơi**; **nhẹ**: trẻ **đã tiêm** nhưng KT thấp – khó chẩn đoán"
    ]},
    { h: "Biến chứng", d: [
      "**Viêm phổi – phế quản: hay gặp nhất** (sơ sinh, SDD), tử vong do suy hô hấp",
      "Bội nhiễm: **BC đa nhân tăng**, đờm mủ; giãn phế quản **hết khi khỏi**",
      "**Viêm não** (co giật, hôn mê, di chứng)",
      "Cơ học: **lồng ruột, thoát vị, sa trực tràng, tràn khí**; **xuất huyết kết mạc, võng mạc**"
    ]},
    { h: "Phân biệt", d: [
      "Virus: **ho không thành cơn, BC không tăng**, khỏi 7–10 ngày",
      "Hen/co thắt: **khó thở về đêm**, ít đờm, dị ứng, tái phát",
      "Lao hạch: **X quang, đờm, Mantoux**"
    ]},
    { h: "Điều trị – phòng", d: [
      "**Azithromycin**: < 6 tháng **10 mg/kg/ngày × 5 ngày**; ≥ 6 tháng **10 mg/kg ngày 1 → 5 mg/kg ngày 2–5**",
      "**Erythromycin 30–50 mg/kg/ngày × 7–14 ngày**",
      "**Hút đờm, thở oxy**; ăn **nhiều bữa**; tránh gió lùa",
      "**Cách ly ≥ 4 tuần** từ cơn ho điển hình; trẻ tiếp xúc: **gamma globulin 0,3 ml/kg × 2** hoặc KS dự phòng",
      "**Tdap cho thai phụ tuần 27–36 mỗi lần mang thai**; DTaP 2–4–6 tháng"
    ]}
  ],

  the: [
    { q: "Định nghĩa bệnh ho gà?", a: "Bệnh truyền nhiễm cấp tính do trực khuẩn ho gà, lây đường hô hấp, biểu hiện bằng những cơn ho dữ dội, đặc biệt và nhiều biến chứng." },
    { q: "Vì sao gọi là “ho gà”?", a: "Vì cơn ho rũ rượi, thở rít vào nghe như tiếng gà rít." },
    { q: "Ai phân lập trực khuẩn ho gà?", a: "Bordet – Gengou (năm 1906; slide ghi nhầm 1990)." },
    { q: "Đặc điểm vi sinh của trực khuẩn ho gà?", a: "Gram (−), ưa khí, không di động, không sinh nha bào, họ Parvobacteriaceae." },
    { q: "Sức đề kháng của trực khuẩn ho gà?", a: "Kém chịu nhiệt: dưới ánh nắng chết sau 1 giờ, 55 °C chết sau 30 phút." },
    { q: "Nguồn bệnh ho gà?", a: "Bệnh nhân ho gà; chưa xác định có người lành mang khuẩn." },
    { q: "Ho gà lây mạnh nhất khi nào?", a: "Tuần đầu của bệnh – khi có viêm long đường hô hấp và những cơn ho đầu tiên." },
    { q: "Đường lây và phạm vi lây ho gà?", a: "Đường hô hấp qua giọt nước bọt khi ho, hắt hơi; phạm vi dưới 3 mét." },
    { q: "Lứa tuổi hay mắc ho gà? Tuổi nào nặng nhất?", a: "Chủ yếu trẻ 1–6 tuổi; trẻ càng ít tuổi bệnh càng nặng (sơ sinh tử vong cao)." },
    { q: "Miễn dịch sau mắc ho gà?", a: "Bền vững suốt đời, rất hiếm mắc lại." },
    { q: "Ho gà ở người lớn?", a: "Ít gặp; nhẹ, ho dai dẳng nhưng thở vào không rít lắm, ít nôn." },
    { q: "Thể thô sơ và thể nhẹ của ho gà?", a: "Thô sơ: không ho, chỉ hắt hơi nhiều. Nhẹ: cơn ho ngắn, không điển hình, gặp ở trẻ đã tiêm vaccine nhưng kháng thể thấp – khó chẩn đoán." },
    { q: "Thời kỳ nung bệnh ho gà?", a: "2–30 ngày, trung bình 5–12 ngày." },
    { q: "Thời kỳ khởi phát ho gà?", a: "Giai đoạn xuất tiết/viêm long, 3–14 ngày: sốt nhẹ tăng dần, ho khan, hắt hơi, sổ mũi, rát họng, dần chuyển thành ho cơn." },
    { q: "Thời kỳ toàn phát ho gà?", a: "Giai đoạn co thắt/ho cơn, 1–2 tuần: cơn ho điển hình bất chợt, vô cớ, cả ngày đêm, nhiều về đêm." },
    { q: "3 giai đoạn của cơn ho gà?", a: "Ho (15–20 tiếng liên tiếp) → thở rít vào (như gà rít) → khạc đờm (trong, dính như lòng trắng trứng)." },
    { q: "Biểu hiện trong cơn ho?", a: "Trẻ thở yếu dần, có lúc như ngừng thở, mặt tím tái, mắt đỏ, tĩnh mạch cổ nổi, chảy nước mắt nước mũi." },
    { q: "Đờm cuối cơn ho gà?", a: "Trong, dính như lòng trắng trứng, đánh dấu kết thúc cơn; có trực khuẩn ho gà." },
    { q: "Triệu chứng sau cơn ho và kèm theo?", a: "Bơ phờ, nôn, vã mồ hôi, mạch nhanh; sốt nhẹ/không sốt; mặt và mi mắt nặng; loét hãm lưỡi; ran rít, ngáy." },
    { q: "Thời kỳ lui bệnh ho gà?", a: "2–4 tuần: cơn ho giảm dần rồi hết; một số trẻ ho phản xạ kéo dài 1–2 tháng." },
    { q: "Công thức máu trong ho gà?", a: "BC tăng cao 20.000–30.000/mm³, chủ yếu lympho 60–80%." },
    { q: "Cấy vi khuẩn ho gà – lưu ý?", a: "Cấy nhầy mũi họng trong tuần đầu; kết quả muộn 7–14 ngày; PCR nhanh hơn." },
    { q: "X quang phổi trong ho gà?", a: "Bóng mờ đi từ rốn phổi tới cơ hoành; có thể mờ góc sườn hoành, mờ đáy phổi, xẹp phổi." },
    { q: "Chẩn đoán xác định ho gà?", a: "Lâm sàng: cơn ho điển hình; xét nghiệm: BC lympho tăng cao, cấy nhầy họng tuần đầu; dịch tễ: 1–6 tuổi, nhiều trẻ cùng tập thể." },
    { q: "Phân biệt ho gà với viêm phế quản do virus?", a: "Virus: ho không thành cơn, BC không tăng, diễn biến nhanh khỏi sau 7–10 ngày." },
    { q: "Phân biệt ho gà với viêm khí phế quản co thắt?", a: "Co thắt: khó thở về đêm, ho ít đờm, tiền sử dị ứng, hay tái phát." },
    { q: "Phân biệt ho gà với lao hạch khí – phế quản?", a: "Lao: chụp phổi, xét nghiệm đờm, phản ứng Mantoux." },
    { q: "Biến chứng hô hấp hay gặp nhất của ho gà?", a: "Viêm phổi – phế quản, nhất là trẻ sơ sinh, suy dinh dưỡng; tử vong cao do suy hô hấp." },
    { q: "Dấu hiệu gợi ý bội nhiễm viêm phế quản?", a: "Sốt cao, nhiều ran, đờm mủ, BC đa nhân trung tính tăng cao." },
    { q: "Giãn phế quản trong ho gà?", a: "Hậu quả bội nhiễm; chụp cản quang 50% giãn hình trụ/ống; hết khi khỏi ho gà." },
    { q: "Biến chứng thần kinh của ho gà?", a: "Viêm não: sốt rất cao, li bì, hôn mê, co giật; tử vong cao; di chứng liệt, rối loạn tâm thần." },
    { q: "Biến chứng cơ học của ho gà?", a: "Lồng ruột, thoát vị, sa trực tràng; nặng: vỡ phế nang, tràn khí trung thất, tràn khí màng phổi." },
    { q: "Biến chứng mắt của ho gà?", a: "Xuất huyết võng mạc, kết mạc." },
    { q: "Liều azithromycin cho trẻ < 6 tháng?", a: "10 mg/kg/ngày × 5 ngày." },
    { q: "Liều azithromycin cho trẻ ≥ 6 tháng và người lớn?", a: "Ngày 1: 10 mg/kg (tối đa 500 mg); ngày 2–5: 5 mg/kg/ngày (tối đa 250 mg)." },
    { q: "Liều erythromycin điều trị ho gà?", a: "30–50 mg/kg/ngày × 7–14 ngày." },
    { q: "Thuốc giảm cơn ho trong ho gà?", a: "Kháng histamin (dimedrol 0,1%, siro phenergan), seduxen 1–2 mg/kg/ngày hoặc gardenal 2–3 mg/kg/ngày, siro ho." },
    { q: "Xử trí khó thở trong cơn ho gà?", a: "Móc, hút đờm dãi, cho thở oxy." },
    { q: "Kháng sinh khi bội nhiễm hô hấp?", a: "Đường tiêm theo KSĐ hoặc Lincocin + Gentamycin, Cephalosporin + Gentamycin." },
    { q: "Corticoid trong viêm não do ho gà?", a: "Còn nhiều ý kiến chưa thống nhất; chủ yếu chống phù não, cắt cơn co giật." },
    { q: "Nuôi dưỡng trẻ ho gà?", a: "Ăn nhiều bữa; nôn nhiều ăn qua sonde/tĩnh mạch; nơi thoáng, tránh gió lùa; vitamin A, D, C, B1, B6; theo dõi mạch, hô hấp." },
    { q: "Cách ly trẻ ho gà bao lâu?", a: "Ít nhất 4 tuần kể từ khi có cơn ho điển hình." },
    { q: "Phòng bệnh cho trẻ tiếp xúc?", a: "Gamma globulin đặc hiệu 0,3 ml/kg/lần × 2 lần cách 48–72 giờ (bảo vệ 60%), chú ý sơ sinh, SDD; hoặc kháng sinh dự phòng (erythromycin)." },
    { q: "Lịch vaccine ho gà theo slide CDC?", a: "DTaP 2, 4, 6 tháng, 15–18 tháng, 4–6 tuổi; Tdap 11–12 tuổi; Tdap thai phụ tuần 27–36 mỗi lần mang thai; người lớn chưa từng tiêm." },
    { q: "Vì sao tiêm Tdap cho phụ nữ mang thai?", a: "Kháng thể qua nhau thai bảo vệ trẻ sơ sinh chưa đến tuổi tiêm – nhóm nặng và tử vong cao nhất." }
  ],

  tn: [
    { c: "Bé trai 3 tuổi ho 2 tuần: lúc đầu sổ mũi, ho khan như cảm, nay ho thành từng cơn 15–20 tiếng liên tiếp, mặt đỏ tím, cuối cơn hít vào rít như gà gáy, khạc ra đờm trong dính rồi nôn. Ho nhiều về đêm.",
      q: "Bé đang ở thời kỳ nào của bệnh ho gà?",
      o: [
        "Toàn phát (giai đoạn co thắt): cơn ho điển hình ho – thở rít – khạc đờm",
        "Khởi phát (giai đoạn viêm long): chỉ ho khan, hắt hơi, sổ mũi đơn thuần",
        "Lui bệnh: cơn ho đã ngắn lại, nhẹ đi và không còn tiếng rít khi hít vào",
        "Nung bệnh: chưa có triệu chứng, vi khuẩn đang nhân lên ở đường hô hấp"
      ], a: 0,
      g: "Toàn phát (giai đoạn co thắt, ho cơn) 1–2 tuần: cơn ho điển hình bất chợt, nhiều về đêm, qua 3 giai đoạn: ho (15–20 tiếng), thở rít vào như gà rít, khạc đờm trong dính như lòng trắng trứng; sau cơn có thể nôn." },

    { c: "Một lớp mẫu giáo có 1 trẻ được chẩn đoán ho gà ở tuần thứ 3. Điều tra cho thấy bé đã đi học suốt 10 ngày đầu khi chỉ ho khan, sổ mũi.",
      q: "Nhận định dịch tễ đúng nhất?",
      o: [
        "Trẻ lây mạnh nhất ở tuần đầu lúc còn viêm long, nên các bạn cùng lớp có nguy cơ cao",
        "Trẻ chỉ bắt đầu lây khi đã có cơn ho điển hình, nên các bạn trong lớp gần như an toàn",
        "Nguồn lây chính là người lành mang khuẩn trong lớp, không phải trẻ đang bị bệnh ho gà",
        "Ho gà chỉ lây qua đồ chơi dùng chung, nên chỉ cần khử khuẩn đồ chơi là đủ phòng bệnh"
      ], a: 0,
      g: "Bệnh lây mạnh nhất trong tuần đầu, khi có viêm long đường hô hấp và những cơn ho đầu tiên (chưa nghĩ tới ho gà, không được cách ly). Lây qua giọt bắn trực tiếp, phạm vi < 3 m. Chưa xác định có người lành mang khuẩn." },

    { c: "Bé 2 tuổi ho cơn kéo dài 10 ngày. Công thức máu: BC 26.000/mm³, lympho 72%. Bé không sốt.",
      q: "Kết quả này được hiểu như thế nào?",
      o: [
        "Phù hợp ho gà: BC tăng cao, chủ yếu lympho 60–80%, không phải bội nhiễm",
        "Gợi ý bội nhiễm vi khuẩn: BC tăng cao nên phải dùng ngay kháng sinh tiêm phối hợp",
        "Gợi ý bệnh bạch cầu cấp: BC tăng cao kèm lympho, cần chọc tuỷ ngay lập tức",
        "Gợi ý viêm phế quản do virus: BC tăng cao là đặc trưng của nhiễm virus hô hấp"
      ], a: 0,
      g: "Ho gà: BC tăng cao 20.000–30.000/mm³, chủ yếu lympho (60–80%). Bội nhiễm: BC đa nhân trung tính tăng cao. Viêm phế quản do virus: BC không tăng." },

    { c: "Bé 18 tháng ho 5 ngày, sổ mũi, ho khan, chưa có cơn ho điển hình; anh trai đang bị ho gà. Bác sĩ muốn xác định vi khuẩn.",
      q: "Xét nghiệm và thời điểm phù hợp?",
      o: [
        "Cấy nhầy mũi họng ngay trong tuần đầu (kết quả muộn 7–14 ngày) hoặc làm PCR",
        "Chờ đến khi có cơn ho điển hình mới cấy, vì tuần đầu không có vi khuẩn trong họng",
        "Cấy máu tìm trực khuẩn ho gà vì vi khuẩn luôn có trong máu ở tuần đầu của bệnh",
        "Chỉ cần chụp X quang phổi; hình ảnh mờ rốn phổi là đủ để xác định vi khuẩn"
      ], a: 0,
      g: "Cấy nhầy họng trong tuần đầu tìm vi khuẩn (kết quả muộn 7–14 ngày); PCR. Tuần đầu là lúc vi khuẩn nhiều và lây mạnh nhất. Ho gà không gây nhiễm khuẩn huyết." },

    { c: "Bé gái 5 tuổi đã tiêm đủ vaccine ho gà lúc nhỏ, nay ho dai dẳng 3 tuần, cơn ho ngắn, không rít rõ, ít đờm; anh họ đang bị ho gà.",
      q: "Thể lâm sàng phù hợp và điểm cần lưu ý?",
      o: [
        "Thể nhẹ ở trẻ đã tiêm nhưng kháng thể thấp – không điển hình, dễ bỏ sót bệnh",
        "Thể thô sơ – chỉ hắt hơi nhiều, hoàn toàn không ho nên không cần xét nghiệm gì",
        "Thể điển hình – trẻ đã tiêm thì luôn có cơn ho điển hình kèm thở rít rất rõ ràng",
        "Loại trừ ho gà – trẻ đã tiêm vaccine thì không bao giờ có thể mắc ho gà được nữa"
      ], a: 0,
      g: "Thể nhẹ: cơn ho nhẹ, ngắn, không điển hình, không khạc đờm nhiều; thường gặp ở trẻ đã tiêm vaccine nhưng kháng thể thấp và tồn lưu ngắn; thường khó chẩn đoán." },

    { c: "Một phụ nữ 35 tuổi ho kéo dài 4 tuần, ho từng đợt nhưng thở vào không rít rõ, ít nôn; con 2 tháng tuổi của chị vừa nhập viện vì ho gà nặng, có cơn ngừng thở.",
      q: "Nhận định đúng?",
      o: [
        "Mẹ có thể bị ho gà thể người lớn (nhẹ, ít rít) và là nguồn lây cho trẻ",
        "Người lớn không bao giờ mắc ho gà, nên chắc chắn trẻ bị lây từ trẻ khác",
        "Người mẹ là người lành mang khuẩn mạn tính, không có triệu chứng ho gà",
        "Trẻ 2 tháng có miễn dịch từ mẹ nên ho gà ở trẻ luôn nhẹ, không cần lo"
      ], a: 0,
      g: "Ho gà ở người lớn: ít gặp, nhẹ, ho dai dẳng nhưng thở vào không rít lắm, ít nôn – dễ bỏ sót và lây cho trẻ nhỏ. Ho gà ở trẻ sơ sinh diễn biến nặng, tử vong cao. Chưa xác định có người lành mang khuẩn." },

    { c: "Bé 4 tuổi ho 1 tuần, ho từng tiếng, không thành cơn, sốt nhẹ, sổ mũi; BC 7.500/mm³; bệnh đỡ nhanh sau 7 ngày.",
      q: "Chẩn đoán nghĩ nhiều hơn?",
      o: [
        "Viêm phế quản do virus – ho không thành cơn, BC không tăng, khỏi nhanh",
        "Ho gà thể điển hình – vì đã ho 1 tuần, sắp chuyển sang cơn ho kèm thở rít",
        "Lao hạch khí phế quản – vì ho kéo dài trên một tuần ở trẻ dưới 5 tuổi",
        "Viêm phổi – phế quản bội nhiễm ho gà – vì có sốt nhẹ kèm ho, sổ mũi"
      ], a: 0,
      g: "Viêm khí phế quản, viêm phổi do virus: ho không thành cơn, BC không tăng ở máu ngoại vi, diễn biến nhanh sau 7–10 ngày. Ho gà: cơn ho điển hình, BC lympho tăng cao." },

    { c: "Bé 6 tuổi hay ho và khó thở về đêm, ho ít đờm, có tiền sử chàm và dị ứng thời tiết, mỗi lần trở trời lại tái phát. Mẹ lo bé bị ho gà.",
      q: "Chẩn đoán phân biệt nghĩ nhiều hơn?",
      o: [
        "Viêm khí phế quản co thắt: khó thở về đêm, ít đờm, tiền sử dị ứng, hay tái phát",
        "Ho gà thể điển hình: ho về đêm, tái phát nhiều lần do không có miễn dịch sau mắc",
        "Lao hạch khí phế quản: ho đêm, có tiền sử dị ứng, tái phát theo mùa mỗi năm",
        "Viêm phổi do virus: khó thở về đêm, tái phát theo mùa, BC lympho tăng rất cao"
      ], a: 0,
      g: "Viêm khí phế quản co thắt: thường khó thở về đêm, ho ít khạc đờm, hay có tiền sử dị ứng, bệnh hay tái phát. Ho gà sau mắc có miễn dịch bền vững suốt đời, rất hiếm mắc lại." },

    { c: "Bé 2 tháng tuổi nhập viện vì ho gà ngày 12: sốt 39,5 °C, thở nhanh 70 lần/phút, rút lõm lồng ngực, phổi nhiều ran ẩm, ran nổ; X quang nhiều nốt mờ rải rác hai phổi.",
      q: "Biến chứng và nguy cơ chính?",
      o: [
        "Viêm phổi – phế quản: hay gặp nhất ở trẻ sơ sinh, nguy cơ tử vong do suy hô hấp",
        "Giãn phế quản: biến chứng nhẹ, sẽ tự hết khi khỏi ho gà nên chỉ cần theo dõi tại nhà",
        "Viêm não: biểu hiện chủ yếu bằng ran ẩm phổi và nốt mờ rải rác trên X quang ngực",
        "Lao phổi tiên phát: nốt mờ rải rác hai phổi là đặc trưng, cần làm phản ứng Mantoux"
      ], a: 0,
      g: "Viêm phổi – phế quản là biến chứng hô hấp hay gặp, nhất là trẻ sơ sinh và SDD: sốt cao, khó thở, ran ẩm, ran nổ; X quang nốt mờ không đều rải rác 2 bên; tử vong cao do suy hô hấp nếu không điều trị kịp." },

    { c: "Bé ho gà ngày 14 đột nhiên sốt cao, ho khạc đờm vàng đục, nhiều ran ngáy, ran rít; BC 22.000/mm³ với đa nhân trung tính 80%.",
      q: "Nhận định và xử trí?",
      o: [
        "Bội nhiễm viêm phế quản: kháng sinh tiêm theo KSĐ hoặc cephalosporin + gentamycin",
        "Diễn biến tự nhiên của ho gà: BC đa nhân tăng là bình thường, không cần kháng sinh",
        "Viêm não do ho gà: cần chống phù não và dùng corticoid liều cao ngay lập tức",
        "Giai đoạn lui bệnh: đờm vàng đục là dấu hiệu sắp khỏi, chỉ cần theo dõi thêm"
      ], a: 0,
      g: "Viêm phế quản bội nhiễm: sốt cao, nhiều ran rít, ngáy, đờm mủ, BC đa nhân trung tính tăng cao. Xử trí: kháng sinh đường tiêm theo KSĐ hoặc Lincocin + Gentamycin, Cephalosporin + Gentamycin." },

    { c: "Bé 3 tuổi đang ho gà, sau một cơn ho dữ dội bỗng khóc thét từng cơn, co chân lên bụng, nôn, đi ngoài phân nhầy máu.",
      q: "Biến chứng cần nghĩ tới và cơ chế?",
      o: [
        "Lồng ruột – biến chứng cơ học do tăng áp lực ổ bụng khi ho",
        "Viêm não – vi khuẩn ho gà lan lên não gây đau bụng và phân máu",
        "Lỵ trực khuẩn – ho gà làm giảm miễn dịch đường ruột của trẻ nhỏ",
        "Xuất huyết võng mạc – máu từ mắt chảy xuống đường tiêu hoá trẻ"
      ], a: 0,
      g: "Biến chứng cơ học: lồng ruột, thoát vị, sa trực tràng; nặng: vỡ phế nang, tràn khí trung thất, màng phổi – do tăng áp lực khi ho dữ dội." },

    { c: "Bé 4 tuổi ho gà ngày 10, mắt có vệt đỏ xuất huyết ở lòng trắng, mặt và mi mắt sưng nề, dưới lưỡi có vết loét nhỏ.",
      q: "Các dấu hiệu này được giải thích như thế nào?",
      o: [
        "Hậu quả cơn ho dữ dội: xuất huyết kết mạc, phù mi, loét hãm lưỡi – gặp ở ho gà",
        "Dấu hiệu dị ứng thuốc kháng sinh, cần ngừng ngay azithromycin và chuyển thuốc khác",
        "Biểu hiện của bệnh sởi đi kèm, cần cách ly riêng và tìm hạt Koplik trong miệng",
        "Dấu hiệu bạch hầu ác tính, cần tiêm ngay huyết thanh kháng độc tố bạch hầu SAD"
      ], a: 0,
      g: "Sau cơn ho: mặt và mi mắt nặng, loét hãm lưỡi; biến chứng khác: xuất huyết võng mạc, kết mạc mắt. Đều do các cơn ho dữ dội làm tăng áp lực." },

    { c: "Bé gái 4 tháng tuổi, nặng 6 kg, được chẩn đoán ho gà.",
      q: "Phác đồ azithromycin đúng theo slide?",
      o: [
        "60 mg/ngày (10 mg/kg/ngày) trong 5 ngày liền",
        "60 mg ngày 1, sau đó 30 mg/ngày ngày 2–5",
        "500 mg ngày 1, sau đó 250 mg/ngày ngày 2–5",
        "300 mg/ngày (50 mg/kg/ngày) trong 14 ngày"
      ], a: 0,
      g: "Azithromycin: trẻ < 6 tháng 10 mg/kg/ngày × 5 ngày (6 kg → 60 mg/ngày). Trẻ ≥ 6 tháng và người lớn: ngày 1 10 mg/kg (tối đa 500 mg), ngày 2–5 5 mg/kg/ngày (tối đa 250 mg)." },

    { c: "Bé trai 3 tuổi, nặng 14 kg, được chẩn đoán ho gà.",
      q: "Phác đồ azithromycin đúng theo slide?",
      o: [
        "Ngày 1: 140 mg; từ ngày 2–5: 70 mg/ngày",
        "140 mg/ngày đều đặn trong 5 ngày liền",
        "Ngày 1: 500 mg; ngày 2–5: 250 mg/ngày",
        "70 mg/ngày đều đặn trong 14 ngày liền"
      ], a: 0,
      g: "Trẻ ≥ 6 tháng: ngày 1 10 mg/kg (tối đa 500 mg) = 140 mg; ngày 2–5 5 mg/kg/ngày (tối đa 250 mg) = 70 mg/ngày. Liều 500/250 mg dành cho người đã đạt liều tối đa (≥ 50 kg)." },

    { c: "Bé 2 tuổi ho gà đang trong cơn ho dài, tím tái, có lúc như ngừng thở, miệng đầy đờm dãi dính.",
      q: "Xử trí cấp tại giường?",
      o: [
        "Móc, hút đờm dãi, cho thở oxy và theo dõi sát mạch, hô hấp",
        "Cho ngay siro ho và để trẻ tự khạc, không can thiệp gì thêm",
        "Tiêm corticoid liều cao để cắt cơn ho và chống phù thanh quản",
        "Cho uống nhiều nước ấm ngay trong cơn ho để làm loãng đờm"
      ], a: 0,
      g: "Khi có khó thở: móc, hút đờm dãi, cho thở oxy; theo dõi sát mạch, hô hấp. Cho uống trong cơn ho có thể gây sặc." },

    { c: "Bé 3 tuổi ho gà thường nôn sau mỗi cơn ho, sụt cân. Mẹ cho bé ăn 3 bữa lớn/ngày cho đủ chất.",
      q: "Lời khuyên dinh dưỡng đúng?",
      o: [
        "Chia nhỏ nhiều bữa; nôn nhiều có thể ăn qua sonde hoặc nuôi dưỡng tĩnh mạch",
        "Nhịn ăn hoàn toàn đến khi hết cơn ho để tránh nôn và sặc thức ăn vào phổi",
        "Giữ 3 bữa lớn nhưng cho ăn ngay sau cơn ho để bù lại lượng đã nôn ra ngoài",
        "Chỉ cho uống sữa đặc có đường, không ăn thức ăn khác cho đến khi khỏi bệnh"
      ], a: 0,
      g: "Nuôi dưỡng: cho trẻ ăn nhiều bữa; nôn nhiều có thể ăn qua sonde hoặc nuôi dưỡng tĩnh mạch; nơi thoáng mát, tránh gió lùa; thêm vitamin; theo dõi sát mạch, hô hấp." },

    { c: "Bé 4 tuổi ho gà bắt đầu có cơn ho điển hình từ ngày 1/3. Mẹ hỏi khi nào bé được đi nhà trẻ lại.",
      q: "Tư vấn đúng về cách ly?",
      o: [
        "Cách ly ít nhất 4 tuần kể từ khi có cơn ho điển hình, sớm nhất khoảng 29/3",
        "Chỉ cần cách ly 3 ngày sau khi bắt đầu uống kháng sinh là có thể đi học lại",
        "Không cần cách ly vì khi đã có cơn ho điển hình thì bệnh không còn lây nữa",
        "Cách ly 6 tháng vì vi khuẩn ho gà tồn tại rất lâu trong họng sau khi khỏi"
      ], a: 0,
      g: "Phòng bệnh chung: cách ly những trẻ bị ho gà trong thời gian ít nhất 4 tuần kể từ khi có cơn ho điển hình." },

    { c: "Em gái 3 tháng tuổi, suy dinh dưỡng, ở chung phòng với anh trai đang mắc ho gà.",
      q: "Biện pháp dự phòng phù hợp cho bé theo slide?",
      o: [
        "Gamma globulin đặc hiệu 0,3 ml/kg × 2 lần cách 48–72 giờ hoặc KS dự phòng",
        "Không cần làm gì vì trẻ dưới 6 tháng có kháng thể của mẹ bảo vệ hoàn toàn",
        "Tiêm ngay 3 mũi vaccine ho gà trong cùng một ngày để có miễn dịch tức thì",
        "Chỉ cần cho bé uống vitamin A, D liều cao để tăng sức đề kháng đường hô hấp"
      ], a: 0,
      g: "Trẻ tiếp xúc: tiêm gamma globulin đặc hiệu 0,3 ml/kg/lần, 2 lần cách 48–72 giờ (bảo vệ 60%), đặc biệt chú ý trẻ sơ sinh và SDD; có thể dùng kháng sinh (erythromycin) dự phòng. Trẻ nhỏ là nhóm nặng nhất." },

    { c: "Sản phụ 30 tuổi, thai 30 tuần, hỏi cách bảo vệ con khỏi ho gà vì gần đây khu phố có nhiều trẻ sơ sinh mắc bệnh.",
      q: "Khuyến cáo phù hợp theo slide?",
      o: [
        "Tiêm Tdap trong tuần 27–36 của lần mang thai này để truyền kháng thể cho con",
        "Không tiêm gì khi mang thai; chờ con 2 tháng tuổi mới bắt đầu tiêm DTaP",
        "Uống kháng sinh dự phòng liên tục từ tuần 30 đến khi sinh để diệt vi khuẩn",
        "Chỉ cần tiêm Tdap một lần trong đời, lần mang thai trước đã tiêm thì thôi"
      ], a: 0,
      g: "Slide CDC: Tdap cho phụ nữ mang thai tuần 27–36 của mỗi lần mang thai. Trẻ < 3 tháng chưa đến tuổi tiêm là nhóm mắc nặng và tử vong cao (67,5% ca phía Nam 2024 là trẻ < 3 tháng)." },

    { c: "Báo cáo dịch tễ phía Nam 5 tháng đầu 2024: 46 ca ho gà, 67,5% ở trẻ < 3 tháng, 75,7% chưa tiêm hoặc chưa đủ tuổi tiêm vaccine.",
      q: "Kết luận phù hợp nhất cho chiến lược phòng bệnh?",
      o: [
        "Bảo vệ trẻ nhỏ bằng tiêm cho mẹ khi mang thai và tiêm đúng lịch từ 2 tháng",
        "Ho gà chủ yếu ở người lớn, nên chỉ cần tiêm vaccine cho người trên 60 tuổi",
        "Vaccine ho gà không có hiệu quả, nên chỉ cần dùng kháng sinh dự phòng đại trà",
        "Trẻ dưới 3 tháng có miễn dịch tự nhiên nên không cần quan tâm nhóm tuổi này"
      ], a: 0,
      g: "Đa số ca ở trẻ chưa đến tuổi tiêm/chưa tiêm đủ → chiến lược: Tdap cho thai phụ tuần 27–36 mỗi lần mang thai, tiêm DTaP đúng lịch (2, 4, 6 tháng theo CDC; TCMR VN từ 2 tháng), tiêm nhắc." },

    { c: "Bé 5 tuổi ho gà ngày 15 đột ngột sốt 40 °C, li bì, co giật toàn thân, hôn mê.",
      q: "Biến chứng và hướng xử trí?",
      o: [
        "Viêm não: chống phù não, cắt cơn co giật; corticoid chưa thống nhất",
        "Lồng ruột: cần mổ cấp cứu ngay vì co giật là dấu hiệu tắc ruột ở trẻ",
        "Sốt cao co giật lành tính: chỉ cần hạ sốt tại nhà, không cần nhập viện",
        "Giãn phế quản: kháng sinh uống 7 ngày là đủ, không để lại di chứng gì"
      ], a: 0,
      g: "Viêm não là biến chứng nặng: sốt rất cao, li bì, hôn mê, co giật; tử vong cao, có thể để lại di chứng. Xử trí: tích cực chống phù não, đề phòng và cắt cơn co giật; việc dùng corticoid còn nhiều ý kiến chưa thống nhất." },

    { c: "Bé 6 tuổi đã hết cơn ho gà điển hình 3 tuần, ăn ngủ tốt, chơi bình thường nhưng thỉnh thoảng vẫn ho khan khi gặp gió lạnh.",
      q: "Giải thích phù hợp?",
      o: [
        "Ho phản xạ kéo dài sau ho gà, có thể 1–2 tháng, không phải tái nhiễm",
        "Tái nhiễm ho gà lần hai vì sau mắc bệnh không có miễn dịch bảo vệ nào",
        "Bé đã chuyển thành người lành mang khuẩn mạn tính, cần cách ly lâu dài",
        "Biến chứng giãn phế quản vĩnh viễn, cần chụp phế quản cản quang ngay"
      ], a: 0,
      g: "Lui bệnh 2–4 tuần: cơn ho giảm dần rồi hết; một số trẻ xuất hiện ho phản xạ kéo dài 1–2 tháng. Sau mắc có miễn dịch bền vững suốt đời; chưa xác định người lành mang khuẩn; giãn phế quản sẽ hết khi khỏi ho gà." }
  ]
});
