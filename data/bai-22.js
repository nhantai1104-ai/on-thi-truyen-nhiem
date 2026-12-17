/* ============================================================
   BÀI 22 – BỆNH SỐT RÉT THƯỜNG (giáo trình: Bài 24)
   Nguồn chính: slide ThS.BS. Nguyễn Thị Kim Duyên (45 slide)
   Bổ sung: Giáo trình Truyền nhiễm ĐH KTYD Đà Nẵng 2020, tr. 154–163
   [GT] = ý lấy từ giáo trình · [!] = slide và giáo trình khác nhau
   ============================================================ */
addLesson({
  id: "bai-22",
  so: 22,
  ten: "Bệnh sốt rét thường",
  nguon: "Slide (45 slide) + Giáo trình tr. 154–163",
  mucTieu: [
    "Trình bày được nguyên nhân, đường lây và cách dự phòng bệnh sốt rét.",
    "Vận dụng được cơ chế bệnh sinh giải thích các triệu chứng lâm sàng của bệnh sốt rét.",
    "Chẩn đoán, điều trị, theo dõi và tiên lượng được bệnh sốt rét thường."
  ],

  phan: [
    {
      h: "1. Đại cương",
      blocks: [
        { t: "list", items: [
          "Bệnh truyền nhiễm do ==5 loài ký sinh trùng Plasmodium==: **P. falciparum, P. vivax, P. malariae, P. ovale, P. knowlesi**.",
          "[GT] Lây theo ==đường máu==; lây truyền ==chủ yếu do muỗi Anopheles==.",
          "Biểu hiện: ==cơn sốt rét điển hình 3 giai đoạn: rét run → sốt → vã mồ hôi==; ==sốt có chu kỳ==; kèm ==thiếu máu, lách to==.",
          "KSTSR gây ==miễn dịch đặc hiệu nhưng không bền vững==.",
          "Bệnh ==lưu hành địa phương==, điều kiện thuận lợi có thể ==gây thành dịch==.",
          "==Chưa có vaccine==; có thuốc điều trị đặc hiệu; có thể phòng chống được.",
          "[GT] Thể bệnh: mang KST lạnh, tiên phát (sơ nhiễm), tái phát, thông thường điển hình, sốt rét ác tính, sốt rét đái huyết cầu tố."
        ]},
        { t: "list", items: [
          { x: "**Việt Nam**", sub: [
            "Lưu hành chủ yếu ở ==miền Trung – Tây Nguyên và miền Đông Nam Bộ==.",
            "Nhiều tỉnh Bắc, Nam đã loại trừ, nhưng vẫn có ==sốt rét ngoại lai== (đi làm, công tác, du lịch vùng lưu hành về).",
            "==P. falciparum kháng hầu hết thuốc đơn trị==, kể cả ==artemisinin và dẫn chất==, và một số thuốc phối hợp.",
            "[GT] Pf kháng chloroquin từ ==1961==, đa kháng sulfonamid, pyrimethamin, fansidar; hiệu lực quinin giảm."
          ]}
        ]}
      ]
    },

    {
      h: "2. Mầm bệnh",
      blocks: [
        { t: "table", title: "5 loài KSTSR ở người", head: ["Loài", "Chu kỳ vô tính hồng cầu", "Đặc điểm"], rows: [
          ["**P. falciparum**", "==48 giờ==", "==Gây thể nặng==: sốt rét ác tính, sốt rét đái huyết cầu tố, sốt rét dai dẳng"],
          ["**P. vivax**", "==48 giờ==", "Có ==thể ngủ trong gan (hypnozoite)== → ==tái phát xa=="],
          ["**P. ovale**", "==72 giờ== (slide)", "Có ==thể ngủ trong gan== → tái phát xa"],
          ["**P. malariae**", "==72 giờ==", "Tồn tại rất lâu (GT: tái phát tới 3–50 năm)"],
          ["**P. knowlesi** (2009)", "==24 giờ==", "Gen rất gần P. vivax, hình thể giống P. malariae; ==có thể gây bệnh nặng, tử vong=="]
        ]},
        { t: "note", kind: "warn", text: "[!] **GT** chỉ nêu **4 loài** (chưa có P. knowlesi). **Slide**: **5 loài**. ==Làm bài theo slide.== Thêm để hiểu: P. ovale theo y văn quốc tế có chu kỳ 48 giờ; bài giảng và GT ghi 72 giờ." },
        { t: "flow", title: "Vòng đời KSTSR", steps: [
          { h: "Muỗi Anopheles đốt → tiêm thoa trùng", d: ["Thoa trùng theo máu vào gan"] },
          { h: "Chu trình ngoài hồng cầu (trong gan)", d: ["Thể phân liệt trong tế bào gan → phóng thích merozoite", "P. vivax, P. ovale: một số thành ==thể ngủ (hypnozoite)== nằm im trong gan"] },
          { h: "Chu trình hồng cầu (vô tính)", d: ["Thể tư dưỡng non → tư dưỡng già → ==thể phân liệt (hoa thị)== → vỡ hồng cầu, giải phóng merozoite xâm nhập hồng cầu mới", "==Mỗi lần vỡ = 1 cơn sốt=="] },
          { h: "Giao bào", d: ["Một số merozoite biệt hoá thành ==giao bào đực/cái== – dạng lây cho muỗi"] },
          { h: "Chu trình bào tử (trong muỗi)", d: ["Muỗi hút giao bào → giao tử kết hợp → di noãn → noãn nang → thoa trùng ở tuyến nước bọt"] }
        ]},
        { t: "list", items: [
          "[GT] KSTSR: đơn bào, họ Plasmodidae, lớp Protozoa. Chu kỳ có 2 giai đoạn: ==trong gan (tiền hồng cầu)== và ==trong máu (hồng cầu)==.",
          { x: "**Phân bố ở Việt Nam**", sub: [
            "Phổ biến nhất: ==P. falciparum và P. vivax==.",
            "==Pf > Pv ở vùng rừng núi đồi và ven biển miền Nam từ Phan Thiết trở vào==.",
            "==Pv chiếm đa số ở đồng bằng, ven biển nước lợ từ Phan Thiết trở ra==."
          ]}
        ]}
      ]
    },

    {
      h: "3. Nguồn bệnh – đường lây – vùng sốt rét",
      blocks: [
        { t: "list", items: [
          "**Nguồn bệnh**: ==bệnh nhân sốt rét== và ==người mang ký sinh trùng lạnh==.",
          "BN sơ nhiễm là nguồn bệnh ==từ khi có giao bào trong máu==: ==ngày 10–14 với P. falciparum==, ==từ ngày thứ 3 với P. vivax==. BN ==tái phát lây sớm hơn==.",
          "**Người mang KST lạnh**: sống, bị nhiễm từ nhỏ ở vùng lưu hành, ==đã có một phần miễn dịch==; tỷ lệ ==tăng theo tuổi== ở vùng sốt rét nặng."
        ]},
        { t: "tree", root: "Đường lây – qua máu", kids: [
          { h: "Chủ yếu: muỗi Anopheles", d: ["[GT] 3 vector chính ở VN: ==An. minimus, An. dirus, An. sundaicus=="] },
          { h: "Thứ yếu", d: ["==Truyền máu==", "==Mẹ – con qua nhau thai=="] }
        ]},
        { t: "table", title: "[GT] 3 vector chính ở Việt Nam", head: ["Vector", "Trú ẩn ban ngày", "Phân bố"], rows: [
          ["An. minimus", "Trong nhà", "Rừng núi đồi toàn quốc, rừng thưa, ven rừng rậm, độ cao < 800 m (chủ yếu 200–400 m), nước chảy chậm"],
          ["An. dirus", "==Hoàn toàn ngoài nhà==", "Từ vĩ tuyến 18 trở vào, rừng rậm, địa hình bằng"],
          ["An. sundaicus", "Trong nhà", "==Ven biển nước lợ Nam Bộ=="]
        ]},
        { t: "list", items: [
          "[GT] An. minimus, An. dirus hoạt động ==18–19 giờ đến 5–6 giờ sáng==, đốt từ chập tối, ==mạnh nhất nửa đêm==.",
          "[GT] **Mùa sốt rét**: miền Bắc đỉnh ==tháng 4–5 và 9–10== (đầu và cuối mùa mưa); tháng 6–8 mưa lũ bọ gậy kém phát triển; < 20 °C muỗi giảm sinh sản. Miền Nam > 20 °C quanh năm → có cả năm, nhiều vào mùa mưa.",
          { x: "[GT] **7 vùng sốt rét**", sub: [
            "I – đồng bằng, đô thị: ==không lưu hành==.",
            "II – trung du, đồi thấp: nhẹ. III – núi đồi, rừng thưa: vừa.",
            "IV – ==núi rừng Đông Nam Bộ, Tây Nguyên: nặng==.",
            "V – cao nguyên miền Bắc: nhẹ.",
            "VI – núi cao > 800 m (Bắc), > 1.200–1.500 m (Nam): ==không lưu hành==.",
            "VII – ven biển nước lợ: không ổn định."
          ]}
        ]}
      ]
    },

    {
      h: "4. Sinh lý bệnh",
      blocks: [
        { t: "flow", title: "Cơn sốt rét", steps: [
          { h: "Thể hoa thị (rosace) vỡ", d: ["Giải phóng ==sắc tố sốt rét (hemozoin)== vào máu"] },
          { h: "Hemozoin = chí nhiệt tố", d: ["Tác động ==trung tâm điều hoà nhiệt== tương tự ==nội độc tố=="] },
          { h: "Chu kỳ cơn sốt", d: ["Theo ==chu kỳ vô tính trong hồng cầu== của từng loài", "==Sơ nhiễm: không đồng nhịp== (asynchrone) → về sau ==đồng nhịp== hơn"] }
        ]},
        { t: "tree", root: "Thiếu máu – 3 cơ chế", kids: [
          { h: "1. Hoa thị vỡ", d: ["Hồng cầu nhiễm KST vỡ, giải phóng merozoite vào huyết tương"] },
          { h: "2. Thực bào", d: ["Hồng cầu bị ==tế bào đơn nhân thực bào=="] },
          { h: "3. Huyết tán miễn dịch", d: ["Kháng thể + kháng nguyên KST gắn trên màng hồng cầu → ==immunohemolyse=="] }
        ]},
        { t: "tree", root: "Gan to, lách to", kids: [
          { h: "Cơ chế chung", d: ["==Xung huyết + tăng hoạt tính== ở gan, lách"] },
          { h: "Lách", d: ["==Lympho tổng hợp kháng thể==", "==Monocyte – đại thực bào thực bào hồng cầu nhiễm KST=="] },
          { h: "Gan", d: ["==Tế bào Kupffer== thực bào"] }
        ]},
        { t: "list", items: [
          "[GT] **Giải phẫu bệnh**: tổn thương do thiếu máu, rối loạn vi tuần hoàn gây thiếu oxy tế bào và độc tế bào. Não, thận, tim, phổi, tiêu hoá tổn thương ở ==thể nặng, ác tính do Pf==; sốt rét Pv và Pf thông thường chủ yếu tổn thương ==lách và gan==."
        ]}
      ]
    },

    {
      h: "5. Lâm sàng – đặc điểm chung",
      blocks: [
        { t: "list", items: [
          "**Ủ bệnh**: ==7–21 ngày==.",
          "Sơ nhiễm: ==sốt cao liên tục những ngày đầu, rồi chuyển thành sốt cơn==.",
          "Cơn sốt rét ==3 giai đoạn: rét → nóng → vã mồ hôi==.",
          "Tính ==chu kỳ==: cơn hằng ngày, cách nhật, cách 2 ngày tuỳ loài; ==giữa 2 cơn sinh hoạt gần như bình thường==.",
          "Kèm: ==thiếu máu==, ==bạch cầu bình thường hoặc giảm==, ==lách và gan to==; nhiễm độc chung: nhức đầu, mất ngủ, kém ăn, đau mỏi cơ khớp.",
          "Biểu hiện tuỳ: ==loại KST, sơ nhiễm hay tái phát, cơ địa== (trẻ, người lớn, phụ nữ có thai)."
        ]}
      ]
    },

    {
      h: "6. Sốt rét sơ nhiễm",
      blocks: [
        { t: "list", items: [
          "**Đối tượng**: người từ ==vùng lành mới tới vùng sốt rét==, chưa có miễn dịch; trong vùng lưu hành: ==trẻ 4 tháng – 2–4 tuổi==."
        ]},
        { t: "flow", title: "Diễn tiến sốt rét sơ nhiễm", steps: [
          { h: "Tiền triệu", d: ["Đau mỏi cơ khớp, nhức đầu, chán ăn, ==đắng miệng==, ==gai lạnh sống lưng==, ngáp vặt"] },
          { h: "Giai đoạn đầu", d: ["Sốt tăng nhanh vài ngày → ==sốt liên tục 39–40 °C== hoặc dao động không đều"] },
          { h: "Giai đoạn sau (không điều trị 8–15 ngày)", d: ["Thành ==sốt cơn 3 giai đoạn==; mỗi cơn ==dài 6–12 giờ=="] }
        ]},
        { t: "table", title: "Chu kỳ cơn sốt", head: ["Loài", "Chu kỳ"], rows: [
          ["P. falciparum, P. vivax", "==Cách 48 giờ (cách nhật)=="],
          ["P. malariae", "==Cách 72 giờ (cách 2 ngày)=="],
          ["P. falciparum (hay gặp hơn)", "==Cơn hằng ngày (24 giờ)== do ==≥ 2 lứa KST phát triển so le==, không đồng nhịp"]
        ]},
        { t: "list", items: [
          "Nhiễm trùng nhiễm độc, ==rối loạn thần kinh thực vật nặng hơn sốt rét tái phát==: rét run bần bật, nổi da gà, tái xanh; nóng dữ dội, nhức đầu nặng, nôn, có khi vật vã mê sảng, thở nhanh, đau bụng, tiêu chảy; cuối cùng ==mồ hôi vã như tắm==.",
          "==Hồng cầu có thể chưa giảm nhiều, lách có thể chưa sờ thấy==, nhưng ==mật độ KST thường cao==.",
          "==Chưa thấy giao bào trong 8–10 ngày đầu với Pf== và ==2 ngày đầu với Pv==.",
          "==Sơ nhiễm do Pf dễ chuyển thành nặng== (sốt rét ác tính, đái huyết cầu tố)."
        ]}
      ]
    },

    {
      h: "7. Sốt rét tái phát",
      blocks: [
        { t: "tree", root: "2 cơ chế tái phát", kids: [
          { h: "Thể vô tính trong hồng cầu sót lại", d: ["Tiếp tục phát triển, vượt ngưỡng gây sốt", "Pf, Pv: ==tái phát gần sau 7–14 ngày (bột phát)==", "Pf có thể tái phát sau ==3–6 tháng== ở người đã có một phần miễn dịch"] },
          { h: "Thể ngủ trong gan (hypnozoite)", d: ["==P. vivax, P. ovale==", "==Tái phát xa: vài tuần đến 9–10 tháng=="] }
        ]},
        { t: "list", items: [
          { x: "**Đối tượng**: có tiền sử sốt rét", sub: [
            "==Pf kháng thuốc==, điều trị không diệt hết thể vô tính trong máu.",
            "==Pv không được dùng thuốc diệt thể ngủ trong gan== (primaquin).",
            "[GT] Cơn SR trước đó 1–2 năm (Pf), 1,5–5 năm (Pv, Po), 3–50 năm (Pm); hay gặp khi lao động nặng, trong 6 tháng đầu sau sơ nhiễm."
          ]},
          "Đặc điểm: ==sốt thành cơn điển hình 3 giai đoạn, có chu kỳ ngay từ lúc khởi phát== (khác sơ nhiễm)."
        ]},
        { t: "table", title: "Cơn sốt rét điển hình (tái phát)", head: ["Giai đoạn", "Thời gian", "Biểu hiện"], rows: [
          ["**Rét run**", "==15 phút – 1–2 giờ==", "Rét từ dọc sống lưng ra toàn thân, hai hàm răng đập vào nhau, run bần bật, ==đắp nhiều chăn vẫn rét==; môi tái, mắt quầng, nổi gai ốc, mạch nhanh nhỏ, ==lách to ra, đái nhiều=="],
          ["**Nóng**", "==2–4 giờ== hoặc hơn", "Nóng bức, ==tung chăn==, mặt đỏ, mắt đỏ, da khô nóng, nhức đầu, chóng mặt, nôn, ==40–41 °C==, mạch mạnh nhanh, thở nhanh, hơi đau gan lách, ==nước tiểu ít, sẫm màu=="],
          ["**Vã mồ hôi**", "—", "Nhiệt độ giảm, vã mồ hôi từ trán, đầu, mặt ra toàn thân; ==dễ chịu hẳn==, khát nước, đôi khi ngủ thiếp"]
        ]}
      ]
    },

    {
      h: "8. Triệu chứng khác",
      blocks: [
        { t: "list", items: [
          { x: "**Lách**", sub: [
            "Sơ nhiễm: lách sưng, hơi đau, ==sờ thấy ở 60–70% BN==, chưa rắn, ==về bình thường nếu điều trị tốt==.",
            "Sốt tái diễn nhiều năm hoặc điều trị không tốt (vùng lưu hành nặng): ==lách xơ hoá rắn chắc, không co lại==."
          ]},
          { x: "**Gan**", sub: [
            "Sơ nhiễm: gan sưng xấp xỉ lách (==40–60%==), chức năng gan chưa rối loạn rõ.",
            "Nặng hoặc tái phát dai dẳng: SGOT, SGPT tăng, protein máu giảm, cholesterol toàn phần và este thấp."
          ]},
          { x: "**Thiếu máu**", sub: [
            "Ngoài cơn da xanh; sốt rét lâu năm da xạm, môi thâm.",
            "==Hồng cầu giảm nhanh sau mỗi cơn sốt==: sơ nhiễm còn 3,5–3 triệu; tái diễn nhiều lần có khi ==1–2 triệu==.",
            "Huyết sắc tố giảm, ==hồng cầu lưới tăng==; tan huyết dữ dội → ==vàng da tan huyết, bilirubin tự do tăng==, thậm chí ==đái huyết cầu tố==."
          ]}
        ]}
      ]
    },

    {
      h: "9. Chẩn đoán",
      blocks: [
        { t: "tree", root: "Chẩn đoán xác định – 3 yếu tố", kids: [
          { h: "Lâm sàng", d: ["Khởi phát đột ngột hoặc từ từ với triệu chứng báo trước (RL thần kinh thực vật, tiêu hoá)", "==Cơn sốt rét điển hình (3 giai đoạn, có chu kỳ)==", "Gan to, lách to; thiếu máu"] },
          { h: "Xét nghiệm (quyết định)", d: ["==KSTSR thể vô tính (+) ở máu ngoại vi hoặc tuỷ đồ== → [GT] là tiêu chuẩn chẩn đoán xác định bệnh và nguyên nhân"] },
          { h: "Dịch tễ", d: ["Đang ở/đã đến vùng lưu hành ==ít nhất 7 ngày== hoặc có tiền sử sốt rét", "Hoặc vừa rời vùng sốt rét ==chưa quá 1,5 năm với Pf; 3–4 năm với Pv=="] }
        ]},
        { t: "table", title: "Các kỹ thuật xác định KSTSR", head: ["Kỹ thuật", "Đặc điểm"], rows: [
          ["**Test nhanh RDTs** (kháng nguyên)", "Áp dụng ở cơ sở y tế và ==y tế thôn bản==; kết quả trong ==30 phút==; kháng nguyên ==men LDH== của KST gắn kháng thể đặc hiệu trên que thử; phát hiện được ==cả 4 loài== Pf, Pv, Pm, Po"],
          ["**Lam máu nhuộm Giemsa**", "==Kỹ thuật phổ biến, thường quy==; kết quả trong ==1 giờ=="],
          ["**Sinh học phân tử (PCR)**", "Xác định gen KST; ==định chủng==; phát hiện mật độ thấp ==5–10 KST/mL máu==; xác định cả chủng loại vector; nơi đủ điều kiện"]
        ]},
        { t: "flow", title: "Lam máu Giemsa", steps: [
          { h: "Lấy máu đầu ngón tay", d: ["1 ==giọt dày== tròn 1 cm² + 1 ==giọt mỏng== (250–450 mm²)"] },
          { h: "Xử lý", d: ["Để khô; ==cố định giọt mỏng==; ==phá huỷ hồng cầu ở giọt dày==; nhuộm Giemsa"] },
          { h: "Đọc", d: ["==Giọt dày: phát hiện nhanh và đếm số lượng==", "==Giọt mỏng: định loại KST=="] },
          { h: "Âm tính mà vẫn nghi", d: ["==Làm thêm 2–3 lần, cách nhau 8 giờ== hoặc ==lúc BN đang lên cơn sốt=="] }
        ]},
        { t: "list", items: [
          "[GT] Mật độ trên giọt dày: 1–10 KST/100 vi trường (+); 11–100/100 VT (++); 1–10/1 VT (+++); 11–100/1 VT (++++).",
          "[GT] **QBC**: nhuộm acridin, ly tâm, kính huỳnh quang – dùng khi KST quá ít; không định lượng, định loại (trừ giao bào Pf).",
          "[GT] **Kháng thể**: IFAT (dương tính 7–10 ngày sau nhiễm, dùng sàng lọc ngân hàng máu), IHA (âm tính ở người mới nhiễm, dương tính kéo dài 6–8 năm), ELISA, RIA (nghiên cứu hồi cứu, dịch tễ).",
          "[GT] Test kháng nguyên Pf (ParaSight F): kháng nguyên tồn tại sau khi hết KST, không định loại → giá trị giảm."
        ]}
      ]
    },

    {
      h: "10. Điều trị sốt rét thể thông thường",
      blocks: [
        { t: "table", title: "Thuốc ưu tiên", head: ["Loài KST", "Phác đồ"], rows: [
          ["**P. falciparum**", "==DHA – piperaquin 3 ngày + primaquin liều duy nhất=="],
          ["**Pf + Pv hoặc Pf + Po**", "DHA – piperaquin 3 ngày + ==primaquin 14 ngày=="],
          ["**Pf + Pm hoặc Pf + Pk**", "DHA – piperaquin 3 ngày + primaquin liều duy nhất"],
          ["**P. vivax hoặc P. ovale**", "==Chloroquin 3 ngày + primaquin 14 ngày=="],
          ["**P. malariae hoặc P. knowlesi**", "Chloroquin 3 ngày + primaquin liều duy nhất"]
        ]},
        { t: "list", items: [
          "BN uống ==primaquin ngay từ ngày đầu tiên==.",
          "==Theo dõi uống thuốc hằng ngày== cho BN Pf và Pv để đủ liều, tránh tái phát.",
          { x: "**Thuốc thay thế**", sub: [
            "==Quinin 7 ngày + doxycyclin 7 ngày==.",
            "Hoặc ==quinin 7 ngày + clindamycin 7 ngày== cho ==phụ nữ có thai và trẻ < 8 tuổi==.",
            "Thuốc phối hợp: artesunat – pyronaridin, artesunat – mefloquin…",
            "Pv ==thất bại chloroquin trong 28 ngày== → ==DHA – piperaquin 3 ngày + primaquin cho đủ 14 ngày==."
          ]}
        ]},
        { t: "note", kind: "key", text: "Nhớ nhanh: **Pf → DHA-PPQ**; **Pv/Po/Pm/Pk → chloroquin**. **Primaquin 14 ngày** chỉ khi có **Pv hoặc Po** (diệt thể ngủ trong gan); còn lại primaquin **liều duy nhất** (diệt giao bào, chống lây)." },
        { t: "table", title: "Phụ nữ có thai và cho con bú", head: ["Đối tượng", "Pf hoặc phối hợp có Pf", "Pv / Pm / Po / Pk"], rows: [
          ["**Thai 3 tháng đầu**", "==Quinin sulfat 7 ngày + clindamycin 7 ngày==", "==Chloroquin 3 ngày=="],
          ["**Thai > 3 tháng**", "==DHA – piperaquin 3 ngày==", "Chloroquin 3 ngày"],
          ["**Đang cho con bú**", "Như thai > 3 tháng", "Như thai > 3 tháng"]
        ]},
        { t: "list", items: [
          "==Không dùng primaquin cho phụ nữ có thai và người thiếu men G6PD==.",
          "Cho con bú: ==không dùng primaquin trừ khi biết trẻ không thiếu G6PD==; ==tetracyclin/doxycyclin chống chỉ định== (ảnh hưởng xương, răng trẻ); ==artesunat – pyronaridin, artesunat – mefloquin tiết qua sữa== → không dùng, nếu không có thuốc khác thì ngừng cho bú trong thời gian điều trị."
        ]},
        { t: "note", kind: "warn", text: "[!] **GT** (phác đồ cũ): chọn thuốc theo tuổi – < 3 tuổi DHA-P hoặc artesunat; ≥ 3 tuổi thêm primaquin hoặc CV-8; artesunat tổng 16 mg/kg/7 ngày; DHA-P chia 4 lần theo tuổi. **Slide** (hướng dẫn BYT mới): như bảng trên, DHA-PPQ 1 lần/ngày × 3 ngày theo cân nặng. ==Làm bài theo slide.==" }
      ]
    },

    {
      h: "11. Liều thuốc",
      blocks: [
        { t: "table", title: "DHA – piperaquin (viên 40 mg DHA + 320 mg piperaquin; Arterakine, CV Artecan) – 1 lần/ngày × 3 ngày", head: ["Cân nặng", "Mỗi ngày (ngày 1, 2, 3)"], rows: [
          ["< 8 kg", "½ viên"],
          ["8 – < 17 kg", "1 viên"],
          ["17 – < 25 kg", "1½ viên"],
          ["25 – < 36 kg", "2 viên"],
          ["36 – < 60 kg", "==3 viên=="],
          ["60 – < 80 kg", "4 viên"],
          ["≥ 80 kg", "5 viên"]
        ]},
        { t: "list", items: [
          { x: "**Primaquin** (viên 13,2 mg chứa ==7,5 mg base==)", sub: [
            "Pf / Pm / Pk: ==0,5 mg base/kg liều duy nhất ngày đầu== → ==diệt giao bào==.",
            "Pv / Po: ==0,25 mg base/kg/ngày × 14 ngày==, từ ngày đầu cùng chloroquin → ==diệt thể ngủ trong gan, chống tái phát xa==."
          ]},
          { x: "**Chloroquin** (viên 250 mg chứa ==150 mg base==) – 3 ngày", sub: [
            "Ngày 1: ==10 mg base/kg== (4 viên/ngày với người lớn).",
            "Ngày 2: ==10 mg base/kg==.",
            "Ngày 3: ==5 mg base/kg==.",
            "Thêm để hiểu: tổng = **25 mg base/kg** (slide/GT ghi “250 mg” là lỗi đánh máy)."
          ]},
          { x: "**Quinin sulfat** (viên 250 mg)", sub: [
            "==30 mg/kg/24 giờ, chia đều 3 lần × 7 ngày==.",
            "Không có cân: < 1 tuổi 1 viên/ngày; 1 – < 5 tuổi 1½ viên; 5 – < 12 tuổi 3 viên; 12 – < 15 tuổi 5 viên; ==≥ 15 tuổi 6 viên/ngày== × 7 ngày."
          ]}
        ]}
      ]
    },

    {
      h: "12. Theo dõi và đánh giá đáp ứng",
      blocks: [
        { t: "list", items: [
          "**Lâm sàng**: ==lấy nhiệt độ 3 giờ/lần== khi còn sốt. ==Sau 3 ngày vẫn sốt/xấu đi và còn KST → thay thuốc==; ==không còn KST → tìm nguyên nhân khác==.",
          "**Ký sinh trùng**: lam xét nghiệm chủng và mật độ KST ==ngày bắt đầu, ngày 2 và ngày 7 sau điều trị==."
        ]},
        { t: "timeline", items: [
          { k: "Thất bại điều trị sớm", v: "==Tới ngày 3==: triệu chứng không giảm hoặc nặng lên ==và còn KSTSR=="},
          { k: "Thất bại điều trị muộn", v: "==Từ ngày 4 đến ngày 28==: sốt và ==có KSTSR trở lại==" },
          { k: "Khỏi bệnh", v: "==Hết sốt và sạch KSTSR sau 3 ngày điều trị cho tới ngày 28==" }
        ]}
      ]
    },

    {
      h: "13. Phòng chống sốt rét",
      blocks: [
        { t: "list", items: [
          { x: "**Hoá dự phòng** – chỉ cho ==người chưa có miễn dịch đến vùng sốt rét thời gian ngắn== (công tác, du lịch)", sub: [
            "==Fansidar 525 mg × 2 viên/tuần== hoặc ==mefloquin 250 mg × 1 viên/tuần==.",
            "Dùng ==2 tuần trước khi đến==, ==suốt thời gian ở==, và ==6 tuần sau khi rời== vùng dịch tễ.",
            "[GT] Không dùng hoá dự phòng tập thể kéo dài: tác dụng phụ, kháng thuốc, chi phí cao."
          ]},
          "[GT] Tuyên truyền giáo dục cộng đồng; nâng cao thể trạng (dinh dưỡng, lao động) cho người vùng lưu hành; ==vaccine chưa sử dụng==.",
          { x: "[GT] **Phòng chống vector**", sub: [
            "Cải tạo môi trường: vệ sinh, khơi thông cống rãnh, lấp ao tù, phát quang, ==dời chuồng gia súc==; giám sát thuỷ lợi, hồ chứa, thuỷ điện.",
            "==Bảo vệ cá nhân: màn, rèm, võng tẩm permethrin== – rộng rãi, dễ thuyết phục nhất.",
            "Sinh học: Bacillus thuringiensis H14, thả cá (trắm cỏ, rô phi, bảy màu, săn sắt) diệt bọ gậy.",
            "Phun tồn lưu (ICON): chỉ ==giảm lan truyền== chứ không giảm tỷ lệ mắc; vector kháng nhanh; chỉ dùng ở ổ bệnh trọng điểm, nơi không có màn tẩm."
          ]}
        ]}
      ]
    }
  ],

  tam2: [
    { h: "5 loài: Pf 48 h, Pv 48 h, Po 72 h, Pm 72 h, Pk 24 h", d: ["Pf gây thể nặng; Pv, Po có thể ngủ trong gan → tái phát xa."] },
    { h: "Cơn sốt rét: rét → nóng → vã mồ hôi, có chu kỳ", d: ["Hemozoin từ hoa thị vỡ là chí nhiệt tố. Sơ nhiễm sốt liên tục trước, không đồng nhịp; Pf hay sốt hằng ngày."] },
    { h: "Thiếu máu: hoa thị vỡ + thực bào + huyết tán miễn dịch", d: ["Lách to: lympho tạo kháng thể, đại thực bào thực bào; gan: Kupffer."] },
    { h: "Tái phát gần (Pf, Pv 7–14 ngày) vs tái phát xa (hypnozoite Pv, Po: tới 9–10 tháng)", d: ["Pv không dùng primaquin → tái phát xa."] },
    { h: "Chẩn đoán: LS + KST vô tính (+) + dịch tễ (≥ 7 ngày; Pf ≤ 1,5 năm, Pv ≤ 3–4 năm)", d: ["RDT 30 phút (LDH, 4 loài), Giemsa 1 giờ (dày: phát hiện, mỏng: định loại), PCR 5–10 KST/mL. Âm tính → lặp lại 2–3 lần cách 8 giờ."] },
    { h: "Pf → DHA-PPQ 3 ngày; Pv/Po → chloroquin 3 ngày", d: ["Primaquin: liều duy nhất 0,5 mg/kg (diệt giao bào) hoặc 0,25 mg/kg × 14 ngày khi có Pv/Po."] },
    { h: "Thai 3 tháng đầu: quinin + clindamycin (Pf), chloroquin (loài khác)", d: ["Không primaquin cho thai phụ, thiếu G6PD; doxycyclin CCĐ trẻ < 8 tuổi, cho con bú."] },
    { h: "Thất bại sớm ≤ N3; muộn N4–N28; khỏi: sạch KST đến N28", d: ["Lam ngày 0, 2, 7; nhiệt 3 giờ/lần."] },
    { h: "Hoá dự phòng: fansidar 2 viên/tuần hoặc mefloquin 1 viên/tuần", d: ["2 tuần trước – suốt thời gian – 6 tuần sau; màn tẩm permethrin."] }
  ],

  the: [
    { q: "5 loài KSTSR ở người?", a: "P. falciparum, P. vivax, P. ovale, P. malariae, P. knowlesi." },
    { q: "Vector truyền sốt rét?", a: "Muỗi Anopheles; VN: An. minimus, An. dirus, An. sundaicus." },
    { q: "Đường lây thứ yếu? [GT]", a: "Truyền máu; mẹ – con qua nhau thai." },
    { q: "Vùng lưu hành chủ yếu ở VN?", a: "Miền Trung – Tây Nguyên và miền Đông Nam Bộ." },
    { q: "Tình trạng kháng thuốc của Pf?", a: "Kháng hầu hết thuốc đơn trị kể cả artemisinin và một số thuốc phối hợp; kháng chloroquin từ 1961." },
    { q: "Chu kỳ vô tính của từng loài?", a: "Pf 48 h, Pv 48 h, Po 72 h, Pm 72 h, Pk 24 h." },
    { q: "Loài nào có thể ngủ trong gan?", a: "P. vivax và P. ovale → tái phát xa." },
    { q: "P. knowlesi?", a: "Phát hiện 2009; chu kỳ 24 h; gen gần Pv, hình thể giống Pm; có thể gây bệnh nặng, tử vong." },
    { q: "Phân bố Pf và Pv ở VN?", a: "Pf > Pv ở rừng núi và ven biển miền Nam từ Phan Thiết trở vào; Pv đa số ở đồng bằng, ven biển nước lợ từ Phan Thiết trở ra." },
    { q: "Nguồn bệnh sốt rét?", a: "Bệnh nhân sốt rét và người mang KST lạnh." },
    { q: "BN sơ nhiễm lây từ khi nào?", a: "Khi có giao bào: ngày 10–14 với Pf, từ ngày 3 với Pv; tái phát lây sớm hơn." },
    { q: "Người mang KST lạnh là ai?", a: "Người nhiễm từ nhỏ ở vùng lưu hành, có một phần miễn dịch; tỷ lệ tăng theo tuổi." },
    { q: "Cơ chế cơn sốt rét?", a: "Hoa thị vỡ giải phóng hemozoin – chí nhiệt tố tác động trung tâm điều nhiệt như nội độc tố." },
    { q: "3 cơ chế thiếu máu?", a: "Hoa thị vỡ; thực bào hồng cầu bởi đơn nhân; huyết tán miễn dịch." },
    { q: "Cơ chế gan lách to?", a: "Xung huyết, tăng hoạt tính; lách: lympho tạo kháng thể, đại thực bào thực bào; gan: Kupffer." },
    { q: "Thời gian ủ bệnh?", a: "7–21 ngày." },
    { q: "3 giai đoạn cơn sốt rét?", a: "Rét run → sốt nóng → vã mồ hôi." },
    { q: "Đối tượng sốt rét sơ nhiễm?", a: "Người từ vùng lành đến vùng sốt rét; trẻ 4 tháng – 2–4 tuổi ở vùng lưu hành." },
    { q: "Diễn tiến sốt rét sơ nhiễm?", a: "Tiền triệu → sốt liên tục 39–40 °C → sau 8–15 ngày không điều trị thành sốt cơn, mỗi cơn 6–12 giờ." },
    { q: "Vì sao Pf hay sốt hằng ngày?", a: "Có ≥ 2 lứa KST phát triển so le, không đồng nhịp." },
    { q: "Đặc điểm xét nghiệm sơ nhiễm?", a: "Hồng cầu chưa giảm nhiều, lách chưa sờ thấy, nhưng mật độ KST cao; chưa có giao bào 8–10 ngày đầu (Pf), 2 ngày đầu (Pv)." },
    { q: "2 cơ chế sốt rét tái phát?", a: "Thể vô tính trong hồng cầu sót lại (tái phát gần 7–14 ngày); thể ngủ trong gan Pv, Po (tái phát xa vài tuần – 9–10 tháng)." },
    { q: "Đặc điểm cơn sốt rét tái phát?", a: "Cơn điển hình 3 giai đoạn, có chu kỳ ngay từ đầu." },
    { q: "Thời gian giai đoạn rét và nóng?", a: "Rét 15 phút – 1–2 giờ; nóng 2–4 giờ hoặc hơn, 40–41 °C." },
    { q: "Lách trong sốt rét?", a: "Sơ nhiễm sờ thấy 60–70%, mềm, hết khi điều trị tốt; tái diễn nhiều năm → xơ hoá rắn chắc." },
    { q: "Thiếu máu trong sốt rét?", a: "HC giảm sau mỗi cơn; sơ nhiễm 3,5–3 triệu, tái diễn 1–2 triệu; HC lưới tăng; tan huyết → vàng da, đái huyết cầu tố." },
    { q: "Tiêu chuẩn dịch tễ chẩn đoán?", a: "Ở/đến vùng lưu hành ≥ 7 ngày hoặc tiền sử sốt rét; rời vùng ≤ 1,5 năm (Pf), 3–4 năm (Pv)." },
    { q: "Tiêu chuẩn xét nghiệm xác định?", a: "KSTSR thể vô tính (+) ở máu ngoại vi hoặc tuỷ đồ." },
    { q: "RDT sốt rét?", a: "Kháng nguyên LDH; 30 phút; phát hiện cả 4 loài; dùng tới y tế thôn bản." },
    { q: "Giọt dày vs giọt mỏng?", a: "Giọt dày: phát hiện nhanh, đếm số lượng; giọt mỏng: định loại." },
    { q: "Lam máu âm tính mà vẫn nghi?", a: "Làm thêm 2–3 lần cách nhau 8 giờ hoặc lúc đang lên cơn sốt." },
    { q: "PCR trong sốt rét?", a: "Định chủng, phát hiện 5–10 KST/mL máu, xác định cả vector." },
    { q: "Điều trị Pf thường?", a: "DHA – piperaquin 3 ngày + primaquin liều duy nhất." },
    { q: "Điều trị Pv/Po?", a: "Chloroquin 3 ngày + primaquin 14 ngày." },
    { q: "Điều trị Pf + Pv?", a: "DHA – piperaquin 3 ngày + primaquin 14 ngày." },
    { q: "Thuốc thay thế?", a: "Quinin 7 ngày + doxycyclin 7 ngày (hoặc + clindamycin cho thai phụ, trẻ < 8 tuổi); artesunat – pyronaridin, artesunat – mefloquin." },
    { q: "Pv thất bại chloroquin trong 28 ngày?", a: "DHA – piperaquin 3 ngày + primaquin đủ 14 ngày." },
    { q: "Thai 3 tháng đầu nhiễm Pf?", a: "Quinin sulfat 7 ngày + clindamycin 7 ngày." },
    { q: "Thai > 3 tháng nhiễm Pf?", a: "DHA – piperaquin 3 ngày." },
    { q: "Chống chỉ định primaquin?", a: "Phụ nữ có thai, thiếu G6PD; cho con bú (trừ khi trẻ không thiếu G6PD)." },
    { q: "Liều DHA-PPQ người 50 kg?", a: "3 viên/ngày × 3 ngày (36 – < 60 kg)." },
    { q: "Liều primaquin?", a: "Pf/Pm/Pk: 0,5 mg base/kg liều duy nhất; Pv/Po: 0,25 mg base/kg/ngày × 14 ngày." },
    { q: "Liều chloroquin?", a: "Ngày 1: 10, ngày 2: 10, ngày 3: 5 mg base/kg (viên 250 mg = 150 mg base)." },
    { q: "Liều quinin sulfat?", a: "30 mg/kg/24 h chia 3 lần × 7 ngày; ≥ 15 tuổi 6 viên/ngày." },
    { q: "Theo dõi KST trong điều trị?", a: "Lam ngày bắt đầu, ngày 2, ngày 7." },
    { q: "Thất bại điều trị sớm?", a: "Đến ngày 3 triệu chứng không giảm/nặng lên và còn KST." },
    { q: "Thất bại điều trị muộn?", a: "Ngày 4–28 sốt và có KST trở lại." },
    { q: "Hoá dự phòng sốt rét?", a: "Fansidar 525 mg × 2 viên/tuần hoặc mefloquin 250 mg × 1 viên/tuần; 2 tuần trước, suốt thời gian, 6 tuần sau." }
  ],

  tn: [
    { c: "Kỹ sư 30 tuổi ở Hà Nội đi khảo sát rừng Gia Lai 3 tuần, về 12 ngày thì sốt cao liên tục 39,5 °C 4 ngày, nhức đầu, đắng miệng, đau mỏi cơ. Lách chưa sờ thấy, Hb 12 g/dL. Lam máu: P. falciparum thể tư dưỡng mật độ cao, chưa thấy giao bào.",
      q: "Nhận định đúng?",
      o: [
        "Sơ nhiễm Pf: sốt liên tục trước, KST cao, chưa có giao bào, dễ chuyển nặng",
        "Sốt rét tái phát Pf: sốt thành cơn điển hình ngay từ đầu, lách to xơ hoá",
        "Không phải sốt rét vì chưa có cơn 3 giai đoạn, lách chưa to, Hb còn bình thường",
        "Người mang KST lạnh: có miễn dịch một phần nên không cần điều trị đặc hiệu"
      ], a: 0,
      g: "Sơ nhiễm: người từ vùng lành; sốt liên tục những ngày đầu, HC chưa giảm nhiều, lách chưa sờ thấy, KST cao, chưa thấy giao bào 8–10 ngày đầu với Pf; Pf sơ nhiễm dễ chuyển nặng." },

    { c: "Nam 25 tuổi sốt cách nhật đã 2 tuần: mỗi cơn bắt đầu rét run đắp chăn vẫn rét khoảng 1 giờ, sau đó nóng 40 °C, mặt đỏ, tung chăn 3 giờ, rồi vã mồ hôi và dễ chịu hẳn. Giữa các cơn đi làm bình thường.",
      q: "Cơ chế gây mỗi cơn sốt?",
      o: [
        "Hoa thị vỡ giải phóng hemozoin – chí nhiệt tố tác động trung tâm điều nhiệt",
        "Thoa trùng từ muỗi xâm nhập gan, tế bào gan vỡ ra giải phóng nội độc tố vào máu",
        "Thể ngủ trong gan thức dậy, tiết độc tố tác động trực tiếp lên vùng dưới đồi",
        "Giao bào trong máu bị đại thực bào thực bào, giải phóng cytokin gây sốt cao"
      ], a: 0,
      g: "Cơn sốt do thể hoa thị (rosace) vỡ, giải phóng sắc tố sốt rét (hemozoin) – chí nhiệt tố tác động trung tâm điều hoà nhiệt như nội độc tố. Chu kỳ cơn theo chu kỳ vô tính trong hồng cầu." },

    { c: "BN sốt rét Pf sơ nhiễm có cơn sốt xuất hiện mỗi ngày (cách 24 giờ) dù chu kỳ vô tính của Pf là 48 giờ.",
      q: "Giải thích phù hợp?",
      o: [
        "Có từ 2 lứa KST trở lên phát triển so le, không đồng nhịp trong hồng cầu",
        "Pf đột biến rút ngắn chu kỳ vô tính trong hồng cầu xuống còn 24 giờ",
        "BN đồng nhiễm P. knowlesi nên chắc chắn sốt hằng ngày theo chu kỳ 24 giờ",
        "Thể ngủ trong gan của Pf thức dậy liên tục gây sốt mỗi ngày một lần"
      ], a: 0,
      g: "Với Pf thường gặp cơn hằng ngày (24 giờ) do ≥ 2 lứa KST phát triển so le. Sơ nhiễm thường không đồng nhịp, về sau đồng nhịp hơn. Pf không có thể ngủ." },

    { c: "Nam 40 tuổi tiền sử sốt rét P. vivax 7 tháng trước, đã điều trị chloroquin 3 ngày nhưng không uống primaquin. Hiện đang sống ở Đà Nẵng (không có sốt rét lưu hành), lại sốt cơn cách nhật điển hình; lam máu P. vivax.",
      q: "Cơ chế tái phát và nguyên nhân?",
      o: [
        "Tái phát xa do thể ngủ trong gan vì không dùng primaquin diệt thể gan",
        "Tái phát gần do thể vô tính trong hồng cầu sót lại, xảy ra sau 7–14 ngày",
        "Tái nhiễm do muỗi đốt mới vì P. vivax không có khả năng tồn tại trong gan",
        "Kháng chloroquin nên thể giao bào còn lại trong máu phát triển gây sốt lại"
      ], a: 0,
      g: "Pv, Po có thể ngủ trong gan → tái phát xa vài tuần đến 9–10 tháng; đối tượng: Pv không được dùng thuốc diệt thể trong gan (primaquin)." },

    { c: "BN sốt rét Pf điều trị đủ 3 ngày, hết sốt, nhưng sau 10 ngày sốt lại; lam máu Pf thể vô tính. BN không ra khỏi bệnh viện (không có muỗi Anopheles).",
      q: "Phân loại đúng?",
      o: [
        "Thất bại điều trị muộn: sốt và có KST trở lại từ ngày 4 đến ngày 28",
        "Thất bại điều trị sớm: triệu chứng không giảm và còn KST đến ngày 3",
        "Tái phát xa do thể ngủ trong gan của Pf, cần primaquin 14 ngày",
        "Khỏi bệnh: đã hết sốt sau 3 ngày nên lần sốt này là bệnh khác"
      ], a: 0,
      g: "Thất bại sớm: tới ngày 3 không giảm/nặng lên và còn KST. Thất bại muộn: ngày 4–28 sốt và có KST trở lại. Khỏi: hết sốt, sạch KST từ sau 3 ngày đến ngày 28. Pf không có thể ngủ." },

    { c: "Nữ 28 tuổi sốt cơn, ở vùng Tây Nguyên. Lam máu lần 1 lúc 9 giờ sáng (đang ngoài cơn) âm tính. Bác sĩ vẫn nghi sốt rét.",
      q: "Xử trí xét nghiệm đúng?",
      o: [
        "Làm thêm lam 2–3 lần cách 8 giờ hoặc lấy máu lúc BN đang lên cơn sốt",
        "Loại trừ sốt rét vì lam máu âm tính một lần đủ giá trị chẩn đoán âm tính",
        "Chuyển ngay sang chọc tuỷ xương vì máu ngoại vi không phát hiện được KST",
        "Chờ 2 tuần rồi làm huyết thanh IFAT vì kháng thể mới đặc hiệu với KST"
      ], a: 0,
      g: "Nếu lần đầu soi lam âm tính mà vẫn nghi, phải xét nghiệm thêm 2–3 lần cách nhau 8 giờ hoặc vào thời điểm BN đang lên cơn sốt." },

    { c: "Trạm y tế thôn bản vùng núi cần chẩn đoán sốt rét nhanh cho BN sốt, không có kính hiển vi và kỹ thuật viên.",
      q: "Kỹ thuật phù hợp nhất?",
      o: [
        "Test nhanh RDT phát hiện kháng nguyên (LDH), cho kết quả trong 30 phút",
        "Lam máu giọt dày nhuộm Giemsa, đọc kết quả bằng mắt thường trong 10 phút",
        "PCR tại thôn bản để định chủng và phát hiện mật độ KST thấp 5–10 KST/mL",
        "Phương pháp IHA phát hiện kháng thể vì dương tính sớm ngay khi mới nhiễm"
      ], a: 0,
      g: "RDT: áp dụng tại cơ sở y tế và y tế thôn bản, kết quả trong 30 phút, kháng nguyên LDH, phát hiện cả 4 loài. Giemsa cần kính hiển vi (1 giờ); PCR ở nơi đủ điều kiện; IHA âm tính ở người mới nhiễm." },

    { c: "Kỹ thuật viên làm lam máu Giemsa cho BN nghi sốt rét, cần vừa phát hiện nhanh, đếm mật độ, vừa định loại KST.",
      q: "Cách dùng giọt dày và giọt mỏng đúng?",
      o: [
        "Giọt dày (phá huỷ HC) phát hiện, đếm; giọt mỏng (cố định) định loại",
        "Giọt dày (cố định) để định loại; giọt mỏng (phá huỷ HC) để phát hiện, đếm",
        "Chỉ cần giọt mỏng vì vừa phát hiện nhanh vừa định loại và đếm chính xác",
        "Chỉ cần giọt dày vì định loại loài KST dễ nhất khi đã phá huỷ hồng cầu"
      ], a: 0,
      g: "Giọt dày tròn 1 cm², phá huỷ hồng cầu → phát hiện nhanh, đếm số lượng; giọt mỏng 250–450 mm², cố định → định loại KSTSR." },

    { c: "Nam 35 tuổi, 55 kg, sốt rét do P. falciparum đơn thuần, không biến chứng, không có thai, G6PD bình thường.",
      q: "Phác đồ ưu tiên?",
      o: [
        "DHA – piperaquin 3 viên/ngày × 3 ngày + primaquin 1 liều 0,5 mg/kg",
        "Chloroquin 3 ngày + primaquin 0,25 mg/kg/ngày × 14 ngày từ ngày đầu",
        "Quinin sulfat 7 ngày + clindamycin 7 ngày vì Pf kháng artemisinin",
        "DHA – piperaquin 4 viên/ngày × 3 ngày + primaquin 14 ngày diệt thể gan"
      ], a: 0,
      g: "Pf: DHA-PPQ 3 ngày + primaquin liều duy nhất (0,5 mg base/kg ngày đầu, diệt giao bào). 36 – < 60 kg: 3 viên/ngày. Primaquin 14 ngày chỉ khi có Pv/Po." },

    { c: "Nữ 30 tuổi không mang thai, 50 kg, sốt rét P. vivax đơn thuần, G6PD bình thường.",
      q: "Phác đồ ưu tiên và mục đích từng thuốc?",
      o: [
        "Chloroquin 3 ngày diệt thể vô tính + primaquin 14 ngày diệt thể ngủ ở gan",
        "DHA – piperaquin 3 ngày + primaquin liều duy nhất để diệt giao bào chống lây",
        "Quinin 7 ngày + doxycyclin 7 ngày vì P. vivax đã kháng chloroquin toàn bộ",
        "Primaquin đơn độc 14 ngày vì thuốc diệt được cả thể vô tính lẫn thể trong gan"
      ], a: 0,
      g: "Pv/Po: chloroquin 3 ngày + primaquin 0,25 mg base/kg/ngày × 14 ngày (uống từ ngày đầu) để diệt hypnozoite, chống tái phát xa." },

    { c: "BN nhiễm phối hợp P. falciparum và P. vivax, không có thai, G6PD bình thường.",
      q: "Phác đồ đúng?",
      o: [
        "DHA – piperaquin 3 ngày + primaquin 14 ngày",
        "Chloroquin 3 ngày + primaquin liều duy nhất",
        "DHA – piperaquin 3 ngày + primaquin 1 liều",
        "Chloroquin 3 ngày + primaquin trong 14 ngày"
      ], a: 0,
      g: "Pf + Pv hoặc Pf + Po: DHA-PPQ 3 ngày (vì có Pf) + primaquin 14 ngày (vì có Pv/Po). Pf + Pm/Pk: DHA-PPQ + primaquin liều duy nhất." },

    { c: "Thai phụ 10 tuần tuổi thai, sốt rét P. falciparum thể thông thường.",
      q: "Điều trị đúng?",
      o: [
        "Quinin sulfat 7 ngày + clindamycin 7 ngày, không dùng primaquin",
        "DHA – piperaquin 3 ngày + primaquin liều duy nhất diệt giao bào",
        "Quinin 7 ngày + doxycyclin 7 ngày như phác đồ thay thế ở người lớn",
        "Chloroquin 3 ngày + primaquin 14 ngày vì an toàn nhất trong thai kỳ"
      ], a: 0,
      g: "Thai 3 tháng đầu, Pf hoặc phối hợp có Pf: quinin sulfat 7 ngày + clindamycin 7 ngày. Không primaquin cho thai phụ; doxycyclin không dùng cho thai phụ." },

    { c: "Thai phụ 24 tuần, sốt rét P. vivax thể thông thường.",
      q: "Điều trị đúng?",
      o: [
        "Chloroquin 3 ngày, không dùng primaquin trong thai kỳ",
        "Chloroquin 3 ngày + primaquin 14 ngày diệt thể ngủ",
        "Quinin 7 ngày + clindamycin 7 ngày như với P. falciparum",
        "DHA – piperaquin 3 ngày + primaquin liều duy nhất"
      ], a: 0,
      g: "Thai > 3 tháng: Pf → DHA-PPQ 3 ngày; Pv/Pm/Po/Pk → chloroquin 3 ngày. Không primaquin cho phụ nữ có thai (có thể dùng sau sinh khi đủ điều kiện)." },

    { c: "Bà mẹ đang cho con 2 tháng tuổi bú, sốt rét P. falciparum. Chưa biết trẻ có thiếu G6PD hay không.",
      q: "Lựa chọn đúng?",
      o: [
        "DHA-PPQ 3 ngày như thai > 3 tháng; không dùng primaquin, doxycyclin",
        "Artesunat – mefloquin 3 ngày vì không tiết qua sữa, an toàn cho trẻ bú mẹ",
        "Quinin 7 ngày + doxycyclin 7 ngày vì là phác đồ thay thế cho mọi người lớn",
        "DHA – piperaquin 3 ngày + primaquin liều duy nhất vì liều thấp nên an toàn"
      ], a: 0,
      g: "Cho con bú: như thai > 3 tháng. Không primaquin trừ khi biết trẻ không thiếu G6PD; tetracyclin/doxycyclin chống chỉ định; artesunat – pyronaridin, artesunat – mefloquin tiết qua sữa." },

    { c: "Bé gái 6 tuổi sốt rét P. falciparum; trạm y tế hết DHA – piperaquin, chỉ còn quinin, doxycyclin và clindamycin.",
      q: "Phác đồ thay thế phù hợp?",
      o: [
        "Quinin 7 ngày + clindamycin 7 ngày vì trẻ < 8 tuổi tránh doxycyclin",
        "Quinin 7 ngày + doxycyclin 7 ngày vì là phác đồ thay thế chuẩn cho mọi tuổi",
        "Doxycyclin đơn trị 7 ngày vì trẻ em không dung nạp được quinin sulfat",
        "Clindamycin đơn trị 3 ngày vì đủ diệt thể vô tính P. falciparum ở trẻ em"
      ], a: 0,
      g: "Thay thế: quinin 7 ngày + doxycyclin 7 ngày; hoặc quinin + clindamycin 7 ngày cho phụ nữ có thai và trẻ < 8 tuổi." },

    { c: "Nam 32 tuổi sốt rét P. vivax điều trị chloroquin + primaquin. Ngày 20 sốt lại, lam máu P. vivax thể vô tính; BN không rời bệnh viện.",
      q: "Xử trí tiếp theo?",
      o: [
        "Thất bại chloroquin trong 28 ngày → DHA-PPQ 3 ngày + primaquin cho đủ 14 ngày",
        "Tái phát xa do thể ngủ → chỉ cần kéo dài primaquin thêm 14 ngày nữa là đủ",
        "Tái nhiễm mới → lặp lại chloroquin 3 ngày, không cần thay đổi phác đồ",
        "Chuyển quinin + doxycyclin 7 ngày, ngưng primaquin vì gây kháng chloroquin"
      ], a: 0,
      g: "Pv thất bại điều trị với chloroquin trong vòng 28 ngày → DHA-PPQ 3 ngày + primaquin cho đủ liều 14 ngày nếu chưa đủ." },

    { c: "BN sốt rét Pf ngày điều trị thứ 3 bằng DHA – piperaquin vẫn sốt 39 °C, mệt hơn; lam máu còn KST.",
      q: "Đánh giá và xử trí?",
      o: [
        "Thất bại điều trị sớm → phải thay thuốc (ví dụ phác đồ thay thế)",
        "Thất bại điều trị muộn → tiếp tục thuốc cũ thêm 4 ngày rồi đánh giá",
        "Đáp ứng chậm bình thường → giữ nguyên thuốc cũ đến hết ngày thứ 7",
        "Sốt không do sốt rét → ngừng thuốc sốt rét và tìm nguyên nhân khác"
      ], a: 0,
      g: "Sau 3 ngày vẫn sốt hoặc xấu đi và còn KST → thay thuốc (thất bại sớm). Nếu không còn KST → tìm nguyên nhân khác." },

    { c: "Nam 45 tuổi sống ở vùng sốt rét lưu hành nặng nhiều năm, nhiều lần sốt rét, điều trị không đầy đủ. Khám: da xạm, môi thâm, lách to cứng, không co nhỏ sau điều trị; Hb 7 g/dL, hồng cầu lưới tăng.",
      q: "Giải thích phù hợp?",
      o: [
        "Sốt rét tái diễn nhiều năm: lách xơ hoá rắn chắc, thiếu máu nặng do tan máu",
        "Sơ nhiễm sốt rét: lách mới sưng mềm sẽ trở về bình thường sau điều trị tốt",
        "Lách to do xơ gan vì sốt rét luôn gây suy gan nặng ở thể thông thường",
        "Thiếu máu do suy tuỷ vì hồng cầu lưới tăng chứng tỏ tuỷ không sinh máu"
      ], a: 0,
      g: "Sốt tái diễn nhiều năm hoặc không điều trị tốt (vùng lưu hành nặng): lách xơ hoá rắn chắc không co lại; HC có khi 1–2 triệu, HC lưới tăng; da xạm, môi thâm." },

    { c: "Một nhóm du khách chưa từng ở vùng sốt rét sẽ đi trekking 3 tuần ở vùng rừng có sốt rét lưu hành.",
      q: "Tư vấn hoá dự phòng đúng?",
      o: [
        "Mefloquin 250 mg 1 viên/tuần: 2 tuần trước, suốt chuyến, 6 tuần sau khi về",
        "Primaquin 14 ngày trước khi đi để diệt trước thể ngủ trong gan cho du khách",
        "Chloroquin 3 ngày trước khi đi là đủ bảo vệ suốt thời gian ở vùng lưu hành",
        "Không cần hoá dự phòng vì đã có vaccine sốt rét tiêm một liều trước khi đi"
      ], a: 0,
      g: "Hoá dự phòng chỉ cho người chưa có miễn dịch đến vùng sốt rét ngắn ngày: fansidar 525 mg × 2 viên/tuần hoặc mefloquin 250 mg × 1 viên/tuần; 2 tuần trước, suốt thời gian, 6 tuần sau. Chưa có vaccine." },

    { c: "Nam 50 tuổi ở TP.HCM, sốt 5 ngày, lam máu dương tính P. vivax. Tiền sử: 2 năm trước làm việc 1 tháng ở rừng Bình Phước, chưa từng sốt rét; từ đó không đến vùng lưu hành.",
      q: "Đánh giá yếu tố dịch tễ?",
      o: [
        "Phù hợp: rời vùng sốt rét chưa quá 3–4 năm với P. vivax vẫn có thể mắc",
        "Không phù hợp: rời vùng sốt rét quá 1,5 năm thì loại trừ mọi loài KSTSR",
        "Không phù hợp: phải ở vùng lưu hành ít nhất 6 tháng mới có thể nhiễm KST",
        "Phù hợp: chỉ cần từng đến vùng lưu hành, không giới hạn thời gian với mọi loài"
      ], a: 0,
      g: "Dịch tễ: đang ở/đã đến vùng lưu hành ≥ 7 ngày hoặc tiền sử sốt rét; hoặc vừa rời vùng chưa quá 1,5 năm với Pf, 3–4 năm với Pv (do thể ngủ trong gan)." }
  ]
});
