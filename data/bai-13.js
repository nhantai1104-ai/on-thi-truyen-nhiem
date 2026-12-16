/* ============================================================
   BÀI 13 – BỆNH LỴ TRỰC KHUẨN (giáo trình: Bài 14)
   Nguồn chính: tài liệu bài giảng bộ môn (20 trang, cập nhật theo CDC/IDSA)
   Bổ sung: Giáo trình Truyền nhiễm ĐH KTYD Đà Nẵng 2020, tr. 90–96
   [GT] = ý lấy từ giáo trình · [!] = bài giảng và giáo trình khác nhau / cần lưu ý
   ============================================================ */
addLesson({
  id: "bai-13",
  so: 13,
  ten: "Bệnh lỵ trực khuẩn",
  nguon: "Bài giảng (20 trang) + Giáo trình tr. 90–96",
  mucTieu: [
    "Trình bày được nguyên nhân, đường lây của bệnh lỵ trực khuẩn.",
    "Phân tích được triệu chứng lâm sàng, cận lâm sàng của bệnh lỵ trực khuẩn.",
    "Phân tích được chẩn đoán, điều trị và hướng dẫn được cách phòng bệnh lỵ trực khuẩn."
  ],

  phan: [
    {
      h: "1. Đại cương",
      blocks: [
        { t: "list", items: [
          "Bệnh nhiễm trùng đường tiêu hoá do **Shigella**, đặc trưng bởi ==viêm đại tràng cấp== (GT: viêm đại – trực tràng).",
          { x: "**Hội chứng lỵ**:", sub: ["**Đau quặn bụng**", "**Mót rặn**", "**Đại tiện nhiều lần**", "**Phân ít, có nhầy máu**"] },
          "Nhiễm Shigella cũng có thể chỉ là **tiêu chảy nước** hoặc bệnh **nhẹ tự giới hạn**.",
          "==Lây lan mạnh do liều nhiễm thấp==; **kháng kháng sinh** làm khó điều trị và kiểm soát dịch.",
          "[GT] Bệnh lây theo đường tiêu hoá và **dễ phát thành dịch**."
        ]},
        { t: "note", kind: "tip", text: "Yêu cầu thực hành của bài: **đánh giá mất nước – nhận diện tiêu chảy viêm – chọn xét nghiệm vi sinh – quyết định khi nào cần kháng sinh – phát hiện biến chứng – hướng dẫn phòng lây**. Đề vận dụng thường xoay quanh 6 việc này." },
        { t: "timeline", title: "Lịch sử [GT]", items: [
          { k: "1896", v: "**Shiga** phát hiện **Shigella shiga** trong vụ dịch ở Nhật." },
          { k: "1900", v: "**Flexner và Strong** tìm ra **Shigella flexneri**; sau đó Boyd, Lentz… tìm ra các chủng khác." }
        ]}
      ]
    },

    {
      h: "2. Tác nhân gây bệnh – Shigella",
      blocks: [
        { t: "list", items: [
          "**Trực khuẩn Gram (−)**, ==không di động== (GT: không lông, không vỏ), **không sinh nha bào**, họ **Enterobacteriaceae**.",
          "Có khả năng **xâm nhập biểu mô đại tràng**.",
          "==Liều nhiễm thấp: chỉ khoảng 10–100 vi khuẩn==; **kháng acid** giúp vượt qua dạ dày.",
          "Quan hệ di truyền gần với **E. coli xâm nhập (EIEC)** → một số xét nghiệm phân tử phát hiện gene chung nên **không phân biệt được** hai nhóm."
        ]},
        { t: "table", title: "4 nhóm Shigella", head: ["Nhóm", "Loài", "Đặc điểm"], rows: [
          ["**A**", "**S. dysenteriae** (GT: 15 typ)", "==Type 1 (S. shiga) sinh độc tố Shiga== → bệnh nặng, **HUS**; GT: gây dịch lớn, kéo dài, kháng KS phổ biến hơn, tử vong nhiều hơn"],
          ["**B**", "**S. flexneri** (GT: 8 typ)", "Thường gặp ở khu vực **vệ sinh hạn chế**"],
          ["**C**", "**S. boydii** (GT: 19 typ)", "—"],
          ["**D**", "**S. sonnei** (GT: 1 typ)", "Phổ biến ở nhiều **nước thu nhập cao** (phân bố thay đổi theo thời gian, địa phương)"]
        ]},
        { t: "note", kind: "key", text: "Ý nghĩa lâm sàng: ==định danh và kháng sinh đồ quan trọng hơn suy đoán loài theo triệu chứng==. Không chọn được kháng sinh đáng tin cậy chỉ từ hình thái vi khuẩn hay mức độ sốt." }
      ]
    },

    {
      h: "3. Dịch tễ và đường lây",
      blocks: [
        { t: "list", items: [
          "**Nguồn lây**: người bệnh và **người thải vi khuẩn qua phân** (GT: người mang trùng không triệu chứng).",
          { x: "**Đường lây phân – miệng**:", sub: [
            "**Tiếp xúc trực tiếp**, bàn tay nhiễm phân",
            "**Nước, thức ăn** (GT: rau quả) nhiễm phân",
            "**Tiếp xúc tình dục** có phơi nhiễm phân",
            "**Ruồi** vận chuyển mầm bệnh cơ học"
          ]},
          "**Ủ bệnh** thường ==1–2 ngày== (GT: 1–3 ngày) [!], có thể dài hơn.",
          "Vi khuẩn **vẫn có thể thải qua phân sau khi hết triệu chứng**."
        ]},
        { t: "list", title: "Nhóm nguy cơ", items: [
          "Người sống ở **cơ sở tập trung**; người **suy giảm miễn dịch**; người **du lịch** đến vùng vệ sinh hạn chế; người **tiếp xúc gần** ca bệnh.",
          "**Ký túc xá, khu công nghiệp**: dễ xuất hiện **cụm ca** khi vệ sinh tay, an toàn thực phẩm không bảo đảm.",
          "[GT] Mọi người đều có thể mắc, nhất là ==trẻ em dưới 3 tuổi==."
        ]},
        { t: "list", title: "Khai thác dịch tễ", items: [
          "Thời điểm khởi phát, **bữa ăn chung**, **nguồn nước**, người xung quanh có triệu chứng, **công việc chế biến thực phẩm**, **du lịch**, **kháng sinh đã dùng**.",
          "==Một cụm ca tiêu chảy không tự động chứng minh lỵ trực khuẩn== → lấy mẫu đại diện, phối hợp cơ quan y tế xác định nguồn lây."
        ]},
        { t: "list", title: "Miễn dịch [GT]", items: [
          "Miễn dịch sau mắc bệnh **yếu, không bền** (1–2 năm), **chỉ đặc hiệu một chủng**, ==không có miễn dịch chéo==."
        ]}
      ]
    },

    {
      h: "4. Cơ chế bệnh sinh",
      blocks: [
        { t: "flow", title: "SHIGELLA XÂM NHẬP ĐẠI TRÀNG", steps: [
          { h: "Vượt qua dạ dày", d: ["Nhờ **kháng acid**; chỉ cần **10–100 VK**"] },
          { h: "Đến đại tràng, xâm nhập qua TẾ BÀO M", d: ["Tiếp cận **mặt đáy bên** của tế bào biểu mô"] },
          { h: "Hệ tiết TYPE III bơm protein hiệu ứng vào tế bào chủ", d: ["Hỗ trợ xâm nhập", "Điều biến đáp ứng miễn dịch"] },
          { h: "Thoát khỏi không bào → nhân lên trong bào tương" },
          { h: "Dùng bộ xương ACTIN để lan sang tế bào lân cận", d: ["Thêm để hiểu: lan trực tiếp từ tế bào sang tế bào, ít tiếp xúc kháng thể"] },
          { h: "Phản ứng viêm mạnh với BẠCH CẦU ĐA NHÂN", d: ["→ phá huỷ niêm mạc, **loét**, xuất tiết **nhầy và máu**"] }
        ]},
        { t: "table", title: "Liên hệ cơ chế → triệu chứng", head: ["Cơ chế", "Triệu chứng"], rows: [
          ["**Độc tố ruột + rối loạn hấp thu**", "**Tiêu chảy nước** (thường giai đoạn đầu)"],
          ["**Viêm đại tràng và trực tràng**", "**Đau quặn, mót rặn, phân lượng ít**"],
          ["**Cytokine viêm**", "**Sốt**, biểu hiện toàn thân"],
          ["**Loét niêm mạc, BC đa nhân**", "**Phân nhầy máu**; soi phân nhiều HC, BC"]
        ]},
        { t: "flow", title: "ĐỘC TỐ SHIGA → HUS", steps: [
          { h: "S. dysenteriae type 1 tiết độc tố Shiga" },
          { h: "Tác động RNA ribosome 28S của tiểu đơn vị 60S", d: ["→ **ức chế tổng hợp protein**"] },
          { h: "Tổn thương nội mô vi mạch" },
          { h: "Tán huyết + giảm tiểu cầu + tổn thương thận cấp", d: ["= **Hội chứng tán huyết tăng ure máu (HUS)**"] }
        ], note: "==Không phải mọi chủng Shigella đều sinh độc tố Shiga==; không đồng nhất Shigella với STEC (E. coli sinh độc tố Shiga)." }
      ]
    },

    {
      h: "5. Lâm sàng",
      blocks: [
        { t: "list", title: "Lâm sàng điển hình (bài giảng)", items: [
          "Khởi phát **cấp**: sốt, mệt, đau bụng, tiêu chảy.",
          "Phân **có thể nhiều nước lúc đầu**, sau **giảm lượng**, xuất hiện **nhầy máu** và **mót rặn**; ==đi nhiều lần nhưng mỗi lần ít phân==.",
          "**Đau quặn bụng dưới**, tăng **trước đại tiện**.",
          "**Mót rặn**: cảm giác muốn đại tiện liên tục dù trực tràng ít phân.",
          "Buồn nôn, nôn có thể đi kèm.",
          "Khám: nhiệt độ, mạch, HA, nhịp thở; tri giác, tưới máu ngoại vi, niêm mạc, khát, nước tiểu; bụng: đau khu trú, chướng, phản ứng thành bụng.",
          "**Diễn biến**: nhiều ca nhẹ ==cải thiện sau 5–7 ngày không cần kháng sinh==; bệnh nặng/người nguy cơ cao có thể kéo dài, biến chứng."
        ]},
        { t: "note", kind: "warn", text: "Sốt cao + mót rặn **gợi ý** Shigella nhưng **không đặc hiệu**. ==Không có máu trong phân không loại trừ bệnh==, nhất là giai đoạn đầu." },
        { t: "flow", title: "Thể điển hình mức độ vừa [GT]", steps: [
          { h: "Ủ bệnh 1–3 ngày" },
          { h: "Khởi phát đột ngột", d: ["Sốt cao, rét run, môi khô lưỡi bẩn, **vẻ mặt nhiễm trùng**", "**Đau bụng hố chậu trái**, tiêu chảy"] },
          { h: "Toàn phát: 2 hội chứng", d: [
            "**Nhiễm trùng nhiễm độc**: sốt 39–40 °C, gai rét, nhức đầu, mệt, mất ngủ, chán ăn; BC tăng, đa nhân trung tính ưu thế",
            "**Hội chứng lỵ**: đau âm ỉ dọc khung đại tràng (đại tràng xuống, hố chậu trái, hạ vị), xen cơn đau quặn → mót đi ngoài, phải rặn nhiều",
            "Phân lúc đầu sệt lỏng → chỉ còn **nhầy và máu**; nhầy **đục như mủ trộn lẫn máu**, không ranh giới; đôi khi như **nước rửa thịt/rửa cá**",
            "Số lần đi cầu thường ==> 20 lần/ngày=="
          ]}
        ]},
        { t: "table", title: "Thể lâm sàng và đánh giá nặng (bài giảng)", head: ["Thể", "Biểu hiện"], rows: [
          ["**Nhẹ**", "Tiêu chảy nước, đau bụng nhẹ, có thể sốt nhẹ; **uống được, huyết động ổn**, không mất nước đáng kể"],
          ["**Lỵ điển hình**", "Sốt, đau quặn, mót rặn, phân nhầy máu → đánh giá mất nước, xét nghiệm phân; ==không mặc định tất cả đều nhập viện=="],
          ["**Nặng**", "Sốt cao, nhiễm độc, **rối loạn tri giác**, mất nước nặng, **tụt HA, thiểu niệu**, đau bụng dữ dội"]
        ]},
        { t: "list", title: "Dấu hiệu cảnh báo", items: [
          "**Không uống được, nôn liên tục**.",
          "Mạch nhanh + **tưới máu kém**, **HA giảm**.",
          "**Bụng chướng**, **phản ứng phúc mạc**.",
          "Xuất huyết đáng kể, **xanh xao**, **tiểu ít** (→ nghĩ HUS)."
        ]},
        { t: "note", kind: "key", text: "==Số lần đại tiện KHÔNG phản ánh chính xác thể tích dịch mất==: đi nhiều lần lượng ít có thể mất nước ít hơn người tiêu chảy nước số lần thấp hơn → đánh giá theo toàn bộ bệnh cảnh." },
        { t: "list", title: "Phân loại và thể nặng theo giáo trình [GT]", items: [
          { x: "**Lỵ cấp**: thể điển hình (nhẹ, vừa, nặng); thể không điển hình (dạ dày – tiểu tràng, **tối độc**); thể ẩn. **Lỵ mạn**: thể mang khuẩn không triệu chứng." },
          { x: "Thể nặng thường do **Sh. shiga**:", sub: [
            "**Thể tối độc**: hay ở **trẻ khoẻ mạnh**; hội chứng lỵ vừa phải nhưng **nhiễm độc thần kinh rất nặng**, sốt 40–41 °C, vật vã, co giật, hôn mê, truỵ mạch, suy hô hấp → ==tử vong sau 24–48 giờ==",
            "**Nhiễm độc mức độ nặng**: hay ở **trẻ suy dinh dưỡng, người già yếu**; ỉa liên tục không đếm được, phân tự chảy do liệt cơ thắt hậu môn, chỉ có mủ máu hoặc **mảng niêm mạc hoại tử**; người già có thể sốt nhẹ/không sốt"
          ]}
        ]}
      ]
    },

    {
      h: "6. Biến chứng",
      blocks: [
        { t: "tree", root: "Biến chứng", kids: [
          { h: "Thường gặp", d: [
            "**Mất nước, rối loạn điện giải** → tổn thương thận cấp **trước thận**",
            "**Hạ kali** (mất qua phân) → yếu cơ, rối loạn nhịp",
            "Rối loạn natri: chỉnh theo mức độ và thời gian xuất hiện"
          ]},
          { h: "Tại ruột (hiếm, nguy hiểm)", d: [
            "Viêm đại tràng nặng, ==phình đại tràng nhiễm độc==, xuất huyết, **thủng ruột**",
            "GT: hoại tử ruột, viêm phúc mạc, lồng ruột, **sa trực tràng** (người già)",
            "Đau bụng tăng, chướng, phúc mạc, sốc → **đánh giá ngoại khoa khẩn**"
          ]},
          { h: "Ngoài ruột", d: [
            "**Nhiễm khuẩn huyết**: người suy giảm miễn dịch (GT: AIDS), suy dinh dưỡng",
            "**Viêm khớp phản ứng** sau nhiễm trùng: đau/sưng khớp, đôi khi kèm triệu chứng **mắt, tiết niệu** (GT: **hội chứng Reiter** – viêm khớp, viêm niệu đạo, viêm kết mạc)",
            "**HUS**"
          ]},
          { h: "Theo giáo trình [GT]", d: [
            "Bội nhiễm: viêm túi mật, tiết niệu, phổi, nấm Candida ruột, NKH trực khuẩn ruột (E. coli)",
            "Toàn thân: co giật, nhiễm độc thần kinh, truỵ mạch",
            "Muộn: suy dinh dưỡng, Reiter; di chứng: **viêm đại tràng mạn hậu lỵ**"
          ]}
        ]},
        { t: "list", title: "Theo dõi người bệnh nặng", items: [ "Tri giác, huyết động, **lượng nước tiểu**, **điện giải**, **chức năng thận**; xét nghiệm lại theo diễn biến." ]}
      ]
    },

    {
      h: "7. Hội chứng tán huyết tăng ure máu (HUS)",
      blocks: [
        { t: "note", kind: "key", text: "HUS = bệnh lý vi mạch huyết khối với ==3 thành phần: thiếu máu tán huyết vi mạch + giảm tiểu cầu + tổn thương thận cấp==. Liên quan **S. dysenteriae type 1** hoặc **STEC**." },
        { t: "list", title: "Nhận diện", items: [
          "**Sau tiêu chảy máu**: xanh xao, mệt, **tiểu ít**, phù, tăng HA, chấm xuất huyết.",
          "==Triệu chứng tiêu hoá có thể đang cải thiện khi HUS xuất hiện== – hết sốt không đồng nghĩa hết nguy cơ."
        ]},
        { t: "list", title: "Xét nghiệm", items: [
          "CTM, tiểu cầu; **phết máu tìm mảnh vỡ hồng cầu**.",
          "**LDH, bilirubin gián tiếp, haptoglobin** (tán huyết).",
          "Ure, creatinin, điện giải, nước tiểu; **theo dõi xu hướng** vì bất thường có thể chưa đầy đủ lúc đầu."
        ]},
        { t: "list", title: "Xử trí", items: [
          "**Nhập viện**, hội chẩn thận học, huyết học khi cần.",
          "==Quản lý dịch thận trọng== theo thể tích (không truyền ồ ạt nếu thiểu niệu, quá tải); theo dõi **kali, HA**; điều trị thay thế thận nếu có chỉ định.",
          "==Không truyền tiểu cầu thường quy== khi không xuất huyết đáng kể hoặc không làm thủ thuật.",
          "**Nghi STEC**: tránh **kháng sinh** và **thuốc giảm nhu động** trong lúc đánh giá (trừ chỉ định cấp thiết do chuyên khoa cân nhắc)."
        ]}
      ]
    },

    {
      h: "8. Cận lâm sàng",
      blocks: [
        { t: "table", title: "Xét nghiệm vi sinh", head: ["Xét nghiệm", "Ý nghĩa – lưu ý"], rows: [
          ["**Cấy phân**", "Lấy **trước kháng sinh**; ưu tiên phần **nhầy máu**; môi trường vận chuyển **Cary-Blair**. ==Định danh + kháng sinh đồ== (quan trọng khi nặng hoặc có dịch). GT: **giá trị chẩn đoán quyết định**"],
          ["**PCR phân**", "**Nhanh hơn cấy**; một số panel báo **Shigella/EIEC** (gene chung); ==không cho đủ độ nhạy kháng sinh== → cấy bổ sung"],
          ["**Soi phân**", "HC, BC gợi ý **viêm niêm mạc** nhưng ==không xác định căn nguyên==; không dùng để quyết định chắc chắn KS. GT: nhiều HC, BC đa nhân, **không thấy amip ăn hồng cầu**"],
          ["**Độc tố Shiga**", "Chỉ định khi **tiêu chảy máu**, đặc biệt **đau bụng nhiều, ít sốt** hoặc có yếu tố dịch tễ **STEC**"]
        ]},
        { t: "note", kind: "warn", text: "==Cấy âm tính sau khi đã dùng kháng sinh không loại trừ hoàn toàn Shigella== → diễn giải theo thời điểm lấy mẫu và bệnh cảnh." },
        { t: "table", title: "Xét nghiệm đánh giá mức độ nặng", head: ["Xét nghiệm", "Khi nào / ý nghĩa"], rows: [
          ["**CTM**", "Có thể tăng BC đa nhân nhưng **không phân biệt đáng tin cậy** Shigella với căn nguyên khác; Hb, tiểu cầu → thiếu máu, xuất huyết, **HUS**"],
          ["**Điện giải, ure, creatinin, glucose**", "Mất nước vừa – nặng, bệnh nền, rối loạn tri giác, nghi biến chứng"],
          ["**Khí máu, lactate**", "Nghi sốc, rối loạn toan kiềm nặng"],
          ["**Cấy máu**", "Nghi **nhiễm khuẩn huyết**, toàn thân nặng, **suy giảm miễn dịch**; lấy trước KS nếu không làm chậm cấp cứu"],
          ["**X-quang / CT bụng**", "**Không thường quy**; khi nghi **phình đại tràng nhiễm độc, thủng, tắc ruột**"],
          ["**Nội soi**", "==Không phải xét nghiệm đầu tay==; cân nhắc khi kéo dài, cần phân biệt bệnh viêm ruột, sau khi đánh giá nguy cơ thủng. GT: soi trực tràng thấy niêm mạc xung huyết, phù nề, nhiều ổ trợt loét nông lan rộng"]
        ]}
      ]
    },

    {
      h: "9. Chẩn đoán",
      blocks: [
        { t: "list", title: "Chẩn đoán", items: [
          "**Nghi ngờ**: hội chứng **tiêu chảy viêm cấp**, sốt, đau quặn, mót rặn + **yếu tố dịch tễ** (GT: nhiều người cùng gia đình/tập thể mắc cùng lúc).",
          "**Xác định**: ==phát hiện Shigella bằng phương pháp vi sinh==; **cấy** cho phép xác định chủng và độ nhạy kháng sinh.",
          "GT: không cấy được phân thì **tính chất phân** quan trọng để chẩn đoán."
        ]},
        { t: "flow", title: "Quy trình tiếp cận", steps: [
          { h: "Đánh giá ABCDE nếu có dấu hiệu nặng; bù dịch ngay khi cần" },
          { h: "Xác định tiêu chảy nước hay tiêu chảy viêm, thời gian diễn biến, phơi nhiễm" },
          { h: "Lấy mẫu phân: cấy, PCR, độc tố Shiga theo chỉ định" },
          { h: "Đánh giá biến chứng: xét nghiệm máu, hình ảnh nếu cần" },
          { h: "Quyết định điều trị hỗ trợ hay kháng sinh", d: ["Theo **mức độ nặng, nguy cơ, căn nguyên**"] }
        ]},
        { t: "list", title: "Diễn giải kết quả", items: [
          "PCR **Shigella/EIEC** dương tính **không luôn phân biệt** hai tác nhân.",
          "Cấy dương tính + bệnh cảnh phù hợp → hỗ trợ xác định lỵ trực khuẩn.",
          "Kết quả không phù hợp → nghĩ **đồng nhiễm** hoặc **nguyên nhân không nhiễm trùng**."
        ]},
        { t: "table", title: "Chẩn đoán phân biệt (bài giảng)", head: ["Bệnh", "Điểm gợi ý / xử lý"], rows: [
          ["**Lỵ amip**", "Diễn biến **từ từ hơn**, sốt nhẹ, có thể **áp xe gan**; xét nghiệm đặc hiệu **E. histolytica**; không phân biệt tuyệt đối bằng triệu chứng"],
          ["**STEC**", "**Đau bụng nhiều, tiêu chảy máu, ít sốt**; nguy cơ **HUS**; XN độc tố Shiga/gene. ==Tránh kháng sinh== khi nghi STEC O157, chủng Shiga toxin 2 hoặc chưa biết kiểu độc tố"],
          ["**Campylobacter, Salmonella**", "Sốt, đau bụng, tiêu chảy máu; Campylobacter đôi khi **giống viêm ruột thừa**; Salmonella có thể **nhiễm khuẩn huyết** ở người nguy cơ cao"],
          ["**C. difficile**", "Tiền sử **dùng kháng sinh, nằm viện**"],
          ["**Viêm loét đại tràng, Crohn**", "Triệu chứng **kéo dài, tái phát**"],
          ["**Thiếu máu cục bộ đại tràng**", "**Đau đột ngột**, có nguy cơ mạch máu"]
        ]},
        { t: "table", title: "Phân biệt lỵ trực khuẩn – lỵ amip [GT]", head: ["", "Lỵ trực khuẩn", "Lỵ amip"], rows: [
          ["Nhiễm trùng nhiễm độc", "**Rõ**: sốt cao, vẻ mặt nhiễm trùng", "Không rõ: **không sốt/sốt nhẹ**"],
          ["Vị trí đau", "**Hố chậu trái**, dọc khung đại tràng", "**Hố chậu phải**"],
          ["Số lần đi ngoài", "**> 20 lần/ngày**", "**5–15 lần/ngày**"],
          ["“Đi ngoài giả”", "Không", "**Có**"],
          ["Tính chất nhầy máu", "Nhầy **đục như mủ, trộn lẫn máu**", "Nhầy **trong như nhựa chuối**, **riêng rẽ** với máu, ít, dính bô"],
          ["Soi phân", "Nhiều HC, **BC đa nhân**; không amip", "Nhiều **BC đơn nhân**; ==amip thể lớn ăn hồng cầu== (quyết định)"],
          ["Soi trực tràng", "Xung huyết, phù nề **lan toả**, loét **nông** lan rộng", "Loét **nhỏ, sâu, bờ nham nhở**, trên nền niêm mạc **gần bình thường**, rải rác"]
        ]},
        { t: "list", title: "Phân biệt khác [GT]", items: [
          "**Nhiễm trùng nhiễm độc thức ăn do Salmonella**: ủ bệnh **ngắn hơn**; sốt cao rét run; **viêm dạ dày ruột nổi bật từ đầu**: nôn nhiều, đau thượng vị – quanh rốn, đi ngoài dễ, **ít mót rặn**, phân lỏng toé nước, nhiều, có thức ăn chưa tiêu.",
          "**Hội chứng ruột kích thích**: không sốt; lỵ nhẹ, liên quan **thức ăn nhất định** (mỡ, tanh); đã bị nhiều lần; soi, cấy phân nhiều lần âm tính."
        ]}
      ]
    },

    {
      h: "10. Điều trị",
      blocks: [
        { t: "list", title: "Bù dịch (bài giảng)", items: [
          { x: "**Mất nước nhẹ – vừa**: ==oresol pha đúng thể tích nước ghi trên gói==, uống từng ngụm, bù thêm theo lượng mất qua phân, nôn; đánh giá lại khát, mạch, HA, tưới máu, nước tiểu.", sub: ["==Không pha đặc hơn== để tăng hiệu quả"] },
          { x: "**Mất nước nặng / sốc**: lập đường truyền, **dịch tinh thể đẳng trương**; người lớn sốc: ==bolus 250–500 mL rồi đánh giá lại==, điều chỉnh theo tuổi, bệnh tim thận; nghi sốc nhiễm khuẩn → phác đồ hồi sức tương ứng." },
          "[GT] Mất nước vừa – nặng kèm nôn: truyền **mặn ngọt, Ringer lactat/acetat**, chọn dịch theo điện giải đồ để bù đủ Na⁺, K⁺; theo dõi mạch, HA, nước tiểu."
        ]},
        { t: "list", title: "Dinh dưỡng và triệu chứng", items: [
          "**Tiếp tục ăn**, không nhịn ăn kéo dài.",
          "**Paracetamol** khi sốt/đau; ==tránh NSAID== nếu mất nước hoặc tổn thương thận.",
          "==KHÔNG dùng loperamide hoặc diphenoxylate== trong lỵ, sốt kèm tiêu chảy viêm, hoặc nghi phình đại tràng nhiễm độc (nguy cơ làm nặng viêm đại tràng và biến chứng).",
          "Theo dõi điện giải, **bù kali** khi có chỉ định.",
          "Không dùng **corticosteroid** trước khi đánh giá nhiễm trùng phù hợp."
        ]},
        { t: "note", kind: "warn", text: "[!] Giáo trình (cũ) liệt kê điều trị triệu chứng: paracetamol 10 mg/kg/lần; giảm đau – chống co thắt **atropin, visceralgin, buscopan**; điều hoà nhu động, chống nôn **primperan**. Bài giảng mới nhấn mạnh **cấm thuốc giảm nhu động (loperamide, diphenoxylate)**. Làm case → theo bài giảng." },
        { t: "flow", title: "CHỈ ĐỊNH KHÁNG SINH – ra quyết định", steps: [
          { h: "Mặc định: nhiều ca nhẹ TỰ KHỎI → KS không bắt buộc cho mọi BN", d: ["KS hợp lý rút ngắn triệu chứng và thời gian thải VK; lạm dụng → tăng kháng thuốc"] },
          { h: "Cân nhắc KS khi:", d: [
            "**Bệnh nặng**",
            "**Lỵ điển hình kèm sốt, nhiễm độc**",
            "**Suy giảm miễn dịch**, nguy cơ biến chứng",
            "Cần **kiểm soát lây truyền** theo chỉ định y tế công cộng"
          ]},
          { h: "Tiêu chảy máu chưa rõ nguyên nhân, miễn dịch bình thường", d: ["Thường **không dùng KS kinh nghiệm** khi chờ kết quả", "Trừ: **lỵ điển hình có sốt + mót rặn**, hoặc **nhiễm trùng nặng** cần điều trị ngay"] },
          { h: "Trước khi kê đơn", d: ["**Lấy mẫu phân**; xét khả năng **STEC**, dị ứng, **thai kỳ**, chức năng thận, KS đã dùng, **kháng thuốc địa phương**"] },
          { h: "Có kháng sinh đồ → điều chỉnh theo độ nhạy và đáp ứng", d: ["==Không dùng metronidazole== cho Shigella đơn thuần"] }
        ]},
        { t: "note", kind: "warn", text: "[!] Giáo trình: nguyên tắc **dùng kháng sinh sớm và thích hợp** để giảm thời gian bệnh và giảm thải VK. Bài giảng mới: **không bắt buộc cho mọi ca**, quyết định theo mức độ nặng, nguy cơ, dịch tễ, độ nhạy." },
        { t: "table", title: "Kháng sinh – liều tham khảo người lớn (bài giảng)", head: ["Thuốc", "Liều", "Lưu ý"], rows: [
          ["**Ciprofloxacin**", "**500 mg uống mỗi 12 giờ × 3 ngày** (không biến chứng, chủng nhạy)", "Chỉnh theo thận; tác dụng phụ FQ; **không dùng khi kháng/giảm nhạy**"],
          ["**Azithromycin**", "**500 mg uống/ngày × 3 ngày**", "**Kéo dài QT**, tương tác thuốc"],
          ["**Ceftriaxone**", "**1–2 g TM mỗi 24 giờ**, thường **3–5 ngày**", "**Bệnh nặng / không uống được**; NKH, biến chứng: cá thể hoá"],
          ["Ampicillin, TMP-SMX", "—", "==Chỉ khi xác định chủng nhạy== (tỷ lệ kháng cao)"]
        ]},
        { t: "list", items: [
          "==Không phối hợp nhiều kháng sinh thường quy== cho lỵ không biến chứng.",
          "[GT] Phác đồ cũ: **ciprofloxacin 500 mg × 2**, pefloxacin 400 mg × 2, ofloxacin 200 mg × 2, levofloxacin 500 mg × 1 – trong **5 ngày** [!]; ampicillin 50–100 mg/kg/ngày chia 4, TMP-SMX (80/400) 2 viên × 2 lần nơi còn nhạy."
        ]},
        { t: "list", title: "Kháng thuốc và nhóm đặc biệt", items: [
          "Shigella có thể kháng **fluoroquinolone, azithromycin, ceftriaxone** và thuốc truyền thống.",
          "**XDR** (CDC): kháng cả ==azithromycin, ciprofloxacin, ceftriaxone, TMP-SMX và ampicillin==.",
          { x: "**Không đáp ứng sau 48–72 giờ**:", sub: [
            "Đánh giá lại **mất nước, biến chứng, tuân thủ, hấp thu**, kết quả **cấy và kháng sinh đồ**",
            "Nghĩ căn nguyên khác, đồng nhiễm",
            "Nghi XDR → hội chẩn truyền nhiễm, vi sinh; ==không tự động tăng liều hoặc phối hợp thuốc=="
          ]},
          "**Thai kỳ, suy giảm miễn dịch**: đánh giá chuyên khoa, chọn thuốc an toàn có hoạt tính; NKH theo phác đồ riêng."
        ]}
      ]
    },

    {
      h: "11. Phòng bệnh và kiểm soát lây nhiễm",
      blocks: [
        { t: "list", title: "Chung", items: [
          "**Rửa tay bằng xà phòng** sau đi vệ sinh, **thay tã**, trước chế biến thức ăn.",
          "Nước sạch, ăn chín, bảo quản thực phẩm đúng; vệ sinh bề mặt, nhà vệ sinh.",
          "[GT] Xử lý nước thải; **diệt ruồi nhặng**; kiểm tra vệ sinh thức ăn chế biến sẵn; phát hiện, cách ly người bệnh, khử khuẩn chất thải."
        ]},
        { t: "list", title: "Tại cơ sở y tế", items: [
          "**Phòng ngừa chuẩn + phòng ngừa tiếp xúc**, nhất là BN không kiểm soát được đại tiện.",
          "Xử lý đồ vải, chất thải, dụng cụ đúng quy trình."
        ]},
        { t: "list", title: "Tại cộng đồng", items: [
          "Người đang tiêu chảy: ==không chế biến thức ăn cho người khác==, **không đi bơi**, tránh tiếp xúc tình dục có nguy cơ phơi nhiễm phân.",
          "CDC: chờ **ít nhất 2 tuần sau khi hết tiêu chảy** trước khi quan hệ tình dục.",
          "**Cụm ca**: thông báo cơ quan y tế, điều tra nguồn nước – thực phẩm, lấy mẫu.",
          "==Không dùng kháng sinh dự phòng đại trà== cho người tiếp xúc không triệu chứng.",
          "Trở lại **chế biến thực phẩm, chăm sóc người bệnh**: theo quy định địa phương, có thể yêu cầu **xét nghiệm kiểm tra** (vì VK còn thải sau hết triệu chứng)."
        ]}
      ]
    },

    {
      h: "12. Tóm tắt thực hành",
      blocks: [
        { t: "flow", steps: [
          { h: "Đánh giá mất nước" },
          { h: "Nhận diện tiêu chảy viêm" },
          { h: "Lấy mẫu phân (trước kháng sinh)" },
          { h: "Bù dịch" },
          { h: "Cân nhắc kháng sinh khi có chỉ định" },
          { h: "Theo dõi biến chứng (mất nước, HUS, phình đại tràng, NKH)" },
          { h: "Kiểm soát lây truyền" }
        ]}
      ]
    }
  ],

  tam2: [
    { h: "Vi khuẩn – vì sao dễ gây dịch", d: [
      "Gram (−), **không di động**, không nha bào; 4 nhóm **A dysenteriae – B flexneri – C boydii – D sonnei**",
      "==Liều nhiễm 10–100 VK== + kháng acid + lây **phân – miệng** qua tiếp xúc gần",
      "**S. dysenteriae type 1** sinh **độc tố Shiga** → nặng, **HUS**"
    ]},
    { h: "Cơ chế xâm nhập", d: [
      "**Tế bào M** → mặt đáy bên → **hệ tiết type III** → thoát không bào, nhân lên trong bào tương → **actin** lan sang tế bào bên → **BC đa nhân** → loét, nhầy máu",
      "Độc tố Shiga: **28S rRNA / 60S** → ức chế tổng hợp protein → tổn thương nội mô"
    ]},
    { h: "Lâm sàng", d: [
      "Ủ bệnh **1–2 ngày** (GT 1–3)",
      "**Hội chứng lỵ**: đau quặn bụng dưới, **mót rặn**, đi nhiều lần, **phân ít nhầy máu**",
      "Phân có thể **nước lúc đầu** → nhầy máu sau; **không máu không loại trừ**",
      "Nhẹ tự khỏi **5–7 ngày**; **số lần đi ngoài ≠ lượng dịch mất**"
    ]},
    { h: "Biến chứng – nhớ HUS", d: [
      "Mất nước, **hạ K⁺**, AKI trước thận",
      "**Phình đại tràng nhiễm độc**, thủng → ngoại khoa khẩn",
      "**HUS = thiếu máu tán huyết vi mạch + giảm tiểu cầu + AKI**; xuất hiện khi tiêu hoá **đang đỡ**",
      "Viêm khớp phản ứng (Reiter), NKH ở người SGMD"
    ]},
    { h: "Xét nghiệm", d: [
      "**Cấy phân** (trước KS, phần nhầy máu, Cary-Blair) = **duy nhất cho kháng sinh đồ**",
      "PCR nhanh nhưng **Shigella/EIEC** lẫn nhau, **không có độ nhạy KS**",
      "Soi phân: HC, BC = viêm, **không ra căn nguyên**",
      "Độc tố Shiga: tiêu chảy máu + **đau nhiều, ít sốt**",
      "Nội soi, CT **không thường quy**"
    ]},
    { h: "Điều trị – 3 điều CẤM", d: [
      "**Không loperamide/diphenoxylate**",
      "**Không metronidazole** cho Shigella đơn thuần; **không phối hợp KS thường quy**",
      "**Không KS dự phòng đại trà** cho người tiếp xúc",
      "(+ nghi STEC: tránh KS; HUS: không truyền tiểu cầu thường quy, không truyền dịch ồ ạt)"
    ]},
    { h: "Kháng sinh – khi nào, thuốc gì", d: [
      "Chỉ định: **nặng**, lỵ điển hình **sốt + nhiễm độc/mót rặn**, **SGMD**, nguy cơ biến chứng, kiểm soát lây",
      "**Cipro 500 mg × 2 × 3 ngày** · **Azithro 500 mg/ngày × 3 ngày** · **Ceftriaxone 1–2 g TM/24 giờ × 3–5 ngày** (nặng/không uống)",
      "Không đáp ứng **48–72 giờ** → đánh giá lại, nghĩ **XDR**, không tự tăng liều"
    ]},
    { h: "Bù dịch – phòng bệnh", d: [
      "ORS **pha đúng**, không pha đặc; sốc: **bolus 250–500 mL** rồi đánh giá lại",
      "Paracetamol được; **tránh NSAID** khi mất nước",
      "Người bệnh **không chế biến thức ăn, không đi bơi**; chờ **2 tuần** sau hết tiêu chảy mới quan hệ tình dục; cụm ca → báo y tế"
    ]},
    { h: "Phân biệt với lỵ amip (GT)", d: [
      "LTK: sốt cao, **hố chậu trái**, **> 20 lần**, nhầy **đục như mủ lẫn máu**, BC **đa nhân**, loét **nông lan toả**",
      "Amip: ít sốt, **hố chậu phải**, 5–15 lần, nhầy **trong như nhựa chuối**, **amip ăn hồng cầu**, loét **sâu rải rác**"
    ]}
  ],

  the: [
    { q: "Shigella có đặc điểm vi sinh gì?", a: "Trực khuẩn Gram âm, không di động, không sinh nha bào, họ Enterobacteriaceae; xâm nhập biểu mô đại tràng." },
    { q: "4 nhóm Shigella?", a: "A: S. dysenteriae; B: S. flexneri; C: S. boydii; D: S. sonnei." },
    { q: "Loài Shigella sinh độc tố Shiga?", a: "S. dysenteriae type 1 (S. shiga) – liên quan bệnh nặng và HUS." },
    { q: "S. flexneri và S. sonnei phổ biến ở đâu?", a: "S. flexneri: khu vực vệ sinh hạn chế. S. sonnei: nhiều nước thu nhập cao (phân bố thay đổi)." },
    { q: "Liều nhiễm của Shigella?", a: "Thấp, khoảng 10–100 vi khuẩn; kháng acid giúp vượt qua dạ dày." },
    { q: "Vì sao Shigella dễ gây dịch?", a: "Liều nhiễm thấp và lây phân – miệng qua tiếp xúc gần." },
    { q: "Shigella có quan hệ gần với vi khuẩn nào? Hệ quả?", a: "E. coli xâm nhập (EIEC); một số xét nghiệm phân tử không phân biệt được hai nhóm." },
    { q: "Nguồn lây và đường lây lỵ trực khuẩn?", a: "Người bệnh, người thải VK qua phân; lây phân – miệng qua tiếp xúc trực tiếp, bàn tay, nước, thức ăn, tình dục có phơi nhiễm phân; ruồi vận chuyển cơ học." },
    { q: "Thời gian ủ bệnh lỵ trực khuẩn?", a: "Thường 1–2 ngày (GT: 1–3 ngày), có thể dài hơn." },
    { q: "Nhóm nguy cơ mắc lỵ trực khuẩn?", a: "Cơ sở tập trung, suy giảm miễn dịch, du lịch vùng vệ sinh kém, tiếp xúc gần ca bệnh; ký túc xá, khu công nghiệp dễ cụm ca; GT: trẻ dưới 3 tuổi." },
    { q: "Miễn dịch sau mắc lỵ trực khuẩn (GT)?", a: "Yếu, không bền (1–2 năm), chỉ đặc hiệu một chủng, không có miễn dịch chéo." },
    { q: "Shigella xâm nhập niêm mạc đại tràng qua đâu?", a: "Qua tế bào M, tiếp cận mặt đáy bên của tế bào biểu mô." },
    { q: "Vai trò hệ tiết type III?", a: "Đưa protein hiệu ứng vào tế bào chủ, hỗ trợ xâm nhập và điều biến đáp ứng miễn dịch." },
    { q: "Shigella lan sang tế bào lân cận bằng cách nào?", a: "Thoát khỏi không bào, nhân lên trong bào tương, dùng bộ xương actin để lan sang tế bào bên cạnh." },
    { q: "Vì sao phân có nhầy máu?", a: "Phản ứng viêm mạnh với bạch cầu đa nhân phá huỷ niêm mạc, gây loét, xuất tiết nhầy và máu." },
    { q: "Cơ chế của tiêu chảy nước, mót rặn, sốt trong lỵ?", a: "Tiêu chảy nước: độc tố ruột + rối loạn hấp thu. Đau quặn, mót rặn, phân ít: viêm đại – trực tràng. Sốt: cytokine viêm." },
    { q: "Cơ chế độc tố Shiga?", a: "Tác động RNA ribosome 28S của tiểu đơn vị 60S → ức chế tổng hợp protein → tổn thương nội mô vi mạch → tán huyết, giảm tiểu cầu, tổn thương thận cấp." },
    { q: "Hội chứng lỵ gồm những gì?", a: "Đau quặn bụng, mót rặn, đại tiện nhiều lần, phân ít có nhầy máu." },
    { q: "Mót rặn là gì?", a: "Cảm giác muốn đại tiện liên tục dù trực tràng ít phân." },
    { q: "Diễn biến phân trong lỵ trực khuẩn?", a: "Có thể nhiều nước lúc đầu, sau giảm lượng, xuất hiện nhầy máu và mót rặn; đi nhiều lần nhưng mỗi lần ít phân." },
    { q: "Không có máu trong phân có loại trừ lỵ trực khuẩn không?", a: "Không, nhất là giai đoạn đầu." },
    { q: "Diễn biến thể nhẹ?", a: "Nhiều ca cải thiện trong 5–7 ngày mà không cần kháng sinh." },
    { q: "Dấu hiệu cảnh báo bệnh nặng?", a: "Không uống được, nôn liên tục, mạch nhanh + tưới máu kém, HA giảm, bụng chướng/phản ứng phúc mạc, xuất huyết đáng kể, xanh xao, tiểu ít." },
    { q: "Số lần đại tiện có phản ánh lượng dịch mất không?", a: "Không chính xác; đi nhiều lần lượng ít có thể mất nước ít hơn tiêu chảy nước số lần thấp hơn." },
    { q: "Thể tối độc (GT)?", a: "Hay ở trẻ khoẻ mạnh; lỵ vừa phải nhưng nhiễm độc thần kinh rất nặng, sốt 40–41 °C, co giật, hôn mê, truỵ mạch, suy hô hấp; tử vong sau 24–48 giờ." },
    { q: "Biến chứng tại ruột cần ngoại khoa?", a: "Viêm đại tràng nặng, phình đại tràng nhiễm độc, xuất huyết, thủng ruột (GT: sa trực tràng, lồng ruột, viêm phúc mạc)." },
    { q: "Biến chứng ngoài ruột?", a: "Nhiễm khuẩn huyết (SGMD, SDD), viêm khớp phản ứng (kèm mắt, tiết niệu – hội chứng Reiter), HUS." },
    { q: "3 thành phần của HUS?", a: "Thiếu máu tán huyết vi mạch, giảm tiểu cầu, tổn thương thận cấp." },
    { q: "Nhận diện HUS trên lâm sàng?", a: "Sau tiêu chảy máu: xanh xao, mệt, tiểu ít, phù, tăng HA, chấm xuất huyết – có thể khi tiêu hoá đang cải thiện." },
    { q: "Xét nghiệm khi nghi HUS?", a: "CTM, tiểu cầu, phết máu tìm mảnh vỡ hồng cầu, LDH, bilirubin gián tiếp, haptoglobin, ure, creatinin, điện giải, nước tiểu; theo dõi xu hướng." },
    { q: "Xử trí HUS?", a: "Nhập viện, hội chẩn thận học/huyết học, dịch thận trọng, theo dõi K⁺ và HA, thay thế thận nếu cần; không truyền tiểu cầu thường quy; nghi STEC tránh KS và thuốc giảm nhu động." },
    { q: "Cách lấy và vận chuyển mẫu cấy phân?", a: "Trước kháng sinh, ưu tiên phần nhầy máu, môi trường vận chuyển Cary-Blair." },
    { q: "Xét nghiệm nào cho phép làm kháng sinh đồ?", a: "Cấy phân và phân lập vi khuẩn." },
    { q: "Hạn chế của PCR phân?", a: "Một số panel báo Shigella/EIEC chung; không cung cấp đủ độ nhạy kháng sinh → cần cấy bổ sung." },
    { q: "Ý nghĩa soi phân?", a: "HC, BC gợi ý viêm niêm mạc, không xác định căn nguyên; không dùng để quyết định chắc chắn kháng sinh." },
    { q: "Khi nào xét nghiệm độc tố Shiga?", a: "Tiêu chảy máu, nhất là khi đau bụng nhiều, ít sốt hoặc có yếu tố dịch tễ STEC." },
    { q: "Chỉ định cấy máu trong lỵ?", a: "Nghi nhiễm khuẩn huyết, toàn thân nặng, suy giảm miễn dịch; lấy trước KS nếu không chậm cấp cứu." },
    { q: "Chỉ định chẩn đoán hình ảnh?", a: "Không thường quy; X-quang/CT khi nghi phình đại tràng nhiễm độc, thủng, tắc ruột. Nội soi không đầu tay." },
    { q: "Khi nào tránh kháng sinh vì nghi STEC?", a: "Nghi STEC O157, chủng sinh Shiga toxin 2, hoặc chưa biết kiểu độc tố." },
    { q: "Bù dịch mất nước nhẹ – vừa?", a: "Oresol pha đúng thể tích nước trên gói, uống từng ngụm, bù thêm theo lượng mất; không pha đặc hơn." },
    { q: "Bù dịch sốc ở người lớn?", a: "Dịch tinh thể đẳng trương, bolus 250–500 mL rồi đánh giá lại, điều chỉnh theo tuổi, bệnh tim thận." },
    { q: "Thuốc giảm nhu động trong lỵ?", a: "Không dùng loperamide hoặc diphenoxylate – nguy cơ làm nặng viêm đại tràng và biến chứng." },
    { q: "Chỉ định kháng sinh trong lỵ trực khuẩn?", a: "Bệnh nặng, lỵ điển hình kèm sốt và nhiễm độc, suy giảm miễn dịch, nguy cơ biến chứng, cần kiểm soát lây theo y tế công cộng." },
    { q: "Liều ciprofloxacin và azithromycin (người lớn)?", a: "Ciprofloxacin 500 mg uống mỗi 12 giờ × 3 ngày; azithromycin 500 mg/ngày × 3 ngày (lưu ý QT)." },
    { q: "Khi nào dùng ceftriaxone?", a: "Bệnh nặng hoặc không uống được: 1–2 g TM mỗi 24 giờ, thường 3–5 ngày." },
    { q: "Shigella XDR là gì?", a: "Kháng cả azithromycin, ciprofloxacin, ceftriaxone, TMP-SMX và ampicillin (định nghĩa giám sát CDC)." },
    { q: "Không đáp ứng sau 48–72 giờ – làm gì?", a: "Đánh giá lại mất nước, biến chứng, tuân thủ, hấp thu, kết quả cấy, KSĐ; nghĩ căn nguyên khác/đồng nhiễm; nghi XDR → hội chẩn; không tự tăng liều hay phối hợp." },
    { q: "Kháng sinh không dùng cho Shigella đơn thuần?", a: "Metronidazole." },
    { q: "Lời dặn cộng đồng cho người đang tiêu chảy do Shigella?", a: "Không chế biến thức ăn cho người khác, không đi bơi, tránh tình dục có phơi nhiễm phân – chờ ít nhất 2 tuần sau hết tiêu chảy." },
    { q: "Có dùng kháng sinh dự phòng cho người tiếp xúc không?", a: "Không dùng đại trà cho người tiếp xúc không triệu chứng." },
    { q: "Phân biệt nhầy máu lỵ trực khuẩn và lỵ amip (GT)?", a: "LTK: nhầy đục như mủ trộn lẫn máu. Amip: nhầy trong như nhựa chuối, riêng rẽ với máu, ít, dính bô." }
  ],

  tn: [
    { c: "Nam 22 tuổi uống phải nước giếng nhiễm phân cùng 40 người khác ở ký túc xá; chỉ cần lượng rất nhỏ vi khuẩn, gần như cả phòng đều bị tiêu chảy máu sau 1–2 ngày.",
      q: "Đặc điểm nào của Shigella giải thích tốt nhất khả năng gây dịch nhanh như vậy?",
      o: [
        "Liều nhiễm thấp khoảng 10–100 vi khuẩn và kháng acid giúp vượt qua dạ dày dễ dàng",
        "Sinh nha bào chịu nhiệt tốt nên tồn tại rất lâu trong nước giếng và trong thức ăn",
        "Di động mạnh nhờ lông roi nên vi khuẩn tự bơi ngược dòng nước vào khắp ký túc xá",
        "Chỉ lây qua đường hô hấp nên mọi người ở chung phòng đều hít phải vi khuẩn cùng lúc"
      ], a: 0,
      g: "Shigella có liều nhiễm thấp (10–100 VK), kháng acid giúp vượt dạ dày, lây phân – miệng qua tiếp xúc gần, nước, thức ăn. Shigella không di động, không sinh nha bào." },

    { c: "Sinh viên giải thích vì sao bệnh nhân lỵ trực khuẩn có phân lượng ít, nhiều nhầy máu và soi phân thấy rất nhiều bạch cầu đa nhân.",
      q: "Chuỗi cơ chế nào đúng nhất?",
      o: [
        "Qua tế bào M → nhân lên trong bào tương, lan nhờ actin → viêm BC đa nhân, loét",
        "Bám bề mặt ruột non không xâm nhập → tiết độc tố tăng cAMP → tiết dịch đẳng trương ồ ạt",
        "Xâm nhập máu ngay từ đầu → nhiễm khuẩn huyết → tổn thương thứ phát niêm mạc đại tràng",
        "Ký sinh trong lòng đại tràng → ăn hồng cầu → loét sâu bờ nham nhở trên niêm mạc lành"
      ], a: 0,
      g: "Shigella đến đại tràng, xâm nhập qua tế bào M, tiếp cận mặt đáy bên, hệ tiết type III; thoát không bào, nhân lên trong bào tương, dùng actin lan sang tế bào lân cận; viêm mạnh với BC đa nhân → phá huỷ niêm mạc, loét, nhầy máu. Tiết dịch do cAMP là cơ chế tả; ăn hồng cầu là amip." },

    { c: "Bé 4 tuổi tiêu chảy máu do S. dysenteriae type 1. Ngày 7, tiêu chảy đã giảm, hết sốt, nhưng bé xanh xao, tiểu ít, phù mi. Hb 8 g/dL, tiểu cầu 60 G/L, creatinin tăng.",
      q: "Cơ chế bệnh sinh của biến chứng này là:",
      o: [
        "Độc tố Shiga ức chế tổng hợp protein (28S rRNA/60S), tổn thương nội mô vi mạch → HUS",
        "Mất nước kéo dài gây suy thận trước thận đơn thuần, thiếu máu do xuất huyết tiêu hoá",
        "Vi khuẩn xâm nhập tuỷ xương gây suy tuỷ toàn bộ, kèm viêm cầu thận cấp do miễn dịch",
        "Kháng sinh gây độc thận và ức chế tuỷ, nên phải ngưng ngay mọi thuốc đang điều trị"
      ], a: 0,
      g: "Độc tố Shiga tác động RNA ribosome 28S của tiểu đơn vị 60S → ức chế tổng hợp protein → tổn thương nội mô vi mạch → tán huyết, giảm tiểu cầu, tổn thương thận cấp = HUS. Triệu chứng tiêu hoá có thể đang cải thiện khi HUS xuất hiện." },

    { c: "Nam 26 tuổi, sốt 39 °C, đau quặn bụng, đi ngoài 12 lần/24 giờ, phân ít nhầy máu, mót rặn. Ba đồng nghiệp cùng tổ cũng tiêu chảy. HA 115/70 mmHg, tỉnh, uống được, không có phản ứng phúc mạc.",
      q: "Hướng xử trí ban đầu phù hợp nhất?",
      o: [
        "Lấy phân cấy và làm kháng sinh đồ, bù nước đường uống, cân nhắc kháng sinh kinh nghiệm sau lấy mẫu",
        "Cho ngay loperamide để giảm số lần đi ngoài, chưa cần lấy mẫu phân vì bệnh cảnh đã quá điển hình",
        "Nhập hồi sức, truyền ngay 3 lít dịch trong 1 giờ, phối hợp ba kháng sinh đường tĩnh mạch liều cao",
        "Chỉ soi phân thấy hồng cầu, bạch cầu là đủ chẩn đoán xác định và chọn được kháng sinh đặc hiệu"
      ], a: 0,
      g: "Tình huống trong bài giảng: tiêu chảy viêm cấp, nghi lỵ trực khuẩn; ưu tiên cấy phân + KSĐ (PCR, độc tố Shiga theo khả năng); bù nước uống; lỵ điển hình sốt cao → có thể cân nhắc KS kinh nghiệm sau lấy mẫu, dựa kháng thuốc địa phương và đánh giá STEC. Không loperamide; soi phân không xác định căn nguyên." },

    { c: "Ba đồng nghiệp của một bệnh nhân lỵ trực khuẩn ở khu công nghiệp hiện chưa có triệu chứng. Quản đốc đề nghị bác sĩ cho cả phân xưởng 200 người uống ciprofloxacin dự phòng.",
      q: "Nhận xét đúng?",
      o: [
        "Không dùng kháng sinh dự phòng đại trà; báo y tế, điều tra nguồn, vệ sinh tay, thực phẩm",
        "Nên dùng ngay ciprofloxacin 3 ngày cho toàn bộ 200 người để dập dịch triệt để và nhanh nhất",
        "Chỉ cần cho cả phân xưởng uống metronidazole vì thuốc này có tác dụng tốt với Shigella",
        "Không cần làm gì vì một cụm ca tiêu chảy không bao giờ liên quan đến lỵ trực khuẩn"
      ], a: 0,
      g: "Không dùng KS dự phòng đại trà cho người tiếp xúc không triệu chứng (làm tăng kháng thuốc). Cụm ca → thông báo cơ quan y tế, điều tra nguồn nước và thực phẩm, lấy mẫu; vệ sinh tay, an toàn thực phẩm. Không dùng metronidazole cho Shigella." },

    { c: "Nữ 30 tuổi, đi ngoài 25 lần/ngày, mỗi lần chỉ vài thìa nhầy máu; mạch 88, HA 120/80, niêm mạc ẩm, tiểu bình thường. Người nhà rất lo vì “đi quá nhiều lần, chắc mất nước nặng”.",
      q: "Đánh giá đúng về tình trạng mất nước?",
      o: [
        "Số lần đi ngoài không phản ánh đúng lượng dịch mất; hiện chưa có dấu mất nước đáng kể",
        "Đi trên 20 lần/ngày luôn tương đương mất nước nặng, phải truyền dịch tĩnh mạch nhanh ngay",
        "Đi nhiều lần chứng tỏ có sốc giảm thể tích tiềm ẩn, phải đặt catheter tĩnh mạch trung tâm",
        "Mỗi lần đi ngoài tương ứng 200 ml dịch mất, nên cần truyền 5 lít dịch trong 24 giờ đầu"
      ], a: 0,
      g: "Bài giảng: số lần đại tiện không phản ánh chính xác thể tích dịch mất; đi nhiều lần lượng ít có thể mất nước ít hơn người tiêu chảy nước số lần thấp hơn → đánh giá theo toàn bộ bệnh cảnh (mạch, HA, tưới máu, niêm mạc, khát, nước tiểu)." },

    { c: "Nam 35 tuổi, tiêu chảy nước 2 ngày, sốt 38,5 °C, đau quặn bụng dưới, mót rặn; phân chưa có máu. Người làm cùng bếp ăn tập thể vừa có xét nghiệm Shigella dương tính.",
      q: "Nhận định nào đúng?",
      o: [
        "Không có máu trong phân chưa loại trừ Shigella, nhất là giai đoạn đầu; vẫn xét nghiệm phân",
        "Loại trừ Shigella vì lỵ trực khuẩn bắt buộc phải có phân nhầy máu ngay từ ngày đầu tiên",
        "Chắc chắn là tả vì phân toàn nước, cần bù dịch theo phác đồ C và uống doxycyclin 300 mg",
        "Loại trừ Shigella vì có sốt; lỵ trực khuẩn thường không sốt nên nghĩ đến bệnh lỵ amip"
      ], a: 0,
      g: "Phân có thể nhiều nước lúc đầu, sau mới nhầy máu; không có máu không loại trừ, nhất là giai đoạn đầu. Sốt cao + mót rặn gợi ý Shigella nhưng không đặc hiệu → xét nghiệm vi sinh." },

    { c: "Nữ 45 tuổi, tiêu chảy máu 3 ngày, đau bụng rất nhiều nhưng gần như không sốt; vài ngày trước ăn bánh mì kẹp thịt bò xay tái. Thực tập sinh định cho ngay ciprofloxacin.",
      q: "Xử trí phù hợp nhất?",
      o: [
        "Xét nghiệm độc tố Shiga; tránh kháng sinh, thuốc giảm nhu động khi chưa loại trừ STEC",
        "Cho ngay ciprofloxacin kèm loperamide vì tiêu chảy máu luôn do Shigella cần diệt sớm",
        "Cho metronidazole uống 7 ngày vì đau bụng nhiều không sốt là đặc trưng của lỵ amip",
        "Truyền tiểu cầu dự phòng ngay vì tiêu chảy máu luôn dẫn tới HUS trong 48 giờ tới"
      ], a: 0,
      g: "Đau bụng nhiều, tiêu chảy máu, ít sốt, yếu tố dịch tễ (thịt bò xay) → nghĩ STEC, nguy cơ HUS. XN độc tố Shiga/gene; tránh KS khi nghi STEC O157, chủng Shiga toxin 2 hoặc chưa biết kiểu độc tố; tránh thuốc giảm nhu động." },

    { c: "Bệnh nhân tiêu chảy máu đã tự uống ciprofloxacin 2 ngày ở nhà rồi mới đến viện. Cấy phân lần này âm tính.",
      q: "Diễn giải đúng?",
      o: [
        "Cấy âm tính sau dùng kháng sinh chưa loại trừ Shigella, cần diễn giải theo bệnh cảnh",
        "Cấy âm tính chứng tỏ chắc chắn không phải lỵ trực khuẩn, cần tìm ngay một nguyên nhân khác",
        "Cấy âm tính chứng tỏ Shigella đã kháng ciprofloxacin, phải chuyển ngay sang ceftriaxone",
        "Cấy âm tính là do lấy mẫu sai môi trường; kết quả PCR âm tính mới loại trừ được Shigella"
      ], a: 0,
      g: "Lấy mẫu trước kháng sinh nếu có thể. Cấy âm tính sau dùng kháng sinh không loại trừ hoàn toàn Shigella; cần diễn giải theo thời điểm lấy mẫu và bệnh cảnh." },

    { c: "Bệnh viện có panel PCR phân trả kết quả trong 2 giờ: “Shigella/EIEC dương tính”. Bác sĩ trẻ muốn dựa vào đó chọn kháng sinh luôn và không gửi cấy.",
      q: "Nhận xét đúng?",
      o: [
        "PCR không phân biệt chắc Shigella với EIEC, không cho độ nhạy kháng sinh; vẫn nên cấy phân",
        "PCR đã đủ khẳng định Shigella và cho biết độ nhạy kháng sinh, nên không cần cấy phân nữa",
        "PCR dương tính chứng tỏ có STEC sinh độc tố Shiga nên tuyệt đối không được dùng kháng sinh",
        "PCR chỉ dùng cho điều tra dịch tễ, không có giá trị gì trong chẩn đoán từng bệnh nhân lỵ"
      ], a: 0,
      g: "PCR nhanh hơn cấy nhưng một số panel báo Shigella/EIEC do gene đích chung; PCR không cung cấp đầy đủ độ nhạy kháng sinh → cần cấy bổ sung. Chỉ cấy phân cho phép làm kháng sinh đồ." },

    { c: "Điều dưỡng chuẩn bị gửi mẫu phân của bệnh nhân nghi lỵ trực khuẩn lên khoa vi sinh, nhưng phòng xét nghiệm ở cách xa và bệnh nhân sắp được tiêm kháng sinh.",
      q: "Cách lấy và gửi mẫu đúng?",
      o: [
        "Lấy trước kháng sinh, chọn phần nhầy máu, gửi trong môi trường Cary-Blair",
        "Lấy sau mũi kháng sinh đầu, chọn phần phân đặc, để khô trong lọ rồi gửi hôm sau",
        "Lấy máu cấy thay cho phân vì Shigella luôn có trong máu ở mọi bệnh nhân lỵ",
        "Lấy phần phân lỏng không có máu để tránh nhiễm bẩn, gửi trong nước muối ấm"
      ], a: 0,
      g: "Cấy phân: lấy mẫu trước kháng sinh nếu có thể; ưu tiên phần phân có nhầy máu; vận chuyển theo quy trình, có thể dùng môi trường Cary-Blair. Cấy máu chỉ khi nghi nhiễm khuẩn huyết." },

    { c: "Nữ 25 tuổi, tiêu chảy 6 lần/ngày, đau bụng nhẹ, sốt 37,8 °C, uống tốt, huyết động ổn, miễn dịch bình thường; ngày thứ 2 của bệnh.",
      q: "Quyết định điều trị hợp lý nhất?",
      o: [
        "Bù nước uống, ăn bình thường, theo dõi; chưa cần kháng sinh vì nhiều ca nhẹ tự khỏi",
        "Phối hợp ngay ciprofloxacin, azithromycin và metronidazole để diệt mọi tác nhân có thể có",
        "Ceftriaxone tĩnh mạch 2 g/ngày trong 7 ngày vì mọi trường hợp Shigella đều phải điều trị",
        "Nhịn ăn hoàn toàn 48 giờ cho ruột nghỉ và uống loperamide để giảm số lần đi ngoài"
      ], a: 0,
      g: "Nhiều trường hợp Shigella nhẹ tự khỏi (5–7 ngày); KS không bắt buộc cho mọi BN. Không phối hợp nhiều KS thường quy; không metronidazole; tiếp tục ăn, không nhịn ăn kéo dài; không loperamide." },

    { c: "Bệnh nhân lỵ trực khuẩn đau quặn bụng nhiều, đi ngoài liên tục, sốt 39 °C. Người nhà mua loperamide để “cầm tiêu chảy” cho nhanh.",
      q: "Tư vấn đúng?",
      o: [
        "Không dùng loperamide vì có thể làm nặng viêm đại tràng, gây phình đại tràng nhiễm độc",
        "Dùng được loperamide vì giúp giảm số lần đi ngoài, từ đó giảm nhanh lượng nước mất",
        "Dùng được loperamide nếu kết hợp ciprofloxacin, vì kháng sinh sẽ trung hoà tác dụng phụ",
        "Chỉ cần tránh loperamide ở trẻ em; người lớn bị lỵ trực khuẩn dùng hoàn toàn an toàn"
      ], a: 0,
      g: "Không dùng loperamide hoặc diphenoxylate trong lỵ, sốt kèm tiêu chảy viêm hoặc nghi phình đại tràng nhiễm độc – nguy cơ làm nặng viêm đại tràng và biến chứng. Không dùng loperamide cho tiêu chảy máu chưa rõ căn nguyên." },

    { c: "Nam 70 tuổi bị lỵ trực khuẩn, đã hết nôn, mất nước vừa. Con trai pha 1 gói oresol vào nửa lượng nước ghi trên gói “cho đậm đặc, uống mau khoẻ”, ông cũng đang được cho uống ibuprofen hạ sốt.",
      q: "Điều chỉnh nào đúng?",
      o: [
        "Pha oresol đúng thể tích ghi trên gói, uống từng ngụm; đổi ibuprofen sang paracetamol",
        "Giữ nguyên cách pha đậm đặc vì nhiều muối hơn giúp bù điện giải nhanh và hiệu quả hơn",
        "Ngừng oresol, chuyển sang uống nước ngọt có ga để cung cấp năng lượng cho người già",
        "Tăng liều ibuprofen để hạ sốt nhanh, vì NSAID an toàn hơn paracetamol khi mất nước"
      ], a: 0,
      g: "Oresol pha đúng thể tích nước ghi trên gói, uống từng ngụm, không pha đặc hơn. Paracetamol khi sốt/đau; tránh NSAID nếu mất nước hoặc tổn thương thận." },

    { c: "Nam 50 tuổi, lỵ trực khuẩn ngày 3: lơ mơ, mạch 125 l/ph, HA 80/50 mmHg, chi lạnh, tiểu rất ít. Tiền sử khoẻ mạnh, không bệnh tim thận.",
      q: "Xử trí bù dịch ban đầu đúng theo bài giảng?",
      o: [
        "Lập đường truyền, dịch tinh thể đẳng trương bolus 250–500 mL rồi đánh giá lại",
        "Cho uống oresol pha đặc từng ngụm, chờ 6 giờ rồi mới quyết định truyền dịch tĩnh mạch",
        "Truyền glucose 5% nhược trương 3 lít liên tục, không cần đánh giá lại trong 24 giờ đầu",
        "Dùng ngay loperamide và noradrenalin để nâng huyết áp trước khi bắt đầu bù dịch tĩnh mạch"
      ], a: 0,
      g: "Mất nước nặng hoặc sốc: thiết lập đường truyền, dịch tinh thể đẳng trương; người lớn sốc truyền từng bolus 250–500 mL và đánh giá lại, điều chỉnh theo tuổi, bệnh tim thận; nghi sốc nhiễm khuẩn → phác đồ hồi sức tương ứng." },

    { c: "Nam 32 tuổi, lỵ điển hình: sốt 39,5 °C, mót rặn, phân nhầy máu, nhiễm độc rõ, uống được. Đã lấy phân cấy. Dữ liệu địa phương: Shigella còn nhạy ciprofloxacin; không nghi STEC.",
      q: "Lựa chọn kháng sinh phù hợp theo bài giảng?",
      o: [
        "Ciprofloxacin 500 mg uống mỗi 12 giờ × 3 ngày, chỉnh theo kháng sinh đồ",
        "Metronidazole 500 mg uống mỗi 8 giờ trong 7 ngày vì có phân nhầy máu và mót rặn",
        "Ampicillin uống theo thói quen, không cần quan tâm dữ liệu kháng thuốc tại địa phương",
        "Phối hợp ciprofloxacin, ceftriaxone và azithromycin thường quy để diệt khuẩn triệt để"
      ], a: 0,
      g: "Cân nhắc KS ở lỵ điển hình có sốt, nhiễm độc. Ciprofloxacin người lớn 500 mg uống mỗi 12 giờ × 3 ngày khi chủng nhạy (GT: 5 ngày). Ampicillin/TMP-SMX chỉ khi xác định chủng nhạy; không metronidazole; không phối hợp nhiều KS thường quy." },

    { c: "Nữ 40 tuổi bị lỵ trực khuẩn nặng, nôn liên tục không uống được, sốt 40 °C, mạch nhanh; cấy máu đã lấy.",
      q: "Kháng sinh ban đầu thích hợp nhất?",
      o: [
        "Ceftriaxone 1–2 g tĩnh mạch mỗi 24 giờ, điều chỉnh theo kháng sinh đồ khi có kết quả",
        "Azithromycin 500 mg uống mỗi ngày, vì đường uống luôn tốt hơn đường tiêm ở bệnh nặng",
        "Metronidazole truyền tĩnh mạch đơn độc vì thuốc này là lựa chọn số một cho Shigella",
        "Không dùng kháng sinh, vì lỵ trực khuẩn nặng là bệnh tự giới hạn trong 5–7 ngày"
      ], a: 0,
      g: "Ceftriaxone: người lớn bệnh nặng hoặc không uống được, 1–2 g TM mỗi 24 giờ, thường 3–5 ngày (NKH, biến chứng: cá thể hoá); điều chỉnh theo KSĐ." },

    { c: "Bệnh nhân lỵ trực khuẩn đang uống azithromycin. Sau 72 giờ vẫn sốt, vẫn phân nhầy máu; kháng sinh đồ báo chủng kháng cả azithromycin, ciprofloxacin, ceftriaxone, TMP-SMX và ampicillin.",
      q: "Xử trí đúng?",
      o: [
        "Nghĩ XDR: đánh giá lại toàn diện, hội chẩn truyền nhiễm – vi sinh, không tự tăng liều",
        "Tăng gấp đôi liều azithromycin và kéo dài thêm 7 ngày vì thuốc chưa đủ nồng độ trong ruột",
        "Phối hợp ngay cả 5 kháng sinh trên cùng lúc, vì phối hợp sẽ vượt qua được mọi cơ chế kháng",
        "Ngừng mọi điều trị và cho ra viện, vì chủng đa kháng không thể điều trị được bằng thuốc nào"
      ], a: 0,
      g: "XDR (CDC): kháng cả azithromycin, ciprofloxacin, ceftriaxone, TMP-SMX và ampicillin. Không đáp ứng sau 48–72 giờ: đánh giá lại mất nước, biến chứng, tuân thủ, hấp thu, kết quả cấy, KSĐ, căn nguyên khác/đồng nhiễm; hội chẩn nếu nghi XDR; không tự động tăng liều hoặc phối hợp thuốc." },

    { c: "Nam 28 tuổi, tiêu chảy máu 5 ngày, nay tiểu ít, xanh xao; Hb 8,5 g/dL, tiểu cầu 65 G/L, creatinin tăng so với ban đầu, đã hết sốt cao. Không chảy máu, không làm thủ thuật.",
      q: "Xử trí ưu tiên nào đúng?",
      o: [
        "Nhập viện, hội chẩn thận, dịch thận trọng, theo dõi kali; không truyền tiểu cầu thường quy",
        "Truyền tiểu cầu ngay để đưa tiểu cầu về bình thường, kèm truyền dịch ồ ạt để rửa thận nhanh",
        "Cho về nhà theo dõi vì đã hết sốt, nghĩa là bệnh đã khỏi và không còn nguy cơ biến chứng nào",
        "Dùng loperamide để cầm tiêu chảy máu, kèm kháng sinh phổ rộng ngay khi chưa có kết quả nào"
      ], a: 0,
      g: "Nghi HUS: nhập viện, hội chẩn thận học, đánh giá dịch và kali, quản lý dịch thận trọng (không truyền ồ ạt nếu thiểu niệu), theo dõi HA, thay thế thận nếu cần; không truyền tiểu cầu thường quy khi không xuất huyết đáng kể/thủ thuật; không loperamide; nghi STEC không dùng KS thường quy. Hết sốt không đồng nghĩa hết nguy cơ." },

    { c: "Nữ 60 tuổi bị lỵ trực khuẩn ngày 5, đột ngột đau bụng tăng, bụng chướng căng, phản ứng phúc mạc, mạch 120 l/ph, HA 90/60 mmHg.",
      q: "Hướng xử trí đúng nhất?",
      o: [
        "Nghĩ phình đại tràng nhiễm độc/thủng: hồi sức, X-quang hay CT bụng, hội chẩn ngoại khẩn",
        "Nghĩ diễn biến lỵ thông thường: cho loperamide giảm nhu động và tiếp tục theo dõi tại khoa",
        "Nội soi đại tràng ngay để đánh giá tổn thương niêm mạc, vì đây là xét nghiệm đầu tay",
        "Chỉ cần đổi sang kháng sinh khác vì đau bụng tăng là dấu hiệu chủng vi khuẩn đã kháng thuốc"
      ], a: 0,
      g: "Biến chứng tại ruột: viêm đại tràng nặng, phình đại tràng nhiễm độc, xuất huyết, thủng; đau tăng, chướng, phúc mạc, sốc → đánh giá ngoại khoa khẩn. X-quang/CT khi nghi phình đại tràng, thủng. Nội soi không đầu tay (đánh giá nguy cơ thủng trước). Không loperamide." },

    { c: "Nam 34 tuổi nhiễm HIV, CD4 thấp, bị lỵ trực khuẩn; sốt cao 40 °C, rét run, huyết áp có xu hướng giảm.",
      q: "Xét nghiệm cần bổ sung ngay và lý do?",
      o: [
        "Cấy máu trước kháng sinh vì người suy giảm miễn dịch có nguy cơ nhiễm khuẩn huyết do Shigella",
        "Nội soi đại tràng ngay để sinh thiết, vì đây là xét nghiệm đầu tay ở người suy giảm miễn dịch",
        "Chụp CT bụng thường quy cho mọi bệnh nhân lỵ trực khuẩn để phát hiện sớm biến chứng ở ruột",
        "Chỉ cần soi phân là đủ, vì ở người HIV soi phân xác định được chủng và kháng sinh đồ"
      ], a: 0,
      g: "Cấy máu khi nghi nhiễm khuẩn huyết, biểu hiện toàn thân nặng hoặc người suy giảm miễn dịch có nguy cơ nhiễm khuẩn xâm lấn; lấy trước KS nếu không làm chậm cấp cứu. Hình ảnh, nội soi không thường quy." },

    { c: "Nữ 28 tuổi đi ngoài 8 lần/ngày, đau âm ỉ hố chậu phải, gần như không sốt; phân có nhầy trong như nhựa chuối, máu riêng rẽ, dính bô; diễn biến từ từ 2 tuần.",
      q: "Chẩn đoán được nghĩ nhiều nhất và xét nghiệm quyết định?",
      o: [
        "Lỵ amip; soi phân tìm amip thể lớn ăn hồng cầu (xét nghiệm đặc hiệu E. histolytica)",
        "Lỵ trực khuẩn; soi phân thấy nhiều bạch cầu đa nhân là đủ để chẩn đoán xác định",
        "Tả; soi phân kính hiển vi nền đen thấy vi khuẩn di động kiểu ruồi bay trong phân",
        "Hội chứng tán huyết tăng ure máu; phết máu tìm mảnh vỡ hồng cầu là xét nghiệm đầu tay"
      ], a: 0,
      g: "Lỵ amip diễn biến từ từ hơn, sốt nhẹ, đau hố chậu phải, 5–15 lần/ngày, nhầy trong như nhựa chuối riêng rẽ với máu; soi phân thấy amip thể lớn ăn hồng cầu có giá trị quyết định (GT). Lỵ trực khuẩn: sốt cao, hố chậu trái, > 20 lần, nhầy đục như mủ lẫn máu." },

    { c: "Đầu bếp nhà hàng 36 tuổi vừa khỏi tiêu chảy do Shigella sonnei, hết triệu chứng 2 ngày, muốn đi làm lại ngay và tuần sau đi bơi.",
      q: "Tư vấn đúng?",
      o: [
        "Vi khuẩn vẫn có thể thải sau hết triệu chứng; đi làm lại theo quy định, có thể cần xét nghiệm",
        "Hết triệu chứng là hết thải vi khuẩn, nên có thể đi làm và đi bơi ngay mà không cần kiểm tra gì thêm",
        "Phải uống ciprofloxacin dự phòng thêm 1 tháng rồi mới được đi làm, không cần xét nghiệm kiểm tra",
        "Cấm làm nghề chế biến thực phẩm vĩnh viễn vì đã mang Shigella sẽ thành người lành mang trùng suốt đời"
      ], a: 0,
      g: "VK có thể tiếp tục thải qua phân sau khi hết triệu chứng. Người đang tiêu chảy không chế biến thức ăn, không đi bơi; trở lại công việc chế biến thực phẩm hoặc chăm sóc người bệnh theo quy định địa phương, có thể yêu cầu xét nghiệm kiểm tra." },

    { c: "Bệnh nhân nam vừa khỏi lỵ trực khuẩn hỏi về quan hệ tình dục với bạn tình. Bác sĩ giải thích Shigella cũng lây qua tiếp xúc tình dục có phơi nhiễm phân.",
      q: "Khuyến cáo phù hợp theo CDC trong bài giảng?",
      o: [
        "Chờ ít nhất 2 tuần sau khi hết tiêu chảy rồi mới quan hệ, kèm thực hành vệ sinh",
        "Có thể quan hệ ngay khi hết sốt vì Shigella không bao giờ lây qua đường tình dục",
        "Chờ ít nhất 6 tháng và phải có 3 lần cấy phân âm tính liên tiếp mới được quan hệ",
        "Chỉ cần uống một liều azithromycin dự phòng trước mỗi lần quan hệ là đủ an toàn"
      ], a: 0,
      g: "Người đang tiêu chảy tránh tiếp xúc tình dục có nguy cơ phơi nhiễm phân; CDC khuyến cáo chờ ít nhất hai tuần sau khi hết tiêu chảy trước khi quan hệ tình dục, thực hành vệ sinh để giảm nguy cơ lây tiếp." },

    { c: "Bệnh nhân lỵ trực khuẩn nằm khoa Truyền nhiễm, đại tiện không tự chủ, thường làm bẩn ga giường.",
      q: "Biện pháp kiểm soát nhiễm khuẩn phù hợp tại bệnh viện?",
      o: [
        "Phòng ngừa chuẩn kèm phòng ngừa tiếp xúc; xử lý đồ vải, chất thải, dụng cụ đúng quy trình",
        "Chỉ cần đeo khẩu trang N95 vì Shigella chủ yếu lây qua giọt bắn đường hô hấp trong phòng",
        "Cho toàn bộ nhân viên khoa uống kháng sinh dự phòng hằng ngày cho đến khi bệnh nhân ra viện",
        "Không cần biện pháp gì đặc biệt vì Shigella không lây trong môi trường bệnh viện có điều hoà"
      ], a: 0,
      g: "Tại cơ sở y tế: phòng ngừa chuẩn, bổ sung phòng ngừa tiếp xúc theo quy định KSNK, nhất là BN không kiểm soát được đại tiện; xử lý đồ vải, chất thải, dụng cụ đúng quy trình. Shigella lây phân – miệng; không KS dự phòng đại trà." },

    { c: "Bé 3 tuổi khoẻ mạnh, đột ngột sốt 40,5 °C, co giật, vật vã rồi hôn mê trong vài giờ; hội chứng lỵ chỉ ở mức vừa phải, có tụt huyết áp.",
      q: "Theo giáo trình, đây là thể lâm sàng nào và tiên lượng?",
      o: [
        "Thể tối độc (thường do Sh. shiga): nhiễm độc thần kinh nặng, tử vong nhanh sau 24–48 giờ",
        "Thể nhẹ: chỉ cần bù nước uống tại nhà, triệu chứng thần kinh sẽ tự hết trong vòng 5–7 ngày",
        "Thể mạn tính mang khuẩn: không triệu chứng, chỉ cần theo dõi và xét nghiệm phân định kỳ",
        "Thể dạ dày – tiểu tràng: nôn nhiều, tiêu chảy nước, không bao giờ gây rối loạn ý thức"
      ], a: 0,
      g: "GT: thể tối độc hay xảy ra ở trẻ khoẻ mạnh, nặng ngay từ đầu với hội chứng lỵ vừa phải nhưng nhiễm độc thần kinh rất nặng (sốt 40–41 °C, vật vã, co giật, hôn mê), truỵ tim mạch, suy hô hấp → tử vong nhanh sau 24–48 giờ; thể nặng thường do Sh. shiga." }
  ]
});
