/* ============================================================
   BÀI 21 – NHIỄM HIV/AIDS (giáo trình: Bài 23)
   Nguồn chính: slide ThS.BS. Đoàn Ngọc Tú (59 slide, theo QĐ 5968/QĐ-BYT ngày 31/12/2021)
   Bổ sung: Giáo trình Truyền nhiễm ĐH KTYD Đà Nẵng 2020, tr. 144–153
   [GT] = ý lấy từ giáo trình · [!] = slide và giáo trình khác nhau / cần lưu ý
   ============================================================ */
addLesson({
  id: "bai-21",
  so: 21,
  ten: "Nhiễm HIV/AIDS",
  nguon: "Slide (59 slide, QĐ 5968/QĐ-BYT 2021) + Giáo trình tr. 144–153",
  mucTieu: [
    "Phân tích được tiến triển của bệnh HIV/AIDS.",
    "Phân tích được cách chẩn đoán xác định của HIV/AIDS.",
    "Trình bày được điều trị bằng thuốc kháng virut và cách phòng bệnh HIV/AIDS."
  ],

  phan: [
    {
      h: "1. Đại cương – virus HIV",
      blocks: [
        { t: "list", items: [
          "**HIV**: Human Immunodeficiency Virus – virus gây suy giảm miễn dịch ở người.",
          "**AIDS**: Acquired Immunodeficiency Syndrome – hội chứng suy giảm miễn dịch mắc phải.",
          "[GT] HIV là ==retrovirus==, acid nhân là **ARN**; có **HIV-1** (phổ biến trên thế giới) và **HIV-2** (==tiến triển đến AIDS chậm hơn==), khác nhau về một số kháng nguyên.",
          "[GT] Suy giảm miễn dịch tiến triển tiềm tàng → nhiễm trùng cơ hội, ung thư (giai đoạn AIDS) → tử vong; ==trung bình gần 10 năm== mới đến AIDS."
        ]},
        { t: "list", title: "Cấu trúc (slide)", items: [
          "**Màng lipid** (lấy từ tế bào chủ, mang cả **HLA lớp I, lớp II**).",
          "**gp120**: glycoprotein ==gắn (docking)== vào thụ thể tế bào.",
          "**gp41**: glycoprotein **xuyên màng**, giúp **hoà màng**."
        ]},
        { t: "table", title: "HIV có sức đề kháng yếu", head: ["Bị diệt bởi", "Ý nghĩa"], rows: [
          ["**Nhiệt độ > 56 °C**", "Không tồn tại lâu ở ngoại cảnh"],
          ["**Cồn 70°**", "Sát khuẩn bề mặt, dụng cụ"],
          ["**Chất tẩy, diệt trùng** thông thường", "—"],
          ["**Cloramin, nước Javel, hơi nước nóng**", "==Vệ sinh, khử khuẩn thông thường đủ diệt HIV=="]
        ]}
      ]
    },

    {
      h: "2. Dịch tễ học",
      blocks: [
        { t: "table", title: "Thế giới (UNAIDS/WHO, cuối 2024)", head: ["Chỉ số", "Số liệu"], rows: [
          ["Từ khi bắt đầu dịch", "**91,4 triệu** người nhiễm; **44,1 triệu** tử vong"],
          ["Đang sống chung với HIV", "==40,8 triệu== (người lớn 39,4 triệu; trẻ < 15 tuổi 1,4 triệu)"],
          ["Nhiễm mới năm 2024", "**1,3 triệu** (trẻ em 120.000)"],
          ["Tử vong năm 2024", "**630.000**"],
          ["Tỷ lệ ở người 15–49 tuổi", "**0,7%**"],
          ["Châu Phi", "~**1/30** người trưởng thành sống chung với HIV; ==hơn 2/3== số người nhiễm toàn cầu"],
          ["Chuỗi 87 – 77 – 73", "**87%** biết tình trạng → **77%** được ART → **73%** ức chế virus (==không có nguy cơ lây cho người khác==)"]
        ]},
        { t: "list", title: "Quần thể chính (key populations)", items: [
          "2018: lần đầu tiên **các nhóm quần thể chính và bạn tình** chiếm ==hơn một nửa (54%)== số ca nhiễm mới toàn cầu; ở **Đông Âu, Trung Á, Trung Đông, Bắc Phi** chiếm ~**95%**.",
          "Gồm: **nam quan hệ tình dục đồng giới (MSM)**, **người tiêm chích ma tuý (PWID)**, **người trong nhà tù và cơ sở khép kín**, **người bán dâm và khách hàng**, **người chuyển giới**."
        ]},
        { t: "list", title: "Việt Nam", items: [
          "Ca nhiễm đầu tiên: ==tháng 12/1990==.",
          "Cuối 2025 (slide): **252.578** người nhiễm còn sống; **117.000** đã tử vong; năm 2025 phát hiện **hơn 7.700** ca mới, ==88% là nam==, nhiều nhất nhóm **16–29 tuổi**.",
          "[GT] Dịch tập trung ở **3 nhóm**: ==người tiêm chích ma tuý, nam quan hệ tình dục đồng giới, phụ nữ bán dâm==; 100% tỉnh thành đã có người nhiễm (2014)."
        ]}
      ]
    },

    {
      h: "3. Đường lây và cơ thể cảm thụ",
      blocks: [
        { t: "list", items: [
          "HIV có trong **máu và chế phẩm máu, tinh dịch, dịch âm đạo, nước bọt, nước mắt, dịch não tuỷ, nước tiểu, sữa mẹ** – nhưng ==khả năng lây phụ thuộc nồng độ virus== của từng loại dịch và giai đoạn bệnh."
        ]},
        { t: "tree", root: "3 PHƯƠNG THỨC LÂY", kids: [
          { h: "① Đường máu", d: ["Máu, huyết tương, dịch cơ thể vào máu hoặc qua **da, niêm mạc xây xát**", "Thực tế chủ yếu: ==tiêm chích ma tuý dùng chung bơm kim tiêm==", "Truyền máu ngày càng ít nhưng **không triệt tiêu** – vì ==giai đoạn cửa sổ== không phát hiện được"] },
          { h: "② Đường tình dục", d: ["[GT] Khác giới 71%, đồng giới nam 15%", "Nguy cơ cao khi **viêm nhiễm sinh dục**, xây xát, **nhiều bạn tình**"] },
          { h: "③ Mẹ sang con", d: ["**Trong thai kỳ**, **khi sinh** (chu sinh), **khi cho con bú**"] }
        ]},
        { t: "list", title: "Cơ thể cảm thụ", items: [
          "==Mọi người đều có thể nhiễm==, không phân biệt tuổi, giới, điều kiện tự nhiên, xã hội.",
          "[GT] Thanh niên mắc nhiều hơn do lây qua đường tình dục; nhóm nguy cơ cao: mại dâm, tiêm chích, nhiều bạn tình, truyền máu nhiều lần không sàng lọc."
        ]}
      ]
    },

    {
      h: "4. Cơ chế bệnh sinh",
      blocks: [
        { t: "flow", title: "HIV XÂM NHẬP VÀ PHÁ HUỶ TẾ BÀO T-CD4", steps: [
          { h: "gp120 gắn vào thụ thể CD4", d: ["Tế bào đích: **T-CD4+**, đại thực bào, bạch cầu đơn nhân, tế bào tua"] },
          { h: "Gắn thêm đồng thụ thể (co-receptor)", d: ["==CXCR4== – chủ yếu trên **tế bào T**", "==CCR5== – trên **tế bào T, đại thực bào, bạch cầu đơn nhân, tế bào tua**"] },
          { h: "gp41 giúp hoà màng → ARN virus vào tế bào" },
          { h: "Sao chép ngược ARN → ADN, cài vào ADN tế bào (ADN tiền virus)", d: ["Đây là lý do PCR có thể tìm **ADN tiền virus trong tế bào nhiễm** [GT]"] },
          { h: "Virus nhân lên, phá huỷ dần T-CD4", d: ["→ CD4 giảm dần → **suy giảm miễn dịch** → nhiễm trùng cơ hội, ung thư"] }
        ]},
        { t: "table", title: "Vì sao cơ thể không tiêu diệt hoàn toàn được HIV? (slide)", head: ["Cơ chế", "Giải thích"], rows: [
          ["**Tấn công “cảnh sát”**", "Đánh trực tiếp vào **T-CD4+** – tế bào điều phối miễn dịch"],
          ["**Ẩn nấp**", "==ADN virus cài vào tế bào T-CD4== → tế bào nhiễm “ngủ” không bị nhận diện"],
          ["**Đột biến liên tục**", "Sao chép **cực nhanh và hay mắc lỗi** → gp120/gp41 đổi hình dạng, kháng thể luôn **đi sau một bước**"],
          ["**Vùng trú ẩn**", "**Não, hạch bạch huyết (vùng mầm), đường ruột**; [GT] virus còn ẩn trong **đại thực bào**"]
        ]},
        { t: "note", kind: "key", text: "Hệ quả điều trị: ARV ==không loại trừ được virus ẩn== → phải **uống suốt đời**, phối hợp **≥ 3 thuốc** để chặn đột biến kháng thuốc." }
      ]
    },

    {
      h: "5. Tiến triển tự nhiên – 4 giai đoạn miễn dịch",
      blocks: [
        { t: "flow", title: "4 GIAI ĐOẠN (theo miễn dịch)", steps: [
          { h: "① SƠ NHIỄM: từ lúc nhiễm → có kháng thể (chuyển đổi huyết thanh), 4–6 tuần (tối đa 12 tuần)", d: [
            "Virus **rất cao**, CD4 giảm → ==rất dễ lây==",
            "Triệu chứng giống nhiễm virus: **sốt, đau cơ, nhức đầu, đau khớp, nổi hạch**; có khi viêm phổi, rối loạn tiêu hoá, thần kinh",
            "[GT] ==Triệu chứng sơ nhiễm càng nặng → càng nhanh đến AIDS==",
            "**Kháng thể âm tính** – chỉ phát hiện **HIV ARN (PCR)** hoặc sản phẩm virus",
            "Cuối giai đoạn: virus giảm, kháng thể chưa đủ → ==GIAI ĐOẠN CỬA SỔ== (xét nghiệm kháng thể **âm tính giả**)"
          ]},
          { h: "② TIỀM ẨN (không triệu chứng): nhanh 3 năm, chậm 16 năm, TB 10 năm", d: [
            "Virus khu trú **vùng mầm hạch bạch huyết**, trong **đại thực bào**, thay đổi kháng nguyên",
            "Virus máu thấp nhưng ==nguy hiểm vì người nhiễm không biết, vẫn sinh hoạt, quan hệ tình dục==",
            "CD4 được **bù trừ**, vẫn trong giới hạn bình thường; virus tăng dần",
            "==Phát hiện được bằng xét nghiệm tìm kháng thể=="
          ]},
          { h: "③ TIỀN AIDS (phức hợp liên quan AIDS): CD4 giảm nhưng > 200/mm³", d: [
            "**Sốt kéo dài**, **tiêu chảy > 1 tháng**, **sụt cân 10%** không do nguyên nhân khác (lao, cường giáp, ung thư, đái đường…)",
            "**Nấm candida** miệng, âm đạo đáp ứng kém điều trị",
            "Phụ nữ: loạn sản, **K cổ tử cung tại chỗ**, viêm vòi trứng → áp xe buồng trứng – vòi trứng",
            "==Zona nhiều vùng, tái phát nhiều lần=="
          ]},
          { h: "④ AIDS: CD4 < 200/mm³ (CDC)", d: [
            "Hệ miễn dịch **không còn bảo vệ**: **nhiễm trùng cơ hội**, ung thư nguồn gốc virus (**K cổ tử cung xâm lấn, u Kaposi**)",
            "Biến chứng do chính HIV: **viêm não do HIV**",
            "Bệnh cơ hội **khó chữa, dễ kháng thuốc, hay tái phát** → phải **dự phòng suốt đời**; thường nhiều nhiễm trùng cùng lúc → tử vong",
            "Virus máu **rất cao** nhưng BN không còn hoạt động → ==nguy cơ lây xã hội giảm==, chủ yếu lây **bạn chích** hoặc **tai nạn nghề nghiệp y tế**"
          ]}
        ]},
        { t: "table", title: "Biểu đồ CD4 và tải lượng virus (slide Osmosis)", head: ["Thời gian", "CD4", "HIV ARN huyết tương"], rows: [
          ["Tuần 0–12 (sơ nhiễm, hội chứng HIV cấp)", "Giảm nhanh rồi hồi lại một phần", "==Tăng vọt (đỉnh)== rồi giảm"],
          ["Vài năm (tiềm ẩn lâm sàng, “cảm thấy khoẻ”)", "Giảm từ từ", "Thấp, tăng chậm"],
          ["~5–9 năm (CD4 giảm)", "Giảm < 400", "Tăng dần"],
          ["~10–11 năm (khủng hoảng cuối)", "< 200 → gần 0", "Tăng rất cao → tử vong"]
        ]}
      ]
    },

    {
      h: "6. Nhiễm trùng cơ hội",
      blocks: [
        { t: "list", items: [
          "**Định nghĩa**: do tác nhân (vi khuẩn, virus, nấm, ký sinh trùng) ==thông thường không gây bệnh ở người miễn dịch khoẻ== nhưng gây bệnh nặng, tử vong ở người suy giảm miễn dịch (đặc biệt HIV/AIDS khi **CD4 giảm thấp**).",
          "[GT] Nay mở rộng cả những bệnh có thể gặp ở người thường (lao, viêm phổi vi khuẩn) nhưng ở BN AIDS ==tiến triển nhanh, đáp ứng chậm, tái phát nhiều lần==."
        ]},
        { t: "table", title: "Bệnh cơ hội hay gặp ở Việt Nam", head: ["Bệnh", "Đặc điểm [GT]"], rows: [
          ["**Lao**", "==Bệnh cơ hội hàng đầu ở VN==; lao làm HIV tiến triển nhanh; HIV làm lao **lan toả, khó điều trị, kháng thuốc nhiều hơn**"],
          ["**Nấm Candida**", "Miệng, âm đạo; miễn dịch giảm → **thực quản** (nuốt đau, khó nuốt), phổi, nấm huyết"],
          ["**Talaromyces (Penicillium) marneffei**", "Chỉ phổ biến ở **Đông Nam Á**, nguồn gốc **chuột đồng (chuột tre)**; **nấm huyết, phổi, da**; tử vong cao"],
          ["**Viêm phổi Pneumocystis jirovecii (PCP)**", "Phổ biến Âu – Mỹ; ==phòng được==: CD4 < 200/mm³ → **dự phòng hằng ngày** (cotrimoxazol)"],
          ["**Tiêu chảy**", "Nhiều nguyên nhân; đáp ứng fluoroquinolone + metronidazol nhưng **tái phát gần**"],
          ["**Viêm màng não do Cryptococcus neoformans**", "Nấm – giai đoạn 4"],
          ["**Nhiễm Toxoplasma**", "Toxoplasma não – giai đoạn 4"]
        ]}
      ]
    },

    {
      h: "7. Chẩn đoán nhiễm HIV",
      blocks: [
        { t: "list", title: "Đối tượng cần tư vấn xét nghiệm HIV", items: [
          "**Hành vi nguy cơ cao**: MSM, sử dụng ma tuý, bán dâm, chuyển giới…",
          "Người mắc **lao**, **bệnh lây truyền qua đường tình dục**, **viêm gan C**.",
          "Người bệnh đã khám, xét nghiệm nhưng ==không tìm được nguyên nhân== hoặc có triệu chứng gợi ý HIV.",
          "==Phụ nữ mang thai==.",
          "**Vợ/chồng/con** của người nhiễm; anh chị em của trẻ nhiễm; **người phơi nhiễm**.",
          "**Bạn tình, bạn chích** của người nhiễm hoặc người nguy cơ cao.",
          "Người trong **cơ sở khép kín** (phạm nhân, cai nghiện…); người có nhu cầu."
        ]},
        { t: "table", title: "Hai phương pháp xét nghiệm", head: ["", "Huyết thanh học (tìm kháng thể)", "Sinh học phân tử (PCR)"], rows: [
          ["**Chỉ định**", "**An toàn truyền máu**; **giám sát dịch tễ**; chẩn đoán ở ==người lớn và trẻ > 18 tháng==", "Trẻ ==< 18 tháng==; chẩn đoán sớm ở người lớn trong ==giai đoạn cửa sổ==; khi huyết thanh học **không rõ ràng**"],
          ["**Kỹ thuật [GT]**", "Ngưng kết hạt, miễn dịch chấm – thấm/lọc/sắc ký (test nhanh); miễn dịch đánh dấu (sandwich, gián tiếp, cạnh tranh, **kết hợp kháng nguyên + kháng thể**); Western-Blot; **kháng nguyên p24**", "**PCR, Real-time PCR**: tìm **ADN tiền virus** trong tế bào hoặc **HIV ARN** trong huyết tương"],
          ["**Lưu ý**", "Kháng thể xuất hiện **4–6 tuần** sau nhiễm, tồn tại lâu dài", "Kháng thể ở trẻ < 18 tháng có thể là ==kháng thể của mẹ truyền sang=="]
        ]},
        { t: "flow", title: "KHẲNG ĐỊNH DƯƠNG TÍNH BẰNG HUYẾT THANH HỌC", steps: [
          { h: "Mẫu máu người nghi nhiễm" },
          { h: "Làm với 3 sinh phẩm có NGUYÊN LÝ hoặc CHUẨN BỊ KHÁNG NGUYÊN khác nhau" },
          { h: "Có phản ứng với CẢ BA sinh phẩm → khẳng định dương tính HIV" }
        ]}
      ]
    },

    {
      h: "8. Chẩn đoán giai đoạn lâm sàng (người lớn, vị thành niên – WHO)",
      blocks: [
        { t: "table", head: ["Giai đoạn", "Bệnh lý chỉ điểm"], rows: [
          ["**1**", "**Không triệu chứng**; **bệnh lý hạch toàn thân dai dẳng**"],
          ["**2**", "Sụt cân **< 10%** không rõ nguyên nhân; nhiễm trùng hô hấp tái phát (xoang, amidan, tai giữa, họng); ==zona==; viêm khoé miệng; loét miệng tái phát; phát ban sẩn ngứa; nấm móng; viêm da bã nhờn"],
          ["**3**", "Sụt cân **> 10%**; **tiêu chảy mạn > 1 tháng**; **sốt kéo dài > 1 tháng** không rõ nguyên nhân; ==nấm candida miệng kéo dài==; **bạch sản dạng lông ở miệng**; ==lao phổi==; nhiễm khuẩn nặng (mủ màng phổi, viêm mủ cơ, xương khớp, viêm màng não, nhiễm khuẩn huyết); viêm loét miệng/lợi/quanh răng hoại tử cấp; **thiếu máu < 8 g/dl, BC trung tính < 0,5 × 10⁹/l, tiểu cầu < 50 × 10⁹/l** mạn không rõ nguyên nhân; bệnh phổi mạn liên quan HIV (kể cả giãn phế quản)"],
          ["**4**", "==Hội chứng suy mòn do HIV==; **PCP**; viêm phổi vi khuẩn **tái phát**; herpes simplex mạn > 1 tháng hoặc herpes nội tạng; ==candida thực quản== (hoặc khí quản, phế quản, phổi); ==lao ngoài phổi==; **Kaposi sarcoma**; **CMV** (viêm võng mạc, tạng khác); **Toxoplasma não**; **bệnh lý não do HIV**; ==Cryptococcus ngoài phổi (kể cả viêm màng não)==; mycobacteria không lao lan toả; bệnh lý não chất trắng đa ổ tiến triển; cryptosporidium mạn; isospora mạn; nấm lan toả (histoplasma ngoài phổi, coccidioides, **Talaromyces**); **u lympho** (không Hodgkin não, tế bào B); bệnh thận/cơ tim liên quan HIV; nhiễm khuẩn huyết tái phát (kể cả **Salmonella không thương hàn**); ==ung thư cổ tử cung xâm lấn==; leishmania lan toả không điển hình"]
        ]},
        { t: "note", kind: "tip", text: "Mẹo phân tầng: **lao phổi, candida miệng → GĐ 3**; **lao NGOÀI phổi, candida THỰC QUẢN → GĐ 4**. **K cổ tử cung tại chỗ** gặp ở tiền AIDS, **xâm lấn → GĐ 4**. **Zona → GĐ 2**." },
        { t: "list", title: "Tiêu chuẩn bệnh HIV tiến triển", items: [
          "**Người lớn và trẻ ≥ 5 tuổi**: ==CD4 ≤ 200 tế bào/mm³ HOẶC giai đoạn lâm sàng 3 hoặc 4==.",
          "**Trẻ < 5 tuổi**: ==tất cả== đều coi là bệnh HIV tiến triển."
        ]}
      ]
    },

    {
      h: "9. Điều trị bằng thuốc ARV (QĐ 5968/QĐ-BYT 2021)",
      blocks: [
        { t: "list", title: "Mục đích", items: [
          "==Ngăn chặn tối đa và lâu dài== quá trình nhân lên của HIV.",
          "**Phục hồi chức năng miễn dịch**."
        ]},
        { t: "list", title: "Nguyên tắc", items: [
          "Điều trị ARV ==ngay khi được chẩn đoán== nhiễm HIV.",
          "Phối hợp đúng cách ==ít nhất 3 loại thuốc ARV==.",
          "Tuân thủ **hằng ngày, liên tục, suốt đời**."
        ]},
        { t: "list", title: "Tiêu chuẩn bắt đầu ARV", items: [
          "==Tất cả người nhiễm HIV, không phụ thuộc giai đoạn lâm sàng, số lượng CD4==.",
          "Trẻ **< 18 tháng**: **NAT lần 1 dương tính**, hoặc **kháng thể dương tính + biểu hiện bệnh HIV tiến triển**; ==ngừng ARV khi xác định trẻ không nhiễm==.",
          "[GT] Tư vấn để điều trị **trong ngày** hoặc **nhanh trong vòng 1 tuần** kể từ khi có kết quả khẳng định."
        ]},
        { t: "table", title: "Phác đồ ARV bậc 1", head: ["Đối tượng", "Ưu tiên", "Thay thế [GT]"], rows: [
          ["**Người lớn** (kể cả **phụ nữ mang thai**) và **trẻ ≥ 10 tuổi**", "==TDF + 3TC (hoặc FTC) + DTG==", "TDF + 3TC + EFV 400 mg"],
          ["**Trẻ < 10 tuổi**", "==ABC + 3TC + DTG==", "ABC + 3TC + LPV/r"],
          ["**Trẻ sơ sinh (< 4 tuần)**", "==AZT + 3TC + RAL==", "AZT + 3TC + NVP"]
        ]},
        { t: "list", title: "Tên thuốc", items: [
          "**NRTI**: TDF (tenofovir), 3TC (lamivudine), FTC (emtricitabine), ABC (abacavir), AZT (zidovudine).",
          "**Ức chế integrase**: DTG (dolutegravir), RAL (raltegravir).",
          "**Ức chế protease**: LPV/r (lopinavir/ritonavir). **NNRTI**: EFV (efavirenz), NVP (nevirapine)."
        ]},
        { t: "list", title: "Lưu ý khi dùng", items: [
          "**DTG ở phụ nữ, nữ vị thành niên tuổi sinh đẻ**: tư vấn hiệu quả và ==nguy cơ dị tật ống thần kinh (rất hiếm)==; kê đơn khi người bệnh **đồng ý lựa chọn**. [GT: nguy cơ khi dùng 3 tháng đầu; thai > 12 tuần bắt đầu/tiếp tục DTG]",
          "**DTG chỉ dùng cho trẻ ≥ 4 tuần tuổi và nặng ≥ 3 kg**.",
          "Trẻ sơ sinh dùng phác đồ có **RAL** → ==đổi sang LPV/r sớm nhất có thể==; **siro LPV/r chỉ dùng sau 2 tuần tuổi**."
        ]},
        { t: "note", kind: "warn", text: "[!] Giáo trình (QĐ cũ): **DTG chỉ cho trẻ > 6 tuổi, > 15 kg** (> 20 kg dùng viên 50 mg). Slide (QĐ 5968/2021): **≥ 4 tuần tuổi và ≥ 3 kg**. Làm bài theo **slide**." }
      ]
    },

    {
      h: "10. Điều trị ổn định và thất bại điều trị",
      blocks: [
        { t: "list", title: "Tiêu chuẩn người bệnh điều trị ARV ổn định (slide)", items: [
          "Đã điều trị ARV ==ít nhất 6 tháng liên tục==.",
          "Không có triệu chứng bệnh cấp hoặc bệnh mạn đã ổn định; **không có tác dụng phụ** cần theo dõi.",
          "Hiểu rõ và thực hiện **tuân thủ** đầy đủ.",
          { x: "Bằng chứng hiệu quả:", sub: [
            "Ít nhất 1 lần ==tải lượng HIV < 50 bản sao/mL== trong **6 tháng** qua (nếu điều trị < 12 tháng) hoặc trong **12 tháng** qua (nếu ≥ 12 tháng)",
            "Không có tải lượng: **CD4 > 200** (người lớn, trẻ > 5 tuổi); **CD4 > 350** (trẻ 3–5 tuổi) hoặc tăng cân, không triệu chứng, không đồng nhiễm"
          ]}
        ]},
        { t: "note", kind: "warn", text: "[!] Giáo trình (cũ): ổn định khi điều trị **≥ 12 tháng**, tải lượng **< 200 bản sao/ml** trong 1 năm, không mang thai, không cho con bú. Làm bài theo **slide** (≥ 6 tháng, < 50 bản sao/mL)." },
        { t: "table", title: "Thất bại điều trị ARV", head: ["Loại", "Tiêu chuẩn (đều sau điều trị ≥ 6 tháng)"], rows: [
          ["**Lâm sàng**", "Người lớn, trẻ ≥ 10 tuổi: xuất hiện mới/tái phát bệnh lý ==giai đoạn 4==; trẻ < 10 tuổi: bệnh lý **giai đoạn 3 và 4**"],
          ["**Miễn dịch**", "Người lớn, trẻ ≥ 10 tuổi: **CD4 giảm ≤ 250** sau khi có thất bại lâm sàng, hoặc ==CD4 liên tục < 100==; trẻ > 5 tuổi: CD4 liên tục < 100; trẻ < 5 tuổi: CD4 liên tục < 200"],
          ["**Virus học**", "==Tải lượng > 1000 bản sao/mL ở 2 lần liên tiếp cách nhau 3 tháng==, sau khi đã **tư vấn tăng cường tuân thủ**"]
        ]},
        { t: "flow", title: "Xử trí khi nghi thất bại virus [GT]", steps: [
          { h: "Tải lượng lần 1 > 200 bản sao/mL" },
          { h: "Tư vấn, hỗ trợ tăng cường tuân thủ" },
          { h: "Xét nghiệm lại sau 3 tháng", d: ["≥ 1000 → **thất bại điều trị**"] },
          { h: "Hội chẩn chuyển phác đồ bậc 2 hoặc bậc 3" }
        ]}
      ]
    },

    {
      h: "11. Dự phòng trước và sau phơi nhiễm",
      blocks: [
        { t: "list", title: "Dự phòng trước phơi nhiễm (PrEP)", items: [
          "Dùng ARV cho người ==chưa nhiễm HIV nhưng có nguy cơ cao==.",
          "Hiệu quả **96–99%** nếu tuân thủ tốt.",
          "Hai cách: **uống hằng ngày** và **uống theo tình huống**.",
          "Thuốc: **TDF/FTC** (300/200 mg), **TDF/3TC** (300/300 mg), **TDF** (300 mg)."
        ]},
        { t: "list", title: "Phơi nhiễm HIV", items: [
          "**Phơi nhiễm** = tiếp xúc trực tiếp với **máu hoặc dịch sinh học** của người nhiễm HIV.",
          "Dùng chung bơm kim tiêm hoặc quan hệ tình dục không an toàn với người nguy cơ cao/**không rõ tình trạng** HIV → có thể xem như phơi nhiễm.",
          "**Dạng thường gặp**: kim đâm xuyên da; tổn thương dao mổ, vật sắc; ống máu vỡ; máu/dịch dính da tổn thương, niêm mạc (mắt); dùng chung bơm kim; quan hệ tình dục không bảo vệ."
        ]},
        { t: "list", title: "KHÔNG chỉ định PEP", items: [
          "Người phơi nhiễm ==đã nhiễm HIV==.",
          "Nguồn phơi nhiễm được **khẳng định HIV âm tính**.",
          "Dịch **không có nguy cơ**: ==nước mắt, nước bọt, nước tiểu, mồ hôi==.",
          "==Phơi nhiễm liên tục== (quan hệ thường xuyên với người nhiễm/mại dâm ít dùng bao cao su; thường xuyên dùng chung bơm kim) → cần **PrEP/can thiệp khác**, không phải PEP."
        ]},
        { t: "table", title: "Phác đồ PEP – đủ 28 ngày liên tục", head: ["Đối tượng", "Ưu tiên", "Thay thế"], rows: [
          ["**> 10 tuổi**", "==TDF + 3TC (hoặc FTC) + DTG==", "TDF + 3TC (FTC) + **LPV/r** hoặc + **RAL**"],
          ["**Trẻ ≤ 10 tuổi**", "**AZT + 3TC + DTG** hoặc ABC + 3TC + DTG hoặc TDF + 3TC + DTG", "AZT + 3TC + LPV/r hoặc AZT + 3TC + RAL"]
        ]},
        { t: "note", kind: "key", text: "[GT] Bắt đầu PEP ==càng sớm càng tốt==; ==không điều trị dự phòng khi đã quá 72 giờ==; dùng **đủ 28 ngày liên tục**." },
        { t: "flow", title: "Xử lý vết thương tại chỗ sau phơi nhiễm", steps: [
          { h: "Da chảy máu", d: ["Rửa ngay dưới **vòi nước**", "Để vết thương **tự chảy máu** một thời gian ngắn – ==không nặn bóp==", "Rửa kỹ bằng **xà phòng và nước sạch**"] },
          { h: "Niêm mạc mắt", d: ["Rửa bằng **nước cất hoặc NaCl 0,9% liên tục 5 phút**; dùng vòi rửa mắt khẩn cấp nếu có"] },
          { h: "Niêm mạc miệng, mũi", d: ["Rửa mũi bằng nước cất hoặc NaCl 0,9%; **súc miệng NaCl 0,9% nhiều lần**"] }
        ]}
      ]
    },

    {
      h: "12. Phòng bệnh",
      blocks: [
        { t: "list", title: "Nhân viên y tế", items: [
          "Thao tác có khả năng xâm nhập BN nhiễm HIV: **găng chất lượng, áo quần, khẩu trang, kính mắt, ủng, áo choàng kín**.",
          "**Thanh trùng ngay** sau khi dùng; ==không vứt bừa bãi== dụng cụ, bệnh phẩm.",
          "Dụng cụ: ==ngâm cồn, cloramin T hoặc hấp hơi nước 100 °C/20 phút==."
        ]},
        { t: "list", title: "Cộng đồng [GT]", items: [
          "**Không dùng chung** dụng cụ gây tổn thương da, niêm mạc: dao, kéo, dụng cụ làm móng, dao cạo, bàn chải đánh răng, ==bơm kim tiêm==.",
          "**Tình dục an toàn**; bao cao su an toàn với quan hệ sinh dục – sinh dục, **không an toàn tuyệt đối** với hành vi khác (miệng – sinh dục: xây xát lợi, họng).",
          "Truyền máu: tốt nhất **máu tự thân**; máu người khác dù sàng lọc kỹ ==không an toàn tuyệt đối vì giai đoạn cửa sổ==.",
          "**Mẹ nhiễm HIV**: có thai phải **dùng ARV** để giảm nguy cơ cho con; **không nên nuôi con bằng sữa mẹ** (trừ vùng nghèo mà nguy cơ tử vong do suy dinh dưỡng cao hơn).",
          "Không nghiện ma tuý; đã nghiện thì **không dùng chung bơm kim**; hạn chế mại dâm, phổ biến bao cao su."
        ]}
      ]
    }
  ],

  tam2: [
    { h: "Virus – đề kháng", d: [
      "**Retrovirus ARN**; HIV-1 phổ biến, **HIV-2 tiến triển chậm hơn**",
      "**gp120 gắn CD4**, đồng thụ thể **CXCR4 (T)**, **CCR5 (T, đại thực bào, tế bào tua)**; **gp41 hoà màng**",
      "Yếu: chết **> 56 °C, cồn 70°, cloramin, Javel, hơi nước nóng**"
    ]},
    { h: "Vì sao không khỏi", d: [
      "Đánh vào **T-CD4** (cảnh sát)",
      "**ADN virus cài vào tế bào** (ẩn nấp)",
      "**Đột biến** nhanh gp120/gp41",
      "Trú ẩn **não, hạch, ruột** → ARV **suốt đời, ≥ 3 thuốc**"
    ]},
    { h: "Đường lây", d: [
      "**Máu** (chủ yếu tiêm chích chung kim; truyền máu còn sót do **cửa sổ**)",
      "**Tình dục** (viêm nhiễm sinh dục, nhiều bạn tình tăng nguy cơ)",
      "**Mẹ – con**: thai kỳ, khi sinh, cho bú",
      "Mọi người đều có thể nhiễm"
    ]},
    { h: "4 giai đoạn miễn dịch", d: [
      "**Sơ nhiễm 4–6 tuần (≤ 12)**: virus cao, dễ lây, **kháng thể âm**, cuối = **cửa sổ**; triệu chứng nặng → nhanh đến AIDS",
      "**Tiềm ẩn TB 10 năm (3–16)**: không triệu chứng, **kháng thể (+)**, CD4 bù trừ",
      "**Tiền AIDS**: CD4 giảm nhưng **> 200**; sốt, tiêu chảy > 1 tháng, sụt cân 10%, **zona tái phát**, candida",
      "**AIDS: CD4 < 200**; NTCH, Kaposi, K CTC xâm lấn; virus cao nhưng lây xã hội giảm"
    ]},
    { h: "Chẩn đoán", d: [
      "**Huyết thanh học**: người lớn, trẻ **> 18 tháng**, truyền máu, giám sát; **(+) với cả 3 sinh phẩm khác nguyên lý**",
      "**PCR**: trẻ **< 18 tháng**, **giai đoạn cửa sổ**, huyết thanh **không rõ**",
      "Kháng thể xuất hiện **4–6 tuần**",
      "Xét nghiệm cho: thai phụ, lao, STI, viêm gan C, bạn tình/bạn chích, cơ sở khép kín…"
    ]},
    { h: "Giai đoạn lâm sàng", d: [
      "GĐ1: không triệu chứng, **hạch dai dẳng**; GĐ2: sụt cân **< 10%**, **zona**, hô hấp tái phát",
      "GĐ3: sụt cân **> 10%**, tiêu chảy/sốt **> 1 tháng**, **candida miệng**, **lao phổi**, **bạch sản lông**",
      "GĐ4: **suy mòn, PCP, candida thực quản, lao ngoài phổi, Kaposi, CMV, toxo não, cryptococcus, Talaromyces, K CTC xâm lấn**",
      "**Tiến triển**: ≥ 5 tuổi **CD4 ≤ 200 hoặc GĐ 3–4**; **< 5 tuổi: tất cả**"
    ]},
    { h: "ARV", d: [
      "Điều trị **ngay khi chẩn đoán, mọi CD4**; **≥ 3 thuốc**; **suốt đời**",
      "Người lớn, thai phụ, ≥ 10 tuổi: **TDF + 3TC/FTC + DTG**; < 10 tuổi: **ABC + 3TC + DTG**; sơ sinh < 4 tuần: **AZT + 3TC + RAL** → đổi **LPV/r** (siro sau 2 tuần)",
      "DTG: tư vấn **dị tật ống thần kinh (rất hiếm)**; trẻ **≥ 4 tuần và ≥ 3 kg**",
      "Ổn định: **≥ 6 tháng**, tải lượng **< 50**",
      "Thất bại virus: **> 1000 × 2 lần cách 3 tháng** sau tăng cường tuân thủ; miễn dịch: **CD4 < 100 liên tục**; lâm sàng: **GĐ 4 mới** (người lớn)"
    ]},
    { h: "PrEP – PEP – phòng", d: [
      "**PrEP**: người chưa nhiễm nguy cơ cao, **96–99%**; TDF/FTC, TDF/3TC, TDF",
      "**PEP**: càng sớm càng tốt, **không quá 72 giờ**, **28 ngày**; > 10 tuổi **TDF + 3TC + DTG**",
      "Không PEP: đã nhiễm, nguồn âm tính, **nước mắt/nước bọt/nước tiểu/mồ hôi**, **phơi nhiễm liên tục**",
      "Vết thương: rửa vòi nước, **để tự chảy, không nặn**; mắt **NaCl 0,9% 5 phút**",
      "Dụng cụ: **cồn, cloramin T, hấp 100 °C/20 phút**"
    ]}
  ],

  the: [
    { q: "HIV và AIDS viết tắt của gì?", a: "HIV: Human Immunodeficiency Virus – virus gây suy giảm miễn dịch ở người. AIDS: Acquired Immunodeficiency Syndrome – hội chứng suy giảm miễn dịch mắc phải." },
    { q: "HIV thuộc loại virus gì?", a: "Retrovirus, acid nhân ARN; có HIV-1 (phổ biến) và HIV-2 (tiến triển đến AIDS chậm hơn)." },
    { q: "Vai trò của gp120 và gp41?", a: "gp120 gắn vào thụ thể CD4 (docking); gp41 xuyên màng, giúp hoà màng virus với tế bào." },
    { q: "Hai đồng thụ thể của HIV?", a: "CXCR4 (chủ yếu tế bào T) và CCR5 (tế bào T, đại thực bào, bạch cầu đơn nhân, tế bào tua)." },
    { q: "HIV bị tiêu diệt bởi gì?", a: "Nhiệt độ > 56 °C, cồn 70°, chất tẩy, diệt trùng (cloramin, nước Javel), hơi nước nóng." },
    { q: "4 lý do cơ thể không tiêu diệt hoàn toàn HIV?", a: "Tấn công T-CD4 (cảnh sát miễn dịch); ADN virus cài vào tế bào (ẩn nấp); đột biến liên tục gp120/gp41; vùng trú ẩn (não, hạch, ruột)." },
    { q: "Số liệu HIV thế giới cuối 2024?", a: "40,8 triệu sống chung với HIV; 1,3 triệu nhiễm mới; 630.000 tử vong; 0,7% người 15–49 tuổi." },
    { q: "Chuỗi 87–77–73 nghĩa là gì?", a: "87% người nhiễm biết tình trạng, 77% được ART, 73% đạt ức chế virus (không có nguy cơ lây)." },
    { q: "Quần thể chính bị ảnh hưởng bởi HIV?", a: "MSM, người tiêm chích ma tuý, người trong nhà tù và cơ sở khép kín, người bán dâm và khách hàng, người chuyển giới." },
    { q: "Ca HIV đầu tiên ở Việt Nam?", a: "Tháng 12/1990." },
    { q: "Dịch HIV ở Việt Nam tập trung ở nhóm nào?", a: "Người tiêm chích ma tuý, nam quan hệ tình dục đồng giới, phụ nữ bán dâm." },
    { q: "3 phương thức lây HIV?", a: "Đường máu, đường tình dục, mẹ sang con (thai kỳ, khi sinh, cho bú)." },
    { q: "Vì sao truyền máu vẫn còn nguy cơ lây HIV?", a: "Vì giai đoạn cửa sổ – người cho máu đã nhiễm nhưng xét nghiệm kháng thể còn âm tính." },
    { q: "Giai đoạn sơ nhiễm HIV?", a: "Từ lúc nhiễm đến khi có kháng thể, 4–6 tuần (tối đa 12); virus rất cao, dễ lây; triệu chứng giống nhiễm virus; kháng thể âm tính." },
    { q: "Ý nghĩa tiên lượng của triệu chứng sơ nhiễm?", a: "Triệu chứng sơ nhiễm càng nặng thì càng nhanh tiến đến AIDS." },
    { q: "Giai đoạn cửa sổ là gì?", a: "Cuối sơ nhiễm: virus giảm (có thể ẩn trong hạch), kháng thể chưa đủ → xét nghiệm kháng thể âm tính giả dù đã nhiễm." },
    { q: "Giai đoạn tiềm ẩn kéo dài bao lâu?", a: "Nhanh nhất 3 năm, chậm nhất 16 năm, trung bình 10 năm." },
    { q: "Vì sao giai đoạn tiềm ẩn nguy hiểm về dịch tễ?", a: "Người nhiễm không triệu chứng, vẫn sinh hoạt và quan hệ tình dục bình thường, nên lây cho người khác." },
    { q: "Giai đoạn tiềm ẩn phát hiện nhiễm HIV bằng gì?", a: "Xét nghiệm tìm kháng thể (dương tính)." },
    { q: "Biểu hiện giai đoạn tiền AIDS?", a: "Sốt kéo dài, tiêu chảy > 1 tháng, sụt cân 10%, candida miệng/âm đạo, zona tái phát nhiều vùng; CD4 giảm nhưng > 200/mm³." },
    { q: "Định nghĩa giai đoạn AIDS theo CDC?", a: "Mọi trường hợp có T4 (CD4) < 200/mm³." },
    { q: "Vì sao giai đoạn AIDS nguy cơ lây xã hội giảm?", a: "Dù virus máu rất cao, BN không còn hoạt động; chủ yếu lây cho bạn chích hoặc tai nạn nghề nghiệp y tế." },
    { q: "Định nghĩa nhiễm trùng cơ hội?", a: "Nhiễm trùng do tác nhân thông thường không gây bệnh ở người miễn dịch khoẻ, nhưng gây bệnh nặng, tử vong ở người suy giảm miễn dịch (CD4 thấp)." },
    { q: "Bệnh cơ hội hàng đầu ở người nhiễm HIV tại Việt Nam?", a: "Lao." },
    { q: "Đặc điểm nấm Talaromyces (Penicillium) marneffei?", a: "Phổ biến Đông Nam Á, nguồn từ chuột đồng/chuột tre; nấm huyết, phổi, da; tử vong cao; giai đoạn 4." },
    { q: "Khi nào dự phòng viêm phổi Pneumocystis?", a: "Khi CD4 < 200/mm³ – dùng thuốc dự phòng hằng ngày (cotrimoxazol)." },
    { q: "Chỉ định xét nghiệm huyết thanh học HIV?", a: "An toàn truyền máu, giám sát dịch tễ, chẩn đoán HIV ở người lớn và trẻ > 18 tháng." },
    { q: "Chỉ định xét nghiệm sinh học phân tử (PCR) HIV?", a: "Trẻ < 18 tháng; chẩn đoán sớm ở người lớn trong giai đoạn cửa sổ; khi huyết thanh học không rõ ràng." },
    { q: "Vì sao không dùng kháng thể chẩn đoán HIV ở trẻ < 18 tháng?", a: "Kháng thể kháng HIV của mẹ truyền qua nhau thai có thể còn trong máu trẻ." },
    { q: "Khẳng định HIV dương tính bằng huyết thanh học?", a: "Mẫu phản ứng với cả ba sinh phẩm có nguyên lý hoặc chuẩn bị kháng nguyên khác nhau." },
    { q: "Ai cần được tư vấn xét nghiệm HIV?", a: "Nhóm hành vi nguy cơ; người mắc lao, STI, viêm gan C; bệnh không rõ nguyên nhân; phụ nữ mang thai; vợ/chồng/con, bạn tình, bạn chích của người nhiễm; người phơi nhiễm; cơ sở khép kín." },
    { q: "Giai đoạn lâm sàng 1 và 2?", a: "GĐ1: không triệu chứng, hạch toàn thân dai dẳng. GĐ2: sụt cân < 10%, nhiễm trùng hô hấp tái phát, zona, viêm khoé miệng, loét miệng, sẩn ngứa, nấm móng, viêm da bã nhờn." },
    { q: "Một số bệnh giai đoạn lâm sàng 3?", a: "Sụt cân > 10%; tiêu chảy, sốt > 1 tháng; candida miệng kéo dài; bạch sản dạng lông; lao phổi; nhiễm khuẩn nặng; thiếu máu < 8 g/dl; viêm loét miệng hoại tử." },
    { q: "Một số bệnh giai đoạn lâm sàng 4?", a: "Suy mòn, PCP, candida thực quản, lao ngoài phổi, Kaposi, CMV, toxoplasma não, cryptococcus ngoài phổi, Talaromyces, u lympho, K cổ tử cung xâm lấn, bệnh lý não do HIV." },
    { q: "Tiêu chuẩn bệnh HIV tiến triển?", a: "Người lớn và trẻ ≥ 5 tuổi: CD4 ≤ 200 hoặc giai đoạn lâm sàng 3–4. Trẻ < 5 tuổi: tất cả." },
    { q: "Mục đích điều trị ARV?", a: "Ngăn chặn tối đa và lâu dài sự nhân lên của HIV; phục hồi chức năng miễn dịch." },
    { q: "Nguyên tắc điều trị ARV?", a: "Điều trị ngay khi chẩn đoán; phối hợp ít nhất 3 thuốc; tuân thủ hằng ngày, liên tục, suốt đời." },
    { q: "Tiêu chuẩn bắt đầu ARV?", a: "Tất cả người nhiễm HIV, không phụ thuộc giai đoạn lâm sàng và CD4; trẻ < 18 tháng NAT lần 1 (+) hoặc kháng thể (+) kèm bệnh HIV tiến triển." },
    { q: "Phác đồ ARV bậc 1 ưu tiên cho người lớn, thai phụ, trẻ ≥ 10 tuổi?", a: "TDF + 3TC (hoặc FTC) + DTG." },
    { q: "Phác đồ ARV bậc 1 ưu tiên cho trẻ < 10 tuổi và trẻ sơ sinh?", a: "Trẻ < 10 tuổi: ABC + 3TC + DTG. Sơ sinh < 4 tuần: AZT + 3TC + RAL (đổi sang LPV/r sớm nhất; siro LPV/r sau 2 tuần tuổi)." },
    { q: "Lưu ý khi dùng DTG?", a: "Phụ nữ tuổi sinh đẻ: tư vấn nguy cơ dị tật ống thần kinh (rất hiếm), kê khi đồng ý; trẻ ≥ 4 tuần tuổi và ≥ 3 kg." },
    { q: "Tiêu chuẩn điều trị ARV ổn định (slide)?", a: "≥ 6 tháng liên tục; không bệnh cấp, không tác dụng phụ; tuân thủ tốt; tải lượng < 50 bản sao/mL (hoặc CD4 > 200 người lớn/trẻ > 5 tuổi)." },
    { q: "Thất bại virus học?", a: "Điều trị ≥ 6 tháng, tải lượng > 1000 bản sao/mL ở 2 lần liên tiếp cách 3 tháng sau tư vấn tăng cường tuân thủ." },
    { q: "Thất bại miễn dịch ở người lớn?", a: "CD4 giảm ≤ 250 sau thất bại lâm sàng, hoặc CD4 liên tục < 100 tế bào/mm³." },
    { q: "Thất bại lâm sàng?", a: "Sau ≥ 6 tháng ARV: người lớn, trẻ ≥ 10 tuổi xuất hiện mới/tái phát bệnh GĐ 4; trẻ < 10 tuổi bệnh GĐ 3 và 4." },
    { q: "PrEP là gì? Thuốc nào?", a: "Dùng ARV cho người chưa nhiễm nhưng nguy cơ cao; hiệu quả 96–99%; uống hằng ngày hoặc theo tình huống; TDF/FTC, TDF/3TC, TDF." },
    { q: "Khi nào không chỉ định PEP?", a: "Người phơi nhiễm đã nhiễm HIV; nguồn khẳng định âm tính; dịch không nguy cơ (nước mắt, nước bọt, nước tiểu, mồ hôi); phơi nhiễm liên tục." },
    { q: "Phác đồ PEP cho người > 10 tuổi? Thời gian?", a: "Ưu tiên TDF + 3TC (hoặc FTC) + DTG; thay thế + LPV/r hoặc + RAL; đủ 28 ngày; bắt đầu càng sớm càng tốt, không quá 72 giờ." },
    { q: "Xử lý vết thương da chảy máu sau phơi nhiễm?", a: "Rửa ngay dưới vòi nước, để tự chảy máu ngắn, không nặn bóp, rửa kỹ bằng xà phòng và nước sạch." },
    { q: "Xử lý phơi nhiễm qua niêm mạc mắt?", a: "Rửa bằng nước cất hoặc NaCl 0,9% liên tục 5 phút; dùng vòi rửa mắt khẩn cấp nếu có." },
    { q: "Khử khuẩn dụng cụ đã dùng cho BN HIV?", a: "Ngâm cồn, cloramin T hoặc hấp hơi nước 100 °C trong 20 phút." }
  ],

  tn: [
    { c: "Nam 25 tuổi, quan hệ tình dục không bảo vệ với bạn tình nhiễm HIV cách đây 2 tuần. Hiện sốt, đau họng, đau cơ, nổi hạch, ban da. Test nhanh kháng thể HIV âm tính.",
      q: "Nhận định đúng nhất?",
      o: [
        "Có thể đang sơ nhiễm/cửa sổ: kháng thể chưa có; cần PCR tìm HIV ARN và làm lại test sau",
        "Loại trừ nhiễm HIV vì test kháng thể âm tính, các triệu chứng chỉ là cảm cúm thông thường",
        "Chắc chắn đã ở giai đoạn AIDS vì có sốt, nổi hạch và ban da toàn thân chỉ sau hai tuần",
        "Không cần làm gì thêm vì sau 2 tuần virus đã bị cơ thể tiêu diệt hoàn toàn bằng kháng thể"
      ], a: 0,
      g: "Sơ nhiễm 4–6 tuần (tối đa 12): virus rất cao, triệu chứng giống nhiễm virus; kháng thể âm tính. PCR được dùng để chẩn đoán sớm trong giai đoạn cửa sổ. Đây cũng là lúc rất dễ lây." },

    { c: "Một người hiến máu có test kháng thể HIV âm tính. 3 tháng sau, người nhận máu được phát hiện nhiễm HIV; người hiến thừa nhận có hành vi nguy cơ 3 tuần trước khi hiến.",
      q: "Giải thích phù hợp nhất?",
      o: [
        "Người hiến đang ở giai đoạn cửa sổ: đã nhiễm nhưng kháng thể chưa đủ để test phát hiện",
        "Test âm tính chứng tỏ người hiến không nhiễm; người nhận chắc chắn bị lây từ nguồn khác",
        "HIV lây qua truyền máu chỉ khi người hiến đã ở giai đoạn AIDS với CD4 dưới 200/mm³",
        "Máu đã sàng lọc thì luôn an toàn tuyệt đối nên người nhận chắc chắn lây qua tình dục"
      ], a: 0,
      g: "Lây qua truyền máu ngày càng ít nhưng không triệt tiêu vì không phát hiện được nhiễm HIV trong giai đoạn cửa sổ. Máu dù sàng lọc kỹ vẫn không an toàn tuyệt đối." },

    { c: "Sinh viên hỏi vì sao bệnh nhân HIV đã đạt tải lượng không phát hiện vẫn phải uống ARV suốt đời, không thể “chữa khỏi” như nhiễm khuẩn.",
      q: "Giải thích dựa trên cơ chế đúng nhất?",
      o: [
        "ADN virus cài vào T-CD4, ẩn ở hạch, não, ruột; ARV không loại được virus ẩn",
        "ARV chỉ diệt được virus trong máu, còn virus trong nước bọt tồn tại suốt đời người",
        "Cơ thể tạo kháng thể quá mạnh nên phải dùng ARV để ức chế miễn dịch quá mức này",
        "HIV là vi khuẩn kháng mọi kháng sinh nên cần dùng thuốc suốt đời để kìm khuẩn"
      ], a: 0,
      g: "HIV tồn tại vì: tấn công T-CD4, ADN virus cài vào tế bào (ẩn nấp), đột biến liên tục, vùng trú ẩn (não, hạch, ruột). ARV ngăn chặn nhân lên nhưng không loại trừ virus ẩn → tuân thủ suốt đời." },

    { c: "Một người hiếm gặp mang đột biến làm tế bào không biểu lộ CCR5 có khả năng đề kháng tự nhiên với nhiều chủng HIV.",
      q: "Cơ chế giải thích hiện tượng này?",
      o: [
        "CCR5 là đồng thụ thể giúp gp120 gắn, virus xâm nhập; thiếu nó nhiều chủng không vào được",
        "CCR5 là enzym sao chép ngược của HIV, thiếu nó virus không chuyển ARN thành ADN được",
        "CCR5 là kháng thể trung hoà HIV, người thiếu CCR5 có nhiều kháng thể hơn người thường",
        "CCR5 là protein vỏ gp41 của virus, đột biến ở người làm vỏ virus không tổng hợp được"
      ], a: 0,
      g: "HIV xâm nhập: gp120 gắn CD4 rồi gắn đồng thụ thể CXCR4 (tế bào T) hoặc CCR5 (tế bào T, đại thực bào, bạch cầu đơn nhân, tế bào tua); gp41 giúp hoà màng." },

    { c: "Nữ 30 tuổi nhiễm HIV 6 năm chưa điều trị, nay sốt kéo dài, tiêu chảy hơn 1 tháng, sụt 11% cân nặng, nấm candida miệng tái phát, zona nhiều vùng. CD4 280/mm³.",
      q: "Giai đoạn miễn dịch phù hợp nhất?",
      o: [
        "Tiền AIDS: hội chứng gợi ý HIV, CD4 đã giảm nhưng còn trên 200/mm³",
        "AIDS: chỉ cần có nấm candida miệng là đủ xếp giai đoạn AIDS theo CDC",
        "Sơ nhiễm: sốt, tiêu chảy là triệu chứng của nhiễm virus cấp mới mắc",
        "Tiềm ẩn: CD4 trên 200 chứng tỏ hoàn toàn chưa có biểu hiện bệnh lý"
      ], a: 0,
      g: "Tiền AIDS: sốt kéo dài, tiêu chảy > 1 tháng, sụt cân 10%, candida miệng/âm đạo đáp ứng kém, zona nhiều vùng tái phát; CD4 giảm nhưng > 200/mm³. AIDS theo CDC: CD4 < 200/mm³." },

    { c: "Nam 35 tuổi nhiễm HIV, xét nghiệm CD4 150/mm³, hiện chưa có biểu hiện lâm sàng nào.",
      q: "Theo CDC, bệnh nhân đang ở giai đoạn nào và cần làm gì?",
      o: [
        "Giai đoạn AIDS vì CD4 < 200; bắt đầu ARV và dự phòng PCP hằng ngày ngay",
        "Giai đoạn tiềm ẩn vì chưa có triệu chứng; chỉ cần theo dõi CD4 mỗi năm",
        "Giai đoạn sơ nhiễm vì chưa có triệu chứng; làm PCR để khẳng định chẩn đoán",
        "Giai đoạn tiền AIDS vì chưa có NTCH; chờ có triệu chứng mới điều trị ARV"
      ], a: 0,
      g: "CDC: mọi trường hợp CD4 < 200/mm³ đều xếp giai đoạn AIDS. ARV cho tất cả người nhiễm không phụ thuộc CD4. GT: CD4 < 200 → dự phòng Pneumocystis hằng ngày." },

    { c: "Bệnh nhân AIDS giai đoạn cuối, tải lượng virus rất cao, nằm liệt giường. Người nhà lo lắng nguy cơ lây cho cộng đồng.",
      q: "Nhận định đúng về nguy cơ lây ở giai đoạn này?",
      o: [
        "Virus máu rất cao nhưng BN không còn hoạt động nên lây xã hội giảm; chủ yếu bạn chích, tai nạn nghề nghiệp",
        "Không còn lây cho bất kỳ ai vì giai đoạn AIDS virus đã chết hết, chỉ còn lại kháng thể trong máu bệnh nhân",
        "Lây mạnh nhất cho cộng đồng qua đường hô hấp vì virus máu cao nhất, cần cách ly như bệnh lao phổi",
        "Lây chủ yếu qua tiếp xúc thông thường như bắt tay, ăn chung vì giai đoạn AIDS virus có ở khắp da"
      ], a: 0,
      g: "Giai đoạn AIDS: mật độ virus rất cao nhưng do không còn hoạt động nên nguy cơ lây lan cho xã hội giảm nhiều; chủ yếu lây cho bạn cùng tiêm chích hay do tai nạn nghề nghiệp y tế." },

    { c: "Trẻ 9 tháng tuổi, mẹ nhiễm HIV. Test kháng thể HIV của trẻ dương tính.",
      q: "Nhận định và xét nghiệm phù hợp?",
      o: [
        "Chưa kết luận được vì có thể là kháng thể của mẹ; cần xét nghiệm PCR (NAT)",
        "Khẳng định trẻ nhiễm HIV vì test kháng thể dương tính ở mọi lứa tuổi là đủ",
        "Loại trừ nhiễm HIV vì trẻ dưới 1 tuổi chưa thể tự tạo ra kháng thể kháng HIV",
        "Chỉ cần làm lại test nhanh kháng thể ba lần liên tiếp trong cùng một ngày"
      ], a: 0,
      g: "Huyết thanh học dùng cho người lớn và trẻ > 18 tháng. Trẻ < 18 tháng dùng xét nghiệm sinh học phân tử (PCR/NAT) vì kháng thể của mẹ truyền qua nhau thai có thể còn tồn tại." },

    { c: "Mẫu máu của một bệnh nhân phản ứng dương tính với sinh phẩm thứ nhất nhưng âm tính với sinh phẩm thứ hai có nguyên lý khác.",
      q: "Kết luận đúng?",
      o: [
        "Chưa khẳng định được; cần đủ dương tính với cả 3 sinh phẩm khác nguyên lý hoặc làm PCR",
        "Khẳng định nhiễm HIV vì chỉ cần dương tính với một sinh phẩm bất kỳ là đã đủ tiêu chuẩn",
        "Khẳng định không nhiễm HIV vì sinh phẩm thứ hai âm tính đã loại trừ hoàn toàn chẩn đoán",
        "Kết luận người bệnh đang ở giai đoạn AIDS vì kháng thể đã giảm thấp không còn đo được"
      ], a: 0,
      g: "Dương tính khi mẫu phản ứng với cả ba loại sinh phẩm có nguyên lý hoặc chuẩn bị kháng nguyên khác nhau. Khi huyết thanh học không rõ ràng → xét nghiệm sinh học phân tử." },

    { c: "Bệnh nhân HIV mới phát hiện, khám thấy: nấm candida miệng kéo dài, lao phổi AFB (+), sụt 8% cân nặng.",
      q: "Giai đoạn lâm sàng WHO và có phải bệnh HIV tiến triển không?",
      o: [
        "Giai đoạn 3 (candida miệng, lao phổi) – đủ tiêu chuẩn bệnh HIV tiến triển",
        "Giai đoạn 2 (sụt cân < 10%) – chưa phải bệnh HIV tiến triển nên chưa cần ARV",
        "Giai đoạn 4 (lao phổi) – lao ở bất kỳ vị trí nào cũng thuộc giai đoạn lâm sàng 4",
        "Giai đoạn 1 (chưa có NTCH) – chỉ cần theo dõi định kỳ, chưa phải HIV tiến triển"
      ], a: 0,
      g: "Xếp theo bệnh lý nặng nhất: candida miệng kéo dài, lao phổi → GĐ 3. Lao ngoài phổi mới là GĐ 4. Bệnh HIV tiến triển ở người lớn: CD4 ≤ 200 hoặc GĐ 3–4." },

    { c: "Nam 40 tuổi nhiễm HIV, nuốt đau, khó nuốt; nội soi thấy mảng trắng lan toả thực quản, sinh thiết xác định Candida.",
      q: "Xếp giai đoạn lâm sàng?",
      o: [
        "Giai đoạn 4 – nấm candida thực quản là bệnh chỉ điểm của AIDS",
        "Giai đoạn 2 – nấm candida ở mọi vị trí đều thuộc giai đoạn 2",
        "Giai đoạn 3 – giống candida miệng kéo dài, cùng một mức độ",
        "Giai đoạn 1 – candida là bệnh nhẹ, không ảnh hưởng xếp loại"
      ], a: 0,
      g: "Candida miệng kéo dài: GĐ 3; nhiễm nấm candida thực quản (hoặc khí quản, phế quản, phổi): GĐ 4. GT: miễn dịch giảm → nấm lan đến thực quản gây nuốt đau, khó nuốt." },

    { c: "Bệnh nhân HIV ở miền Nam, sốt cao, sụt cân, gan lách to, trên da mặt có nhiều sẩn lõm trung tâm hoại tử; cấy máu mọc nấm lưỡng hình.",
      q: "Tác nhân nghĩ nhiều nhất và ý nghĩa?",
      o: [
        "Talaromyces marneffei – phổ biến Đông Nam Á, nhiễm nấm lan toả giai đoạn 4",
        "Candida albicans ở miệng – bệnh nhẹ của giai đoạn lâm sàng 2, chỉ cần bôi thuốc",
        "Pneumocystis jirovecii – bệnh chỉ gặp ở Âu Mỹ, không bao giờ gặp tại Việt Nam",
        "Mycobacterium tuberculosis – nấm gây lao phổi, thuộc giai đoạn lâm sàng 3"
      ], a: 0,
      g: "Penicillium (Talaromyces) marneffei phổ biến ở Đông Nam Á, nguồn từ chuột đồng; thường nhiễm nấm huyết, phổi, da; điều trị khó, tử vong cao; nhiễm nấm lan toả (Talaromyces) thuộc GĐ 4." },

    { c: "Bệnh nhân HIV đồng nhiễm lao. Người nhà hỏi hai bệnh ảnh hưởng nhau thế nào.",
      q: "Giải thích đúng?",
      o: [
        "Lao làm HIV tiến triển nhanh; HIV làm lao dễ lan toả, khó trị, kháng thuốc nhiều hơn",
        "Lao và HIV không liên quan nhau; điều trị riêng từng bệnh không ảnh hưởng gì đến nhau",
        "HIV giúp tăng miễn dịch chống lao nên bệnh nhân đồng nhiễm thường khỏi lao nhanh hơn",
        "Lao tiêu diệt HIV nên bệnh nhân đồng nhiễm có tải lượng HIV thấp hơn người không lao"
      ], a: 0,
      g: "Lao là bệnh cơ hội hàng đầu ở người nhiễm HIV nước ta. Lao làm tiến triển HIV nhanh hơn đến giai đoạn cuối; HIV làm lao dễ lan toả, khó điều trị và xuất hiện chủng kháng thuốc nhiều hơn." },

    { c: "Nam 28 tuổi vừa được khẳng định nhiễm HIV, khoẻ mạnh, CD4 650/mm³, không triệu chứng. Anh muốn chờ khi nào yếu mới uống thuốc.",
      q: "Tư vấn đúng theo hướng dẫn hiện hành?",
      o: [
        "Bắt đầu ARV ngay, không phụ thuộc CD4 hay giai đoạn; trong ngày hoặc trong 1 tuần",
        "Chờ đến khi CD4 dưới 350/mm³ mới bắt đầu ARV để tránh tác dụng phụ không cần thiết",
        "Chờ đến khi có nhiễm trùng cơ hội đầu tiên mới bắt đầu ARV vì hiện tại chưa có bệnh",
        "Chỉ dùng ARV khi tải lượng virus trên 100.000 bản sao/mL, còn thấp thì chỉ theo dõi"
      ], a: 0,
      g: "Tiêu chuẩn bắt đầu ARV: tất cả người nhiễm HIV không phụ thuộc giai đoạn lâm sàng, số lượng CD4. Nguyên tắc: điều trị ngay khi chẩn đoán. GT: điều trị trong ngày hoặc nhanh trong vòng 1 tuần." },

    { c: "Phụ nữ 27 tuổi, mang thai 16 tuần, vừa phát hiện nhiễm HIV.",
      q: "Phác đồ ARV bậc 1 ưu tiên?",
      o: [
        "TDF + 3TC (hoặc FTC) + DTG, tư vấn đầy đủ về DTG",
        "AZT + 3TC + RAL như phác đồ dành cho trẻ sơ sinh",
        "ABC + 3TC + DTG như phác đồ dành cho trẻ dưới 10 tuổi",
        "Chờ sinh xong mới điều trị ARV để an toàn cho thai nhi"
      ], a: 0,
      g: "Người lớn bao gồm cả phụ nữ mang thai và trẻ ≥ 10 tuổi: TDF + 3TC (hoặc FTC) + DTG. Tư vấn hiệu quả và nguy cơ dị tật ống thần kinh (rất hiếm). GT: thai > 12 tuần cần bắt đầu/tiếp tục DTG." },

    { c: "Bé gái 6 tuổi, nặng 18 kg, được chẩn đoán nhiễm HIV.",
      q: "Phác đồ ARV bậc 1 ưu tiên theo slide?",
      o: [
        "ABC + 3TC + DTG",
        "TDF + 3TC + DTG",
        "AZT + 3TC + RAL",
        "TDF + 3TC + EFV"
      ], a: 0,
      g: "Trẻ dưới 10 tuổi: ABC + 3TC + DTG (DTG dùng cho trẻ ≥ 4 tuần tuổi và ≥ 3 kg). TDF + 3TC + DTG cho người lớn và trẻ ≥ 10 tuổi; AZT + 3TC + RAL cho trẻ sơ sinh < 4 tuần." },

    { c: "Trẻ sơ sinh 10 ngày tuổi, mẹ nhiễm HIV, NAT lần 1 dương tính.",
      q: "Xử trí đúng?",
      o: [
        "Bắt đầu AZT + 3TC + RAL; sau đó đổi sang LPV/r sớm nhất (siro LPV/r sau 2 tuần tuổi)",
        "Chờ đến 18 tháng tuổi làm xét nghiệm kháng thể khẳng định rồi mới quyết định điều trị",
        "Bắt đầu ngay siro LPV/r vì đây là lựa chọn tốt nhất cho mọi trẻ dưới 2 tuần tuổi",
        "Bắt đầu ABC + 3TC + DTG như trẻ lớn vì DTG dùng được cho mọi trẻ ngay sau sinh"
      ], a: 0,
      g: "Trẻ < 18 tháng có NAT lần 1 (+) → điều trị ARV. Trẻ sơ sinh < 4 tuần: AZT + 3TC + RAL, đổi sang LPV/r sớm nhất có thể; siro LPV/r chỉ dùng cho trẻ sau 2 tuần tuổi. DTG chỉ từ 4 tuần tuổi và ≥ 3 kg." },

    { c: "Bệnh nhân điều trị TDF + 3TC + DTG được 12 tháng. Tải lượng HIV lần 1: 2.500 bản sao/mL; bệnh nhân thừa nhận hay quên thuốc.",
      q: "Xử trí tiếp theo đúng?",
      o: [
        "Tư vấn tăng cường tuân thủ, làm lại tải lượng sau 3 tháng; > 1000 lần 2 → thất bại virus",
        "Kết luận ngay thất bại điều trị và chuyển phác đồ bậc 2 mà không cần làm lại tải lượng",
        "Ngừng hẳn ARV vì thuốc không hiệu quả, chờ có nhiễm trùng cơ hội rồi mới điều trị lại",
        "Thêm thuốc thứ tư vào phác đồ hiện tại mà không cần tư vấn tuân thủ hay xét nghiệm lại"
      ], a: 0,
      g: "Thất bại virus học: điều trị ≥ 6 tháng, tải lượng > 1000 bản sao/mL ở 2 lần liên tiếp cách nhau 3 tháng sau khi đã tư vấn tăng cường tuân thủ. Thất bại → hội chẩn chuyển bậc 2 hoặc bậc 3." },

    { c: "Bệnh nhân người lớn điều trị ARV 2 năm, tuân thủ tốt; gần đây xuất hiện mới lao màng não. CD4 hiện 90/mm³, các lần trước cũng dưới 100.",
      q: "Đánh giá đúng nhất?",
      o: [
        "Thất bại lâm sàng (bệnh GĐ 4 mới) và miễn dịch (CD4 liên tục < 100); cần đo tải lượng, hội chẩn",
        "Điều trị đang hiệu quả vì đã uống thuốc 2 năm, lao màng não không liên quan đến tình trạng HIV",
        "Chỉ có thất bại virus học vì thất bại lâm sàng chỉ áp dụng cho trẻ em dưới 10 tuổi theo hướng dẫn",
        "Không đánh giá được thất bại vì chưa đủ 6 tháng điều trị theo tiêu chuẩn của Bộ Y tế hiện hành"
      ], a: 0,
      g: "Thất bại lâm sàng (người lớn): xuất hiện mới/tái phát bệnh GĐ 4 sau ≥ 6 tháng ARV (lao ngoài phổi là GĐ 4). Thất bại miễn dịch: CD4 liên tục < 100. Xác định bằng tải lượng, hội chẩn chuyển phác đồ." },

    { c: "Bệnh nhân điều trị ARV 8 tháng, không triệu chứng, không tác dụng phụ, tuân thủ tốt; tải lượng HIV tháng trước 30 bản sao/mL.",
      q: "Theo slide, bệnh nhân có đạt tiêu chuẩn điều trị ARV ổn định không?",
      o: [
        "Có: ≥ 6 tháng, không bệnh cấp, tuân thủ tốt, tải lượng < 50 gần đây",
        "Không: phải điều trị ít nhất 24 tháng liên tục mới được xem là ổn định",
        "Không: tải lượng phải bằng 0 tuyệt đối, còn phát hiện là chưa ổn định",
        "Không: chỉ xét ổn định khi CD4 trên 500, tải lượng không có giá trị"
      ], a: 0,
      g: "Slide: ổn định khi điều trị ≥ 6 tháng liên tục, không bệnh cấp/tác dụng phụ, tuân thủ tốt, có ít nhất 1 lần tải lượng < 50 bản sao/mL trong 6 tháng qua (nếu điều trị < 12 tháng). GT cũ yêu cầu ≥ 12 tháng, < 200." },

    { c: "Điều dưỡng bị kim tiêm vừa lấy máu bệnh nhân HIV đâm xuyên găng vào ngón tay, chảy máu.",
      q: "Xử trí tại chỗ đúng?",
      o: [
        "Rửa dưới vòi nước, để vết thương tự chảy máu ngắn, không nặn bóp, rửa xà phòng",
        "Nặn mạnh cho máu chảy ra thật nhiều rồi đổ cồn iod đậm đặc trực tiếp vào vết thương",
        "Hút máu ở vết thương bằng miệng rồi nhổ đi, sau đó băng kín lại và tiếp tục làm việc",
        "Ngâm tay vào dung dịch Javel đậm đặc trong 30 phút, không cần rửa lại bằng nước sạch"
      ], a: 0,
      g: "Tổn thương da chảy máu: rửa ngay vết thương dưới vòi nước; để vết thương tự chảy máu trong thời gian ngắn, không nặn bóp; rửa kỹ bằng xà phòng và nước sạch." },

    { c: "Bác sĩ 30 tuổi bị kim đâm từ bệnh nhân HIV đang điều trị, cách đây 3 giờ. Test HIV ban đầu của bác sĩ âm tính.",
      q: "Chỉ định dự phòng sau phơi nhiễm đúng?",
      o: [
        "Bắt đầu ngay TDF + 3TC (hoặc FTC) + DTG, uống đủ 28 ngày liên tục",
        "Chờ 3 tháng làm lại xét nghiệm, nếu dương tính mới bắt đầu điều trị",
        "Uống TDF/FTC một liều duy nhất như PrEP theo tình huống là đủ",
        "Bắt đầu AZT + 3TC + RAL trong 7 ngày như phác đồ cho sơ sinh"
      ], a: 0,
      g: "PEP người > 10 tuổi: ưu tiên TDF + 3TC (hoặc FTC) + DTG; đủ 28 ngày liên tục. GT: bắt đầu càng sớm càng tốt, không điều trị dự phòng khi đã quá 72 giờ." },

    { c: "Bốn trường hợp đến hỏi PEP: (A) bị bệnh nhân HIV khạc nước bọt vào da lành; (B) kim đâm từ nguồn đã khẳng định HIV âm tính; (C) quan hệ không bao cao su thường xuyên với vợ nhiễm HIV; (D) bị dao mổ dính máu bệnh nhân HIV cắt vào tay 5 giờ trước.",
      q: "Trường hợp nào có chỉ định PEP?",
      o: [
        "Chỉ D: phơi nhiễm qua da tổn thương với máu, trong vòng 72 giờ",
        "Cả bốn trường hợp vì đều có tiếp xúc với người nghi nhiễm HIV",
        "A và C vì nước bọt và quan hệ thường xuyên có nguy cơ cao nhất",
        "B và D vì đều là tai nạn kim đâm, dao mổ trong khi làm thủ thuật"
      ], a: 0,
      g: "Không chỉ định PEP: dịch không có nguy cơ (nước mắt, nước bọt, nước tiểu, mồ hôi); nguồn được khẳng định HIV âm tính; phơi nhiễm liên tục (cần PrEP/can thiệp khác); người đã nhiễm. D: máu qua da tổn thương, trong 72 giờ → PEP." },

    { c: "Nam 24 tuổi, quan hệ đồng giới với nhiều bạn tình, thường không dùng bao cao su, HIV âm tính. Anh hỏi cách dự phòng bằng thuốc.",
      q: "Tư vấn phù hợp?",
      o: [
        "PrEP (TDF/FTC, TDF/3TC, TDF) hằng ngày hoặc theo tình huống, hiệu quả 96–99%",
        "PEP 28 ngày sau mỗi lần quan hệ vì phơi nhiễm liên tục là chỉ định PEP điển hình",
        "Bắt đầu ngay phác đồ ARV điều trị bậc 1 suốt đời vì thuộc nhóm nguy cơ cao",
        "Không có thuốc nào dự phòng được HIV, chỉ có vaccine HIV đang lưu hành thường quy"
      ], a: 0,
      g: "PrEP: dùng ARV cho người chưa nhiễm HIV nhưng nguy cơ cao; hiệu quả 96–99% nếu tuân thủ; uống hằng ngày hoặc theo tình huống; TDF/FTC, TDF/3TC, TDF. Phơi nhiễm liên tục không phải chỉ định PEP." },

    { c: "Kỹ thuật viên xét nghiệm bị ống máu bệnh nhân HIV vỡ, máu bắn vào mắt.",
      q: "Xử trí tại chỗ đúng?",
      o: [
        "Rửa mắt bằng nước cất hoặc NaCl 0,9% liên tục 5 phút, dùng vòi rửa mắt nếu có",
        "Nhỏ ngay cồn 70° vào mắt để diệt HIV vì virus bị cồn tiêu diệt nhanh chóng ngoại cảnh",
        "Dụi mắt thật mạnh cho chảy nước mắt để đẩy máu ra ngoài, không cần rửa bằng nước",
        "Nhỏ dung dịch Javel pha loãng vào mắt vì Javel là chất diệt HIV hiệu quả nhất hiện nay"
      ], a: 0,
      g: "Phơi nhiễm qua niêm mạc mắt: rửa mắt bằng nước cất hoặc nước muối NaCl 0,9% liên tục trong 5 phút; dùng vòi rửa mắt khẩn cấp nếu có. Sau đó đánh giá chỉ định PEP." },

    { c: "Khoa phòng cần xử lý dụng cụ kim loại tái sử dụng vừa dùng cho bệnh nhân nhiễm HIV.",
      q: "Phương pháp phù hợp theo bài?",
      o: [
        "Ngâm cồn, cloramin T hoặc hấp hơi nước 100 °C trong vòng 20 phút",
        "Chỉ cần lau khô bằng khăn sạch vì HIV không sống ngoài cơ thể",
        "Phơi nắng 1 giờ là đủ vì HIV chết nhanh dưới tia cực tím",
        "Ngâm nước thường qua đêm vì HIV không chịu được nước lạnh"
      ], a: 0,
      g: "Dụng cụ phải được ngâm cồn, cloramin T hay hấp hơi nước 100 °C/20 phút; thanh trùng ngay sau khi dùng; không vứt bỏ bừa bãi dụng cụ, bệnh phẩm. HIV bị diệt bởi > 56 °C, cồn, chất tẩy, cloramin, Javel." }
  ]
});
