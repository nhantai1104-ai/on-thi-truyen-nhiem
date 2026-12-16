/* ============================================================
   BÀI 7 – BỆNH QUAI BỊ (giáo trình: Bài 7)
   Nguồn chính: slide bộ môn (30 slide)
   Bổ sung: Giáo trình Truyền nhiễm ĐH KTYD Đà Nẵng 2020, tr. 40–48
   [GT] = ý lấy từ giáo trình · [!] = slide và giáo trình khác nhau
   ============================================================ */
addLesson({
  id: "bai-07",
  so: 7,
  ten: "Bệnh quai bị",
  nguon: "Slide (30 slide) + Giáo trình tr. 40–48",
  mucTieu: [
    "Trình bày được nguyên nhân, đường lây của bệnh quai bị.",
    "Giải thích được các triệu chứng, biến chứng và di chứng của bệnh quai bị.",
    "Vận dụng được chẩn đoán xác định và phương pháp điều trị bệnh quai bị trong thực hành lâm sàng."
  ],

  phan: [
    {
      h: "1. Đại cương và tác nhân",
      blocks: [
        { t: "list", items: [
          "Bệnh ==nhiễm virus toàn thân, cấp tính==, lây trực tiếp bằng **đường hô hấp**.",
          "Biểu hiện phổ biến nhất: ==viêm tuyến nước bọt mang tai KHÔNG hoá mủ==.",
          "Các tuyến nước bọt khác, ==tinh hoàn, tuỵ, hệ thần kinh trung ương== cũng có thể bị tổn thương ([GT] virus ái tính với **tuyến ngoại tiết và thần kinh**)."
        ]},
        { t: "timeline", items: [
          { k: "Hippocrates", v: "Đã biết bệnh quai bị và đường lây." },
          { k: "1700", v: "**Haminton** mô tả viêm tinh hoàn do quai bị." },
          { k: "1934", v: "**Johnson và Goodpasture** tìm thấy virus trong tuyến nước bọt BN." },
          { k: "1950", v: "**Ender** và cộng sự chế vaccine **chết**." },
          { k: "1966", v: "**Buynak và Hilleman** chế vaccine **sống giảm độc lực**." }
        ]},
        { t: "list", title: "Virus quai bị", items: [
          "Giống **Rubulavirus**, họ ==Paramyxoviridae==.",
          "Virus **RNA sợi đơn** ([GT] hình cầu ~200 nm, có vỏ lipid).",
          { x: "**2 kháng nguyên**:", sub: [
            "**S** (từ **nhân**)",
            "**V** (**bề mặt**, hemagglutinin) – [GT] gây bệnh và **ngưng kết hồng cầu**"
          ]},
          "==Chỉ có 1 typ huyết thanh== → miễn dịch bền, vaccine hiệu quả.",
          "**Nhạy cảm** với môi trường do ==lớp vỏ lipid kém bền vững== ([GT] bất hoạt nhanh khi nắng, khô nóng; tồn tại lâu ở nhiệt độ thấp)."
        ]}
      ]
    },

    {
      h: "2. Dịch tễ học",
      blocks: [
        { t: "list", items: [
          "Thế giới: **100–1000 ca/100.000** người ([GT] nơi chưa có vaccine trong TCMR); Việt Nam: **10–40 ca/100.000** dân.",
          "Xảy ra **quanh năm**, dịch vào ==mùa thu – đông và đông – xuân==.",
          "Gặp nhiều ở ==thanh thiếu niên trong tập thể==: mẫu giáo, trường học, **đơn vị tân binh**; ==nam > nữ==.",
          "Tỷ lệ tử vong **rất thấp** ([GT] ≤ 1/100.000, do viêm não – màng não, viêm nhiều tuyến)."
        ]},
        { t: "table", title: "Nguồn bệnh – đường lây – cảm thụ", head: ["Yếu tố", "Nội dung"], rows: [
          ["**Nguồn bệnh**", "**Người bệnh**; ==người nhiễm không triệu chứng==; ==không có nhiễm virus mạn tính=="],
          ["**Đường lây**", "==Trực tiếp qua giọt chất tiết vùng họng mũi== khi ho, hắt hơi; gián tiếp qua đồ vật (quần áo, giường ngủ): **hiếm**"],
          ["**Thời điểm lây**", "==Từ 6 ngày trước viêm tuyến mang tai==, kéo dài **2 tuần**"],
          ["**Đối tượng cảm thụ**", "**Người chưa có miễn dịch**; ==trẻ < 1 tuổi hiếm gặp== (KT mẹ); ==10–19 tuổi dễ mắc==; ==sau 20 tuổi 80–90% đã có miễn dịch=="]
        ]},
        { t: "note", kind: "warn", text: "[!] Giáo trình: lây **từ 7 ngày trước đến 7 ngày sau** triệu chứng đầu tiên, **mạnh nhất 1–2 ngày trước** khi có triệu chứng; trẻ **< 2 tuổi** và người già rất hiếm mắc; miễn dịch mẹ truyền ~1 năm. Làm bài theo **slide**." },
        { t: "note", kind: "key", text: "Ý nghĩa: BN ==lây trước khi sưng tuyến== và người ==không triệu chứng (1/3)== cũng lây → cách ly khi đã sưng thì đã muộn → bệnh dễ thành dịch ở tập thể; phòng chủ yếu bằng **vaccine**." }
      ]
    },

    {
      h: "3. Sinh bệnh học và giải phẫu bệnh",
      blocks: [
        { t: "flow", title: "ĐƯỜNG ĐI CỦA VIRUS QUAI BỊ", steps: [
          { h: "Xâm nhập đường hô hấp" },
          { h: "Nhân lên tại biểu mô hô hấp và hạch bạch huyết vùng cổ (thời kỳ ủ bệnh)" },
          { h: "Đến lách và mô lympho khác" },
          { h: "Vào máu (virus huyết)" },
          { h: "Đến TINH HOÀN, BUỒNG TRỨNG, TUỴ, TKTW, TUYẾN NƯỚC BỌT", d: [
            "[GT] Toàn phát: virus **cố định ở tuyến ngoại tiết và thần kinh**",
            "[GT] Thải chủ yếu qua **nước bọt**, cả **nước tiểu** những ngày đầu"
          ]}
        ], note: "Vì virus lan **theo máu** đến nhiều cơ quan cùng lúc → tổn thương ngoài tuyến nước bọt (tinh hoàn, tuỵ, màng não) có thể xảy ra **trước, cùng, sau** hoặc **không kèm** viêm tuyến mang tai [GT]." },
        { t: "table", title: "Giải phẫu bệnh", head: ["Cơ quan", "Tổn thương"], rows: [
          ["**Tuyến nước bọt**", "**Mô kẽ**: phù, dịch xuất tiết **thanh tơ**; **TB biểu mô tuyến**: thoái hoá; **lòng ống tuyến**: TB hoại tử và BC ([GT] đơn nhân) → ==không mủ=="],
          ["**Tinh hoàn**", "==Viêm phù nề → nhồi máu → TB biểu mô sinh tinh teo nhỏ, hyaline hoá, xơ hoá== ([GT] do mạch bị chèn ép trong bao trắng không giãn được) → teo tinh hoàn"],
          ["**Hệ TKTW**", "**Viêm não thứ phát** (hay gặp): ==thoái hoá myelin== (miễn dịch); **viêm não tiên phát**: ==tiêu huỷ TB thần kinh lan rộng== (virus trực tiếp)"]
        ]}
      ]
    },

    {
      h: "4. Phân loại",
      blocks: [
        { t: "table", head: ["Cách phân loại", "Các thể"], rows: [
          ["**Theo triệu chứng**", "**Thể điển hình**; **thể ẩn** ([GT] 20–90% trong vụ dịch)"],
          ["**Theo mức độ**", "Nhẹ, vừa, nặng"],
          ["**Theo vị trí tổn thương** (==hay dùng trên lâm sàng==)", "**Viêm tuyến nước bọt** (mang tai, dưới hàm, dưới lưỡi); **viêm tinh hoàn**; **viêm tuỵ**; **thần kinh** (viêm màng não, viêm não); **thể kết hợp** (VD viêm tuyến mang tai + viêm màng não)"]
        ]}
      ]
    },

    {
      h: "5. Lâm sàng – viêm tuyến mang tai",
      blocks: [
        { t: "list", items: [
          "==1/3 trường hợp nhiễm virus quai bị không có triệu chứng==.",
          "Thể lâm sàng hay gặp nhất: ==viêm tuyến mang tai== ([GT] 70%)."
        ]},
        { t: "flow", title: "4 THỜI KỲ", steps: [
          { h: "Ủ BỆNH: trung bình 18–21 ngày", d: ["[GT] 12–25 ngày"] },
          { h: "KHỞI PHÁT", d: [
            "**Mệt mỏi, chán ăn, đau đầu, sốt nhẹ**",
            "==Đau 3 điểm Rillet-Barthez==: **mỏm chũm – khớp thái dương hàm – góc dưới xương hàm**",
            "Tuyến mang tai to dần, **đau tăng khi ấn/nhai**"
          ]},
          { h: "TOÀN PHÁT", d: [
            "**Sốt cao**",
            "Tuyến mang tai **sưng to, lan ra xung quanh**",
            "Da đỏ ([GT]: căng bóng, **không đỏ**), ==ấn có cảm giác đàn hồi== (không lõm)",
            "==Lỗ ống Stenon sưng đỏ, ấn KHÔNG có mủ chảy ra==",
            "**Hạch góc hàm, hạch trước tai** đau",
            "Các tuyến nước bọt khác, **lưỡi gà** có thể viêm cùng"
          ]},
          { h: "HỒI PHỤC", d: [
            "Tuyến mang tai trở về bình thường ==trong vòng 1 tuần==",
            "[GT] Hết sốt sau 3–4 ngày; tuyến **không bao giờ hoá mủ** (trừ bội nhiễm), **không teo**"
          ]}
        ]},
        { t: "list", title: "Chi tiết thêm [GT]", items: [
          "Sưng tuyến mang tai **sau sốt 24–48 giờ**; lúc đầu **một bên**, sau 1–2 ngày sưng bên kia; ==2 bên chiếm 2/3–3/4==, thường **không đối xứng**.",
          "Sưng to có thể **mất rãnh trước và sau tai**, mặt phình, cổ bạnh; tối đa sau 1–3 ngày, giảm sau 7–10 ngày.",
          "**Dấu Mourson**: lỗ ống Stenon viêm đỏ; đau tai khi ăn **thức ăn chua**.",
          "Có thể viêm tuyến dưới hàm, dưới lưỡi (phù trước xương ức); có thể **nhịp tim chậm**."
        ]}
      ]
    },

    {
      h: "6. Tổn thương ngoài tuyến nước bọt",
      blocks: [
        { t: "table", head: ["Tổn thương", "Đặc điểm"], rows: [
          ["**Viêm tinh hoàn – mào tinh**", "==Hay gặp thứ 2==, ở nam **dậy thì/trưởng thành** (hiếm trước dậy thì); ==thường 1 bên==; thời điểm ==ngày 5–10==; ==đột ngột sốt cao (trở lại)==, bìu đỏ, tinh hoàn sưng to ([GT] gấp 2–3 lần), đau nhức, ==không tụ mủ==. [GT] Teo tinh hoàn biết chắc sau ~**2 tháng** (~5/1000)"],
          ["**Viêm tuyến vú, buồng trứng**", "Nữ **sau tuổi dậy thì**; ==biến chứng vô sinh ít gặp== ([GT] viêm vú 7–30%, buồng trứng 5%: đau hạ vị, hố chậu)"],
          ["**Viêm màng não**", "**Sốt + hội chứng màng não + DNT biến đổi**; [GT] **10–35%** ca quai bị, có thể **không kèm** sưng tuyến; DNT: BC vài chục–vài trăm, ==lympho ưu thế== (24 giờ đầu có thể đa nhân), protein bình thường/tăng nhẹ, glucose bình thường; ==hồi phục hoàn toàn, không di chứng=="],
          ["**Viêm não**", "[GT] ~1/6.000; **tiên phát** (virus, cùng lúc viêm tuyến) hoặc **thứ phát** (miễn dịch, 1–2 tuần sau); sốt 40–41 °C, rối loạn tri giác, co giật; tử vong 1,4%, có thể di chứng"],
          ["**Viêm tuỵ**", "[GT] **3–7%**, ngày 3–7 sau sưng tuyến; sốt, nôn, **đau thượng vị**; ==lipase tăng=="],
          ["**Thần kinh khác**", "**Tổn thương dây sọ** (==điếc – dây VIII==, liệt mặt), **thất điều**, **viêm tuỷ cắt ngang**, **Guillain-Barré**"],
          ["**Khác**", "Viêm cơ tim, màng ngoài tim, viêm khớp, viêm cầu thận cấp, tổn thương gan, **xuất huyết giảm tiểu cầu**, viêm thanh khí phế quản, viêm phổi kẽ"]
        ]}
      ]
    },

    {
      h: "7. Cận lâm sàng",
      blocks: [
        { t: "table", head: ["Xét nghiệm", "Kết quả"], rows: [
          ["**Công thức máu**", "BC ==lympho tăng nhẹ== ([GT] BC bình thường/giảm, lympho tăng tương đối); ==viêm tinh hoàn, viêm tuỵ, viêm màng não → tăng NEU=="],
          ["**VS (máu lắng)**", "[GT] Bình thường, **tăng** khi viêm tinh hoàn, viêm tuỵ"],
          ["**Amylase máu**", "==Tăng== ([GT] trong viêm tuyến nước bọt, kéo dài 2–3 tuần; có thể tăng khi chưa thấy sưng tuyến)"],
          ["**Lipase máu**", "==Tăng trong trường hợp viêm tuỵ== (phân biệt amylase nguồn gốc tuỵ với tuyến nước bọt)"],
          ["**Phân lập virus**", "[GT] Từ máu, họng, nước bọt, ống Stenon, DNT, nước tiểu"],
          ["**Test ELISA**", "Tìm **IgM, IgG** đặc hiệu – nhanh, nhạy"]
        ]}
      ]
    },

    {
      h: "8. Chẩn đoán",
      blocks: [
        { t: "list", title: "Chẩn đoán xác định", items: [
          "**Lâm sàng**: hội chứng nhiễm virus, sưng tuyến mang tai (không mủ), viêm tinh hoàn…",
          "**Dịch tễ**: tiếp xúc BN quai bị, sống trong tập thể có dịch, chưa tiêm vaccine.",
          "**Kết quả xét nghiệm**: amylase tăng, ELISA IgM (+), phân lập virus.",
          "[GT] Tuyến cơ sở chủ yếu dựa **lâm sàng + dịch tễ**."
        ]},
        { t: "table", title: "Chẩn đoán phân biệt", head: ["Bệnh", "Điểm phân biệt"], rows: [
          ["**Viêm tuyến mang tai do virus khác**", "**Cúm, á cúm, Coxsackie**"],
          ["**Viêm mủ tuyến mang tai**", "Do **vi khuẩn thương hàn, tụ cầu, liên cầu**; ==thường một bên==, ==sưng nóng đỏ đau rõ==; ==vuốt dọc ống Stenon có mủ chảy ra==; [GT] BC đa nhân tăng cao"],
          ["**Sỏi tuyến nước bọt mang tai**", "==Bị đi bị lại nhiều lần, sưng tăng theo bữa ăn==; chụp tuyến thấy sỏi"],
          ["**Viêm hạch góc hàm dưới**", "Do viêm nhiễm quanh (răng, hàm, họng, amidan); ==hạch ranh giới rõ, di động, đau=="],
          ["**Viêm tinh hoàn do vi khuẩn**", "**Lậu, Chlamydia, E. coli**: thường kèm ==viêm đường tiết niệu=="],
          ["**Xoắn tinh hoàn**", "==Cấp cứu ngoại khoa== (thừng tinh xoắn, tinh hoàn không được cấp máu)"],
          ["[GT] **Phì đại tuyến mang tai 2 bên**", "Không sốt, không đau, có từ lâu, không thay đổi"]
        ]}
      ]
    },

    {
      h: "9. Tiên lượng, biến chứng – di chứng",
      blocks: [
        { t: "list", items: [
          "Tiên lượng: ==thường lành tính, hiếm khi tử vong==.",
          "**Phụ nữ mang thai**: có thể **sảy thai, đẻ non** ([GT] 3 tháng đầu sảy thai; 3 tháng cuối thai chết lưu, sinh non; quái thai chưa rõ).",
          "**Nam giới**: ==viêm tinh hoàn nặng cả hai bên → teo tinh hoàn, vô sinh==.",
          "==Đái tháo đường do viêm tuỵ==.",
          "==Điếc do tổn thương dây thần kinh VIII==."
        ]}
      ]
    },

    {
      h: "10. Điều trị",
      blocks: [
        { t: "note", kind: "key", text: "==Chưa có điều trị đặc hiệu==; chủ yếu **điều trị triệu chứng**. (Không dùng kháng sinh nếu không bội nhiễm.)" },
        { t: "table", head: ["Thể", "Điều trị"], rows: [
          ["**Viêm tuyến nước bọt**", "**Vệ sinh răng miệng** ([GT] súc nước muối 0,9%); ==chế độ ăn dễ nuốt== ([GT] ăn lỏng, **tránh thức ăn chua**); **hạ sốt, giảm đau** (paracetamol); [GT] nghỉ tại giường khi còn sốt, sưng"],
          ["**Viêm tinh hoàn**", "==Nghỉ ngơi tuyệt đối tại giường==; ==chườm lạnh, mặc quần lót nâng đỡ bìu==; **NSAIDs**; **corticoid khi viêm tinh hoàn nặng** – ==hiệu quả chưa được chứng minh==; [GT] giảm đau paracetamol ± codein; vitamin E sau khi đỡ sưng"],
          ["**Viêm tuỵ**", "Điều trị triệu chứng, ==cho nhịn ăn==, **bù nước – điện giải đường TM**"],
          ["**Viêm não – màng não**", "Điều trị triệu chứng; ==chú ý dấu hiệu phù não và dấu hiệu sống=="]
        ]},
        { t: "note", kind: "warn", text: "[!] Giáo trình: corticoid đặt ra khi **viêm não/viêm màng não quai bị, viêm tinh hoàn trầm trọng, viêm tuỵ**. Slide: chỉ nêu **viêm tinh hoàn nặng**, hiệu quả **chưa được chứng minh**." }
      ]
    },

    {
      h: "11. Phòng bệnh",
      blocks: [
        { t: "list", items: [
          "==Cách ly BN cho đến khi hết sưng tuyến mang tai== ([GT] thường 10 ngày, có thể 10–21 ngày; CDC: không cần sau 5 ngày từ khi sưng); đeo khẩu trang."
        ]},
        { t: "table", title: "Miễn dịch chủ động – vaccine MMR", head: ["Mục", "Nội dung"], rows: [
          ["**Loại**", "==Vaccine sống giảm độc lực== (Sởi – Quai bị – Rubella)"],
          ["**Hiệu quả**", "==> 95%=="],
          ["**Lịch trẻ em**", "==Mũi 1: 12–15 tháng; mũi 2: 4–6 tuổi=="],
          ["**Trẻ > 7 tuổi, người lớn**", "**2 mũi cách nhau 4 tuần**"],
          ["**Chống chỉ định** [GT]", "Dị ứng thành phần vaccine; ==phụ nữ có thai==; ==người ức chế miễn dịch==; bệnh cấp trung bình–nặng; truyền chế phẩm máu trong 3 tháng"]
        ]},
        { t: "list", title: "Miễn dịch thụ động", items: [
          "**Globulin miễn dịch chống quai bị**: ==hiệu quả trong 4 ngày đầu sau nhiễm virus==.",
          "[GT] 0,3 ml/kg tiêm bắp 1 liều; dùng cho người tiếp xúc chưa có miễn dịch, thường **phụ nữ có thai**."
        ]}
      ]
    }
  ],

  tam2: [
    { h: "Virus – dịch tễ", d: [
      "**Rubulavirus, Paramyxoviridae**, RNA đơn, **vỏ lipid kém bền**; KN **S (nhân), V (bề mặt)**; **1 typ huyết thanh**",
      "Nguồn: BN + **người không triệu chứng**; không mang virus mạn",
      "Lây **giọt bắn hô hấp**; **6 ngày trước sưng tuyến, kéo dài 2 tuần**",
      "Dễ mắc **10–19 tuổi**, tập thể, **nam > nữ**; < 1 tuổi hiếm; > 20 tuổi 80–90% có MD; dịch **thu – đông, đông – xuân**"
    ]},
    { h: "Sinh bệnh học", d: [
      "Hô hấp → biểu mô, **hạch cổ** → lách, mô lympho → **máu** → **tuyến nước bọt, tinh hoàn, buồng trứng, tuỵ, TKTW**",
      "Tuyến nước bọt: phù mô kẽ, thoái hoá TB tuyến, **không mủ**",
      "Tinh hoàn: **phù → nhồi máu → teo, hyaline, xơ hoá**",
      "Não: thứ phát **thoái hoá myelin**; tiên phát **tiêu huỷ neuron**"
    ]},
    { h: "Lâm sàng", d: [
      "**1/3 không triệu chứng**; thể hay gặp: **viêm tuyến mang tai**",
      "Ủ bệnh **18–21 ngày**",
      "Khởi phát: sốt nhẹ, **đau 3 điểm Rillet-Barthez** (mỏm chũm, khớp TDH, góc hàm)",
      "Toàn phát: tuyến sưng, **đàn hồi**, **Stenon đỏ, không mủ**, hạch góc hàm; hồi phục **trong 1 tuần**"
    ]},
    { h: "Ngoài tuyến nước bọt", d: [
      "**Viêm tinh hoàn**: 1 bên, **ngày 5–10**, sốt cao lại, bìu đỏ, không mủ",
      "Viêm buồng trứng, vú (nữ sau dậy thì; vô sinh ít)",
      "**Viêm màng não** (DNT lympho, lành), viêm não, **viêm tuỵ** (lipase ↑)",
      "Dây sọ (**điếc VIII**, liệt mặt), thất điều, viêm tuỷ cắt ngang, GBS"
    ]},
    { h: "Cận lâm sàng – chẩn đoán", d: [
      "CTM **lympho tăng nhẹ**; **NEU tăng** khi viêm tinh hoàn, tuỵ, màng não",
      "**Amylase tăng**; **lipase tăng khi viêm tuỵ**; ELISA, phân lập virus",
      "Chẩn đoán: **lâm sàng + dịch tễ + xét nghiệm**",
      "Phân biệt: **viêm mủ** (1 bên, nóng đỏ, **Stenon có mủ**), **sỏi** (tái lại, sưng theo bữa ăn), viêm hạch góc hàm, virus khác; tinh hoàn: **vi khuẩn (kèm NK tiết niệu), xoắn (cấp cứu ngoại)**"
    ]},
    { h: "Biến chứng – di chứng", d: [
      "Thai: **sảy thai, đẻ non**",
      "**Viêm tinh hoàn 2 bên → teo, vô sinh**",
      "**Viêm tuỵ → đái tháo đường**; **dây VIII → điếc**",
      "Tiên lượng lành tính, hiếm tử vong"
    ]},
    { h: "Điều trị – phòng", d: [
      "**Không có điều trị đặc hiệu**",
      "Tuyến nước bọt: vệ sinh miệng, ăn dễ nuốt, hạ sốt giảm đau",
      "Tinh hoàn: **nghỉ tuyệt đối, chườm lạnh, nâng đỡ bìu, NSAIDs**; corticoid khi nặng (chưa chứng minh)",
      "Viêm tuỵ: **nhịn ăn, bù dịch TM**; viêm não: theo dõi **phù não**",
      "Cách ly **đến hết sưng tuyến**; **MMR** sống, > 95%, **12–15 tháng & 4–6 tuổi**; > 7 tuổi/NL 2 mũi cách 4 tuần; globulin MD **trong 4 ngày đầu**"
    ]}
  ],

  the: [
    { q: "Định nghĩa bệnh quai bị?", a: "Bệnh nhiễm virus toàn thân, cấp tính, lây trực tiếp đường hô hấp; biểu hiện phổ biến nhất là viêm tuyến nước bọt mang tai không hoá mủ; có thể tổn thương tinh hoàn, tuỵ, TKTW." },
    { q: "Virus quai bị thuộc họ nào?", a: "Giống Rubulavirus, họ Paramyxoviridae; virus RNA sợi đơn." },
    { q: "Hai kháng nguyên của virus quai bị?", a: "Kháng nguyên S (nhân) và V (bề mặt – hemagglutinin, gây ngưng kết hồng cầu)." },
    { q: "Virus quai bị có bao nhiêu typ huyết thanh?", a: "Chỉ 1 typ huyết thanh." },
    { q: "Vì sao virus quai bị nhạy cảm với môi trường?", a: "Do lớp vỏ lipid kém bền vững (bất hoạt nhanh khi nắng, khô nóng)." },
    { q: "Ai mô tả viêm tinh hoàn do quai bị? Ai tìm ra virus?", a: "Haminton (1700) mô tả viêm tinh hoàn; Johnson và Goodpasture (1934) tìm thấy virus trong tuyến nước bọt." },
    { q: "Vaccine quai bị ra đời khi nào?", a: "1950 Ender chế vaccine chết; 1966 Buynak và Hilleman chế vaccine sống giảm độc lực." },
    { q: "Tỷ lệ mắc quai bị thế giới và Việt Nam?", a: "Thế giới 100–1000/100.000; Việt Nam 10–40/100.000 dân." },
    { q: "Mùa và đối tượng hay mắc quai bị?", a: "Quanh năm, dịch thu – đông và đông – xuân; thanh thiếu niên trong tập thể (mẫu giáo, trường học, tân binh); nam > nữ." },
    { q: "Nguồn bệnh quai bị?", a: "Người bệnh và người nhiễm không triệu chứng; không có nhiễm virus mạn tính." },
    { q: "Đường lây quai bị?", a: "Trực tiếp qua giọt chất tiết vùng họng mũi khi ho, hắt hơi; gián tiếp qua đồ vật hiếm gặp." },
    { q: "Thời điểm lây quai bị (slide)?", a: "Từ 6 ngày trước viêm tuyến mang tai, kéo dài 2 tuần." },
    { q: "Đối tượng cảm thụ quai bị?", a: "Người chưa có miễn dịch; trẻ < 1 tuổi hiếm gặp; 10–19 tuổi dễ mắc; sau 20 tuổi 80–90% có miễn dịch." },
    { q: "Sinh bệnh học quai bị?", a: "Xâm nhập hô hấp → nhân lên biểu mô hô hấp, hạch bạch huyết cổ → lách, mô lympho → máu → tinh hoàn, buồng trứng, tuỵ, TKTW, tuyến nước bọt." },
    { q: "Giải phẫu bệnh tuyến nước bọt trong quai bị?", a: "Mô kẽ phù, dịch xuất tiết thanh tơ; TB biểu mô tuyến thoái hoá; lòng ống tuyến có TB hoại tử và BC – không mủ." },
    { q: "Giải phẫu bệnh tinh hoàn trong quai bị?", a: "Viêm phù nề → nhồi máu → TB biểu mô sinh tinh teo nhỏ, hyaline hoá, xơ hoá → teo tinh hoàn." },
    { q: "Viêm não tiên phát và thứ phát do quai bị khác nhau thế nào?", a: "Thứ phát: thoái hoá myelin (do miễn dịch, 1–2 tuần sau). Tiên phát: tiêu huỷ tế bào thần kinh lan rộng (virus trực tiếp, cùng lúc viêm tuyến)." },
    { q: "Các cách phân loại quai bị?", a: "Theo triệu chứng (điển hình, ẩn); theo mức độ (nhẹ, vừa, nặng); theo vị trí tổn thương (tuyến nước bọt, tinh hoàn, tuỵ, thần kinh, kết hợp) – hay dùng nhất." },
    { q: "Tỷ lệ nhiễm quai bị không triệu chứng?", a: "Khoảng 1/3 trường hợp." },
    { q: "Thời kỳ ủ bệnh quai bị?", a: "Trung bình 18–21 ngày (GT: 12–25 ngày)." },
    { q: "Triệu chứng thời kỳ khởi phát quai bị?", a: "Mệt mỏi, chán ăn, đau đầu, sốt nhẹ; đau 3 điểm Rillet-Barthez; tuyến mang tai to dần, đau tăng khi ấn/nhai." },
    { q: "3 điểm đau Rillet-Barthez?", a: "Mỏm chũm – khớp thái dương hàm – góc dưới xương hàm." },
    { q: "Đặc điểm tuyến mang tai thời kỳ toàn phát?", a: "Sưng to lan xung quanh, ấn có cảm giác đàn hồi; lỗ ống Stenon sưng đỏ, ấn không có mủ; hạch góc hàm, trước tai đau; sốt cao." },
    { q: "Hồi phục viêm tuyến mang tai?", a: "Tuyến trở về bình thường trong vòng 1 tuần; không hoá mủ, không teo." },
    { q: "Đặc điểm viêm tinh hoàn do quai bị?", a: "Thường 1 bên, ngày 5–10; đột ngột sốt cao, bìu đỏ, tinh hoàn sưng to, đau nhức, không tụ mủ; ở nam dậy thì/trưởng thành." },
    { q: "Viêm tuyến vú, buồng trứng do quai bị?", a: "Xảy ra ở nữ sau tuổi dậy thì; biến chứng vô sinh ít gặp." },
    { q: "Viêm màng não do quai bị?", a: "Sốt, hội chứng màng não, DNT biến đổi (lympho ưu thế, glucose bình thường); GT 10–35%; hồi phục hoàn toàn." },
    { q: "Tổn thương thần kinh khác do quai bị?", a: "Tổn thương dây sọ (điếc, liệt mặt), thất điều, viêm tuỷ cắt ngang, hội chứng Guillain-Barré." },
    { q: "Các tổn thương khác ngoài tuyến?", a: "Viêm tuỵ, viêm cơ tim, màng ngoài tim, viêm khớp, viêm cầu thận cấp, tổn thương gan, xuất huyết giảm tiểu cầu, viêm thanh khí phế quản, viêm phổi kẽ." },
    { q: "Công thức máu trong quai bị?", a: "BC lympho tăng nhẹ; khi viêm tinh hoàn, viêm tuỵ, viêm màng não thì tăng bạch cầu trung tính." },
    { q: "Amylase và lipase trong quai bị?", a: "Amylase máu tăng (tuyến nước bọt hoặc tuỵ); lipase máu tăng trong trường hợp viêm tuỵ." },
    { q: "Xét nghiệm xác định quai bị?", a: "Phân lập virus; test ELISA tìm IgM, IgG." },
    { q: "Căn cứ chẩn đoán xác định quai bị?", a: "Lâm sàng + dịch tễ + kết quả xét nghiệm." },
    { q: "Phân biệt quai bị với viêm mủ tuyến mang tai?", a: "Viêm mủ do vi khuẩn (thương hàn, tụ cầu, liên cầu): thường một bên, sưng nóng đỏ đau rõ, vuốt dọc ống Stenon có mủ chảy ra." },
    { q: "Phân biệt quai bị với sỏi tuyến nước bọt?", a: "Sỏi: bị đi bị lại nhiều lần, sưng tăng theo bữa ăn, chụp tuyến thấy sỏi." },
    { q: "Phân biệt quai bị với viêm hạch góc hàm?", a: "Viêm hạch do viêm nhiễm quanh (răng, họng, amidan): hạch ranh giới rõ, di động, đau." },
    { q: "Phân biệt viêm tinh hoàn do quai bị?", a: "Viêm tinh hoàn do vi khuẩn (lậu, Chlamydia, E. coli) thường kèm viêm đường tiết niệu; xoắn tinh hoàn – cấp cứu ngoại khoa." },
    { q: "Biến chứng – di chứng quai bị?", a: "Thai phụ: sảy thai, đẻ non; nam: viêm tinh hoàn nặng 2 bên → teo, vô sinh; đái tháo đường do viêm tuỵ; điếc do tổn thương dây VIII." },
    { q: "Nguyên tắc điều trị quai bị?", a: "Chưa có điều trị đặc hiệu, chủ yếu điều trị triệu chứng." },
    { q: "Điều trị viêm tuyến nước bọt do quai bị?", a: "Vệ sinh răng miệng, chế độ ăn dễ nuốt, hạ sốt, giảm đau." },
    { q: "Điều trị viêm tinh hoàn do quai bị?", a: "Nghỉ tuyệt đối tại giường, chườm lạnh, mặc quần lót nâng đỡ bìu, NSAIDs; corticoid khi viêm tinh hoàn nặng nhưng hiệu quả chưa chứng minh." },
    { q: "Điều trị viêm tuỵ, viêm não – màng não do quai bị?", a: "Viêm tuỵ: triệu chứng, nhịn ăn, bù nước điện giải TM. Viêm não – màng não: triệu chứng, chú ý dấu hiệu phù não và dấu hiệu sống." },
    { q: "Cách ly BN quai bị đến khi nào?", a: "Cho đến khi hết sưng tuyến mang tai." },
    { q: "Vaccine MMR phòng quai bị?", a: "Vaccine sống giảm độc lực, hiệu quả > 95%; mũi 1 lúc 12–15 tháng, mũi 2 lúc 4–6 tuổi; trẻ > 7 tuổi và người lớn 2 mũi cách 4 tuần." },
    { q: "Chống chỉ định vaccine MMR (GT)?", a: "Dị ứng thành phần vaccine, phụ nữ có thai, người ức chế miễn dịch, bệnh cấp trung bình–nặng, truyền chế phẩm máu trong 3 tháng." },
    { q: "Globulin miễn dịch chống quai bị?", a: "Hiệu quả trong 4 ngày đầu sau nhiễm virus; GT: 0,3 ml/kg tiêm bắp, thường cho phụ nữ có thai." }
  ],

  tn: [
    { c: "Nam 16 tuổi ở ký túc xá, mệt mỏi, sốt nhẹ 1 ngày, đau khi ấn vào mỏm chũm, khớp thái dương hàm và góc hàm bên phải; hôm sau vùng trước tai phải sưng to, ấn đàn hồi, đau khi nhai. Lỗ ống Stenon đỏ, ấn không có mủ. Lớp có nhiều bạn bị tương tự.",
      q: "Chẩn đoán phù hợp nhất?",
      o: [
        "Quai bị viêm tuyến mang tai: đau 3 điểm Rillet-Barthez, Stenon không mủ",
        "Viêm mủ tuyến mang tai do tụ cầu: sưng một bên kèm Stenon đỏ ở người trẻ",
        "Sỏi tuyến nước bọt mang tai: đau khi nhai và sưng tăng lên trong bữa ăn",
        "Viêm hạch góc hàm do viêm răng: hạch sưng đau, ranh giới rõ, di động"
      ], a: 0,
      g: "Quai bị: khởi phát mệt mỏi, sốt nhẹ, đau 3 điểm Rillet-Barthez (mỏm chũm, khớp thái dương hàm, góc hàm); tuyến mang tai sưng, ấn đàn hồi, đau khi nhai; lỗ Stenon sưng đỏ, ấn không có mủ; dịch tễ tập thể." },

    { c: "Bà mẹ hỏi vì sao lớp mẫu giáo đã cho trẻ quai bị nghỉ học ngay khi sưng má nhưng vẫn có thêm nhiều trẻ mắc.",
      q: "Giải thích đúng?",
      o: [
        "Trẻ lây từ 6 ngày trước khi sưng tuyến, người nhiễm không triệu chứng vẫn lây",
        "Virus quai bị bền vững ngoài môi trường hàng tháng nên lây chủ yếu qua đồ chơi",
        "Trẻ đã khỏi bệnh trở thành người lành mang virus mạn tính, thải virus nhiều năm",
        "Quai bị lây qua đường tiêu hoá nên nghỉ học không có tác dụng ngăn chặn dịch"
      ], a: 0,
      g: "Thời điểm lây: từ 6 ngày trước viêm tuyến mang tai, kéo dài 2 tuần. Nguồn bệnh gồm người nhiễm không triệu chứng (1/3 trường hợp). Không có nhiễm mạn; virus vỏ lipid kém bền; lây chủ yếu giọt bắn hô hấp." },

    { c: "Nam 20 tuổi đang quai bị ngày 7, sưng tuyến mang tai đã đỡ thì sốt cao trở lại 39,5 °C, bìu phải đỏ, tinh hoàn phải sưng to, rất đau, không có mủ. Không tiểu buốt, nước tiểu trong.",
      q: "Nhận định đúng nhất?",
      o: [
        "Viêm tinh hoàn quai bị: ngày 5–10, thường 1 bên, sốt lại, không mủ",
        "Viêm tinh hoàn do lậu cầu: cần cấy dịch niệu đạo và dùng ceftriaxon ngay",
        "Áp xe tinh hoàn do tụ cầu bội nhiễm: cần rạch dẫn lưu mủ khẩn cấp",
        "Ung thư tinh hoàn: sưng to đột ngột ở nam trẻ, cần làm marker AFP, β-hCG"
      ], a: 0,
      g: "Viêm tinh hoàn – mào tinh do quai bị: thường 1 bên, ngày 5–10, đột ngột sốt cao, bìu đỏ, tinh hoàn sưng to, đau nhức, không tụ mủ. Viêm tinh hoàn vi khuẩn (lậu, Chlamydia, E. coli) thường kèm viêm đường tiết niệu." },

    { c: "Sinh viên thắc mắc vì sao viêm tinh hoàn do quai bị có thể để lại teo tinh hoàn trong khi tuyến mang tai thì không bao giờ teo.",
      q: "Giải thích dựa trên giải phẫu bệnh?",
      o: [
        "Viêm phù nề → nhồi máu → biểu mô sinh tinh teo, hyaline hoá, xơ hoá",
        "Virus nhân lên trong tinh hoàn tạo ổ mủ phá huỷ toàn bộ ống sinh tinh",
        "Kháng sinh dùng điều trị quai bị gây độc trực tiếp cho tế bào sinh tinh",
        "Tinh hoàn không có mạch máu nên virus tồn tại suốt đời gây viêm mạn"
      ], a: 0,
      g: "Giải phẫu bệnh tinh hoàn: viêm phù nề → nhồi máu → TB biểu mô sinh tinh teo nhỏ, hyaline và xơ hoá (GT: mạch bị chèn ép). Tuyến nước bọt chỉ phù mô kẽ, thoái hoá TB tuyến, không mủ và không teo." },

    { c: "Bé 8 tuổi sưng hai bên mang tai 3 ngày, nay đau thượng vị dữ dội, nôn nhiều, sốt 39 °C. Amylase máu tăng gấp 5 lần.",
      q: "Xét nghiệm giúp khẳng định viêm tuỵ và xử trí?",
      o: [
        "Lipase máu tăng – viêm tuỵ quai bị: nhịn ăn, bù nước điện giải tĩnh mạch",
        "Amylase tăng là đủ khẳng định viêm tuỵ, cho ăn bình thường và theo dõi",
        "Cấy máu tìm vi khuẩn vì viêm tuỵ ở trẻ luôn do bội nhiễm, cần kháng sinh",
        "Nội soi mật tuỵ ngược dòng ngay để lấy sỏi gây tắc ống tuỵ của bé"
      ], a: 0,
      g: "Amylase tăng có thể do tuyến nước bọt; lipase máu tăng trong trường hợp viêm tuỵ. Điều trị viêm tuỵ: triệu chứng, cho nhịn ăn, bù nước – điện giải đường tĩnh mạch." },

    { c: "Bé 10 tuổi quai bị ngày 4, nay đau đầu, nôn, cổ cứng. DNT: trong, BC 250/mm³ chủ yếu lympho, glucose bình thường, protein tăng nhẹ.",
      q: "Nhận định và xử trí đúng?",
      o: [
        "Viêm màng não quai bị: điều trị triệu chứng, theo dõi phù não, sinh hiệu",
        "Viêm màng não mủ do phế cầu: cần vancomycin + ceftriaxon và dexamethasone",
        "Lao màng não: cần điều trị thuốc kháng lao 4 thuốc ngay trong 12 tháng",
        "Viêm màng não do nấm: cần nhuộm mực tàu và dùng amphotericin B sớm"
      ], a: 0,
      g: "Viêm màng não quai bị: sốt, hội chứng màng não, DNT lympho ưu thế, glucose bình thường (GT). Điều trị viêm não – màng não: triệu chứng, chú ý dấu hiệu phù não và dấu hiệu sống. Không có điều trị đặc hiệu." },

    { c: "Bé 6 tuổi sưng đau vùng mang tai trái 2 ngày, sốt 39 °C, da vùng sưng nóng đỏ rõ, ấn lõm. Vuốt dọc ống Stenon thấy mủ chảy ra. BC 18.000/mm³, đa nhân 85%.",
      q: "Chẩn đoán nghĩ nhiều nhất?",
      o: [
        "Viêm mủ tuyến mang tai do vi khuẩn: một bên, sưng nóng đỏ, Stenon có mủ",
        "Quai bị thể điển hình: tuyến mang tai sưng một bên kèm sốt cao ở trẻ em",
        "Sỏi tuyến nước bọt: tuyến sưng đau nhiều lần, tăng lên theo các bữa ăn",
        "Viêm tuyến mang tai do Coxsackie: sưng hai bên, không có mủ ở Stenon"
      ], a: 0,
      g: "Viêm mủ tuyến mang tai (thương hàn, tụ cầu, liên cầu): một bên, sưng nóng đỏ đau rõ, vuốt dọc ống Stenon có mủ; BC đa nhân tăng cao (GT). Quai bị: Stenon đỏ nhưng không có mủ, ấn đàn hồi." },

    { c: "Nam 45 tuổi sưng vùng mang tai phải nhiều lần trong năm, mỗi lần sưng tăng lên khi ăn, giảm dần sau bữa ăn; không sốt.",
      q: "Hướng chẩn đoán và xét nghiệm?",
      o: [
        "Sỏi tuyến nước bọt mang tai – chụp tuyến tìm sỏi",
        "Quai bị tái phát nhiều lần – làm ELISA IgM quai bị ngay",
        "Viêm mủ tuyến mang tai mạn – cấy mủ ống Stenon làm KSĐ",
        "Viêm hạch góc hàm – siêu âm hạch và chọc hút tế bào hạch"
      ], a: 0,
      g: "Sỏi tuyến nước bọt mang tai: bị đi bị lại nhiều lần, sưng tăng lên theo các bữa ăn; chụp tuyến nước bọt thấy sỏi. Quai bị có miễn dịch bền (1 typ huyết thanh), rất hiếm tái phát." },

    { c: "Bé trai 13 tuổi đau dữ dội tinh hoàn trái đột ngột 2 giờ sau khi chơi bóng, nôn, không sốt, không sưng mang tai; tinh hoàn trái nằm cao, nằm ngang.",
      q: "Xử trí ưu tiên?",
      o: [
        "Nghĩ xoắn tinh hoàn – cấp cứu ngoại khoa, hội chẩn ngoại ngay",
        "Nghĩ viêm tinh hoàn do quai bị – chườm lạnh, nghỉ tại giường",
        "Nghĩ viêm tinh hoàn do vi khuẩn – dùng kháng sinh uống 7 ngày",
        "Nghĩ quai bị thể ẩn – làm ELISA IgM rồi chờ kết quả mới xử trí"
      ], a: 0,
      g: "Chẩn đoán phân biệt viêm tinh hoàn quai bị với xoắn tinh hoàn (cấp cứu ngoại khoa – tinh hoàn không được cấp máu). Viêm tinh hoàn quai bị thường kèm sốt, sau viêm tuyến mang tai ngày 5–10." },

    { c: "Nam 22 tuổi viêm tinh hoàn do quai bị, đau nhiều, sốt 39 °C.",
      q: "Điều trị phù hợp theo slide?",
      o: [
        "Nghỉ tuyệt đối tại giường, chườm lạnh, nâng đỡ bìu, NSAIDs",
        "Kháng sinh ceftriaxon tiêm tĩnh mạch và rạch dẫn lưu bìu",
        "Thuốc kháng virus acyclovir liều cao đường tĩnh mạch",
        "Chườm nóng, đi lại nhiều để tăng tuần hoàn vùng bìu"
      ], a: 0,
      g: "Viêm tinh hoàn: nghỉ ngơi tuyệt đối tại giường, chườm lạnh, mặc quần lót nâng đỡ bìu, NSAIDs; corticoid khi viêm tinh hoàn nặng nhưng hiệu quả chưa chứng minh. Quai bị không có thuốc kháng virus đặc hiệu, không mủ nên không dẫn lưu." },

    { c: "Bác sĩ trẻ định kê kháng sinh amoxicillin cho bé 7 tuổi quai bị thể viêm tuyến mang tai không biến chứng \"để phòng bội nhiễm\".",
      q: "Nhận xét đúng?",
      o: [
        "Không cần: chưa có điều trị đặc hiệu, chủ yếu triệu chứng, vệ sinh miệng, ăn dễ nuốt",
        "Đúng: kháng sinh là điều trị đặc hiệu giúp tiêu diệt virus quai bị nhanh hơn",
        "Đúng: mọi trường hợp quai bị đều có bội nhiễm vi khuẩn ở ống Stenon kèm theo",
        "Nên thay bằng corticoid liều cao để tuyến mang tai hết sưng trong 24 giờ"
      ], a: 0,
      g: "Quai bị chưa có điều trị đặc hiệu, chủ yếu triệu chứng. Viêm tuyến nước bọt: vệ sinh răng miệng, chế độ ăn dễ nuốt, hạ sốt, giảm đau. Kháng sinh không tác dụng với virus." },

    { c: "Một sinh viên 19 tuổi đi học nghĩa vụ quân sự hỏi vì sao viêm tinh hoàn do quai bị lại đáng lo ở người trưởng thành.",
      q: "Giải thích đúng về di chứng?",
      o: [
        "Viêm tinh hoàn nặng cả 2 bên có thể teo tinh hoàn, vô sinh",
        "Viêm tinh hoàn 1 bên luôn gây vô sinh hoàn toàn và vĩnh viễn",
        "Viêm tinh hoàn quai bị luôn để lại ung thư tinh hoàn về sau",
        "Viêm tinh hoàn do quai bị không bao giờ để lại di chứng gì"
      ], a: 0,
      g: "Biến chứng – di chứng nam giới: viêm tinh hoàn nặng cả hai bên → teo tinh hoàn, vô sinh. Viêm tinh hoàn thường 1 bên nên vô sinh ít gặp. Hay gặp ở nam dậy thì, trưởng thành." },

    { c: "Bé 9 tuổi sau quai bị 2 tuần, mẹ thấy bé hay hỏi lại, kiểm tra thính lực thấy giảm thính lực tiếp nhận tai phải.",
      q: "Biến chứng và cơ chế?",
      o: [
        "Điếc do tổn thương dây sọ VIII – biến chứng thần kinh của quai bị",
        "Viêm tai giữa mủ do bội nhiễm – cần kháng sinh và chích rạch màng nhĩ",
        "Ráy tai bít tắc do viêm tuyến mang tai lan ra ống tai ngoài của bé",
        "Điếc do dùng paracetamol liều cao kéo dài trong thời gian bị quai bị"
      ], a: 0,
      g: "Quai bị có thể tổn thương dây thần kinh sọ (điếc, liệt mặt); di chứng điếc do tổn thương dây VIII. GT: điếc thoáng qua 4,4%, vĩnh viễn một bên 1/20.000." },

    { c: "Phụ nữ mang thai 10 tuần chưa tiêm MMR, vừa tiếp xúc gần với con bị quai bị cách đây 2 ngày; hỏi có nên tiêm vaccine MMR ngay.",
      q: "Tư vấn phù hợp?",
      o: [
        "Không tiêm MMR (vaccine sống, CCĐ thai); có thể dùng globulin MD trong 4 ngày đầu",
        "Tiêm MMR ngay vì vaccine sống bảo vệ thai nhi tốt nhất trong 3 tháng đầu",
        "Uống kháng sinh dự phòng 7 ngày để virus quai bị không lây sang thai nhi",
        "Không cần làm gì vì quai bị ở thai phụ không bao giờ ảnh hưởng đến thai"
      ], a: 0,
      g: "MMR là vaccine sống giảm độc lực, chống chỉ định ở phụ nữ có thai (GT). Globulin miễn dịch chống quai bị hiệu quả trong 4 ngày đầu sau nhiễm, thường dùng cho phụ nữ có thai. Quai bị ở thai phụ có thể sảy thai, đẻ non." },

    { c: "Mẹ bé 13 tháng tuổi hỏi về lịch tiêm vaccine phòng quai bị cho con và cho chị gái 9 tuổi chưa tiêm bao giờ.",
      q: "Lịch đúng theo slide?",
      o: [
        "Bé: MMR 12–15 tháng, nhắc lúc 4–6 tuổi; chị: 2 mũi cách 4 tuần",
        "Bé: 1 mũi duy nhất lúc 9 tháng; chị: không cần tiêm vì đã quá 7 tuổi",
        "Bé: 3 mũi lúc 2, 3, 4 tháng; chị: 1 mũi nhắc lúc 11–12 tuổi là đủ",
        "Cả hai chỉ cần uống globulin miễn dịch hằng năm thay cho vaccine MMR"
      ], a: 0,
      g: "MMR: vaccine sống giảm độc lực, hiệu quả > 95%; mũi 1: 12–15 tháng, mũi 2: 4–6 tuổi; trẻ > 7 tuổi và người lớn: 2 mũi cách nhau 4 tuần." },

    { c: "Một đơn vị tân binh có 5 người sưng mang tai, sốt. Chỉ huy hỏi cách ly đến khi nào.",
      q: "Khuyến cáo theo slide?",
      o: [
        "Cách ly BN cho đến khi hết sưng tuyến mang tai",
        "Cách ly 2 ngày sau khi bắt đầu hạ sốt là đủ",
        "Không cần cách ly vì quai bị không lây ở người lớn",
        "Cách ly 6 tháng vì virus tồn tại lâu trong nước bọt"
      ], a: 0,
      g: "Phòng bệnh: cách ly BN cho đến khi hết sưng tuyến mang tai (GT: thường 10 ngày; CDC: không cần sau 5 ngày từ khi sưng). Không có nhiễm virus mạn tính." },

    { c: "Bé 7 tuổi sưng 2 bên mang tai 2 ngày. Mẹ hỏi vì sao bác sĩ lại dặn theo dõi đau bụng, đau đầu, và (với anh trai 15 tuổi cũng đang bị) đau bìu.",
      q: "Giải thích dựa trên sinh bệnh học?",
      o: [
        "Virus vào máu đến tuỵ, TKTW, tinh hoàn – tổn thương ngoài tuyến nước bọt",
        "Virus chỉ khu trú ở tuyến mang tai, các triệu chứng khác là do sốt cao gây ra",
        "Kháng sinh dùng điều trị tuyến mang tai gây đau bụng, đau đầu, đau bìu",
        "Tuyến mang tai sưng chèn ép mạch máu làm thiếu máu tuỵ, não và tinh hoàn"
      ], a: 0,
      g: "Sinh bệnh học: xâm nhập hô hấp → biểu mô, hạch cổ → lách, mô lympho → máu → tinh hoàn, buồng trứng, tuỵ, TKTW, tuyến nước bọt. Vì vậy có viêm tuỵ, viêm màng não, viêm tinh hoàn (ở nam sau dậy thì)." },

    { c: "Bé 5 tuổi sốt, sưng 2 bên mang tai. Cùng lúc nhiều trẻ trong lớp bị cúm. Xét nghiệm ELISA IgM quai bị âm tính; trẻ đã tiêm đủ 2 mũi MMR.",
      q: "Hướng chẩn đoán cần nghĩ tới?",
      o: [
        "Viêm tuyến mang tai do virus khác: cúm, á cúm, Coxsackie",
        "Chắc chắn quai bị vì có sưng hai bên mang tai kèm sốt",
        "Viêm mủ tuyến mang tai hai bên do tụ cầu vàng kháng thuốc",
        "Sỏi tuyến nước bọt hai bên xuất hiện đột ngột ở trẻ em"
      ], a: 0,
      g: "Chẩn đoán phân biệt: viêm tuyến mang tai do virus khác (cúm, á cúm, Coxsackie). Trẻ đã tiêm MMR (hiệu quả > 95%), ELISA IgM âm tính → ít nghĩ quai bị." },

    { c: "Bé 8 tuổi quai bị, xét nghiệm công thức máu ngày 3: BC 6.500/mm³, lympho 55%. Ngày 8 bé đau đầu, nôn, cổ cứng; BC tăng 14.000/mm³, NEU 75%.",
      q: "Diễn giải phù hợp?",
      o: [
        "Lympho tăng nhẹ ở viêm tuyến; NEU tăng khi viêm màng não (tinh hoàn, tuỵ)",
        "Bạch cầu tăng chắc chắn do bội nhiễm vi khuẩn nên cần dùng kháng sinh ngay",
        "Công thức máu ngày 3 bất thường vì quai bị luôn làm tăng bạch cầu đa nhân",
        "Kết quả không có giá trị vì quai bị không làm thay đổi công thức máu"
      ], a: 0,
      g: "CTM: BC lympho tăng nhẹ; khi viêm tinh hoàn, viêm tuỵ, viêm màng não → tăng NEU. Ngày 8 đau đầu, nôn, cổ cứng gợi ý viêm màng não quai bị." },

    { c: "Bé 11 tuổi quai bị có viêm tuỵ nặng, sau 6 tháng phát hiện đường huyết đói 9 mmol/L, khát nhiều, tiểu nhiều.",
      q: "Nhận định phù hợp?",
      o: [
        "Di chứng đái tháo đường do viêm tuỵ quai bị",
        "Tác dụng phụ của vaccine MMR tiêm năm trước",
        "Quai bị mạn tính tái hoạt động ở tuỵ của bé",
        "Bệnh lý không liên quan, chắc chắn do ăn ngọt"
      ], a: 0,
      g: "Biến chứng – di chứng quai bị: phụ nữ mang thai sảy thai, đẻ non; nam viêm tinh hoàn 2 bên → teo, vô sinh; đái tháo đường do viêm tuỵ; điếc do tổn thương dây VIII. Không có nhiễm quai bị mạn tính." }
  ]
});
