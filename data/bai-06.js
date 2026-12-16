/* ============================================================
   BÀI 6 – BỆNH CÚM
   Nguồn chính: slide bộ môn (33 slide, phần điều trị theo hướng dẫn Bộ Y tế)
   Bổ sung: Giáo trình Truyền nhiễm ĐH KTYD Đà Nẵng 2020, tr. 33–39
   [GT] = ý lấy từ giáo trình · [!] = slide và giáo trình khác nhau / cần lưu ý
   ============================================================ */
addLesson({
  id: "bai-06",
  so: 6,
  ten: "Bệnh cúm",
  nguon: "Slide (33 slide) + Giáo trình tr. 33–39",
  mucTieu: [
    "Trình bày được nguyên nhân, đường lây và phương pháp phòng bệnh cúm.",
    "Trình bày được triệu chứng, chẩn đoán, biến chứng, các thể lâm sàng và điều trị bệnh cúm.",
    "Chẩn đoán và điều trị được bệnh nhân cúm, hướng dẫn cách phòng bệnh cúm cho bệnh nhân."
  ],

  phan: [
    {
      h: "1. Đại cương",
      blocks: [
        { t: "list", items: [
          "Bệnh truyền nhiễm **cấp tính**, lây theo **đường hô hấp**.",
          "Do **virus cúm A, B, C** gây nên.",
          "Xảy ra **hằng năm**, thường vào **mùa đông xuân**.",
          "Lây trực tiếp từ người bệnh sang người lành qua **giọt bắn nhỏ** khi nói chuyện, ho, hắt hơi.",
          "Tại Việt Nam, virus cúm thường gặp: ==cúm A/H3N2, A/H1N1 và cúm B==.",
          "Khởi phát **đột ngột**: sốt cao, nhức đầu, đau mỏi toàn thân + dấu hiệu hô hấp → **dễ dẫn đến viêm phổi**, tỷ lệ tử vong cao."
        ]},
        { t: "note", kind: "key", text: "Tiến triển thường **lành tính**, nhưng có thể biến chứng nặng ở: ==bệnh mạn tính tim mạch – hô hấp, suy giảm miễn dịch, người già > 65 tuổi, trẻ < 5 tuổi, phụ nữ có thai==." }
      ]
    },

    {
      h: "2. Lịch sử",
      blocks: [
        { t: "timeline", items: [
          { k: "1881–86", v: "Bệnh cúm đã được mô tả từ nhiều thế kỷ trước (A. Hirsch)." },
          { k: "1933", v: "**W. Smith, C. Andrews, P. Laidlaw** xác định được **virus cúm A**." },
          { k: "1940", v: "**T. Francis và T. Magill** phát hiện **virus cúm B**." },
          { k: "1949", v: "**R. Taylor** phát hiện **virus cúm C**." }
        ]},
        { t: "table", title: "Các đại dịch cúm (đều do cúm A)", head: ["Năm", "Tên", "Chủng", "Tử vong"], rows: [
          ["1918–1919", "Cúm Tây Ban Nha (đại dịch đầu tiên)", "**A/H1N1**", "**20 triệu** người"],
          ["1957–1958", "Cúm châu Á", "**A/H2N2**", "khoảng **1 triệu** người"],
          ["1968–1969", "Cúm Hồng Kông", "**A/H3N2**", "—"],
          ["1977", "Cúm Nga", "**A/H1N1**", "—"],
          ["2009", "Cúm từ Mexico lan sang Hoa Kỳ (slide ghi “PBA9”)", "**A/H1N1** (lai tạo người – chim – lợn)", "—"]
        ]},
        { t: "list", items: [
          "Virus cúm A có khả năng **thay đổi cấu trúc kháng nguyên**.",
          "**Lai ghép, tái tổ hợp** giữa virus cúm A ở người và ở động vật → **chủng virus cúm mới** → ==cúm A là thủ phạm chính gây các đại dịch==.",
          "Dịch cúm **A/H5N1** lây từ gia cầm sang người (Hồng Kông) có nguy cơ lan rộng thành đại dịch."
        ]}
      ]
    },

    {
      h: "3. Mầm bệnh – virus cúm",
      blocks: [
        { t: "tree", root: "Đặc điểm virus cúm", kids: [
          { h: "Phân loại – cấu trúc", d: [
            "Họ **Orthomyxoviridae**",
            "**ARN sợi đơn**, xoắn đối xứng",
            "Vỏ lipid; bề mặt có gai **Hemagglutinin (H)** và **Neuraminidase (N)**; bên trong nucleoprotein – ARN; protein M1, M2"
          ]},
          { h: "Sức đề kháng", d: [
            "**Dễ bị diệt ở nhiệt độ thông thường**",
            "**Chịu đựng tốt ở nhiệt độ thấp** (→ dịch mùa đông xuân)"
          ]},
          { h: "3 loại kháng nguyên", d: [
            "**S** (kháng nguyên lõi), **H**, **N**",
            "**H và N của cúm A có khả năng thay đổi** → tạo typ cúm A mới",
            "H: H1 → H15; N: N1 → N9 (theo slide)"
          ]},
          { h: "Ai bị nhiễm?", d: [
            "Tổ hợp **H1–H3** và **N1–N3** gây cúm cho **người**",
            "**H5 → H9** thường gây bệnh cho **loài chim**",
            "Có thể **lai tạo** giữa cúm người – cúm chim – cúm động vật (lợn) → chủng mới gây bệnh cho người"
          ]}
        ]},
        { t: "note", kind: "warn", text: "[!] Slide ví dụ “H1N1, H2N1, H3N1…”; các chủng gây dịch ở người đã ghi nhận là **H1N1, H2N2, H3N2**. Hình cấu trúc trên slide ghi “Hemagglutinin (Sialidase)” – thực ra **sialidase là tên khác của Neuraminidase**." },
        { t: "table", title: "So sánh 3 loại virus cúm (slide)", head: ["", "Cúm A", "Cúm B", "Cúm C"], rows: [
          ["Chu kỳ dịch", "**2–3 năm**", "**5–6 năm** (dài hơn)", "—"],
          ["Đặc điểm dịch", "**Lan rộng**, tỷ lệ tử vong cao, **đặc biệt ở người già**", "**Khu trú hơn, ít nghiêm trọng hơn**; đôi khi phối hợp với dịch cúm A", "Gây dịch một mình, phối hợp với cúm A, hoặc **ca lẻ tẻ**"],
          ["Đại dịch", "==Thủ phạm chính==", "Không", "Không"]
        ]},
        { t: "note", kind: "key", text: "A, B, C **khác nhau hoàn toàn về tính kháng nguyên** → ==không có miễn dịch chéo==." },
        { t: "flow", title: "CƠ CHẾ BIẾN ĐỔI KHÁNG NGUYÊN → HẬU QUẢ", steps: [
          { h: "Kháng nguyên H và N của cúm A thay đổi", d: [
            "Thay đổi nhỏ, liên tục (thêm để hiểu: “trôi” KN – antigenic drift) → dịch theo mùa",
            "Lai ghép, tái tổ hợp virus người × virus động vật (thêm để hiểu: “trượt” KN – antigenic shift) → H/N hoàn toàn mới"
          ]},
          { h: "Xuất hiện typ virus cúm A mới" },
          { h: "Miễn dịch cũ không còn bảo vệ", d: ["Khi có typ mới: **mọi lứa tuổi cảm thụ như nhau**"] },
          { h: "Hậu quả (slide)", d: [
            "Giải thích **các vụ đại dịch**",
            "**Người mắc đợt trước vẫn có thể mắc đợt sau**",
            "**Vaccine khó có hiệu quả** → phải tiêm **hằng năm**"
          ]}
        ]}
      ]
    },

    {
      h: "4. Dịch tễ học",
      blocks: [
        { t: "tree", root: "Nguồn bệnh", kids: [
          { h: "Trong thời gian có dịch", d: ["**Người** là nguồn bệnh"] },
          { h: "Ngoài vụ dịch", d: [
            "Nguồn dự trữ virus cúm A là **động vật**",
            "**Gia cầm (gà, vịt), chim di cư** là nguồn lây cúm **A/H5N1**"
          ]}
        ]},
        { t: "list", title: "Đường lây", items: [
          "**Đường hô hấp**, chủ yếu **trực tiếp** khi tiếp xúc người bệnh qua **hạt nước bọt, dịch mũi họng nhỏ li ti** chứa nhiều virus khi ho, hắt hơi.",
          "Lây **trực tiếp từ gia cầm sang người** khi tiếp xúc gia cầm hoặc sản phẩm gia cầm bị cúm (**H5N1, H7N9**)."
        ]},
        { t: "list", title: "Cơ thể cảm thụ", items: [
          "**Mọi người, mọi lứa tuổi** đều có thể mắc; **thanh thiếu niên** dễ mắc bệnh.",
          "**Người có tuổi, bệnh mạn tính đường hô hấp** → dễ bệnh nặng, tử vong cao.",
          "Sau mắc bệnh có **miễn dịch đặc hiệu**; thời gian miễn dịch phụ thuộc ==mức độ biến đổi kháng nguyên== và ==số lần bị nhiễm trước đây==.",
          "Khi xuất hiện **typ mới**: mọi lứa tuổi **cảm thụ như nhau**."
        ]},
        { t: "list", title: "Đối tượng nguy cơ dễ mắc cúm biến chứng (slide)", items: [
          "**Trẻ em**: dưới 5 tuổi, suy dinh dưỡng, béo phì, hen phế quản, suy giảm miễn dịch bẩm sinh hay mắc phải.",
          "**Người già trên 65 tuổi**.",
          "**Phụ nữ có thai**.",
          "**Người lớn mắc bệnh mạn tính**.",
          "**Suy giảm miễn dịch** (đang điều trị thuốc chống ung thư, HIV/AIDS)."
        ]}
      ]
    },

    {
      h: "5. Lâm sàng",
      blocks: [
        { t: "list", title: "Phân chia thể lâm sàng [GT]", items: [ "Thể nhẹ · Thể vừa · Thể nặng và có biến chứng · Thể không điển hình." ]},
        { t: "flow", title: "CÚM THỂ THÔNG THƯỜNG – CÁC THỜI KỲ", steps: [
          { h: "NUNG BỆNH: 2–4 ngày (ngắn nhất 24 giờ)", d: ["Thường **không có triệu chứng**"] },
          { h: "KHỞI PHÁT: thường đột ngột", d: [
            "**Sốt cao 39–40 °C**, rét run",
            "Nhức đầu, choáng váng",
            "Buồn nôn, nôn",
            "Đau nhức cơ khớp toàn thân, mệt mỏi không muốn làm việc"
          ]},
          { h: "TOÀN PHÁT: 3 nhóm triệu chứng", d: [
            "① Hội chứng nhiễm trùng – nhiễm độc",
            "② Hội chứng viêm long hô hấp",
            "③ Đau đầu, đau mỏi toàn thân"
          ]}
        ]},
        { t: "list", title: "① Hội chứng nhiễm trùng nhiễm độc", items: [
          "**Sốt cao liên tục 39–40 °C**, thời gian sốt ==4–7 ngày==; hết sốt thì **nhiệt độ giảm nhanh**.",
          "Một số BN sốt kiểu ==“V cúm”==: đang sốt cao → nhiệt độ tụt xuống → ngay sau đó lại tăng lên → rồi mới hạ xuống lần thứ 2.",
          "Mệt mỏi nhiều, ăn ngủ kém, môi khô lưỡi bẩn, mạch nhanh, HA dao động, nước tiểu vàng.",
          "**Công thức máu**: ==BC không tăng, tỷ lệ lympho tăng, tốc độ lắng máu không tăng==."
        ]},
        { t: "flow", title: "② Hội chứng viêm long hô hấp – đi từ trên xuống", steps: [
          { h: "Viêm long đường hô hấp trên", d: ["Sổ mũi, hắt hơi, rát họng, ho khan", "Mắt xung huyết, chảy nước mắt, sợ ánh sáng"] },
          { h: "Viêm thanh hầu – khí quản", d: ["Khàn tiếng, ho khan"] },
          { h: "Viêm phế quản – phổi", d: ["Đau tức ngực, khó thở, ho khạc **đờm trắng dính**", "Khám: ran ngáy, ran rít, hoặc một số ran ẩm nhỏ hạt"] }
        ], note: "X quang phổi: ==thường KHÔNG phản ánh được dấu hiệu lâm sàng ở phổi==." },
        { t: "list", title: "③ Triệu chứng khác", items: [
          "**Đau đầu liên tục**, nhiều ở **thái dương, trán**; đôi khi dội lên từng cơn kèm hoa mắt, chóng mặt, ù tai.",
          "**Đau mỏi toàn thân**: đau cơ bắp, khớp, dọc sống lưng, ngang thắt lưng; **xoa bóp thì đỡ đau**."
        ]},
        { t: "list", title: "Cúm thể nặng – cúm ác tính (thể tối độc), cúm A/H5N1", items: [
          "Có triệu chứng cúm thông thường, tiếp đến **hội chứng ác tính xảy ra rất nhanh**:",
          { x: "", sub: [
            "Kích thích, vật vã, mê sảng, có thể co giật",
            "Da xám xịt, mắt thâm quầng, **môi tím tái**",
            "Mạch nhanh, **HA tụt**",
            "Xuất huyết dưới da",
            "Khó thở, ==ho có đờm lẫn bọt màu hồng==",
            "Bụng chướng, gan to, đi ngoài phân lỏng",
            "Đái ít, suy chức năng thận"
          ]},
          "==Khám phổi thường không nghe gì rõ rệt== dù triệu chứng hô hấp rầm rộ, nặng nề.",
          "X quang: tổn thương **lan toả** một thuỳ, một bên hoặc hai phổi, **tiến triển nhanh**.",
          "Không điều trị kịp thời → **tử vong sau 1–3 ngày** do suy hô hấp, truỵ tim mạch. Mổ tử thi: **viêm phổi khối, tổn thương đa phủ tạng**."
        ]},
        { t: "list", title: "Cúm thể nhẹ", items: [
          "Không sốt hoặc sốt nhẹ, **viêm long đường hô hấp nổi bật**.",
          "Nhiều trường hợp phải chẩn đoán bằng **phản ứng Hirst**."
        ]},
        { t: "table", title: "Cúm có bệnh cảnh riêng biệt", head: ["Thể", "Biểu hiện", "Bẫy"], rows: [
          ["**Thể tiêu hoá**", "Đau bụng, buồn nôn, nôn, đi ngoài phân lỏng nhiều lần; đôi khi **đau hố chậu phải**", "Dễ nhầm **viêm ruột thừa cấp**"],
          ["**Có phản ứng màng não**", "Sốt cao, ho, đau họng, nhức đầu nhiều; **dấu màng não (+)**", "==Dịch não tuỷ bình thường=="],
          ["**Có viêm dây thần kinh**", "Viêm dây thần kinh sọ (**VII, III**…) + triệu chứng tương ứng", "—"]
        ]}
      ]
    },

    {
      h: "6. Biến chứng",
      blocks: [
        { t: "tree", root: "Biến chứng của cúm", kids: [
          { h: "Bội nhiễm – vi khuẩn hay gặp", d: ["**Streptococcus**, **Pneumococcus** (phế cầu), **trực khuẩn Pfeiffer** (H. influenzae)…"] },
          { h: "Tai mũi họng", d: [
            "Viêm họng, viêm niêm mạc miệng, áp xe họng, hầu, viêm tuyến mang tai, viêm xoang",
            "Hay gặp: **viêm tai giữa**, **viêm thanh quản có giả mạc ở trẻ em**"
          ]},
          { h: "Phổi", d: ["Hay gặp **phế quản phế viêm**: **sốt tăng lên**, ho, đau tức ngực, khó thở; ran ngáy, ran rít, ran ẩm"] },
          { h: "Màng phổi", d: [
            "Tràn dịch màng phổi",
            "Tràn mủ màng phổi: khi có VK kèm theo – **sốt tăng đột ngột 39–40 °C**, đau tức ngực, khó thở tăng [GT]"
          ]},
          { h: "Khác", d: [
            "**Viêm màng não mủ**: thường ==thứ phát sau viêm tai xương chũm==",
            "Viêm cơ tim, viêm nội tâm mạc, viêm màng ngoài tim"
          ]}
        ]},
        { t: "note", kind: "tip", text: "Phân biệt: **sốt “V cúm”** vẫn nằm trong 4–7 ngày sốt, không có dấu hiệu mới. **Bội nhiễm**: sốt tăng lên/sốt lại kèm **đờm, đau ngực, khó thở, ran ẩm** mới xuất hiện." }
      ]
    },

    {
      h: "7. Chẩn đoán",
      blocks: [
        { t: "table", title: "Chẩn đoán xác định", head: ["Tiêu chuẩn", "Nội dung"], rows: [
          ["**Lâm sàng** (là chủ yếu [GT])", "Khởi phát **đột ngột**, **sốt cao 4–7 ngày**, viêm long đường hô hấp, hay có biến chứng ở phổi"],
          ["**Xét nghiệm thường quy**", "BC máu ngoại vi **bình thường hoặc giảm**, **lympho tăng**"],
          ["**Xét nghiệm xác định**", "Dương tính với virus cúm bằng ==RT-PCR / real-time RT-PCR== hoặc **nuôi cấy virus**; bệnh phẩm: **dịch ngoáy họng, dịch tỵ hầu, dịch phế quản**"],
          ["**Dịch tễ**", "Sống/đến từ vùng có cúm lưu hành, hoặc tiếp xúc trực tiếp người bệnh cúm (GT: hoặc gia cầm, gia súc mắc cúm; mùa đông xuân, nhiều người mắc cùng lúc)"]
        ]},
        { t: "table", title: "Các xét nghiệm đặc hiệu theo giáo trình [GT]", head: ["Xét nghiệm", "Đặc điểm"], rows: [
          ["**Phản ứng Hirst**", "Huyết thanh, nguyên lý **ức chế ngưng kết hồng cầu (HI)**. Lấy máu **2 lần cách 7–10 ngày** (lần đầu càng sớm càng tốt). (+) khi hiệu giá **≥ 1/1280** hoặc lần 2 **tăng ≥ 4 lần**"],
          ["Phản ứng kết hợp bổ thể", "—"],
          ["**Miễn dịch huỳnh quang**", "Cho phép **chẩn đoán sớm**; (+) **60–70% sau 3–4 giờ**"],
          ["**Phân lập virus**", "==Giá trị chẩn đoán quyết định==; lấy dịch mũi họng, máu; cấy trên **tổ chức phôi gà**"],
          ["ELISA, Mac-ELISA, PCR, RT-PCR, KHV điện tử", "Xác định chủng virus, đặc biệt khi có **typ mới**"]
        ]},
        { t: "list", title: "Chẩn đoán phân biệt (slide)", items: [
          "Nhiễm **virus khác**: Parainfluenza, Adenovirus, virus hợp bào hô hấp (RSV), Coronavirus, Enterovirus.",
          "Nhiễm **vi khuẩn nội bào**: Mycoplasma, Chlamydia, Coxiella.",
          "Bệnh cảnh đều giống cúm (**hội chứng cúm**) → ==chỉ xét nghiệm sinh học mới có giá trị chẩn đoán tác nhân==.",
          "[GT] Viêm mũi họng do vi khuẩn; **sốt xuất huyết Dengue những ngày đầu**; viêm phế quản, viêm phổi cấp do vi khuẩn."
        ]},
        { t: "flow", title: "Chẩn đoán mức độ bệnh", steps: [
          { h: "CÚM CHƯA BIẾN CHỨNG (cúm nhẹ)", d: ["Hội chứng cúm đơn thuần"] },
          { h: "CÚM CÓ BIẾN CHỨNG (cúm nặng) = hội chứng cúm/ca xác định + ≥ 1 dấu hiệu:", d: [
            "**Tổn thương phổi + suy hô hấp**: thở nhanh, khó thở, **SpO₂ giảm, PaO₂ giảm**",
            "**Biến chứng thứ phát**: viêm xoang, viêm phổi bội nhiễm VK, sốc nhiễm khuẩn, suy đa phủ tạng",
            "**Bệnh mạn tính kèm theo nặng lên**: phổi, gan, suy thận, ĐTĐ, tim mạch, bệnh máu"
          ]}
        ]}
      ]
    },

    {
      h: "8. Điều trị",
      blocks: [
        { t: "list", title: "Nguyên tắc chung (slide)", items: [
          "NB **nghi ngờ hoặc xác định** nhiễm cúm phải được **cách ly y tế** và **thông báo kịp thời** cho cơ quan y tế dự phòng.",
          "Nhanh chóng **đánh giá và phân loại mức độ bệnh**; ca nặng/biến chứng nặng → **hồi sức tích cực + điều trị căn nguyên**.",
          "==Thuốc kháng virus dùng càng sớm càng tốt== khi có chỉ định.",
          "**Ưu tiên điều trị tại chỗ**, hạn chế chuyển tuyến nếu điều kiện cho phép."
        ]},
        { t: "flow", title: "Xử trí theo mức độ bệnh", steps: [
          { h: "Cúm CHƯA biến chứng, triệu chứng nhẹ", d: ["Có thể **không cần xét nghiệm**, điều trị cúm **tại cơ sở y tế/tại nhà**", "Nặng lên hoặc lo lắng → đến cơ sở y tế"] },
          { h: "Cúm + YẾU TỐ NGUY CƠ", d: ["**Nên nhập viện** theo dõi, **xem xét điều trị sớm** thuốc kháng virus"] },
          { h: "Cúm CÓ BIẾN CHỨNG", d: ["**Cần nhập viện**, dùng thuốc kháng virus **càng sớm càng tốt**"] }
        ]},
        { t: "list", title: "Thuốc kháng virus (slide)", items: [
          "**Chỉ định**: nhiễm cúm **A hoặc B** (nghi ngờ hoặc xác định) **có biến chứng** hoặc **có yếu tố nguy cơ**.",
          "Thuốc: **Oseltamivir** hoặc/và **Zanamivir**; thời gian ==5 ngày==.",
          { x: "**Oseltamivir**: người lớn và trẻ > 13 tuổi: ==75 mg × 2 lần/ngày==." },
          { x: "**Zanamivir** – dạng **hít định liều**:", sub: [
            "Dùng khi **không có oseltamivir**, **chậm đáp ứng** hoặc **kháng** oseltamivir",
            "Người lớn và trẻ **> 7 tuổi**: **10 mg (2 lần hít 5 mg) × 2 lần/ngày**"
          ]}
        ]},
        { t: "table", title: "Oseltamivir cho trẻ 1–13 tuổi theo cân nặng [GT]", head: ["Cân nặng", "Liều"], rows: [
          ["≤ 15 kg", "30 mg × 2 lần/ngày"],
          ["16–23 kg", "45 mg × 2 lần/ngày"],
          ["24–40 kg", "60 mg × 2 lần/ngày"],
          ["> 40 kg / > 13 tuổi", "75 mg × 2 lần/ngày"]
        ]},
        { t: "note", kind: "warn", text: "[!] Giáo trình: kháng virus **chỉ định cho trường hợp nặng**, dùng **7 ngày**; slide (hướng dẫn mới): **5 ngày**, chỉ định cho ca có biến chứng **hoặc có yếu tố nguy cơ**. Cần theo dõi chức năng gan, thận để chỉnh liều [GT]." },
        { t: "list", title: "Điều trị căn nguyên khác theo giáo trình (cũ) [GT]", items: [
          "**Amantadine**: 1–9 tuổi 50 mg × 2 lần/ngày; > 9 tuổi 100 mg × 2 lần/ngày × 7 ngày.",
          "**Ribavirin** viên 400 mg: 1–9 tuổi 1 viên × 3 lần/ngày; > 9 tuổi 2–3 viên × 3 lần/ngày × 7 ngày.",
          "**Gammaglobulin** chống cúm (từ huyết thanh người cho máu): người lớn 1–6 ml tiêm bắp 1 lần; trẻ em 1–3 ml tiêm bắp 1–2 lần.",
          "Huyết thanh khô chống cúm (Nga) dạng bột phun mũi 1–2 lần.",
          "**Interferon**: bảo vệ những tế bào chưa bị virus phá huỷ."
        ]},
        { t: "list", title: "Điều trị cúm biến chứng (slide)", items: [
          "**Hỗ trợ hô hấp** khi suy hô hấp: thở oxy, thở CPAP hoặc thông khí nhân tạo tuỳ trường hợp.",
          "Phát hiện và điều trị sớm **bội nhiễm vi khuẩn** bằng kháng sinh thích hợp.",
          "Phát hiện và điều trị **suy đa phủ tạng**."
        ]},
        { t: "flow", title: "Điều trị suy hô hấp cấp – bậc thang [GT]", steps: [
          { h: "Thở oxy 1–5 lít/phút", d: ["Mục tiêu **SpO₂ > 90%**"] },
          { h: "Không cải thiện → CPAP", d: ["Bắt đầu **5 cmH₂O**, chỉnh mỗi lần **1 cmH₂O** để giữ SpO₂ > 90%", "Tối đa **10 cmH₂O**"] },
          { h: "Không cải thiện → Thông khí nhân tạo" }
        ]},
        { t: "list", title: "Điều trị hỗ trợ (slide)", items: [
          "**Hạ sốt**: chỉ dùng ==paracetamol khi sốt > 38,5 °C==; ==không dùng salicylat (aspirin)== để hạ sốt (thêm để hiểu: nguy cơ hội chứng Reye ở trẻ em).",
          "Đảm bảo **cân bằng nước – điện giải**.",
          "Đảm bảo **dinh dưỡng** hợp lý."
        ]},
        { t: "list", title: "Giáo trình bổ sung [GT]", items: [
          { x: "**Cúm thông thường**:", sub: [
            "Cách ly, nghỉ tại giường **đến khi hết sốt** để phòng biến chứng",
            "Ăn lỏng đủ dinh dưỡng, uống đủ nước, tăng sinh tố",
            "An thần (seduxen, rotunda), giảm ho long đờm (siro codein, terpin codein)",
            "==Kháng sinh chỉ dùng khi bội nhiễm vi khuẩn=="
          ]},
          { x: "**Cúm nặng (ác tính), H5N1**:", sub: [
            "Nghi ngờ phải cách ly; kháng virus **ngay từ những ngày đầu**",
            "==Hồi sức chống suy hô hấp là cơ bản==",
            "Điều trị bội nhiễm, suy đa phủ tạng; KS liều cao phối hợp (cephalosporin, quinolon)",
            "Truyền dịch trung bình **1200–1500 ml/ngày** (người lớn), **tránh phù phổi**; trợ tim mạch, chống sốc",
            "Corticoid: methylprednisolon 0,5–1 mg/kg/ngày TM chậm; hydrocortison 100 mg × 2; depersolon 30 mg × 2; prednisolon 0,5–1 mg/kg/ngày uống – đều × 7 ngày",
            "Dinh dưỡng qua sonde dạ dày hoặc tĩnh mạch; chống loét (đệm nước, xoa bóp, đổi tư thế); chăm sóc hô hấp (vỗ rung, hút đờm)"
          ]}
        ]},
        { t: "list", title: "Tiêu chuẩn ra viện (slide)", items: [
          "==Hết sốt và hết triệu chứng hô hấp > 48 giờ (trừ ho)==.",
          "Tình trạng lâm sàng ổn định.",
          "Sau ra viện: **cách ly y tế tại nhà** đến **hết 7 ngày** tính từ khi khởi phát triệu chứng."
        ]}
      ]
    },

    {
      h: "9. Phòng bệnh",
      blocks: [
        { t: "list", title: "Tiêm phòng vaccine (slide)", items: [
          "==Nên tiêm phòng vaccine cúm hằng năm== (vì kháng nguyên thay đổi).",
          { x: "Nhóm nguy cơ nên tiêm:", sub: [
            "**Nhân viên y tế**",
            "**Trẻ 6 tháng – 8 tuổi**",
            "**Người có bệnh mạn tính** (bệnh phổi mạn, tim bẩm sinh, suy tim, ĐTĐ, suy giảm miễn dịch…)",
            "**Người > 65 tuổi**"
          ]}
        ]},
        { t: "list", title: "Dự phòng bằng thuốc (slide)", items: [
          "**Oseltamivir** cho người **thuộc nhóm nguy cơ cao** mắc cúm biến chứng **có tiếp xúc** với người bệnh **đã xác định cúm**.",
          "Thời gian: ==10 ngày==.",
          "Liều: người lớn và trẻ > 13 tuổi: ==75 mg × 1 lần/ngày== (điều trị là × 2 lần/ngày)."
        ]},
        { t: "list", title: "Giáo trình bổ sung [GT]", items: [
          "Phát hiện sớm, cách ly bệnh nhân, hạn chế lây lan.",
          "Hai loại vaccine: **sống giảm độc lực** và **vaccine chết**; tiêm nội bì 0,1 ml × 2 lần cách nhau 14 ngày.",
          "Tiêm vaccine cho gia cầm, súc vật có nguy cơ; **tiêu huỷ** gia súc, gia cầm bị bệnh; **không giết mổ, ăn thịt** gia cầm, gia súc mắc bệnh."
        ]}
      ]
    }
  ],

  tam2: [
    { h: "Virus và cơ chế biến đổi kháng nguyên", d: [
      "Orthomyxoviridae, **ARN sợi đơn**; 3 KN: **S, H, N**",
      "**H và N của cúm A thay đổi** (lai ghép người × động vật) → typ mới → **đại dịch**, mắc lại, vaccine khó hiệu quả → **tiêm hằng năm**",
      "A – B – C **không miễn dịch chéo**; người: H1–H3, N1–N3; chim: H5–H9"
    ]},
    { h: "A – B – C", d: [
      "A: chu kỳ **2–3 năm**, lan rộng, tử vong cao (người già), **gây đại dịch**",
      "B: chu kỳ **5–6 năm**, khu trú, nhẹ hơn",
      "C: dịch một mình/phối hợp A, ca lẻ tẻ",
      "VN hay gặp: **A/H3N2, A/H1N1, B**"
    ]},
    { h: "Đại dịch – mốc cần nhớ", d: [
      "1918 Tây Ban Nha **H1N1** (20 triệu chết) · 1957 châu Á **H2N2** · 1968 Hồng Kông **H3N2** · 1977 Nga **H1N1** · 2009 **H1N1** từ Mexico",
      "Phát hiện: A 1933 · B 1940 · C 1949"
    ]},
    { h: "Lâm sàng thể thông thường", d: [
      "Ủ bệnh **2–4 ngày** (ngắn nhất 24 giờ); khởi phát **đột ngột** sốt 39–40 °C, rét run, đau cơ",
      "Sốt **4–7 ngày**, có thể sốt kiểu **“V cúm”**",
      "CTM: **BC không tăng, lympho tăng, VS không tăng**",
      "**X quang không phản ánh** lâm sàng phổi"
    ]},
    { h: "Thể đặc biệt", d: [
      "**Ác tính/H5N1**: tím tái, **ho bọt hồng**, **phổi nghe không rõ** dù rất nặng, XQ lan toả, chết **1–3 ngày**",
      "**Tiêu hoá**: đau hố chậu phải → nhầm viêm ruột thừa",
      "**Phản ứng màng não**: dấu màng não (+), **DNT bình thường**",
      "Thể nhẹ: chẩn đoán bằng **phản ứng Hirst**"
    ]},
    { h: "Biến chứng", d: [
      "Bội nhiễm: **liên cầu, phế cầu, Pfeiffer**",
      "Trẻ em: **viêm tai giữa, viêm thanh quản giả mạc**",
      "**Phế quản phế viêm** (sốt tăng lên); tràn mủ màng phổi",
      "**Viêm màng não mủ thứ phát sau viêm tai xương chũm**; viêm cơ tim"
    ]},
    { h: "Chẩn đoán", d: [
      "Xác định: **RT-PCR** / nuôi cấy (dịch ngoáy họng, tỵ hầu, phế quản)",
      "Hirst: 2 mẫu cách 7–10 ngày, **tăng ≥ 4 lần** hoặc ≥ 1/1280",
      "Phân lập virus: **giá trị quyết định**",
      "Cúm nặng = suy hô hấp / biến chứng thứ phát / bệnh mạn nặng lên"
    ]},
    { h: "Điều trị – con số", d: [
      "Kháng virus: cúm A/B **có biến chứng hoặc có YTNC**, **càng sớm càng tốt**, **5 ngày**",
      "**Oseltamivir 75 mg × 2/ngày** · Zanamivir hít **10 mg × 2/ngày** (> 7 tuổi, khi không có/kháng oseltamivir)",
      "Hạ sốt **paracetamol khi > 38,5 °C**, **không aspirin**",
      "Ra viện: hết sốt + TC hô hấp **> 48 giờ** (trừ ho) → cách ly tại nhà đến **hết ngày 7**"
    ]},
    { h: "Phòng bệnh", d: [
      "Vaccine **hằng năm**: NVYT, trẻ **6 tháng – 8 tuổi**, bệnh mạn, **> 65 tuổi**",
      "Dự phòng: **oseltamivir 75 mg × 1/ngày × 10 ngày** cho người nguy cơ cao có tiếp xúc ca xác định",
      "YTNC biến chứng: < 5 tuổi, > 65 tuổi, **PNCT**, bệnh mạn, suy giảm miễn dịch, béo phì, SDD, hen"
    ]}
  ],

  the: [
    { q: "Định nghĩa bệnh cúm?", a: "Bệnh truyền nhiễm cấp tính lây theo đường hô hấp do virus cúm A, B, C; khởi phát đột ngột sốt cao, nhức đầu, đau mỏi toàn thân, dấu hiệu hô hấp, dễ viêm phổi." },
    { q: "Virus cúm thường gặp ở Việt Nam?", a: "Cúm A/H3N2, A/H1N1 và cúm B." },
    { q: "Virus cúm thuộc họ nào, vật liệu di truyền?", a: "Họ Orthomyxoviridae; ARN sợi đơn, xoắn đối xứng." },
    { q: "Sức đề kháng của virus cúm?", a: "Dễ bị diệt ở nhiệt độ thông thường, chịu đựng tốt ở nhiệt độ thấp." },
    { q: "3 loại kháng nguyên của virus cúm? Loại nào thay đổi?", a: "S, H (Hemagglutinin), N (Neuraminidase). H và N của cúm A có khả năng thay đổi → typ mới." },
    { q: "Hậu quả của việc H và N cúm A thay đổi?", a: "Gây đại dịch; người mắc đợt trước vẫn mắc đợt sau; vaccine khó hiệu quả (phải tiêm hằng năm)." },
    { q: "Tổ hợp H, N nào gây cúm người? Cho chim?", a: "Người: H1–H3 và N1–N3. Chim: thường H5–H9." },
    { q: "Cúm A, B, C có miễn dịch chéo không?", a: "Không – khác nhau hoàn toàn về tính kháng nguyên." },
    { q: "Chu kỳ dịch cúm A và cúm B?", a: "Cúm A: 2–3 năm, lan rộng, tử vong cao (người già). Cúm B: 5–6 năm, khu trú, ít nghiêm trọng." },
    { q: "Đại dịch 1918 (Tây Ban Nha)?", a: "Cúm A/H1N1, khoảng 20 triệu người tử vong." },
    { q: "Đại dịch châu Á 1957 và Hồng Kông 1968?", a: "Châu Á 1957–58: A/H2N2 (~1 triệu tử vong). Hồng Kông 1968–69: A/H3N2." },
    { q: "Năm phát hiện virus cúm A, B, C?", a: "A: 1933 (Smith, Andrews, Laidlaw); B: 1940 (Francis, Magill); C: 1949 (Taylor)." },
    { q: "Nguồn bệnh cúm trong và ngoài vụ dịch?", a: "Trong dịch: người. Ngoài dịch: động vật là nguồn dự trữ cúm A; gia cầm, chim di cư là nguồn lây H5N1." },
    { q: "Đường lây của cúm?", a: "Hô hấp, chủ yếu trực tiếp qua giọt nước bọt, dịch mũi họng khi ho, hắt hơi; lây trực tiếp từ gia cầm sang người (H5N1, H7N9)." },
    { q: "Thời gian miễn dịch sau mắc cúm phụ thuộc gì?", a: "Mức độ biến đổi kháng nguyên và số lần bị nhiễm trước đây." },
    { q: "Đối tượng nguy cơ dễ mắc cúm biến chứng?", a: "Trẻ < 5 tuổi (SDD, béo phì, hen, SGMD), người > 65 tuổi, phụ nữ có thai, người lớn bệnh mạn tính, suy giảm miễn dịch (thuốc chống ung thư, HIV)." },
    { q: "Thời kỳ nung bệnh cúm?", a: "2–4 ngày (ngắn nhất 24 giờ), thường không triệu chứng." },
    { q: "Khởi phát cúm thể thông thường?", a: "Đột ngột: sốt 39–40 °C, rét run, nhức đầu, choáng váng, buồn nôn, nôn, đau nhức cơ khớp, mệt mỏi." },
    { q: "Thời gian sốt của cúm? Sốt “V cúm” là gì?", a: "4–7 ngày. V cúm: đang sốt cao, nhiệt độ tụt xuống rồi lại tăng lên, sau đó mới hạ lần thứ 2." },
    { q: "Công thức máu trong cúm?", a: "BC không tăng (bình thường hoặc giảm), tỷ lệ lympho tăng, tốc độ lắng máu không tăng." },
    { q: "Hội chứng viêm long hô hấp gồm những tầng nào?", a: "Viêm long hô hấp trên (sổ mũi, hắt hơi, rát họng, ho khan, mắt xung huyết, sợ ánh sáng) → viêm thanh hầu – khí quản (khàn tiếng) → viêm phế quản – phổi (đờm trắng dính, ran)." },
    { q: "X quang phổi trong cúm thông thường?", a: "Thường không phản ánh được dấu hiệu lâm sàng ở phổi." },
    { q: "Đặc điểm đau trong cúm?", a: "Đau đầu liên tục vùng thái dương, trán; đau mỏi cơ, khớp, dọc sống lưng, thắt lưng; xoa bóp thì đỡ." },
    { q: "Dấu hiệu cúm ác tính (thể tối độc)?", a: "Vật vã, mê sảng, co giật; da xám, môi tím; mạch nhanh, HA tụt; xuất huyết dưới da; ho đờm bọt hồng; bụng chướng, gan to, phân lỏng; đái ít." },
    { q: "Nghịch lý khám phổi trong cúm ác tính?", a: "Khám phổi thường không nghe gì rõ rệt dù triệu chứng hô hấp rầm rộ; X quang tổn thương lan toả tiến triển nhanh." },
    { q: "Tiên lượng cúm ác tính không điều trị?", a: "Tử vong sau 1–3 ngày do suy hô hấp, truỵ tim mạch; tử thi: viêm phổi khối, tổn thương đa phủ tạng." },
    { q: "Cúm thể tiêu hoá dễ nhầm với gì?", a: "Viêm ruột thừa cấp (đau hố chậu phải)." },
    { q: "Cúm có phản ứng màng não?", a: "Sốt cao, nhức đầu nhiều, dấu màng não (+) nhưng dịch não tuỷ bình thường." },
    { q: "Vi khuẩn hay gây bội nhiễm trong cúm?", a: "Streptococcus, Pneumococcus, trực khuẩn Pfeiffer." },
    { q: "Biến chứng TMH hay gặp ở trẻ em?", a: "Viêm tai giữa, viêm thanh quản có giả mạc." },
    { q: "Viêm màng não mủ trong cúm thường thứ phát sau gì?", a: "Viêm tai xương chũm." },
    { q: "Xét nghiệm xác định cúm (slide)?", a: "RT-PCR hoặc real-time RT-PCR, hoặc nuôi cấy virus từ dịch ngoáy họng, tỵ hầu, phế quản." },
    { q: "Phản ứng Hirst?", a: "Ức chế ngưng kết hồng cầu; 2 mẫu máu cách 7–10 ngày; (+) khi hiệu giá ≥ 1/1280 hoặc lần 2 tăng ≥ 4 lần." },
    { q: "Xét nghiệm có giá trị chẩn đoán quyết định theo GT?", a: "Phân lập virus (dịch mũi họng, máu; cấy trên phôi gà)." },
    { q: "Chẩn đoán phân biệt cúm?", a: "Virus khác (Parainfluenza, Adeno, RSV, Corona, Entero), VK nội bào (Mycoplasma, Chlamydia, Coxiella); GT: SXH Dengue ngày đầu, viêm mũi họng/viêm phổi do VK." },
    { q: "Tiêu chuẩn cúm có biến chứng (cúm nặng)?", a: "Hội chứng cúm + ≥ 1: tổn thương phổi có suy hô hấp (SpO₂, PaO₂ giảm); biến chứng thứ phát (viêm xoang, viêm phổi bội nhiễm, sốc NK, suy đa tạng); bệnh mạn nặng lên." },
    { q: "Xử trí cúm theo mức độ?", a: "Chưa biến chứng nhẹ: có thể không xét nghiệm, điều trị tại nhà. Có YTNC: nên nhập viện, xem xét kháng virus sớm. Có biến chứng: cần nhập viện, kháng virus càng sớm càng tốt." },
    { q: "Chỉ định thuốc kháng virus cúm?", a: "Cúm A hoặc B (nghi ngờ hoặc xác định) có biến chứng hoặc có yếu tố nguy cơ." },
    { q: "Liều oseltamivir điều trị người lớn?", a: "75 mg × 2 lần/ngày × 5 ngày (GT: 7 ngày)." },
    { q: "Zanamivir: khi nào dùng và liều?", a: "Khi không có, chậm đáp ứng hoặc kháng oseltamivir; hít 10 mg (2 lần hít 5 mg) × 2 lần/ngày cho người > 7 tuổi." },
    { q: "Hạ sốt trong cúm?", a: "Paracetamol khi sốt > 38,5 °C; không dùng salicylat (aspirin)." },
    { q: "Bậc thang điều trị suy hô hấp (GT)?", a: "Oxy 1–5 l/ph (SpO₂ > 90%) → CPAP 5 cmH₂O, chỉnh 1 cmH₂O/lần, tối đa 10 → thông khí nhân tạo." },
    { q: "Tiêu chuẩn ra viện?", a: "Hết sốt và triệu chứng hô hấp > 48 giờ (trừ ho), lâm sàng ổn định; cách ly tại nhà đến hết 7 ngày từ khởi phát." },
    { q: "Nhóm nên tiêm vaccine cúm?", a: "Nhân viên y tế, trẻ 6 tháng – 8 tuổi, người bệnh mạn tính, người > 65 tuổi – tiêm hằng năm." },
    { q: "Dự phòng cúm bằng thuốc?", a: "Oseltamivir 75 mg × 1 lần/ngày × 10 ngày cho người nguy cơ cao tiếp xúc ca cúm xác định." }
  ],

  tn: [
    { c: "Năm 2009, một chủng cúm A/H1N1 mới xuất hiện ở Mexico rồi lan sang Hoa Kỳ và toàn cầu; người ở mọi lứa tuổi đều mắc với tỷ lệ tương đương nhau.",
      q: "Cơ chế nào giải thích đúng nhất sự xuất hiện và lan rộng của chủng này?",
      o: [
        "Lai tạo giữa virus cúm người, chim và lợn tạo H/N mới, nên không ai có sẵn miễn dịch",
        "Cúm B đột biến thành cúm A nhờ trao đổi kháng nguyên S, nên miễn dịch cũ mất tác dụng",
        "Virus cúm C tái tổ hợp với cúm A tạo chủng lai, nên vaccine cúm C không còn bảo vệ được",
        "Kháng nguyên S của cúm A biến đổi mạnh mỗi năm, nên người trẻ tuổi không có miễn dịch"
      ], a: 0,
      g: "Slide: có thể lai tạo giữa cúm người, cúm chim và cúm động vật (lợn) tạo chủng mới (ví dụ H1N1 năm 2009 ở Mexico). Khi xuất hiện typ mới, mọi lứa tuổi cảm thụ như nhau. Kháng nguyên thay đổi là H và N, không phải S." },

    { c: "Một điều dưỡng 28 tuổi bị cúm A cách đây 1 năm, đã khỏi hoàn toàn. Năm nay cô lại mắc cúm A với triệu chứng tương tự.",
      q: "Giải thích nào phù hợp nhất?",
      o: [
        "Kháng nguyên H và N của cúm A thay đổi tạo typ mới, miễn dịch đặc hiệu cũ không bảo vệ đủ",
        "Sau khi mắc cúm, cơ thể hoàn toàn không tạo miễn dịch đặc hiệu nên luôn có thể mắc lại",
        "Virus cúm A tồn tại tiềm ẩn trong phổi sau lần đầu, nay tái hoạt động khi sức đề kháng giảm",
        "Kháng nguyên S của cúm A thay đổi theo mùa nên kháng thể lần trước không nhận diện được nữa"
      ], a: 0,
      g: "Sau mắc cúm có miễn dịch đặc hiệu, nhưng thời gian phụ thuộc mức độ biến đổi kháng nguyên và số lần nhiễm. H và N của cúm A thay đổi → người mắc đợt trước vẫn có thể mắc đợt sau, vaccine phải tiêm hằng năm." },

    { c: "Bé trai 7 tuổi vừa khỏi cúm A (xét nghiệm xác định) cách đây 1 tháng. Nay bé lại sốt cao, ho, đau cơ; xét nghiệm RT-PCR dương tính cúm B.",
      q: "Vì sao bé có thể mắc cúm lần nữa trong thời gian ngắn như vậy?",
      o: [
        "Cúm A, B, C khác nhau hoàn toàn về kháng nguyên nên không có miễn dịch chéo với nhau",
        "Cúm B thực chất là cúm A tái phát do bé chưa được điều trị thuốc kháng virus đủ liều",
        "Miễn dịch sau cúm A chỉ kéo dài vài ngày nên bé dễ mắc lại bất kỳ loại virus cúm nào",
        "Cúm B có chu kỳ 2–3 năm, luôn xuất hiện ngay sau dịch cúm A ở cùng một bệnh nhân"
      ], a: 0,
      g: "Slide: virus cúm chia 3 loại A, B, C khác nhau hoàn toàn về tính kháng nguyên (không có miễn dịch chéo). Cúm B có chu kỳ 5–6 năm." },

    { c: "Trung tâm kiểm soát bệnh tật ghi nhận một đợt dịch cúm khu trú ở vài trường học, mức độ nhẹ, ít ca nặng; dữ liệu cho thấy loại virus này gây dịch theo chu kỳ khoảng 5–6 năm.",
      q: "Tác nhân được nghĩ đến nhiều nhất là:",
      o: [
        "Virus cúm B – chu kỳ dài hơn, dịch thường khu trú và ít nghiêm trọng hơn cúm A",
        "Virus cúm A – chu kỳ ngắn hơn, dịch thường khu trú và hầu như không gây tử vong",
        "Virus cúm C – chu kỳ 5–6 năm, luôn gây ra đại dịch lan rộng với tử vong rất cao",
        "Virus cúm A/H5N1 – lây từ gia cầm, dịch thường nhẹ và khu trú ở trường học"
      ], a: 0,
      g: "Cúm A: chu kỳ 2–3 năm, lan rộng, tử vong cao (người già). Cúm B: chu kỳ 5–6 năm, khu trú, ít nghiêm trọng, đôi khi phối hợp cúm A. Cúm C: dịch một mình/phối hợp hoặc ca lẻ tẻ." },

    { c: "Ông 52 tuổi ở vùng nông thôn, 3 ngày trước giết mổ và ăn thịt mấy con gà chết bất thường trong đàn. Nay ông sốt cao, ho, khó thở tăng dần.",
      q: "Nhận định dịch tễ nào đúng?",
      o: [
        "Gia cầm là nguồn lây cúm A/H5N1, bệnh lây trực tiếp từ gia cầm bệnh sang người",
        "Gia cầm không mang virus cúm; ông nhiễm từ người khác trong làng qua giọt bắn",
        "Gà chết chỉ truyền cúm B cho người qua đường tiêu hoá khi ăn thịt chưa nấu chín",
        "Ngoài vụ dịch, nguồn dự trữ cúm A chỉ là người lành mang virus trong cổ họng"
      ], a: 0,
      g: "Ngoài vụ dịch, nguồn dự trữ cúm A là động vật; gia cầm (gà, vịt), chim di cư là nguồn lây H5N1. Bệnh lây trực tiếp từ gia cầm sang người khi tiếp xúc gia cầm hoặc sản phẩm gia cầm bị cúm (H5N1, H7N9). Phòng: không giết mổ, ăn thịt gia cầm bệnh." },

    { c: "Nữ 22 tuổi, khởi phát đột ngột sốt 39,5 °C, rét run, đau cơ. Ngày 3 nhiệt độ về 37,2 °C, ngày 4 sốt lại 39 °C, ngày 6 hết sốt hẳn. Không đờm mủ, phổi không ran mới.",
      q: "Kiểu sốt này được giải thích là:",
      o: [
        "Sốt kiểu “V cúm” của thể thông thường, vẫn trong khoảng 4–7 ngày sốt của bệnh",
        "Bội nhiễm phế cầu ở phổi, cần dùng ngay kháng sinh liều cao phối hợp từ hôm nay",
        "Biến chứng viêm màng não mủ thứ phát sau viêm tai xương chũm do virus cúm",
        "Cúm thể ác tính đang tiến triển, nguy cơ tử vong trong vòng 1–3 ngày tới"
      ], a: 0,
      g: "Thời kỳ toàn phát: sốt cao liên tục 39–40 °C, 4–7 ngày; một số BN sốt kiểu “V cúm”: đang sốt cao tụt xuống rồi lại tăng lên, sau đó mới hạ lần 2. Bội nhiễm thường có dấu hiệu mới: đờm, đau ngực, khó thở, ran ẩm." },

    { c: "Nam 35 tuổi, sốt 39 °C ngày thứ 2, đau đầu vùng trán, đau mỏi cơ khớp, sổ mũi, ho khan. Công thức máu: bạch cầu 4,5 G/L, lympho 52%, tốc độ lắng máu bình thường.",
      q: "Kết quả công thức máu này được nhận định như thế nào?",
      o: [
        "Phù hợp với cúm: bạch cầu không tăng, tỷ lệ lympho tăng, tốc độ lắng máu không tăng",
        "Gợi ý nhiễm khuẩn: bạch cầu giảm nhẹ, tỷ lệ lympho tăng, cần kháng sinh ngay từ đầu",
        "Gợi ý cúm ác tính: bạch cầu giảm, lympho tăng, cần chuyển hồi sức tích cực ngay lập tức",
        "Không giá trị: cúm luôn có bạch cầu đa nhân tăng cao nên cần làm lại xét nghiệm máu"
      ], a: 0,
      g: "Cúm: BC máu ngoại vi bình thường hoặc giảm, tỷ lệ lympho tăng, tốc độ lắng máu không tăng. Kháng sinh chỉ dùng khi bội nhiễm vi khuẩn." },

    { c: "Nữ 30 tuổi bị cúm ngày 3: ho khạc đờm trắng dính, đau tức ngực; khám phổi nghe ran ngáy, ran rít. X quang phổi không thấy tổn thương.",
      q: "Cách hiểu đúng về X quang trong trường hợp này?",
      o: [
        "X quang thường không phản ánh được dấu hiệu lâm sàng ở phổi trong cúm thông thường",
        "X quang bình thường đã loại trừ tổn thương phổi, các ran nghe được là do nghe nhầm",
        "X quang bình thường chứng tỏ đây là cúm ác tính vì tổn thương chưa kịp xuất hiện",
        "X quang bình thường nên chắc chắn không phải cúm, mà là viêm phế quản do vi khuẩn"
      ], a: 0,
      g: "Hội chứng viêm long hô hấp: viêm phế quản – phổi với đờm trắng dính, ran ngáy, ran rít, ran ẩm nhỏ hạt. X quang phổi thường không phản ánh được dấu hiệu lâm sàng ở phổi." },

    { c: "Nam 40 tuổi bị cúm A/H5N1, ngày 3 xuất hiện vật vã, môi tím tái, ho đờm lẫn bọt hồng, mạch nhanh, huyết áp tụt. Khám phổi gần như không nghe ran; X quang tổn thương lan toả hai phổi, nặng lên sau 12 giờ.",
      q: "Nhận định và hướng xử trí nào đúng?",
      o: [
        "Cúm ác tính: hồi sức chống suy hô hấp là cơ bản, kháng virus càng sớm càng tốt",
        "Cúm thông thường: X quang không phản ánh lâm sàng, chỉ cần hạ sốt và theo dõi",
        "Bội nhiễm vi khuẩn đơn thuần: phổi không ran nên chỉ cần kháng sinh đường uống",
        "Cúm thể nhẹ: phổi không có ran nên chẩn đoán bằng phản ứng Hirst rồi cho về nhà"
      ], a: 0,
      g: "Cúm ác tính (tối độc): hội chứng ác tính rất nhanh, tím tái, ho bọt hồng, HA tụt; khám phổi thường không nghe gì rõ dù rất nặng; XQ lan toả tiến triển nhanh; không điều trị kịp → tử vong sau 1–3 ngày. Hồi sức chống suy hô hấp là cơ bản, kháng virus càng sớm càng tốt." },

    { c: "Giữa mùa dịch cúm, nam 19 tuổi sốt 39 °C, đau bụng, buồn nôn, nôn, đi ngoài phân lỏng nhiều lần, đau ở hố chậu phải. Kèm ho khan, đau cơ, sổ mũi.",
      q: "Điều cần lưu ý nhất trong chẩn đoán là gì?",
      o: [
        "Có thể là cúm thể tiêu hoá, dễ nhầm với viêm ruột thừa cấp vì đau hố chậu phải",
        "Chắc chắn là viêm ruột thừa cấp vì cúm không bao giờ gây đau bụng và tiêu chảy",
        "Có thể là cúm thể màng não, cần chọc dịch não tuỷ để tìm tế bào bất thường",
        "Chắc chắn là tả vì có tiêu chảy nhiều lần, cần bù dịch theo phác đồ C ngay"
      ], a: 0,
      g: "Cúm thể tiêu hoá: đau bụng, buồn nôn, nôn, phân lỏng nhiều lần, đôi khi đau hố chậu phải dễ nhầm viêm ruột thừa cấp. Cần khám kỹ, không loại trừ ngoại khoa một cách vội vàng." },

    { c: "Bé gái 9 tuổi bị cúm: sốt 40 °C, nhức đầu nhiều, đau họng; khám có cổ cứng, Kernig (+). Chọc dịch não tuỷ: trong, tế bào, protein, đường đều bình thường.",
      q: "Chẩn đoán phù hợp nhất?",
      o: [
        "Cúm có phản ứng màng não: dấu màng não dương tính nhưng dịch não tuỷ bình thường",
        "Viêm màng não mủ do bội nhiễm: dấu màng não dương tính và dịch não tuỷ bình thường",
        "Cúm có viêm dây thần kinh sọ: tổn thương dây VII, dây III gây cổ cứng và Kernig (+)",
        "Cúm ác tính: co giật, mê sảng, dịch não tuỷ bình thường, tử vong sau 1–3 ngày bệnh"
      ], a: 0,
      g: "Cúm có phản ứng màng não: sốt cao, ho, đau họng, nhức đầu nhiều, dấu màng não (+) nhưng dịch não tuỷ bình thường. Viêm màng não mủ thì DNT biến đổi (mủ)." },

    { c: "Bé trai 6 tuổi bị cúm ngày 4, kèm viêm tai giữa chảy mủ. Ngày 8, bé sốt cao trở lại, nôn vọt, đau đầu dữ dội, cổ cứng; dịch não tuỷ đục.",
      q: "Biến chứng nào phù hợp và cơ chế thường gặp?",
      o: [
        "Viêm màng não mủ, thường thứ phát sau viêm tai xương chũm do bội nhiễm vi khuẩn",
        "Phản ứng màng não do virus cúm trực tiếp gây ra, dịch não tuỷ đục là bình thường",
        "Viêm dây thần kinh sọ do virus cúm, gây cổ cứng và làm dịch não tuỷ trở nên đục",
        "Viêm cơ tim do virus cúm, gây giảm tưới máu não và làm dịch não tuỷ bị đục đi"
      ], a: 0,
      g: "Biến chứng khác: viêm màng não mủ, thường thứ phát sau viêm tai xương chũm (bội nhiễm). Viêm tai giữa là biến chứng TMH hay gặp ở trẻ em." },

    { c: "Ông 60 tuổi bị cúm, hết sốt ngày 5. Ngày 7 ông sốt lại 39,5 °C, ho khạc đờm vàng đặc, đau tức ngực, khó thở; phổi nhiều ran ẩm mới xuất hiện.",
      q: "Nhận định đúng nhất?",
      o: [
        "Bội nhiễm phổi (phế quản phế viêm), hay do liên cầu, phế cầu, trực khuẩn Pfeiffer",
        "Sốt kiểu “V cúm” bình thường, chỉ cần hạ sốt bằng paracetamol rồi theo dõi tiếp",
        "Cúm thể nhẹ tái phát lần nữa, cần làm phản ứng Hirst để xác định chẩn đoán lần thứ hai",
        "Phản ứng màng não do cúm, cần chọc dịch não tuỷ để làm rõ trước khi bắt đầu điều trị"
      ], a: 0,
      g: "Bội nhiễm phổi: hay gặp phế quản phế viêm, sốt tăng lên, ho, đau tức ngực, khó thở, ran ngáy, rít, ẩm; VK hay gặp: Streptococcus, Pneumococcus, trực khuẩn Pfeiffer. Khác V cúm: có dấu hiệu hô hấp mới, đờm mủ." },

    { c: "Nam 45 tuổi, hội chứng cúm ngày 3, RT-PCR dương tính cúm A/H1N1. Hiện nhịp thở 30 lần/phút, SpO₂ 89% khí trời, X quang có tổn thương phổi.",
      q: "Phân loại và xử trí đúng?",
      o: [
        "Cúm có biến chứng: nhập viện, kháng virus càng sớm càng tốt, hỗ trợ hô hấp bằng oxy",
        "Cúm chưa biến chứng: điều trị tại nhà, hạ sốt bằng paracetamol, uống nhiều nước",
        "Cúm có biến chứng: điều trị tại nhà, chỉ dùng kháng sinh để dự phòng bội nhiễm",
        "Cúm chưa biến chứng: nhập viện, dùng corticoid liều cao, chưa cần thuốc kháng virus"
      ], a: 0,
      g: "Cúm có biến chứng (nặng): tổn thương phổi với suy hô hấp (thở nhanh, khó thở, SpO₂/PaO₂ giảm). Cần nhập viện, kháng virus càng sớm càng tốt, hỗ trợ hô hấp (oxy → CPAP → thở máy)." },

    { c: "Sản phụ 26 tuổi, thai 30 tuần, sốt 38,8 °C, ho, đau họng, đau cơ ngày thứ 1. Thở bình thường, SpO₂ 98%, chưa có biến chứng.",
      q: "Hướng xử trí phù hợp theo slide?",
      o: [
        "Thuộc nhóm nguy cơ: nên nhập viện theo dõi và xem xét dùng sớm thuốc kháng virus",
        "Chưa có biến chứng: điều trị tại nhà, chỉ dùng thuốc kháng virus khi đã suy hô hấp",
        "Thuộc nhóm nguy cơ: dùng aspirin hạ sốt và kháng sinh dự phòng bội nhiễm ngay",
        "Chưa có biến chứng: không cần theo dõi vì phụ nữ có thai ít khi bị cúm biến chứng"
      ], a: 0,
      g: "Phụ nữ có thai là đối tượng nguy cơ dễ mắc cúm biến chứng. Cúm kèm yếu tố nguy cơ: nên nhập viện theo dõi và xem xét điều trị sớm kháng virus (chỉ định: cúm có biến chứng hoặc có yếu tố nguy cơ). Không dùng aspirin." },

    { c: "Sinh viên 20 tuổi, khoẻ mạnh, sốt 38,7 °C, ho, đau cơ 1 ngày; thở bình thường, SpO₂ 98%. Đang mùa dịch cúm.",
      q: "Xử trí hợp lý nhất?",
      o: [
        "Có thể điều trị tại nhà, chưa cần xét nghiệm; hạ sốt paracetamol, tái khám khi nặng lên",
        "Bắt buộc nhập viện, làm RT-PCR và dùng oseltamivir 75 mg × 2 lần/ngày trong 10 ngày",
        "Điều trị tại nhà, dùng aspirin hạ sốt và kháng sinh để phòng bội nhiễm vi khuẩn sớm",
        "Bắt buộc nhập viện hồi sức, thở CPAP 5 cmH₂O vì nguy cơ cúm ác tính rất cao ở người trẻ"
      ], a: 0,
      g: "Cúm chưa biến chứng, triệu chứng nhẹ: có thể không cần xét nghiệm hoặc điều trị cúm tại cơ sở y tế; nếu nặng lên hoặc lo lắng thì đến cơ sở y tế. Hạ sốt paracetamol khi > 38,5 °C; không aspirin; kháng sinh chỉ khi bội nhiễm." },

    { c: "Bé 7 tuổi bị cúm, sốt 39 °C. Mẹ định cho bé uống aspirin còn ở nhà để hạ sốt và hỏi ý kiến bác sĩ.",
      q: "Tư vấn đúng là:",
      o: [
        "Không dùng aspirin; dùng paracetamol khi sốt trên 38,5 °C, bù đủ nước và dinh dưỡng",
        "Dùng aspirin được vì hiệu quả hạ sốt mạnh, nhưng chỉ khi nhiệt độ trên 39,5 °C trở lên",
        "Không cần hạ sốt vì sốt giúp diệt virus cúm; chỉ cần chườm lạnh và uống thêm kháng sinh",
        "Dùng xen kẽ aspirin và paracetamol mỗi 2 giờ để giữ nhiệt độ luôn dưới mức 37,5 °C"
      ], a: 0,
      g: "Điều trị hỗ trợ: hạ sốt chỉ dùng paracetamol khi sốt > 38,5 °C, không dùng salicylat như aspirin (nguy cơ hội chứng Reye ở trẻ em); đảm bảo cân bằng nước – điện giải, dinh dưỡng." },

    { c: "Ông 58 tuổi, COPD nhiều năm, sốt ho 2 ngày; RT-PCR dương tính cúm A/H3N2. Không suy hô hấp; sẵn có oseltamivir.",
      q: "Y lệnh kháng virus đúng theo slide?",
      o: [
        "Oseltamivir 75 mg × 2 lần/ngày trong 5 ngày, bắt đầu càng sớm càng tốt",
        "Oseltamivir 75 mg × 1 lần/ngày trong 10 ngày vì bệnh nhân mới mắc 2 ngày",
        "Không dùng kháng virus vì bệnh nhân hiện chưa có suy hô hấp hay biến chứng nặng",
        "Zanamivir hít 10 mg × 2 lần/ngày là lựa chọn đầu tay trước cả oseltamivir"
      ], a: 0,
      g: "Chỉ định kháng virus: cúm A/B có biến chứng hoặc có yếu tố nguy cơ (người lớn bệnh mạn tính). Oseltamivir người lớn 75 mg × 2 lần/ngày × 5 ngày (GT: 7 ngày). 75 mg × 1 lần/ngày × 10 ngày là liều dự phòng. Zanamivir khi không có/chậm đáp ứng/kháng oseltamivir." },

    { c: "Bé 10 tuổi bị cúm A có biến chứng viêm phổi, đã dùng oseltamivir 3 ngày nhưng không cải thiện; xét nghiệm gợi ý virus kháng oseltamivir.",
      q: "Lựa chọn thay thế phù hợp?",
      o: [
        "Zanamivir dạng hít định liều 10 mg (2 lần hít 5 mg) × 2 lần/ngày",
        "Tăng oseltamivir lên 150 mg × 3 lần/ngày, kéo dài thêm 14 ngày nữa",
        "Ngừng kháng virus, chuyển sang aspirin liều cao để giảm phản ứng viêm",
        "Zanamivir dạng tiêm tĩnh mạch 75 mg × 1 lần/ngày trong suốt 10 ngày"
      ], a: 0,
      g: "Zanamivir dạng hít định liều, dùng khi không có oseltamivir, chậm đáp ứng hoặc kháng oseltamivir; người lớn và trẻ > 7 tuổi: 10 mg (2 lần hít 5 mg) × 2 lần/ngày." },

    { c: "Bà 72 tuổi, đái tháo đường, sống cùng cháu vừa được chẩn đoán xác định cúm A. Bà chưa có triệu chứng gì.",
      q: "Biện pháp dự phòng bằng thuốc đúng?",
      o: [
        "Oseltamivir 75 mg × 1 lần/ngày trong 10 ngày vì bà thuộc nhóm nguy cơ cao",
        "Oseltamivir 75 mg × 2 lần/ngày trong 5 ngày như phác đồ điều trị cúm thông thường",
        "Không cần dự phòng; chỉ dùng thuốc khi bà đã có triệu chứng suy hô hấp rõ ràng",
        "Kháng sinh phối hợp cephalosporin và quinolon trong 7 ngày để ngừa bội nhiễm"
      ], a: 0,
      g: "Dự phòng bằng oseltamivir cho người thuộc nhóm nguy cơ cao mắc cúm biến chứng có tiếp xúc người bệnh xác định cúm; thời gian 10 ngày; người lớn 75 mg × 1 lần/ngày." },

    { c: "Bệnh nhân cúm nằm viện, khởi phát triệu chứng từ ngày 1. Đến ngày 5 đã hết sốt và hết triệu chứng hô hấp được 60 giờ, chỉ còn ho nhẹ, lâm sàng ổn định.",
      q: "Quyết định nào đúng?",
      o: [
        "Cho ra viện, nhưng cách ly y tế tại nhà đến hết ngày thứ 7 kể từ khi khởi phát",
        "Chưa cho ra viện vì còn ho, phải chờ hết hoàn toàn ho rồi mới được xuất viện",
        "Cho ra viện và đi học, đi làm ngay vì đã hết sốt trên 48 giờ, không cần cách ly",
        "Chưa cho ra viện, phải chờ phản ứng Hirst lần 2 âm tính rồi mới được xuất viện"
      ], a: 0,
      g: "Tiêu chuẩn ra viện: hết sốt và hết triệu chứng hô hấp > 48 giờ (trừ ho), lâm sàng ổn định. Sau ra viện cách ly y tế tại nhà đến hết 7 ngày tính từ khi khởi phát." },

    { c: "Một bệnh viện lập danh sách ưu tiên tiêm vaccine cúm mùa năm nay cho cán bộ và người nhà.",
      q: "Nhóm nào dưới đây đều thuộc đối tượng nên tiêm theo slide?",
      o: [
        "Điều dưỡng, trẻ 3 tuổi, người suy tim, người 70 tuổi – tiêm nhắc mỗi năm một lần",
        "Trẻ 3 tháng tuổi, thanh niên khoẻ mạnh, người 40 tuổi – chỉ cần tiêm một lần duy nhất",
        "Chỉ người trên 65 tuổi – vì nhân viên y tế và trẻ em không thuộc nhóm có nguy cơ cao",
        "Chỉ trẻ 6 tháng – 8 tuổi – tiêm một lần đủ bảo vệ suốt đời do miễn dịch bền vững"
      ], a: 0,
      g: "Nên tiêm vaccine cúm hằng năm. Nhóm nguy cơ: nhân viên y tế; trẻ 6 tháng – 8 tuổi; người bệnh mạn tính (phổi mạn, tim bẩm sinh, suy tim, ĐTĐ, suy giảm miễn dịch); người > 65 tuổi." },

    { c: "Nam 30 tuổi có hội chứng cúm điển hình. Bác sĩ muốn xác định chắc chắn tác nhân là virus cúm và loại virus ngay trong đợt bệnh.",
      q: "Xét nghiệm nào phù hợp nhất theo slide?",
      o: [
        "RT-PCR (real-time) dịch ngoáy họng, dịch tỵ hầu hoặc dịch phế quản tìm virus cúm",
        "Công thức máu thấy bạch cầu không tăng, lympho tăng là đủ để xác định virus cúm",
        "X quang phổi có tổn thương mô kẽ lan toả là đủ để khẳng định do virus cúm gây ra",
        "Cấy máu trên môi trường thạch máu thông thường, có kết quả dương tính sau 24 giờ nuôi"
      ], a: 0,
      g: "Chẩn đoán xác định: xét nghiệm dương tính với virus cúm bằng RT-PCR/real-time RT-PCR hoặc nuôi cấy virus từ dịch ngoáy họng, tỵ hầu, phế quản. Hội chứng cúm có thể do nhiều tác nhân khác, chỉ XN sinh học mới xác định." },

    { c: "Bệnh nhân nghi cúm thể nhẹ. Phản ứng Hirst: mẫu máu ngày 2 có hiệu giá 1/40, mẫu máu ngày 12 có hiệu giá 1/320.",
      q: "Kết quả được đánh giá như thế nào?",
      o: [
        "Dương tính, vì hiệu giá kháng thể lần 2 tăng gấp 8 lần (≥ 4 lần) so với lần 1",
        "Âm tính, vì hiệu giá kháng thể lần 2 vẫn chưa đạt mức tối thiểu là 1/1280",
        "Không đánh giá được, vì phản ứng Hirst chỉ cần lấy 1 mẫu máu duy nhất là đủ",
        "Âm tính, vì phải lấy 2 mẫu cách nhau ít nhất 30 ngày mới có thể so sánh được"
      ], a: 0,
      g: "Phản ứng Hirst (ức chế ngưng kết hồng cầu): lấy máu 2 lần cách nhau 7–10 ngày; (+) khi hiệu giá đạt 1/1280 HOẶC hiệu giá lần 2 tăng gấp 4 lần trở lên. 1/40 → 1/320 là tăng 8 lần." },

    { c: "Tháng 7 ở vùng có lưu hành sốt xuất huyết, nữ 25 tuổi sốt cao đột ngột 39,5 °C ngày thứ 2, đau đầu, đau cơ, mệt; chưa có xuất huyết, chưa có triệu chứng hô hấp rõ.",
      q: "Thái độ chẩn đoán đúng?",
      o: [
        "Cần phân biệt với sốt xuất huyết Dengue những ngày đầu; xét nghiệm sinh học mới xác định",
        "Chắc chắn là cúm vì có sốt cao đột ngột và đau cơ, không cần nghĩ tới bệnh nào khác",
        "Chắc chắn là sốt xuất huyết vì đang mùa mưa, cúm chỉ xảy ra vào mùa đông xuân thôi",
        "Chắc chắn là nhiễm Mycoplasma vì không có sổ mũi, nên dùng kháng sinh macrolid ngay"
      ], a: 0,
      g: "Chẩn đoán phân biệt cúm: virus khác, vi khuẩn nội bào, sốt xuất huyết Dengue những ngày đầu [GT]. Bệnh cảnh đều giống hội chứng cúm; chỉ xét nghiệm sinh học mới có giá trị chẩn đoán tác nhân." },

    { c: "Bệnh nhân cúm nặng tại khoa hồi sức: đang thở oxy kính mũi 5 lít/phút nhưng SpO₂ vẫn 86%.",
      q: "Bước tiếp theo theo giáo trình?",
      o: [
        "Chuyển thở CPAP bắt đầu 5 cmH₂O, chỉnh mỗi lần 1 cmH₂O để giữ SpO₂ trên 90%",
        "Tăng oxy kính mũi lên 15 lít/phút rồi chờ thêm 24 giờ nữa trước khi đổi biện pháp",
        "Đặt nội khí quản thở máy ngay mà không cần thử bất kỳ biện pháp trung gian nào",
        "Truyền dịch nhanh 3000 ml trong 2 giờ để cải thiện tưới máu và tăng độ bão hoà"
      ], a: 0,
      g: "Suy hô hấp: oxy 1–5 l/ph để SpO₂ > 90% → không cải thiện: CPAP bắt đầu 5 cmH₂O, chỉnh 1 cmH₂O/lần, tối đa 10 → không cải thiện: thông khí nhân tạo. Truyền dịch khoảng 1200–1500 ml/ngày, tránh phù phổi." }
  ]
});
