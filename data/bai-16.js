/* ============================================================
   BÀI 16 – BỆNH SỐT MÒ (giáo trình: Bài 17)
   Nguồn chính: slide ThS.BSNT. Lê Ngọc Khánh Linh (30 slide, OneNote)
   Bổ sung: Giáo trình Truyền nhiễm ĐH KTYD Đà Nẵng 2020, tr. 107–114
   [GT] = ý lấy từ giáo trình · [!] = slide và giáo trình khác nhau
   ============================================================ */
addLesson({
  id: "bai-16",
  so: 16,
  ten: "Bệnh sốt mò",
  nguon: "Slide (30 slide) + Giáo trình tr. 107–114",
  mucTieu: [
    "Trình bày được tác nhân gây bệnh, cơ chế bệnh sinh sốt mò.",
    "Chẩn đoán và điều trị được bệnh sốt mò, hướng dẫn phòng bệnh sốt mò."
  ],

  phan: [
    {
      h: "1. Định nghĩa và tác nhân",
      blocks: [
        { t: "list", items: [
          "[GT] **Sốt do ấu trùng mò** (sốt mò): bệnh truyền nhiễm **cấp tính** do **Rickettsia orientalis (R. tsutsugamushi)**, có ==ổ dịch thiên nhiên==; truyền **ngẫu nhiên** sang người khi bị ==ấu trùng mò Leptotrombidium (Trombicula)== đốt.",
          "[GT] Đặc điểm: ==sốt kéo dài 2–3 tuần + loét da + hạch toàn thân + ban==.",
          "Tên khác: bệnh Tsutsugamushi, sốt triền sông Nhật Bản, sốt phát ban rừng rú, sốt phát ban nhiệt đới.",
          "Bệnh do Rickettsia gồm: **sốt đốm do ve**, **sốt phát ban do rận, bọ chét**, ==sốt mò==, **bệnh do Ehrlichia**, **sốt Q**."
        ]},
        { t: "list", title: "Tác nhân – Orientia tsutsugamushi", items: [
          "Tên gọi hiện nay: ==Orientia tsutsugamushi==.",
          "**Cầu trực khuẩn Gram âm**.",
          "Thành tế bào ==KHÔNG có peptidoglycan và lipopolysaccharide==.",
          "==Ký sinh nội bào bắt buộc== ([GT] hệ men không hoàn chỉnh; nhuộm **Giemsa** bắt màu tím xanh, nằm trong bào tương tế bào chủ).",
          "**Sức đề kháng yếu**: dễ bị diệt bởi thuốc sát trùng thông thường, nhiệt độ cao."
        ]},
        { t: "note", kind: "tip", text: "Thêm để hiểu: không có peptidoglycan → ==kháng sinh β-lactam (penicillin, cephalosporin) vô hiệu==; ký sinh nội bào → cần thuốc **thấm vào tế bào**: doxycyclin, azithromycin, chloramphenicol, rifampicin." },
        { t: "table", title: "Cấu trúc kháng nguyên", head: ["Loại", "Đặc điểm", "Ý nghĩa"], rows: [
          ["**KN đặc hiệu**", "Đặc hiệu cho **từng typ**; [GT] mỗi typ đại diện một vùng", "==Không miễn dịch chéo giữa các typ== → khó chẩn đoán, khó làm vaccine"],
          ["**KN không đặc hiệu**", "Polysaccharid ==giống kháng nguyên OXK của Proteus mirabilis==", "→ **phản ứng Weil-Felix** (không đặc hiệu nhưng rẻ, dễ làm)"]
        ]}
      ]
    },

    {
      h: "2. Dịch tễ học",
      blocks: [
        { t: "list", title: "Phân bố – “Tam giác Tsutsugamushi”", items: [
          "Từ ==Bắc Nhật Bản, Viễn Đông Nga== → **Pakistan, Afghanistan** → ==Bắc Úc==.",
          "**> 1 tỷ người** có nguy cơ; **~1 triệu ca/năm**."
        ]},
        { t: "list", title: "Nơi và mùa mắc bệnh", items: [
          "Vùng ==triền sông, bán sơn địa==, nhiều **bụi rậm**, **đất mùn**, quanh năm **ẩm ướt**; vùng **nông nghiệp**.",
          "Thường gặp ==mùa mưa==. [GT] VN quanh năm nhưng chủ yếu **tháng 4–5 đến 9–10**, đỉnh **tháng 6–7**; miền Bắc tháng 5–10.",
          "[GT] Chủ yếu **nông thôn rừng núi (80,5%)**, hiếm ở thành thị; tuổi **lao động**; nghề **lâm nghiệp, nông nghiệp, bộ đội**, đi săn, phát rẫy.",
          "[GT] Dịch thường ==lẻ tẻ, rải rác thành ổ nhỏ== (“đảo typhus”); bùng phát khi nhiều người chưa miễn dịch vào giữa ổ dịch (khai hoang, hành quân)."
        ]},
        { t: "list", title: "Nguồn bệnh và vector", items: [
          "**Nguồn bệnh**: ==chuột (gặm nhấm)== [GT: cả chim, gia súc]; mò cũng là ổ chứa.",
          "**Vector**: ==ấu trùng mò== (larva **6 chân**) – chu kỳ: trứng → **ấu trùng (6 chân, giai đoạn duy nhất hút máu)** → nymph (8 chân) → trưởng thành.",
          "Mò phát triển tốt ở khí hậu nhiệt đới, cận nhiệt đới: nhiệt độ tối ưu **27–28 °C** (22–35 °C), **mưa > 1300 mm**, ==độ ẩm > 85%==, cây cối rậm, sông suối, rừng núi.",
          "Ấu trùng ==chỉ đốt 1 lần trong đời==.",
          "[GT] Mò truyền mầm bệnh ==qua trứng== (đến đời thứ 3) → mò vừa là **vật chủ** vừa là **trung gian truyền bệnh**; người bị nhiễm chỉ là **ngẫu nhiên**."
        ]},
        { t: "note", kind: "key", text: "Vì ấu trùng chỉ đốt 1 lần, con mò đốt người phải ==nhiễm từ mẹ qua trứng== chứ không phải do hút máu chuột trước đó → ổ dịch tự duy trì trong quần thể mò (“đảo typhus”)." },
        { t: "list", title: "Sức cảm thụ và miễn dịch", items: [
          "**Mọi lứa tuổi** đều có thể mắc.",
          "**Nhiễm tiên phát**: ==IgM xuất hiện ngày 8, IgG ngày 12==.",
          "**Nhiễm thứ phát**: ==IgG xuất hiện sớm ngày 6==, IgM khoảng ngày 12 (chỉ một số BN).",
          "[GT] Miễn dịch **dài với đồng chủng**, **tạm thời với dị chủng** → người sống trong ổ dịch có thể mắc 2–3 lần (thường nhẹ/tiềm tàng).",
          "[GT] Điều trị kháng sinh **sớm** → đáp ứng kháng thể thấp hơn, **hay tái phát** hơn."
        ]}
      ]
    },

    {
      h: "3. Cơ chế bệnh sinh và mô bệnh học",
      blocks: [
        { t: "flow", title: "TỪ VẾT ĐỐT → 2 NGẢ LAN TRUYỀN", steps: [
          { h: "Vết đốt của ấu trùng mò", d: ["[GT] Dát hồng → sẩn → **phỏng nước** → vỡ, hoại tử giữa → **vảy đen** → bong để lại **vết loét** (6–18 ngày)"] },
          { h: "Ngả ① BẠCH HUYẾT", d: ["**Hệ bạch huyết** → ==hạch khu vực== (gần nốt loét) → **hạch toàn thân**"] },
          { h: "Ngả ② MÁU", d: ["**Máu** → ==viêm nội mạc mạch máu== toàn thân → tổn thương **các cơ quan**"] }
        ]},
        { t: "list", title: "Mô bệnh học [GT]", items: [
          "Tổn thương cơ bản: ==viêm nội mạc huyết quản + thâm nhiễm tế bào đơn nhân quanh mạch== → xung huyết, xuất huyết, hoại tử nhu mô.",
          "**Tim mạch**: viêm cơ tim, viêm tắc động tĩnh mạch.",
          "**Hô hấp**: viêm phổi kẽ, viêm phế quản – phổi.",
          "**Thận**: viêm cầu thận, viêm kẽ thận.",
          "**Thần kinh**: viêm não, màng não cấp.",
          "Gan, lách to; viêm hạch toàn thân (hạch gần loét to nhất); hoại tử biểu bì tại vết loét; ban sẩn, dát, xuất huyết."
        ]},
        { t: "note", kind: "tip", text: "Liên hệ: **viêm nội mạc mạch** giải thích ==da xung huyết, mắt đỏ (xung huyết kết mạc)==, ban, xuất huyết, viêm cơ tim, viêm phổi kẽ, viêm não – tức các biến chứng." }
      ]
    },

    {
      h: "4. Lâm sàng",
      blocks: [
        { t: "list", title: "4 thể lâm sàng", items: [
          "**Thể tiềm tàng**: không triệu chứng, chỉ kháng thể (+); [GT] ==gặp gấp 10 lần thể có triệu chứng==.",
          "**Thể thông thường điển hình**.",
          "**Thể cụt**: nhẹ, không điển hình, dễ nhầm nhiễm khuẩn khác.",
          "**Thể nặng**: biến chứng tim mạch, hô hấp, thần kinh, xuất huyết, dễ tử vong."
        ]},
        { t: "flow", title: "THỂ THÔNG THƯỜNG ĐIỂN HÌNH", steps: [
          { h: "1. Ủ BỆNH: 7–21 ngày", d: ["Nơi ấu trùng đốt có **nốt phỏng nước bằng hạt đỗ, không đau** → BN thường **không chú ý**"] },
          { h: "2. KHỞI PHÁT", d: [
            "==Sốt > 38–40 °C, liên tục==, kéo dài **15–20 ngày**, tới **27 ngày** nếu không điều trị",
            "Có khi **rét run 1–2 ngày đầu**, nhức đầu, đau mỏi cơ"
          ]},
          { h: "3. TOÀN PHÁT: nhiễm trùng nhiễm độc + LOÉT – HẠCH – BAN", d: [
            "[GT] Nhức đầu như búa bổ, đau cơ nhiều, có thể li bì như thương hàn; ==mạch nhiệt phân ly==",
            "[GT] ==Da xung huyết, mắt đỏ nhiều tia máu== (phân biệt sốt rét, thương hàn)"
          ]},
          { h: "4. HỒI PHỤC", d: [
            "Sau **14–30 ngày**: nhiệt độ giảm nhanh, dễ chịu, **tiểu nhiều**; hồi phục kéo dài nhiều tuần – nhiều tháng",
            "Không điều trị đặc hiệu: bệnh kéo dài nhưng **cũng tự lui**",
            "==Chẩn đoán, điều trị đúng → hết sốt, cải thiện lâm sàng sau nhiều nhất 24 giờ== (slide); [GT] thường **24–48 giờ**"
          ]}
        ]},
        { t: "note", kind: "warn", text: "[!] Giáo trình: nung bệnh **TB 8–12 ngày** (sớm 6, dài 21). Slide: **7–21 ngày**. Làm bài theo **slide**." },
        { t: "table", title: "Hội chứng LOÉT – HẠCH – BAN", head: ["", "Đặc điểm"], rows: [
          ["**Nốt loét (eschar)** – ==dấu hiệu đặc trưng==, **~80%**", "Ở **vùng da mềm, ẩm**: ==bộ phận sinh dục, bẹn, mông (33%)==, **nách (21%)**, đầu mặt cổ (19%), ngực bụng (11,9%), chi trên (7,4%), lưng (4,5%), chi dưới (2,8%). ==Không đau, không ngứa==, thường **chỉ 1 nốt**; tròn/bầu dục **1 mm – 2 cm**; nốt phỏng dịch đục trên nền sẩn đỏ → **vảy (đen)** → ==loét đáy nông, nâu sẫm, không mủ, không tiết dịch== → phải ==khám kỹ toàn thân== (GT: cả vành tai, rốn, mi mắt)"],
          ["**Hạch**", "==Hạch khu vực nốt loét==: hơi sưng, đau, **không đỏ, di động**, xuất hiện **cùng sốt hoặc sau 2–3 ngày** → ==là chỉ điểm để tìm nốt loét==. **Hạch toàn thân** sưng đau nhẹ hơn. [GT] Ở VN **100%** BN có hạch to"],
          ["**Ban da**", "Thường **ngày 4–5**; ở mình, chi, toàn thân; **dát sẩn**, đỏ nhạt, ==không đau, không mủ, không ngứa==; **lặn không để dấu vết**; gặp **35–70%** BN. [GT] Trừ lòng bàn tay chân; ~10% xuất huyết; ban mọc ==khi đang sốt cao=="]
        ]},
        { t: "list", title: "Triệu chứng khác [GT]", items: [
          "Viêm cơ tim (tim mờ, ngoại tâm thu, HA giảm); xuất huyết dưới da, chảy máu cam.",
          "Viêm phổi không điển hình, viêm phế quản.",
          "Táo bón, đau thượng vị; gan lách lấp ló bờ sườn; protein niệu thoáng qua.",
          "**Tái phát** cao (5–14 ngày sau cắt sốt) vì chloramphenicol, tetracyclin chỉ **kìm khuẩn**."
        ]}
      ]
    },

    {
      h: "5. Biến chứng và tử vong",
      blocks: [
        { t: "table", head: ["Cơ quan", "Biến chứng"], rows: [
          ["**Tim mạch**", "==Mạch nhiệt phân ly==, **viêm cơ tim**, **truỵ tim mạch** (GT: sốc nhiễm khuẩn)"],
          ["**Hô hấp**", "==Viêm phổi kẽ=="],
          ["**Thần kinh**", "**Viêm não, màng não**"],
          ["**Thận**", "**Viêm cầu thận, suy thận cấp**"]
        ]},
        { t: "list", title: "Tử vong – tuỳ chủng lưu hành địa phương", items: [
          "==Việt Nam ~1%==.",
          "Indonesia, Đài Loan **5–20%**; Malaysia **15–20%**; ==Nhật Bản 20–60%==."
        ]}
      ]
    },

    {
      h: "6. Chẩn đoán",
      blocks: [
        { t: "list", title: "Chẩn đoán (chủ yếu lâm sàng) – khởi phát đột ngột với", items: [
          "**Sốt cao liên tục**.",
          "==Vết loét==.",
          "**Hạch khu vực**.",
          "**Ban da**.",
          "**Dịch tễ**: đang sống, làm việc hoặc vào ==vùng lưu hành==.",
          "==Test điều trị thử== (đáp ứng nhanh với doxycyclin – hết sốt trong ~24 giờ)."
        ]},
        { t: "table", title: "Cận lâm sàng", head: ["Xét nghiệm", "Ghi chú"], rows: [
          ["**Huyết thanh: IgM, IgG**", "[GT] **Weil-Felix** (KN OXK – rẻ, dễ, không đặc hiệu); **IFA gián tiếp** (xác chẩn); ELISA; **test nhanh**; kết hợp bổ thể"],
          ["**PCR**", "Tìm DNA Orientia (chẩn đoán xác định)"],
          ["**Nuôi cấy**", "[GT] Phân lập trên chuột, phôi gà, tế bào; nhuộm Giemsa; MDHQ trực tiếp"],
          ["**XN hỗ trợ**", "**CTM, men gan, chức năng thận, X-quang ngực, ECG, siêu âm tim**"]
        ]},
        { t: "table", title: "Chẩn đoán phân biệt", head: ["Bệnh", "Điểm khác sốt mò [GT]"], rows: [
          ["**Bệnh do xoắn khuẩn** (Leptospira)", "Cũng đau cơ nhiều, mắt đỏ; nhưng **không có vết loét**; vàng da, suy thận; huyết thanh Leptospira"],
          ["**Thương hàn**", "Khởi phát **từ từ**; ban **ít, thưa** ở bụng; bụng chướng, **óc ách hố chậu phải**; ==không loét, không đau cơ, không mắt đỏ==; Widal (+)"],
          ["**Sốt Dengue**", "Sốt chỉ **6–7 ngày**; ban xuất huyết mọc khi ==sốt giảm/hết sốt== (sốt mò: ban khi đang sốt cao); không loét; XN Dengue (+)"],
          ["**Sốt rét**", "Sốt có xu hướng thành **cơn chu kỳ** (rét – nóng – vã mồ hôi); **KST sốt rét** trong máu"]
        ]}
      ]
    },

    {
      h: "7. Điều trị",
      blocks: [
        { t: "table", title: "Lựa chọn kháng sinh (slide)", head: ["Tình huống", "Thuốc"], rows: [
          ["**1. Lựa chọn ưu tiên**", "==Doxycyclin=="],
          ["**2. Thuốc thay thế**", "**Azithromycin**, **Chloramphenicol**"],
          ["**3. Phụ nữ có thai, trẻ nhỏ**", "==Azithromycin== (tránh tetracyclin)"],
          ["**4. Kháng thuốc**", "==Doxycyclin / Azithromycin + Rifampicin=="]
        ]},
        { t: "table", title: "Liều dùng", head: ["Thuốc", "Liều"], rows: [
          ["**Doxycyclin**", "==100 mg × 2 viên/ngày=="],
          ["**Azithromycin**", "**Ngày đầu 500 mg**, những ngày sau **250 mg/ngày**"],
          ["**Rifampicin**", "**600–900 mg/ngày** (người lớn)"],
          ["**Chloramphenicol**", "**50 mg/kg/ngày**; người lớn **500 mg × 4 lần/ngày**"],
          ["**Thời gian**", "==7–15 ngày=="]
        ]},
        { t: "note", kind: "warn", text: "[!] Giáo trình (cũ) coi **chloramphenicol, tetracyclin** là thuốc thông dụng nhất: ngày đầu 2 g, sau 1 g/ngày đến khi cắt sốt 2–3 ngày (tổng 6–7 g); doxycyclin 0,1 g × 2 × 7–15 ngày; nếu sốt không giảm có thể thêm **Cortancyl** ngắn ngày. Slide (mới): **doxycyclin ưu tiên**; thai/trẻ nhỏ **azithromycin**; kháng thuốc **+ rifampicin**. Làm bài theo **slide**." },
        { t: "list", title: "Điều trị hỗ trợ [GT]", items: [
          "**Bù nước – điện giải** (sốt cao kéo dài, ăn kém): uống và truyền dịch.",
          "**Trợ tim mạch** (hay viêm cơ tim, viêm nội mạc mao quản).",
          "Theo dõi, xử trí biến chứng: viêm phổi kẽ, suy thận, viêm não."
        ]}
      ]
    },

    {
      h: "8. Phòng bệnh",
      blocks: [
        { t: "list", items: [
          "**Bảo vệ cá nhân khỏi mò đốt**: vào vùng rừng núi, bụi rậm mặc ==quần áo chẽn gấu, đi tất, đi giày, gài ống quần, ống tay vào tất==; ==không phơi quần áo, đặt ba lô, nằm ngồi trên cỏ== [GT].",
          "**Phát quang bụi rậm**, vệ sinh quanh nhà; **phun thuốc diệt ấu trùng mò** (GT: DDT, Malathion); **diệt chuột** (tốn kém, ít hiệu quả).",
          "==Không dùng kháng sinh dự phòng== (ít hiệu quả, tốn kém) [GT].",
          "==Chưa có vaccine== (nhiều typ kháng nguyên, không miễn dịch chéo)."
        ]}
      ]
    }
  ],

  tam2: [
    { h: "Tác nhân", d: [
      "**Orientia tsutsugamushi**: cầu trực khuẩn **Gram (−)**, **ký sinh nội bào bắt buộc**",
      "Thành tế bào **không peptidoglycan, không LPS** → β-lactam vô hiệu",
      "KN đặc hiệu typ (không miễn dịch chéo); KN giống **OXK Proteus** → **Weil-Felix**"
    ]},
    { h: "Dịch tễ – vector", d: [
      "**Tam giác Tsutsugamushi**: Nhật/Nga – Pakistan/Afghanistan – Bắc Úc; > 1 tỷ nguy cơ, 1 triệu ca/năm",
      "**Mùa mưa**, triền sông, bán sơn địa, bụi rậm, đất ẩm; nông nghiệp, rừng núi",
      "Nguồn: **chuột**; vector: **ấu trùng mò 6 chân, chỉ đốt 1 lần**, truyền **qua trứng**",
      "Mò ưa 27–28 °C, mưa > 1300 mm, **ẩm > 85%**"
    ]},
    { h: "Cơ chế", d: [
      "Vết đốt → **bạch huyết → hạch khu vực → hạch toàn thân**",
      "Vết đốt → **máu → viêm nội mạc mạch máu → cơ quan**",
      "IgM ngày **8**, IgG ngày **12** (tiên phát); thứ phát IgG ngày **6**"
    ]},
    { h: "Lâm sàng", d: [
      "Ủ bệnh **7–21 ngày**; sốt **> 38–40 °C liên tục 15–20 ngày** (tới 27)",
      "**Loét ~80%**: vùng da mềm ẩm (**sinh dục, bẹn, nách**), **không đau không ngứa**, 1 nốt, vảy đen, đáy nông không mủ",
      "**Hạch khu vực** (cùng sốt hoặc sau 2–3 ngày) → **chỉ điểm tìm loét**",
      "**Ban ngày 4–5**, dát sẩn, không ngứa, lặn không dấu vết, **35–70%**",
      "Mắt đỏ, da xung huyết, **mạch nhiệt phân ly**; 4 thể: tiềm tàng, điển hình, cụt, nặng"
    ]},
    { h: "Biến chứng – tử vong", d: [
      "Tim mạch (**viêm cơ tim**, truỵ mạch), **viêm phổi kẽ**, viêm não – màng não, **viêm cầu thận, suy thận cấp**",
      "Tử vong **VN ~1%**, Nhật 20–60%"
    ]},
    { h: "Chẩn đoán", d: [
      "**Sốt + loét + hạch + ban + dịch tễ + test điều trị thử**",
      "CLS: **IgM, IgG**, **PCR**, nuôi cấy; hỗ trợ CTM, men gan, thận, XQ, ECG, siêu âm tim",
      "Phân biệt: **xoắn khuẩn, thương hàn, Dengue, sốt rét**"
    ]},
    { h: "Điều trị", d: [
      "**Doxycyclin 100 mg × 2/ngày** (ưu tiên)",
      "Thay thế: **azithromycin** (500 mg ngày 1, sau 250 mg), **chloramphenicol** (50 mg/kg; NL 500 mg × 4)",
      "**Thai, trẻ nhỏ: azithromycin**; **kháng thuốc: + rifampicin 600–900 mg**",
      "**7–15 ngày**; đáp ứng: **hết sốt trong ≤ 24 giờ**"
    ]},
    { h: "Phòng", d: [
      "Quần áo kín, tất, giày; **không nằm ngồi, phơi đồ trên cỏ**",
      "Phát quang, diệt mò, diệt chuột",
      "**Không KS dự phòng; chưa có vaccine**"
    ]}
  ],

  the: [
    { q: "Định nghĩa bệnh sốt mò?", a: "Bệnh truyền nhiễm cấp tính do Rickettsia (Orientia) tsutsugamushi, có ổ dịch thiên nhiên, truyền ngẫu nhiên sang người khi bị ấu trùng mò Leptotrombidium đốt; sốt kéo dài 2–3 tuần, loét, hạch, ban." },
    { q: "Tên gọi hiện nay của tác nhân sốt mò?", a: "Orientia tsutsugamushi (trước đây Rickettsia orientalis/tsutsugamushi)." },
    { q: "Đặc điểm vi sinh của Orientia tsutsugamushi?", a: "Cầu trực khuẩn Gram âm; thành tế bào không có peptidoglycan và lipopolysaccharide; ký sinh nội bào bắt buộc." },
    { q: "Vì sao penicillin, cephalosporin không có tác dụng với sốt mò?", a: "Orientia không có peptidoglycan ở thành tế bào (đích của β-lactam) và ký sinh nội bào." },
    { q: "Sức đề kháng của Orientia?", a: "Yếu, dễ bị diệt bởi thuốc sát trùng thông thường và nhiệt độ cao." },
    { q: "Hai loại kháng nguyên của tác nhân sốt mò?", a: "KN đặc hiệu typ (không miễn dịch chéo giữa các typ); KN không đặc hiệu polysaccharid giống KN OXK của Proteus mirabilis → phản ứng Weil-Felix." },
    { q: "Bệnh do Rickettsia gồm những bệnh nào?", a: "Sốt đốm do ve, sốt phát ban do rận/bọ chét, sốt mò, bệnh do Ehrlichia, sốt Q." },
    { q: "Tam giác Tsutsugamushi?", a: "Vùng lưu hành từ Bắc Nhật Bản, Viễn Đông Nga → Pakistan, Afghanistan → Bắc Úc; > 1 tỷ người nguy cơ, ~1 triệu ca/năm." },
    { q: "Nơi và mùa hay mắc sốt mò?", a: "Mùa mưa; vùng triền sông, bán sơn địa, nhiều bụi rậm, đất mùn, ẩm ướt quanh năm, vùng nông nghiệp." },
    { q: "Nguồn bệnh và vector sốt mò?", a: "Nguồn bệnh: chuột (gặm nhấm); vector: ấu trùng mò Leptotrombidium." },
    { q: "Giai đoạn nào của mò hút máu truyền bệnh?", a: "Ấu trùng (6 chân); nymph và con trưởng thành 8 chân không hút máu người. Ấu trùng chỉ đốt 1 lần trong đời." },
    { q: "Điều kiện thuận lợi cho mò phát triển?", a: "Nhiệt đới, cận nhiệt đới; nhiệt độ tối ưu 27–28 °C (22–35 °C); mưa > 1300 mm; độ ẩm > 85%; cây cối rậm, sông suối, rừng núi." },
    { q: "Vì sao mò vừa là vật chủ vừa là trung gian truyền bệnh?", a: "Mò truyền Orientia qua trứng sang các thế hệ sau (GT: đến đời thứ 3); ổ dịch tự duy trì giữa mò và gặm nhấm." },
    { q: "Thời điểm xuất hiện kháng thể trong nhiễm tiên phát và thứ phát?", a: "Tiên phát: IgM ngày 8, IgG ngày 12. Thứ phát: IgG sớm ngày 6, IgM khoảng ngày 12." },
    { q: "Miễn dịch sau sốt mò?", a: "Dài với đồng chủng, tạm thời với dị chủng; người trong ổ dịch có thể mắc 2–3 lần (GT)." },
    { q: "Cơ chế bệnh sinh sốt mò?", a: "Từ vết đốt: qua hệ bạch huyết → hạch khu vực → hạch toàn thân; qua máu → viêm nội mạc mạch máu → tổn thương các cơ quan." },
    { q: "Tổn thương mô bệnh học cơ bản của sốt mò?", a: "Viêm nội mạc huyết quản với thâm nhiễm tế bào đơn nhân quanh mạch → xung huyết, xuất huyết, hoại tử nhu mô (tim, phổi, thận, não)." },
    { q: "4 thể lâm sàng sốt mò?", a: "Thể tiềm tàng, thể thông thường điển hình, thể cụt, thể nặng." },
    { q: "Thời kỳ ủ bệnh sốt mò?", a: "7–21 ngày (slide); nơi ấu trùng đốt có nốt phỏng nước bằng hạt đỗ, không đau." },
    { q: "Đặc điểm sốt trong sốt mò?", a: "Sốt > 38–40 °C liên tục, kéo dài 15–20 ngày, có thể tới 27 ngày nếu không điều trị; có khi rét run 1–2 ngày đầu." },
    { q: "Vị trí hay gặp nốt loét sốt mò?", a: "Vùng da mềm, ẩm: bộ phận sinh dục, bẹn, mông (33%), nách (21%), đầu mặt cổ (19%)." },
    { q: "Đặc điểm nốt loét sốt mò?", a: "Không đau, không ngứa, thường 1 nốt, tròn/bầu dục 1 mm – 2 cm; nốt phỏng dịch đục trên nền sẩn đỏ → vảy → loét đáy nông, nâu sẫm, không mủ, không tiết dịch; ~80% BN." },
    { q: "Đặc điểm hạch trong sốt mò?", a: "Hạch khu vực nốt loét hơi sưng, đau, không đỏ, di động, xuất hiện cùng sốt hoặc sau 2–3 ngày – chỉ điểm tìm nốt loét; hạch toàn thân sưng đau nhẹ hơn." },
    { q: "Đặc điểm ban trong sốt mò?", a: "Thường ngày 4–5; ở mình, chi, toàn thân; dát sẩn đỏ nhạt, không đau, không mủ, không ngứa; lặn không để dấu vết; 35–70% BN." },
    { q: "Thời kỳ hồi phục sốt mò?", a: "Sau 14–30 ngày nhiệt độ giảm nhanh, tiểu nhiều; hồi phục nhiều tuần – tháng; không điều trị bệnh cũng tự lui; điều trị đúng hết sốt sau nhiều nhất 24 giờ." },
    { q: "Dấu hiệu da và mắt giúp phân biệt sốt mò (GT)?", a: "Da xung huyết hồng hào, mắt đỏ nhiều tia máu (xung huyết kết mạc) – phân biệt với sốt rét, thương hàn." },
    { q: "Biến chứng tim mạch của sốt mò?", a: "Mạch nhiệt phân ly, viêm cơ tim, truỵ tim mạch." },
    { q: "Biến chứng hô hấp, thần kinh, thận của sốt mò?", a: "Viêm phổi kẽ; viêm não, màng não; viêm cầu thận, suy thận cấp." },
    { q: "Tỷ lệ tử vong sốt mò?", a: "Tuỳ chủng địa phương: Việt Nam ~1%; Indonesia, Đài Loan 5–20%; Malaysia 15–20%; Nhật Bản 20–60%." },
    { q: "Căn cứ chẩn đoán sốt mò?", a: "Khởi phát đột ngột: sốt cao liên tục, vết loét, hạch khu vực, ban da; dịch tễ sống/làm việc/vào vùng lưu hành; test điều trị thử." },
    { q: "Cận lâm sàng chẩn đoán sốt mò?", a: "Huyết thanh IgM, IgG; PCR; nuôi cấy; XN hỗ trợ CTM, men gan, chức năng thận, X-quang ngực, ECG, siêu âm tim." },
    { q: "Phản ứng Weil-Felix?", a: "Dùng KN OXK của Proteus mirabilis phát hiện kháng thể sốt mò; không đặc hiệu nhưng rẻ, dễ làm." },
    { q: "Chẩn đoán phân biệt sốt mò?", a: "Bệnh do xoắn khuẩn (Leptospira), thương hàn, sốt Dengue, sốt rét." },
    { q: "Phân biệt sốt mò với thương hàn?", a: "Thương hàn khởi phát từ từ, ban ít ở bụng, óc ách hố chậu phải, không loét, không đau cơ, không mắt đỏ, Widal (+)." },
    { q: "Phân biệt sốt mò với Dengue?", a: "Dengue sốt 6–7 ngày, ban xuất huyết khi sốt giảm/hết sốt, không loét; sốt mò ban mọc khi đang sốt cao, sốt kéo dài." },
    { q: "Thuốc ưu tiên điều trị sốt mò và liều?", a: "Doxycyclin 100 mg × 2 viên/ngày, 7–15 ngày." },
    { q: "Thuốc thay thế điều trị sốt mò?", a: "Azithromycin (ngày đầu 500 mg, sau 250 mg/ngày) hoặc chloramphenicol (50 mg/kg/ngày; người lớn 500 mg × 4 lần/ngày)." },
    { q: "Điều trị sốt mò ở phụ nữ có thai, trẻ nhỏ?", a: "Azithromycin." },
    { q: "Điều trị sốt mò kháng thuốc?", a: "Doxycyclin hoặc azithromycin + rifampicin (600–900 mg/ngày người lớn)." },
    { q: "Thời gian điều trị sốt mò?", a: "7–15 ngày." },
    { q: "Vì sao sốt mò hay tái phát dù đã điều trị (GT)?", a: "Chloramphenicol, tetracyclin chỉ kìm khuẩn; Rickettsia tồn tại trong hạch, hệ võng nội mô; điều trị sớm làm đáp ứng kháng thể thấp." },
    { q: "Phòng bệnh sốt mò?", a: "Bảo vệ cá nhân (quần áo kín, tất, giày; không nằm ngồi, phơi đồ trên cỏ); phát quang, diệt mò, diệt chuột; không KS dự phòng; chưa có vaccine." },
    { q: "Vì sao chưa có vaccine sốt mò?", a: "Nhiều typ kháng nguyên đặc hiệu, không có miễn dịch chéo giữa các typ." }
  ],

  tn: [
    { c: "Nam 35 tuổi làm rẫy ở vùng bán sơn địa, sốt cao 39,5 °C liên tục 7 ngày, nhức đầu, đau cơ, mắt đỏ. Khám thấy hạch bẹn phải sưng đau, di động; tìm kỹ thấy ở bìu một vết loét tròn 8 mm, đáy nông màu nâu sẫm, phủ vảy đen, không đau, không mủ.",
      q: "Chẩn đoán nghĩ nhiều nhất?",
      o: [
        "Sốt mò – sốt cao liên tục, nốt loét vảy đen không đau ở vùng da ẩm, hạch khu vực",
        "Thương hàn – sốt kéo dài, mạch nhiệt phân ly, vết loét là mảng Peyer ở ngoài da",
        "Sốt rét – sốt cao ở vùng rừng núi, vết loét do muỗi Anopheles đốt gây hoại tử da",
        "Giang mai – săng không đau ở bộ phận sinh dục kèm hạch bẹn là đặc trưng điển hình"
      ], a: 0,
      g: "Sốt mò: sốt cao liên tục, hội chứng loét – hạch – ban; loét ở vùng da mềm, ẩm (sinh dục, bẹn 33%), không đau, không ngứa, đáy nông nâu sẫm, không mủ; hạch khu vực là chỉ điểm tìm loét; dịch tễ vùng lưu hành, làm rẫy." },

    { c: "Bác sĩ khám một bệnh nhân sốt 6 ngày nghi sốt mò nhưng chưa thấy vết loét. Hạch nách trái sưng đau, di động, không đỏ.",
      q: "Bước khám tiếp theo hợp lý?",
      o: [
        "Tìm kỹ nốt loét ở nách, ngực, chi trên trái – vùng hạch khu vực dẫn lưu",
        "Kết luận không phải sốt mò vì sốt mò luôn có vết loét rõ ở bộ phận sinh dục",
        "Chọc hút hạch nách làm kháng sinh đồ vì đây là áp xe hạch do tụ cầu vàng",
        "Chỉ cần làm xét nghiệm Widal vì hạch nách điển hình cho bệnh thương hàn"
      ], a: 0,
      g: "Hạch khu vực nốt loét xuất hiện cùng sốt hoặc sau 2–3 ngày, là chỉ điểm để tìm nốt loét. Loét chỉ gặp ~80% và có thể ở vị trí khuất (nách 21%, sinh dục, bẹn, mông 33%…) → cần khám kỹ." },

    { c: "Sinh viên hỏi vì sao bệnh nhân sốt mò vừa có hạch khu vực rồi hạch toàn thân, vừa có viêm phổi kẽ, viêm cơ tim, mắt đỏ.",
      q: "Giải thích dựa trên cơ chế bệnh sinh?",
      o: [
        "Từ vết đốt theo bạch huyết (hạch) và vào máu gây viêm nội mạc mạch các cơ quan",
        "Độc tố của ấu trùng mò tiết ra gây phản ứng dị ứng toàn thân, không có vi khuẩn lan",
        "Vi khuẩn chỉ khu trú tại vết loét, các triệu chứng khác là do sốt cao kéo dài gây nên",
        "Vi khuẩn sinh nội độc tố LPS mạnh làm sốc nhiễm khuẩn và tổn thương đa cơ quan"
      ], a: 0,
      g: "Cơ chế: vết đốt → hệ bạch huyết → hạch khu vực → hạch toàn thân; vết đốt → máu → viêm nội mạc mạch máu → cơ quan (tim, phổi, thận, não). Orientia không có LPS ở thành tế bào." },

    { c: "Bệnh nhân sốt mò được bác sĩ tuyến dưới điều trị ceftriaxon 2 g/ngày suốt 5 ngày nhưng vẫn sốt cao.",
      q: "Giải thích phù hợp?",
      o: [
        "Orientia không có peptidoglycan, ký sinh nội bào nên β-lactam không tác dụng",
        "Liều ceftriaxon còn thấp, cần tăng lên 4 g/ngày là sẽ cắt sốt trong 24 giờ",
        "Ceftriaxon có tác dụng nhưng cần dùng đủ 14 ngày mới bắt đầu hạ sốt được",
        "Bệnh nhân đã kháng ceftriaxon do đột biến men β-lactamase của vi khuẩn"
      ], a: 0,
      g: "Orientia tsutsugamushi: cầu trực khuẩn Gram âm, thành tế bào không có peptidoglycan và LPS, ký sinh nội bào bắt buộc → dùng doxycyclin (ưu tiên), azithromycin, chloramphenicol, rifampicin." },

    { c: "Nam 40 tuổi, sốt mò điển hình với nốt loét ở nách, không có chống chỉ định.",
      q: "Phác đồ ưu tiên theo slide?",
      o: [
        "Doxycyclin 100 mg × 2 viên/ngày, trong 7–15 ngày",
        "Ceftriaxon 2 g tĩnh mạch mỗi ngày, trong 10 ngày",
        "Chloramphenicol 500 mg × 4 lần/ngày là lựa chọn đầu",
        "Rifampicin đơn độc 600 mg/ngày, trong 7 ngày liền"
      ], a: 0,
      g: "Lựa chọn ưu tiên: doxycyclin 100 mg × 2 viên/ngày; thay thế: azithromycin, chloramphenicol; thời gian 7–15 ngày. Rifampicin chỉ phối hợp khi kháng thuốc." },

    { c: "Phụ nữ mang thai 24 tuần, sốt cao 8 ngày sau khi đi cắt cỏ ven suối, có nốt loét vảy đen ở bẹn và hạch bẹn.",
      q: "Kháng sinh phù hợp nhất?",
      o: [
        "Azithromycin: ngày đầu 500 mg, các ngày sau 250 mg/ngày",
        "Doxycyclin 100 mg × 2 viên/ngày vì là lựa chọn ưu tiên",
        "Chloramphenicol 500 mg × 4 lần/ngày cho đến khi cắt sốt",
        "Không dùng kháng sinh, chờ sinh xong mới bắt đầu điều trị"
      ], a: 0,
      g: "Phụ nữ có thai và trẻ nhỏ: azithromycin (ngày đầu 500 mg, các ngày sau 250 mg/ngày). Doxycyclin (nhóm tetracyclin) tránh ở thai phụ, trẻ nhỏ." },

    { c: "Bệnh nhân sốt mò đã dùng doxycyclin đủ liều 4 ngày, tuân thủ tốt nhưng vẫn sốt cao; chẩn đoán đã được xác định bằng PCR, không có ổ nhiễm khác.",
      q: "Hướng xử trí theo slide?",
      o: [
        "Nghĩ kháng thuốc: phối hợp doxycyclin hoặc azithromycin với rifampicin",
        "Chuyển sang ceftriaxon liều cao vì doxycyclin đã thất bại hoàn toàn",
        "Ngừng hẳn kháng sinh vì sốt mò không điều trị cũng tự khỏi sau 2 tuần",
        "Thêm corticoid liều cao kéo dài 2 tuần thay hẳn cho kháng sinh hiện tại"
      ], a: 0,
      g: "Điều trị đúng thường hết sốt, cải thiện lâm sàng sau nhiều nhất 24 giờ. Không đáp ứng (kháng thuốc) → doxycyclin/azithromycin + rifampicin (600–900 mg/ngày người lớn)." },

    { c: "Một bệnh nhân sốt cao kéo dài, nghi sốt mò nhưng chưa làm được xét nghiệm đặc hiệu. Sau 24 giờ uống doxycyclin, bệnh nhân hết sốt, dễ chịu.",
      q: "Ý nghĩa của diễn biến này?",
      o: [
        "Test điều trị thử dương tính – củng cố thêm chẩn đoán sốt mò",
        "Chứng tỏ bệnh nhân bị sốt rét vì doxycyclin diệt Plasmodium",
        "Không có ý nghĩa vì sốt mò cần ít nhất 2 tuần mới hết sốt",
        "Chứng tỏ thương hàn vì doxycyclin là thuốc đặc trị thương hàn"
      ], a: 0,
      g: "Chẩn đoán sốt mò chủ yếu dựa lâm sàng, dịch tễ và test điều trị thử: chẩn đoán, điều trị đúng → hết sốt, cải thiện sau nhiều nhất 24 giờ." },

    { c: "Bệnh nhân sốt 10 ngày, ban dát sẩn toàn thân, có nốt loét ở nách. Xét nghiệm huyết thanh: IgG dương tính từ ngày 6, IgM chưa xuất hiện. Bệnh nhân sống nhiều năm ở vùng lưu hành.",
      q: "Diễn giải đáp ứng miễn dịch?",
      o: [
        "Phù hợp nhiễm thứ phát: IgG xuất hiện sớm ngày 6, IgM muộn khoảng ngày 12",
        "Loại trừ sốt mò vì sốt mò luôn có IgM xuất hiện trước IgG trong mọi trường hợp",
        "Phù hợp nhiễm tiên phát vì IgG xuất hiện vào ngày 6 là đặc trưng nhiễm lần đầu",
        "Chứng tỏ bệnh nhân đã tiêm vaccine sốt mò trước đây nên IgG xuất hiện sớm hơn"
      ], a: 0,
      g: "Nhiễm tiên phát: IgM ngày 8, IgG ngày 12. Nhiễm thứ phát: IgG sớm ngày 6, IgM khoảng ngày 12. Người sống trong ổ dịch có thể mắc nhiều lần. Chưa có vaccine sốt mò." },

    { c: "Bệnh nhân sốt 12 ngày, nhức đầu, li bì, mạch 84 lần/phút khi sốt 40 °C. Không có nốt loét, ban hồng thưa vài nốt ở bụng, bụng chướng, óc ách hố chậu phải, không đau cơ, mắt không đỏ.",
      q: "Chẩn đoán nghĩ nhiều hơn?",
      o: [
        "Thương hàn: khởi phát từ từ, ban thưa ở bụng, óc ách hố chậu phải, không loét",
        "Sốt mò: vì có mạch nhiệt phân ly và sốt kéo dài trên 10 ngày như điển hình",
        "Sốt Dengue: vì sốt cao kéo dài và có ban hồng thưa vài nốt ở vùng bụng",
        "Sốt rét: vì sốt cao liên tục, li bì và không có vết loét ở ngoài da"
      ], a: 0,
      g: "Thương hàn giống sốt mò (sốt kéo dài, mạch nhiệt phân ly, li bì) nhưng khởi phát từ từ, ban ít thưa ở bụng, bụng chướng, óc ách hố chậu phải; không loét, không đau cơ, không mắt đỏ; Widal (+)." },

    { c: "Bệnh nhân sốt cao đột ngột 5 ngày, đau cơ, mắt đỏ, da xung huyết. Ngày 6 hết sốt thì xuất hiện chấm xuất huyết ở chân. Không thấy vết loét, không hạch khu vực.",
      q: "Chẩn đoán nghĩ nhiều hơn và lý do?",
      o: [
        "Sốt xuất huyết Dengue: sốt 6–7 ngày, ban xuất huyết lúc hết sốt, không loét",
        "Sốt mò: vì mắt đỏ, da xung huyết và ban xuất hiện khi bệnh nhân hết sốt",
        "Thương hàn: vì sốt cao đột ngột, mắt đỏ và ban xuất huyết ở hai chân",
        "Sốt rét: vì sốt cao đột ngột rồi tự hết sốt kèm theo xuất huyết dưới da"
      ], a: 0,
      g: "Dengue giống sốt mò (sốt cao đột ngột, đau cơ, xung huyết, mắt đỏ) nhưng sốt chỉ 6–7 ngày, ban xuất huyết mọc khi sốt giảm/hết sốt (sốt mò ban mọc khi đang sốt cao), không có vết loét." },

    { c: "Bệnh nhân sốt mò ngày 10 không được điều trị, nay khó thở, ho khan, SpO₂ 88%; X-quang tổn thương mô kẽ lan toả hai phổi; tiếng tim mờ, HA 85/50 mmHg.",
      q: "Nhận định đúng?",
      o: [
        "Thể nặng: viêm phổi kẽ và viêm cơ tim do viêm nội mạc mạch – điều trị tích cực",
        "Biến chứng bình thường của mọi thể sốt mò, chỉ cần hạ sốt rồi theo dõi tại nhà",
        "Bội nhiễm phế cầu đơn thuần, chỉ cần đổi sang ceftriaxon là sẽ khỏi hoàn toàn",
        "Phù phổi do truyền dịch quá nhiều, chỉ cần dùng lợi tiểu mà không cần kháng sinh"
      ], a: 0,
      g: "Biến chứng: tim mạch (mạch nhiệt phân ly, viêm cơ tim, truỵ mạch), hô hấp (viêm phổi kẽ), thần kinh (viêm não – màng não), thận (viêm cầu thận, suy thận cấp). Cơ chế: viêm nội mạc mạch máu. Thể nặng dễ tử vong." },

    { c: "Một nhóm bộ đội hành quân qua rừng rậm ven suối mùa mưa; sau 2 tuần nhiều người sốt cao, có nốt loét ở bẹn, nách. Chỉ huy hỏi cách phòng cho đợt sau.",
      q: "Biện pháp phù hợp nhất?",
      o: [
        "Mặc quần áo chẽn gấu, tất giày, không nằm, phơi đồ trên cỏ; diệt mò, chuột",
        "Tiêm vaccine sốt mò cho toàn đơn vị trước mỗi đợt hành quân vào rừng mùa mưa",
        "Uống doxycyclin dự phòng hằng ngày cho mọi người suốt thời gian ở trong rừng",
        "Chỉ cần ngủ màn chống muỗi vì muỗi Anopheles là vector truyền bệnh sốt mò"
      ], a: 0,
      g: "Phòng bệnh: bảo vệ cá nhân khỏi mò đốt (quần áo chẽn gấu, tất, giày; không phơi quần áo, đặt ba lô, nằm trên cỏ), phát quang, diệt mò, diệt chuột. GT: không dùng KS dự phòng (ít hiệu quả, tốn kém); chưa có vaccine." },

    { c: "Sinh viên thắc mắc vì sao ấu trùng mò chỉ đốt 1 lần trong đời nhưng vẫn truyền được bệnh cho người.",
      q: "Giải thích đúng?",
      o: [
        "Mò truyền Orientia qua trứng: ấu trùng sinh ra đã mang mầm bệnh từ mò mẹ",
        "Ấu trùng nhiễm khuẩn khi đốt người bệnh rồi đốt tiếp người lành ngay sau đó",
        "Con mò trưởng thành 8 chân mới là giai đoạn chính hút máu và truyền bệnh",
        "Vi khuẩn lây qua phân mò dính trên cỏ rồi xâm nhập qua đường hô hấp người"
      ], a: 0,
      g: "Ấu trùng mò (6 chân) chỉ đốt 1 lần trong đời. GT: mò truyền mầm bệnh qua trứng đến đời thứ 3 → ấu trùng sinh ra đã mang mầm bệnh; mò vừa là vật chủ vừa là trung gian; người nhiễm chỉ ngẫu nhiên." },

    { c: "Bệnh nhân sốt cao 9 ngày, phát hiện nốt loét vảy đen ở mông, hạch bẹn. Huyết thanh Weil-Felix với kháng nguyên OXK dương tính.",
      q: "Cơ sở của phản ứng Weil-Felix trong sốt mò?",
      o: [
        "Orientia có KN polysaccharid giống KN OXK của Proteus mirabilis (chéo)",
        "Phản ứng tìm trực tiếp DNA của Orientia nên rất đặc hiệu cho chẩn đoán sốt mò",
        "Phản ứng phát hiện kháng thể đặc hiệu typ nên phân biệt được từng chủng mò",
        "Phản ứng nuôi cấy Orientia trên môi trường Proteus nên cần thời gian 3 tuần"
      ], a: 0,
      g: "KN không đặc hiệu: Orientia có polysaccharid giống KN OXK của trực khuẩn đường ruột Proteus mirabilis → phản ứng Weil-Felix; không đặc hiệu nhưng rẻ, dễ làm. Xác chẩn: IFA, PCR." },

    { c: "Bé 6 tuổi sốt cao 8 ngày sau khi đi chơi bụi cỏ ven sông, có nốt loét ở nách và hạch nách.",
      q: "Kháng sinh phù hợp theo slide?",
      o: [
        "Azithromycin, chọn cho trẻ nhỏ",
        "Ceftriaxon tĩnh mạch liều cao",
        "Amoxicillin uống trong 10 ngày",
        "Gentamicin tiêm bắp trong 7 ngày"
      ], a: 0,
      g: "Phụ nữ có thai và trẻ nhỏ: azithromycin. β-lactam (ceftriaxon, amoxicillin) không tác dụng vì Orientia không có peptidoglycan, ký sinh nội bào." },

    { c: "Bệnh nhân sốt cao 3 ngày, mới phát hiện nốt loét ở bẹn. Gia đình hỏi khi nào thường xuất hiện ban và ban có đặc điểm gì.",
      q: "Tư vấn đúng theo slide?",
      o: [
        "Ban thường ngày 4–5, dát sẩn không ngứa, không mủ, lặn không để dấu vết",
        "Ban luôn xuất hiện ngay ngày 1, là bóng nước rất ngứa và để lại sẹo lõm vĩnh viễn",
        "Ban chỉ mọc ở lòng bàn tay, bàn chân và luôn có ở 100% bệnh nhân sốt mò",
        "Ban xuất hiện khi đã hết sốt, dạng chấm xuất huyết như trong sốt xuất huyết"
      ], a: 0,
      g: "Ban da sốt mò: thường ngày 4–5; ở mình, chi, toàn thân; dạng nốt hoặc dát sẩn, đỏ nhạt, không đau, không mủ, không ngứa; lặn không để dấu vết; 35–70% BN. GT: trừ lòng bàn tay chân; mọc khi đang sốt cao." },

    { c: "Bệnh nhân 50 tuổi đi rừng về, sốt cao 7 ngày. Khám da toàn thân kỹ không tìm thấy nốt loét, có hạch toàn thân, ban dát sẩn.",
      q: "Nhận định đúng?",
      o: [
        "Chưa loại trừ sốt mò: loét chỉ gặp khoảng 80%; dựa thêm dịch tễ, xét nghiệm",
        "Loại trừ sốt mò vì 100% bệnh nhân sốt mò đều phải có nốt loét điển hình",
        "Chắc chắn là thương hàn vì không có loét và có hạch toàn thân sưng đau",
        "Chắc chắn là sốt rét vì đi rừng về và không có loét ở bộ phận sinh dục"
      ], a: 0,
      g: "Nốt loét gặp ~80% trường hợp; không thấy loét không loại trừ. Chẩn đoán dựa sốt, loét, hạch, ban, dịch tễ, test điều trị thử và IgM/IgG, PCR." },

    { c: "Bệnh nhân sốt mò ở Việt Nam được người nhà lo lắng hỏi về nguy cơ tử vong vì đọc thấy tử vong rất cao ở Nhật Bản.",
      q: "Giải thích phù hợp?",
      o: [
        "Tử vong phụ thuộc chủng lưu hành từng vùng: Việt Nam ~1%, Nhật Bản 20–60%",
        "Tử vong như nhau ở mọi nước, khoảng 50%, vì cùng một loài vi khuẩn gây bệnh",
        "Ở Việt Nam sốt mò không bao giờ tử vong nên không cần nhập viện theo dõi",
        "Tử vong chỉ phụ thuộc tuổi bệnh nhân, không liên quan gì đến chủng vi khuẩn"
      ], a: 0,
      g: "Tử vong khác nhau ở từng nước, vùng, phụ thuộc chủng lưu hành địa phương: VN 1%, Indonesia và Đài Loan 5–20%, Malaysia 15–20%, Nhật Bản 20–60%." },

    { c: "Bệnh nhân sốt mò cần dùng chloramphenicol vì không có doxycyclin và azithromycin; nặng 60 kg.",
      q: "Liều đúng theo slide?",
      o: [
        "500 mg × 4 lần/ngày (50 mg/kg/ngày)",
        "100 mg × 2 lần/ngày như doxycyclin",
        "500 mg ngày đầu, sau đó 250 mg/ngày",
        "2 g tiêm tĩnh mạch liều duy nhất"
      ], a: 0,
      g: "Chloramphenicol 50 mg/kg/ngày; người lớn 500 mg × 4 lần/ngày; 7–15 ngày. Doxycyclin 100 mg × 2; azithromycin 500 mg ngày đầu rồi 250 mg/ngày." }
  ]
});
