// ============================================================================
// 1. NGUYÊN VĂN PHỤ LỤC QCVN 41:2024/BGTVT (Đã hoàn thành: B.1 – B.6)
// ============================================================================
const SIGN_SECTIONS = {
  "B.1": {
    appendix: "B",
    pages: "80",
    title: 'Biển số P.101 "Đường cấm"',
    blocks: [
      {
        signs: [],
        text: 'a) Để báo đường cấm các loại phương tiện đi lại cả hai hướng, trừ các xe được ưu tiên theo quy định, đặt biển số P.101 "Đường cấm".'
      },
      {
        signs: [],
        text: 'b) Nếu đường cấm vì lý do đường, cầu bị tắc thì biển cấm đặt ở giữa phần xe chạy kèm theo có hàng rào chắn ngang trước phần xe chạy như quy định ở Điều 77, các xe được ưu tiên cũng không được phép đi vào.'
      },
      {
        signs: [],
        text: 'c) Nếu đường cấm cả người đi bộ, đặt thêm biển số P.112 "Cấm người đi bộ" (ở trong khu đông dân cư) hoặc kéo dài hàng rào chắn ngang suốt cả nền đường (ở ngoài khu đông dân cư).'
      },
      {
        signs: [],
        text: 'd) Nếu đường cấm vì những lý do khác nhưng cầu, đường vẫn sử dụng được thì biển đặt ở giữa đường nhưng không đặt hàng rào chắn.'
      },
      {
        signs: [],
        text: 'e) Nếu phần xe chạy quá hẹp, biển đặt ở giữa phần xe chạy sẽ làm cản trở những xe được phép ra vào đường cấm thì đặt biển ở mép phần xe chạy.'
      }
    ]
  },
  "B.2": {
    appendix: "B",
    pages: "80",
    title: 'Biển số P.102 "Cấm đi ngược chiều"',
    blocks: [
      {
        signs: [],
        text: 'a) Để báo đường cấm các loại xe (cơ giới và thô sơ) đi vào theo chiều đặt biển, trừ các xe được ưu tiên theo quy định, đặt biển số P.102 "Cấm đi ngược chiều".\nNgười đi bộ được phép đi trên vỉa hè hoặc lề đường.'
      },
      {
        signs: [],
        text: 'b) Chiều đi ngược lại với chiều đặt biển P.102 là lối đi thuận chiều, các loại xe được phép đi do đó phải đặt biển chỉ dẫn số I.407a hoặc đặt biển số R.302a, hoặc R.302b ở đầu dải phân cách.'
      }
    ]
  },
  "B.3": {
    appendix: "B",
    pages: "80–81",
    title: 'Biển số P.103a "Cấm xe ô tô", Biển số P.103b và P.103c "Cấm xe ô tô rẽ phải" và "Cấm xe ô tô rẽ trái"',
    blocks: [
      {
        signs: ["P.103a"],
        text: 'a) Để báo đường cấm các loại xe cơ giới kể cả xe máy 3 bánh có thùng đi qua, trừ xe máy 2 bánh, xe gắn máy và các xe được ưu tiên theo quy định, đặt biển số P.103a "Cấm xe ô tô".\n\nNếu đường cấm vì lý do đường, cầu bị yếu, có thể đặt hàng rào chắn hay chướng ngại vật trong phần đường xe chạy.'
      },
      {
        signs: ["P.103b", "P.103c"],
        text: 'b) Để báo đường cấm các loại xe cơ giới kể cả xe máy 3 bánh có thùng rẽ phải hay rẽ trái, trừ xe máy 2 bánh, xe gắn máy và các xe được ưu tiên theo quy định, đặt biển số P.103b "Cấm xe ô tô rẽ phải" hay biển số P.103c "Cấm xe ô tô rẽ trái".'
      }
    ]
  },
  "B.4": {
    appendix: "B",
    pages: "81",
    title: 'Biển số P.104 "Cấm xe máy"',
    blocks: [
      {
        signs: [],
        text: 'Để báo đường cấm các loại xe máy, trừ các xe được ưu tiên theo quy định, đặt biển số P.104 "Cấm xe máy".\nBiển không có giá trị cấm những người dắt xe máy.'
      }
    ]
  },
  "B.5": {
    appendix: "B",
    pages: "81",
    title: 'Biển số P.105 "Cấm xe ô tô và xe máy"',
    blocks: [
      {
        signs: [],
        text: 'Để báo đường cấm các loại xe cơ giới và xe máy đi qua trừ các xe được ưu tiên theo quy định, đặt biển số P.105 "Cấm xe ô tô và xe máy".'
      }
    ]
  },
  "B.6": {
    appendix: "B",
    pages: "81–82",
    title: 'Biển số P.106 (a,b) "Cấm xe ô tô tải" và Biển số P.106c "Cấm các xe chở hàng nguy hiểm"',
    blocks: [
      {
        signs: ["P.106a"],
        text: 'a) Để báo đường cấm các loại xe ô tô tải trừ các xe được ưu tiên theo quy định, đặt biển số P.106a "Cấm xe ô tô tải".\nBiển có hiệu lực cấm đối với cả máy kéo và các xe máy chuyên dùng đi vào đoạn đường đặt biển số P.106a.'
      },
      {
        signs: ["P.106b"],
        text: 'b) Để báo đường cấm các loại xe ô tô tải có khối lượng chuyên chở (theo Giấy chứng nhận kiểm định an toàn kỹ thuật và bảo vệ môi trường phương tiện giao thông cơ giới đường bộ) lớn hơn một giá trị nhất định, đặt biển số P.106b.\nBiển có hiệu lực cấm các xe ô tô tải có khối lượng chuyên chở (xác định theo Giấy chứng nhận kiểm định an toàn kỹ thuật và bảo vệ môi trường phương tiện giao thông cơ giới đường bộ) lớn hơn giá trị chữ số ghi trong biển (chữ số tấn ghi bằng màu trắng trên hình vẽ xe).\nBiển có hiệu lực cấm đối với cả máy kéo và các xe máy chuyên dùng đi vào đoạn đường đặt biển.'
      },
      {
        signs: ["P.106c"],
        text: 'c) Để báo đường cấm các xe chở hàng nguy hiểm, đặt biển số P.106c.'
      }
    ]
  },
  "B.7": {
    appendix: "B",
    pages: "82",
    title: 'Biển số P.107 "Cấm xe ô tô khách và xe ô tô tải"',
    blocks: [
      {
        signs: [],
        text: 'Để báo đường cấm xe ô tô chở khách và các loại xe ô tô tải kể cả các loại máy kéo và xe máy chuyên dùng đi qua trừ các xe được ưu tiên theo quy định, đặt biển số P.107 "Cấm xe ô tô khách và xe ô tô tải".'
      }
    ]
  },
  "B.7a": {
    appendix: "B",
    pages: "82",
    title: 'Biển số P.107a "Cấm xe ô tô khách"',
    blocks: [
      {
        signs: [],
        text: 'a) Để báo đường cấm ô tô chở khách đi qua trừ các xe ưu tiên theo quy định, đặt biển số P.107a "Cấm xe ô tô khách".\nBiển này không cấm xe buýt.'
      },
      {
        signs: [],
        text: 'b) Trường hợp cấm xe khách theo số chỗ ngồi thì sử dụng biển phụ ghi số chỗ ngồi đối với các xe cần cấm hoặc ghi số chỗ ngồi vào biểu tượng xe bằng chữ trắng.'
      }
    ]
  },
  "B.7b": {
    appendix: "B",
    pages: "82",
    title: 'Biển số P.107b "Cấm xe ô tô taxi"',
    blocks: [
      {
        signs: [],
        text: 'Để báo đường cấm xe ô tô taxi đi lại, đặt biển số P.107b "Cấm xe ô tô taxi".\nTrường hợp cấm xe ô tô taxi theo giờ thì đặt biển phụ ghi giờ cấm.'
      }
    ]
  },
  "B.8": {
    appendix: "B",
    pages: "83",
    title: 'Biển số P.108 "Cấm xe kéo rơ-moóc"',
    blocks: [
      {
        signs: [],
        text: 'Để báo đường cấm các loại xe cơ giới kéo theo rơ-moóc kể cả xe máy, máy kéo, ô tô khách kéo theo rơ-moóc đi lại, trừ loại ô tô sơ-mi rơ-moóc và các xe được ưu tiên (có kéo theo rơ-moóc) theo quy định, đặt biển số P.108 "Cấm xe ô tô, máy kéo kéo rơ-moóc".'
      }
    ]
  },
  "B.8a": {
    appendix: "B",
    pages: "83",
    title: 'Biển số P.108a "Cấm xe sơ-mi rơ-moóc"',
    blocks: [
      {
        signs: [],
        text: 'Để báo đường cấm các loại xe sơ-mi rơ-moóc và các xe kéo rơ moóc trừ các xe được ưu tiên (có dạng xe sơ-mi rơ-moóc hoặc có kéo theo rơ-moóc) theo quy định, đặt biển số P.108a "Cấm xe sơ-mi rơ-moóc".'
      }
    ]
  },
  "B.9": {
    appendix: "B",
    pages: "83",
    title: 'Biển số P.109 "Cấm máy kéo"',
    blocks: [
      {
        signs: [],
        text: 'Để báo đường cấm các loại máy kéo, kể cả máy kéo bánh hơi và bánh xích đi qua, đặt biển số P.109 "Cấm máy kéo".'
      }
    ]
  },
  "B.10": {
    appendix: "B",
    pages: "83",
    title: 'Biển số P.110a "Cấm xe đạp" và Biển số P.110b "Cấm xe đạp thồ"',
    blocks: [
      {
        signs: ["P.110a"],
        text: 'a) Để báo đường cấm xe đạp đi qua, đặt biển số P.110a "Cấm xe đạp".\nBiển không có giá trị cấm những người dắt xe đạp.'
      },
      {
        signs: ["P.110b"],
        text: 'b) Để báo đường cấm xe đạp thồ đi qua, đặt biển số P.110b "Cấm xe đạp thồ".\nBiển này không cấm người dắt loại xe này.'
      }
    ]
  },
  "B.11": {
    appendix: "B",
    pages: "84",
    title: 'Biển số P.111a "Cấm xe gắn máy", biển số P.111 (b,c) "Cấm xe ba bánh loại có động cơ" và biển số P.111d "Cấm xe ba bánh loại không có động cơ"',
    blocks: [
      {
        signs: ["P.111a"],
        text: 'a) Để báo đường cấm xe gắn máy đi qua, đặt biển số P.111a "Cấm xe gắn máy".\nBiển không có giá trị đối với xe đạp.'
      },
      {
        signs: ["P.111b", "P.111c"],
        text: 'b) Để báo đường cấm xe ba bánh loại có động cơ như xe lam, xe xích lô máy, xe lôi máy, v.v... đặt biển số P.111b hoặc P.111c "Cấm xe ba bánh loại có động cơ".'
      },
      {
        signs: ["P.111d"],
        text: 'c) Để báo đường cấm xe ba bánh loại không có động cơ như xe xích lô, xe lôi đạp, v.v... đặt biển số P.111d "Cấm xe ba bánh loại không có động cơ".'
      }
    ]
  },
  "B.12": {
    appendix: "B",
    pages: "84",
    title: 'Biển số P.112 "Cấm người đi bộ"',
    blocks: [
      {
        signs: [],
        text: 'Để báo đường cấm người đi bộ qua lại, đặt biển số P.112 "Cấm người đi bộ".'
      }
    ]
  },
  "B.13": {
    appendix: "B",
    pages: "84",
    title: 'Biển số P.113 "Cấm xe người kéo, đẩy"',
    blocks: [
      {
        signs: [],
        text: 'Để báo đường cấm xe thô sơ, chuyển động do người kéo, đẩy đi qua, đặt biển số P.113 "Cấm xe người kéo, đẩy".\nBiển không có giá trị cấm những xe nôi của trẻ em và phương tiện chuyên dùng để đi lại của những người khuyết tật.'
      }
    ]
  },
  "B.14": {
    appendix: "B",
    pages: "84",
    title: 'Biển số P.114 "Cấm xe vật nuôi kéo"',
    blocks: [
      {
        signs: [],
        text: 'Để báo đường cấm súc vật vận tải hàng hóa hoặc hành khách dù kéo xe hay chở trên lưng đi qua, đặt biển số P.114 "Cấm xe vật nuôi kéo".'
      }
    ]
  },
  "B.15": {
    appendix: "B",
    pages: "85",
    title: 'Biển số P.115 "Hạn chế trọng tải toàn bộ xe"',
    blocks: [
      {
        signs: [],
        text: 'Để báo đường cấm các xe (cơ giới và thô sơ) kể cả các xe được ưu tiên theo quy định, có trọng tải toàn bộ xe (trọng tải bản thân xe cộng với khối lượng người, hành lý và hàng hóa xếp trên xe) vượt quá trị số ghi trên biển đi qua, đặt biển số P.115 "Hạn chế trọng tải toàn bộ xe".'
      }
    ]
  },
  "B.16": {
    appendix: "B",
    pages: "85",
    title: 'Biển số P.116 "Hạn chế tải trọng trên trục xe"',
    blocks: [
      {
        signs: [],
        text: 'Để báo đường cấm các xe (cơ giới và thô sơ) kể cả các xe được ưu tiên theo quy định, có trọng tải toàn bộ xe (cả xe và hàng) phân bổ trên một trục bất kỳ của xe (tải trọng trục xe) vượt quá trị số ghi trên biển đi qua, đặt biển số P.116 "Hạn chế tải trọng trên trục xe".'
      }
    ]
  },
  "B.17": {
    appendix: "B",
    pages: "85",
    title: 'Biển số P.117 "Hạn chế chiều cao"',
    blocks: [
      {
        signs: [],
        text: 'a) Để báo hạn chế chiều cao của xe, đặt biển số P.117 "Hạn chế chiều cao".'
      },
      {
        signs: [],
        text: 'b) Biển số P.117 có hiệu lực cấm các xe (cơ giới và thô sơ) có chiều cao vượt quá trị số ghi trên biển đi qua, kể cả các xe được ưu tiên theo quy định (chiều cao tính từ mặt đường, mặt cầu đến điểm cao nhất của xe hoặc hàng).'
      },
      {
        signs: [],
        text: 'c) Trị số ghi trên biển là khoảng cách từ điểm cao nhất của mặt đường đến điểm thấp nhất của chướng ngại vật vượt trên đường (chiều cao tĩnh không) trừ đi 0,5 m.\nCho phép làm tròn số đến 0,1 m theo hướng điều chỉnh tăng (ví dụ: chiều cao thực là 4,65 m; trị số ghi trên biển là: 4,65 - 0,5 = 4,15 làm tròn = 4,2 m).'
      },
      {
        signs: [],
        text: 'd) Tất cả những vị trí trên đường có chiều cao tĩnh không dưới 4,75 m, đặt biển số P.117 và biển số W.239b.\nTrường hợp các vị trí có chiều cao tĩnh không từ 4,75 m đến 5,5 m và các vị trí tĩnh không giới hạn trên đường dân sinh (cống, hầm chui dân sinh, ...), chỉ cần đặt biển số W.239b để cảnh báo chiều cao tĩnh không thực tế của các điểm bị hạn chế.\nĐối với các vị trí có chiều cao tĩnh không trên 5,5 m, không cần đặt biển báo.'
      }
    ]
  },
  "B.18": {
    appendix: "B",
    pages: "86",
    title: 'Biển số P.118 "Hạn chế chiều ngang xe"',
    blocks: [
      {
        signs: [],
        text: 'a) Để báo hạn chế chiều ngang của xe, đặt biển số P.118 "Hạn chế chiều ngang xe".'
      },
      {
        signs: [],
        text: 'b) Biển số P.118 có hiệu lực cấm các xe (cơ giới và thô sơ) kể cả các xe được ưu tiên theo quy định có chiều ngang (kể cả xe và hàng hóa) vượt quá trị số ghi trên biển đi qua.'
      },
      {
        signs: [],
        text: 'c) Số ghi trên biển là khoảng cách theo chiều ngang ở trạng thái tĩnh nhỏ nhất của vật chướng ngại trên đường trừ đi 0,4 m.'
      },
      {
        signs: [],
        text: 'd) Những vị trí trên đường có chướng ngại vật mà khoảng cách theo chiều ngang ở trạng thái tĩnh nhỏ hơn 3,2 m, đặt biển số P.118.'
      }
    ]
  },
  "B.19": {
    appendix: "B",
    pages: "86",
    title: 'Biển số P.119 "Hạn chế chiều dài xe"',
    blocks: [
      {
        signs: [],
        text: 'a) Để báo đường cấm các loại xe (cơ giới và thô sơ) kể cả các xe được ưu tiên theo quy định, có độ dài toàn bộ kể cả xe và hàng lớn hơn trị số ghi trên biển đi qua, đặt biển số P.119 "Hạn chế chiều dài xe".'
      },
      {
        signs: [],
        text: 'b) Trị số ghi trên biển là chỉ độ dài cho phép lớn nhất tính bằng mét đối với xe đơn chiếc nhằm ngăn ngừa khả năng gây ách tắc giao thông.'
      },
      {
        signs: [],
        text: 'c) Biển được đặt ở những đoạn đường có bán kính đường cong nằm nhỏ, đèo dốc quanh co hoặc ở những đoạn đường mà xe có chiều dài lớn, gây nguy hiểm.'
      }
    ]
  },
  "B.20": {
    appendix: "B",
    pages: "86",
    title: 'Biển số P.120 "Hạn chế chiều dài xe cơ giới kéo theo rơ-moóc hoặc sơ-mi rơ-moóc"',
    blocks: [
      {
        signs: [],
        text: 'a) Để báo đường cấm các loại xe cơ giới kéo theo moóc kể cả ô tô sơ-mi-rơ-moóc và các loại xe được ưu tiên kéo moóc theo quy định, có độ dài toàn bộ kể cả xe, moóc và hàng lớn hơn trị số ghi trên biển đi qua, đặt biển số P.120 "Hạn chế chiều dài xe cơ giới kéo theo rơ-moóc hoặc sơ-mi rơ moóc".'
      },
      {
        signs: [],
        text: 'b) Trị số ghi trên biển là chỉ độ dài cho phép lớn nhất tính bằng mét đối với toàn bộ chiều dài đoàn xe kể cả hàng.'
      }
    ]
  },
  "B.21": {
    appendix: "B",
    pages: "87",
    title: 'Biển số P.121 "Cự ly tối thiểu giữa hai xe"',
    editorNote: 'Ghi chú đối chiếu: Nguyên văn QCVN 41:2024 tại điểm c) ghi biển số P.135 (mã cũ), trong khi tại mục B.35 biển này mang mã DP.135.',
    blocks: [
      {
        signs: [],
        text: 'a) Để báo xe ô tô phải đi cách nhau một khoảng tối thiểu, đặt biển số P.121 "Cự ly tối thiểu giữa hai xe".'
      },
      {
        signs: [],
        text: 'b) Số ghi trên biển cho biết khoảng cách tối thiểu tính bằng mét.\nBiển có hiệu lực cấm các xe ô tô kể cả xe được ưu tiên theo quy định đi cách nhau một cự ly nhỏ hơn trị số ghi trên biển báo.'
      },
      {
        signs: [],
        text: 'c) Chiều dài có hiệu lực của biển số P.121 được báo bằng biển số S.501 "Phạm vi tác dụng của biển" đặt dưới biển chính (hoặc từ vị trí đặt biển đến vị trí đặt biển số P.135 "Hết tất cả các lệnh cấm" nếu đồng thời có nhiều biển cấm khác hết tác dụng).'
      }
    ]
  },
  "B.23": {
    appendix: "B",
    pages: "87",
    title: 'Biển số P.123a "Cấm rẽ trái" và Biển số P.123b "Cấm rẽ phải"',
    blocks: [
      {
        signs: [],
        text: 'a) Để báo cấm rẽ trái hoặc rẽ phải (theo hướng mũi tên chỉ) ở những vị trí đường giao nhau, đặt biển số P.123a "Cấm rẽ trái" hoặc biển số P.123b "Cấm rẽ phải".\nBiển không có giá trị cấm quay đầu xe.'
      },
      {
        signs: [],
        text: 'b) Biển có hiệu lực cấm các loại xe (cơ giới và thô sơ) rẽ sang phía trái hoặc phía phải trừ các xe được ưu tiên theo quy định.'
      },
      {
        signs: [],
        text: 'c) Trước khi đặt biển cấm rẽ, có thể đặt biển chỉ dẫn hướng đi thích hợp.'
      }
    ]
  },
  "B.24": {
    appendix: "B",
    pages: "87–88",
    title: 'Biển số P.124 (a,b) "Cấm quay đầu xe", biển số P.124c "Cấm rẽ trái và quay đầu xe", biển số P.124d "Cấm rẽ phải và quay đầu xe", biển số P.124e "Cấm ô tô rẽ trái và quay đầu xe" và biển số P.124f "Cấm ô tô rẽ phải và quay đầu xe"',
    blocks: [
      {
        signs: ["P.124a_1", "P.124a_2"],
        text: 'a) Để báo cấm các loại xe quay đầu (theo kiểu chữ U), đặt biển số P.124a "Cấm quay đầu xe".\nChiều mũi tên phù hợp với chiều cấm quay đầu xe.'
      },
      {
        signs: ["P.124b_1", "P.124b_2"],
        text: 'b) Để báo cấm xe ô tô quay đầu (theo kiểu chữ U), đặt biển số P.124b "Cấm ô tô quay đầu xe".\nChiều mũi tên phù hợp với chiều cấm xe ô tô quay đầu.'
      },
      {
        signs: ["P.124c"],
        text: 'c) Để báo cấm các loại xe rẽ trái đồng thời cấm quay đầu, đặt biển số P.124c "Cấm rẽ trái và quay đầu xe".'
      },
      {
        signs: ["P.124d"],
        text: 'd) Để báo cấm các loại xe rẽ phải đồng thời cấm quay đầu, đặt biển số P.124d "Cấm rẽ phải và quay đầu xe".'
      },
      {
        signs: ["P.124e"],
        text: 'e) Để báo cấm xe ô tô rẽ trái và đồng thời cấm quay đầu, đặt biển số P.124e "Cấm ô tô rẽ trái và quay đầu xe".'
      },
      {
        signs: ["P.124f"],
        text: 'f) Để báo cấm xe ô tô rẽ phải và đồng thời cấm quay đầu, đặt biển số P.124f "Cấm ô tô rẽ phải và quay đầu xe".'
      },
      {
        signs: ["P.124a_1", "P.124a_2", "P.124b_1", "P.124b_2"],
        text: 'g) Biển số P.124a có hiệu lực cấm các loại xe (cơ giới và thô sơ) và biển số P.124b có hiệu lực cấm xe ô tô và xe máy 3 bánh (side car) quay đầu (theo kiểu chữ U) trừ các xe được ưu tiên theo quy định.\n\nBiển không có giá trị cấm rẽ trái để đi sang hướng đường khác.'
      },
      {
        signs: ["P.124a_1", "P.124a_2", "P.124b_1", "P.124b_2"],
        text: 'h) Nếu đặt biển "Cấm quay đầu xe" hay biển "Cấm ô tô quay đầu xe" ở một đoạn đường không phải là nơi đường giao nhau thì vị trí bắt đầu cấm, dùng biển số S.503d "Hướng tác dụng của biển" đặt bên dưới biển chính.'
      }
    ]
  },
  "B.25": {
    appendix: "B",
    pages: "88",
    title: 'Biển số P.125 "Cấm vượt"',
    editorNote: 'Ghi chú đối chiếu: Nguyên văn QCVN 41:2024 tại điểm c) ghi biển số P.133 và P.135 (mã cũ), trong khi tại mục B.33 và B.35 hai biển này mang mã DP.133 và DP.135.',
    blocks: [
      {
        signs: [],
        text: 'a) Để báo cấm các loại xe cơ giới vượt nhau, đặt biển số P.125 "Cấm vượt".'
      },
      {
        signs: [],
        text: 'b) Biển có hiệu lực cấm tất cả các loại xe cơ giới vượt nhau (kể cả xe được ưu tiên theo quy định) nhưng được phép vượt xe máy 2 bánh, xe gắn máy.'
      },
      {
        signs: [],
        text: 'c) Biển hết hiệu lực cấm khi có biển số P.133 "Hết cấm vượt" hoặc đến vị trí đặt biển số P.135 "Hết tất cả các lệnh cấm" nếu đồng thời có nhiều biển cấm khác hết tác dụng.'
      }
    ]
  },
  "B.26": {
    appendix: "B",
    pages: "88–89",
    title: 'Biển số P.126 "Cấm xe ô tô tải vượt"',
    blocks: [
      {
        signs: [],
        text: 'a) Để báo cấm các loại ô tô tải vượt xe cơ giới khác, đặt biển số P.126 "Cấm xe ô tô tải vượt".'
      },
      {
        signs: [],
        text: 'b) Biển có hiệu lực cấm các loại ô tô tải có khối lượng chuyên chở (theo Giấy chứng nhận kiểm định an toàn kỹ thuật và bảo vệ môi trường phương tiện giao thông cơ giới đường bộ) lớn hơn 3.500 kg kể cả các xe được ưu tiên theo quy định vượt xe cơ giới khác.\nĐược phép vượt xe máy 2 bánh, xe gắn máy.'
      },
      {
        signs: [],
        text: 'c) Biển không có giá trị cấm các loại xe cơ giới khác vượt nhau và vượt ô tô tải.'
      },
      {
        signs: [],
        text: 'd) Biển hết hiệu lực cấm khi có biển số DP.133 "Hết cấm vượt" hoặc đến vị trí đặt biển số DP.135 "Hết tất cả các lệnh cấm" nếu đồng thời có nhiều biển cấm khác hết tác dụng.'
      }
    ]
  },
  "B.27": {
    appendix: "B",
    pages: "89–90",
    title: 'Biển số P.127 "Tốc độ tối đa cho phép"',
    blocks: [
      {
        signs: [],
        text: 'a) Để báo tốc độ tối đa cho phép các xe cơ giới chạy, đặt biển số P.127 "Tốc độ tối đa cho phép";'
      },
      {
        signs: [],
        text: 'b) Biển có hiệu lực cấm các loại xe cơ giới chạy với tốc độ tối đa vượt quá trị số ghi trên biển trừ các xe được ưu tiên theo quy định.\nNgười điều khiển phương tiện căn cứ vào điều kiện cụ thể khác như khí hậu thời tiết tình trạng mặt đường, tình hình giao thông, phương tiện, điều kiện sức khỏe để điều khiển phương tiện với tốc độ phù hợp, an toàn và không quá giá trị ghi trên biển;'
      },
      {
        signs: [],
        text: 'c) Số ghi trên biển tốc độ tối đa cho phép tính bằng km/h và tùy theo tiêu chuẩn kỹ thuật hoặc điều kiện khai thác thực tế của đường mà quy định cho phù hợp.\nKhi không có các nghiên cứu cụ thể, có thể tham khảo toán đồ trên Hình B.27a để xác định giá trị tốc độ tối đa cho phép cho từng hướng đường;'
      },
      {
        signs: [],
        text: 'd) Không sử dụng biển số P.127 một cách tràn lan khi không có nghiên cứu cụ thể;'
      },
      {
        signs: [],
        text: 'e) Trong trường hợp chuyển tiếp từ giá trị tốc độ lớn xuống giá trị tốc độ nhỏ mà sự chênh lệch giữa hai giá trị tốc độ này lớn thì nên đặt biển tốc độ tối đa trung gian.\nĐoạn chuyển tiếp trung gian được quy định là không nhỏ hơn 250 m cho việc chuyển tiếp từ tốc độ 120 km/h xuống 100 km/h; 200 m cho cho việc chuyển tiếp từ tốc độ 100 km/h xuống 80 km/h; 150 m cho việc chuyển tiếp từ tốc độ 80 km/h xuống 60 km/h; 180 m cho việc chuyển tiếp từ tốc độ 90 km/h xuống 60 km/h hoặc từ tốc độ 80 km/h xuống 50 km/h;'
      },
      {
        signs: [],
        img: "icons/cam/Hinh_B.27a.png",
        caption: 'Hình B.27a - Toán đồ xác định tốc độ hạn chế tối đa theo tầm nhìn xe chạy và độ dốc dọc đường (sử dụng để tham khảo)'
      },
      {
        signs: [],
        text: 'g) Trường hợp đường qua cầu tạm, cầu yếu, qua cầu phao, đường vào phà, trạm kiểm tra giao thông, qua hầm, qua trạm thu phí, Công trình kiểm soát tải trọng xe, thì tuỳ theo yêu cầu kỹ thuật để quy định tốc độ tối đa cho phép.'
      },
      {
        signs: [],
        text: 'h) Trường hợp đường qua công trường đang thi công sử dụng biển cảnh báo công trường, trường hợp cần thiết thì sử dụng biển hạn chế tốc độ tối đa cho phép tạm thời.\nHết phạm vi công trường cần có biển báo hết cấm.\nKhi công trường hoàn thành hoặc ngừng thi công, phải tháo bỏ biển báo cấm tạm thời ngay sau khi khôi phục lại giao thông bình thường;'
      },
      {
        signs: [],
        text: 'i) Khi sử dụng biển số P.127 tại các đoạn nhập làn và tách làn của các vị trí ra và vào đường ô tô, để chỉ rõ hiệu lực của biển chỉ có tác dụng cho các xe nhập làn và tách làn tại vị trí này, sử dụng kèm biển số S.509, trên biển ghi chữ "Lối vào" hoặc "Lối ra" tương ứng.'
      }
    ]
  },
  "B.27a": {
    appendix: "B",
    pages: "91",
    title: 'Biển số P.127a "Tốc độ tối đa cho phép về ban đêm"',
    blocks: [
      {
        signs: [],
        text: 'a) Khi cần quy định tốc độ tối đa về ban đêm cho các phương tiện, đặt biển số P.127a "Tốc độ tối đa cho phép về ban đêm".\n\nÁp dụng biển số P.127a cho một số trường hợp qua khu đông dân cư vào ban đêm nhằm mục đích nâng cao tốc độ vận hành khi đường ít xe chạy.\nBiển chỉ có hiệu lực trong thời gian ghi trên biển và trong phạm vi từ vị trí đặt biển đến vị trí biển số R.421 "Hết khu đông dân cư".\nBiển được đặt sau vị trí biển số R.420 "Bắt đầu khu đông dân cư".'
      },
      {
        signs: [],
        text: 'b) Số ghi trên biển tốc độ tối đa cho phép lớn nhất về ban đêm tính bằng km/h và không lớn hơn 80 km/h.\nNgười tham gia giao thông về ban đêm không được vượt quá giá trị tốc độ ghi trên biển trừ một số trường hợp ưu tiên được quy định.\nTrong phạm vi hiệu lực của biển số P.127a "Tốc độ tối đa cho phép về ban đêm", nếu gặp biển số P.127 "Tốc độ tối đa cho phép" thì người lái phải tuân thủ theo giá trị tốc độ tối đa quy định ghi trên biển số P.127.'
      }
    ]
  },
  "B.27b": {
    appendix: "B",
    pages: "91",
    title: 'Biển số P.127b "Biển ghép tốc độ tối đa cho phép trên từng làn đường"',
    blocks: [
      {
        signs: [],
        text: 'a) Khi quy định tốc độ tối đa cho phép trên từng làn đường, nếu chỉ sử dụng biển đặt bên đường hoặc trên cột cần vươn hay giá long môn, sử dụng biển số P.127b.\nXe chạy trên làn nào phải tuân thủ tốc độ tối đa cho phép trên làn đường đó.'
      },
      {
        signs: [],
        text: 'b) Biển số P.127b là biển hình chữ nhật nền màu xanh, trên đó thể hiện tốc độ tối đa trên các làn đường.\nBiển đặt bên đường hoặc treo trên giá long môn, cột cần vươn.'
      }
    ]
  },
  "B.27c": {
    appendix: "B",
    pages: "91–92",
    title: 'Biển số P.127c "Biển ghép tốc độ tối đa cho phép theo phương tiện, trên từng làn đường"',
    blocks: [
      {
        signs: [],
        text: 'a) Khi quy định tốc độ tối đa cho phép theo phương tiện trên từng làn đường, sử dụng biển số P.127c.\nCác loại phương tiện phải đi đúng làn đường và tuân thủ tốc độ tối đa cho phép trên làn đường đó.'
      },
      {
        signs: [],
        text: 'b) Biển số P.127c là biển hình chữ nhật nền màu xanh, trên đó thể hiện tốc độ tối đa trên các làn đường.\nBiển đặt bên đường hoặc treo trên cột cần vươn hay giá long môn.\nBiểu tượng trên biển có thể thay đổi theo điều kiện sử dụng thực tế.'
      }
    ]
  },
  "B.27d": {
    appendix: "B",
    pages: "92–93",
    title: 'Biển số DP.127 "Biển hết tốc độ tối đa cho phép theo biển ghép"',
    blocks: [
      {
        signs: [],
        text: 'a) Đến hết đoạn đường tốc độ tối đa cho phép theo biển ghép số P.127b, P.127c, đặt biển số DP.127 "Biển hết tốc độ tối đa cho phép theo biển ghép" tương ứng với các phương án tổ chức giao thông.\nTrường hợp "Hết tất cả các lệnh cấm" đặt biển số DP.135.'
      },
      {
        signs: [],
        text: 'b) Biển có giá trị báo cho người tham gia giao thông biết hiệu lực của biển số P.127(b,c) hết tác dụng.\nKể từ biển này, các xe được phép chạy với tốc độ tối đa đã quy định trong Luật Đường bộ và Luật Trật tự, an toàn giao thông đường bộ.'
      }
    ]
  },
  "B.28": {
    appendix: "B",
    pages: "93",
    title: 'Biển số P.128 "Cấm sử dụng còi"',
    blocks: [
      {
        signs: [],
        text: 'a) Để báo cấm các loại xe sử dụng còi, đặt biển số P.128 "Cấm sử dụng còi".'
      },
      {
        signs: [],
        text: 'b) Chiều dài có hiệu lực của biển cấm sử dụng còi được báo bằng biển số S.501 "Phạm vi tác dụng của biển" đặt dưới biển chính (hoặc từ vị trí đặt biển đến vị trí đặt biển số DP.135 "Hết tất cả các lệnh cấm" nếu đồng thời có nhiều biển cấm khác hết tác dụng).'
      }
    ]
  },
  "B.29": {
    appendix: "B",
    pages: "93",
    title: 'Biển số P.129 "Kiểm tra"',
    blocks: [
      {
        signs: [],
        text: 'Để báo nơi đặt trạm kiểm tra; các loại phương tiện vận tải qua đó phải dừng lại để làm thủ tục kiểm tra, kiểm soát theo quy định, đặt biển số P.129 "Kiểm tra".'
      }
    ]
  },
  "B.30": {
    appendix: "B",
    pages: "93–94",
    title: 'Biển số P.130 "Cấm dừng xe và đỗ xe"',
    blocks: [
      {
        signs: [],
        text: 'a) Để báo nơi cấm dừng xe và đỗ xe, đặt biển số P.130 "Cấm dừng xe và đỗ xe".\n\nBiển có hiệu lực cấm các loại xe cơ giới dừng và đỗ ở phía đường có đặt biển trừ các xe được ưu tiên theo quy định.\nĐối với các loại xe ô tô buýt chạy theo hành trình quy định được hướng dẫn vị trí dừng thích hợp.'
      },
      {
        signs: [],
        text: 'b) Hiệu lực cấm của biển bắt đầu từ vị trí đặt biển đến nơi đường giao nhau hoặc đến vị trí quy định đỗ xe, dừng xe (hoặc đến vị trí đặt biển số DP.135 "Hết tất cả các lệnh cấm" nếu đồng thời có nhiều biển cấm khác hết tác dụng).\nNếu cần thể hiện đặc biệt thì vị tí bắt đầu cấm phải dùng biển số S.503f và vị trí kết thúc, dùng biển số S.503d "Hướng tác dụng của biển" đặt bên dưới biển chính.'
      },
      {
        signs: [],
        text: 'c) Trong trường hợp chỉ cấm dừng, đỗ xe vào thời gian nhất định thì dùng biển số S.508 (a, b).'
      },
      {
        signs: [],
        text: 'd) Trong phạm vi có hiệu lực của biển, nếu có chỗ mở dải phân cách cho phép xe quay đầu thì cần đặt thêm biển số P.130 nhắc lại.'
      }
    ]
  },
  "B.31": {
    appendix: "B",
    pages: "94",
    title: 'Biển số P.131 (a,b,c) "Cấm đỗ xe"',
    blocks: [
      {
        signs: [],
        text: 'a) Để báo nơi cấm đỗ xe trừ các xe được ưu tiên theo quy định, đặt biển số P.131 (a,b,c) "Cấm đỗ xe".'
      },
      {
        signs: ["P.131a"],
        text: 'Biển số P.131a có hiệu lực cấm các loại xe cơ giới đỗ ở phía đường có đặt biển.'
      },
      {
        signs: ["P.131b", "P.131c"],
        text: 'Biển số P.131b có hiệu lực cấm các loại xe cơ giới đỗ ở phía đường có đặt biển vào những ngày lẻ và biển số P.131c vào những ngày chẵn.'
      },
      {
        signs: [],
        text: 'b) Hiệu lực cấm và thời gian cấm đỗ xe áp dụng theo quy định tại điểm b, c mục B.30 đối với biển số P.130.'
      },
      {
        signs: [],
        text: 'c) Trong phạm vi có hiệu lực của biển, nếu có chỗ mở dải phân cách cho phép xe quay đầu thì cần đặt thêm biển nhắc lại.'
      }
    ]
  },
  "B.32": {
    appendix: "B",
    pages: "94–95",
    title: 'Biển số P.132 "Nhường đường cho xe cơ giới đi ngược chiều qua đường hẹp"',
    blocks: [
      {
        signs: [],
        text: 'a) Để báo các loại xe (cơ giới và thô sơ) kể cả các xe được ưu tiên theo quy định khi thấy biển số P.132 phải nhường đường cho các loại xe cơ giới đang đi theo hướng ngược lại qua các đoạn đường hẹp hoặc cầu hẹp, đặt biển số P.132 "Nhường đường cho xe cơ giới đi ngược chiều qua đường hẹp".'
      },
      {
        signs: [],
        text: 'b) Biển có hiệu lực đối với các loại xe cơ giới và thô sơ kể cả xe được ưu tiên theo quy định khi đi vào các đoạn đường hẹp có đặt biển số P.132 và trên hướng ngược lại đang có các loại xe cơ giới đi tới thì phải dừng lại ở vị trí thích hợp để nhường đường.'
      }
    ]
  },
  "B.33": {
    appendix: "B",
    pages: "95",
    title: 'Biển số DP.133 "Hết cấm vượt"',
    blocks: [
      {
        signs: [],
        text: 'Để báo hết đoạn đường cấm vượt, đặt biển số DP.133 "Hết cấm vượt" (hoặc đặt biển số DP.135 "Hết tất cả các lệnh cấm" nếu đồng thời có nhiều biển cấm khác hết tác dụng).'
      },
      {
        signs: [],
        text: 'Biển có tác dụng báo cho người tham gia giao thông biết hiệu lực của các biển số P.125 và biển số P.126 hết tác dụng.\nCác xe cơ giới được phép vượt nhau nhưng phải theo quy định về điều kiện cho phép vượt nhau.'
      }
    ]
  },
  "B.34": {
    appendix: "B",
    pages: "95",
    title: 'Biển số DP.134 "Hết tốc độ tối đa cho phép"',
    blocks: [
      {
        signs: [],
        text: 'a) Đến hết đoạn đường tốc độ tối đa, đặt biển số DP.134 "Hết tốc độ tối đa cho phép" (hoặc đặt biển số DP.135 "Hết tất cả các lệnh cấm" nếu đồng thời có nhiều biển cấm khác hết tác dụng).'
      },
      {
        signs: [],
        text: 'b) Biển có giá trị báo cho người tham gia giao thông biết hiệu lực của biển số P.127 hết tác dụng.\nKể từ biển này, các xe được phép chạy với tốc độ tối đa đã quy định trong Luật Đường bộ và Luật Trật tự, An toàn giao thông đường bộ.'
      }
    ]
  },
  "B.35": {
    appendix: "B",
    pages: "95–96",
    title: 'Biển số DP.135 "Hết tất cả các lệnh cấm"',
    blocks: [
      {
        signs: [],
        text: 'a) Đến hết đoạn đường mà nhiều biển báo cấm cùng hết hiệu lực, đặt biển số DP.135 "Hết tất cả các lệnh cấm".'
      },
      {
        signs: [],
        text: 'b) Biển có giá trị báo cho người tham gia giao thông biết hiệu lực của biển số P.121 và nhiều biển cấm khác từ biển số P.125 đến biển số P.131 (a,b,c) được đặt trước đó cùng hết tác dụng.'
      }
    ]
  },
  "B.36": {
    appendix: "B",
    pages: "96",
    title: 'Biển số P.136 "Cấm đi thẳng"',
    blocks: [
      {
        signs: [],
        text: 'Đường ở phía trước cấm tất cả các loại xe (trừ xe ưu tiên theo qui định) đi thẳng, đặt biển số P.136 "Cấm đi thẳng".\nBiển được đặt ở vị trí ngay trước nút giao của đường cấm đi thẳng.\nNếu có quy định cấm về thời gian và loại xe thì sử dụng biển báo phụ thời gian hoặc hình vẽ loại xe cấm.'
      }
    ]
  },
  "B.37": {
    appendix: "B",
    pages: "96",
    title: 'Biển số P.137 "Cấm rẽ trái, rẽ phải"',
    blocks: [
      {
        signs: [],
        text: 'Các ngả đường phía trước cấm tất cả các loại xe (trừ xe ưu tiên theo qui định) rẽ trái hay rẽ phải, đặt biển số P.137 "Cấm rẽ trái, rẽ phải".\nBiển được đặt ở vị trí ngay trước nút giao của đường cấm rẽ phải, rẽ trái.\nNếu có quy định cấm về thời gian hoặc loại xe thì sử dụng biển báo phụ thời gian hoặc hình vẽ loại xe cấm.'
      },
      {
        signs: [],
        text: '- Vạch chéo màu đỏ đè lên mũi tên màu đen'
      }
    ]
  },
  "B.38": {
    appendix: "B",
    pages: "96",
    title: 'Biển số P.138 "Cấm đi thẳng, rẽ trái"',
    blocks: [
      {
        signs: [],
        text: 'Biểu thị đường qua nút giao cấm tất cả các loại xe (trừ xe ưu tiên theo qui định) đi thẳng, rẽ trái, đặt biển số P.138 "Cấm đi thẳng, rẽ trái"; biển đặt ở vị trí ngay trước nút giao.\nNếu có quy định cấm về thời gian hoặc loại xe thì sử dụng biển báo phụ thời gian hoặc hình vẽ loại xe cấm.'
      }
    ]
  },
  "B.39": {
    appendix: "B",
    pages: "96–97",
    title: 'Biển số P.139 "Cấm đi thẳng, rẽ phải"',
    blocks: [
      {
        signs: [],
        text: 'Biểu thị đường qua nút giao cấm tất cả các loại xe (trừ xe ưu tiên theo qui định) đi thẳng, rẽ phải, đặt biển số P.139 "Cấm đi thẳng, rẽ phải"; biển đặt ở vị trí ngay trước nút giao.\nNếu có quy định cấm về thời gian hoặc loại xe thì sử dụng biển báo phụ thời gian hoặc hình vẽ loại xe cấm.'
      }
    ]
  },
  "B.40": {
    appendix: "B",
    pages: "97",
    title: 'Biển số P.140 "Cấm xe công nông và các loại xe tương tự"',
    editorNote: 'Ghi chú đối chiếu: Nguyên văn QCVN 41:2024 in thiếu tiền tố "P." thành "biển số 140"; mã đầy đủ của biển này là P.140.',
    blocks: [
      {
        signs: [],
        text: 'Để báo đường cấm xe công nông, đặt biển số 140 "Cấm xe công nông và các loại xe tương tự".'
      }
    ]
  },
  "D.1": {
    appendix: "D",
    pages: "115",
    title: 'Biển số R.122 "Dừng lại"',
    blocks: [
      {
        signs: [],
        text: 'a) Để báo các xe (cơ giới và thô sơ) dừng lại, đặt biển số R.122 "Dừng lại".\nĐây là biển hiệu lệnh dạng đặc biệt.'
      },
      {
        signs: [],
        text: 'b) Biển có hiệu lực buộc các loại xe cơ giới và thô sơ kể cả xe được ưu tiên theo quy định dừng lại trước biển hoặc trước vạch ngang đường và chỉ được phép đi khi thấy các tín hiệu (do người điều khiển giao thông hoặc đèn cờ) cho phép đi.\nTrong trường hợp trên đường không đặt tín hiệu đèn cờ, không có người điều khiển giao thông hoặc các tín hiệu đèn không bật sáng thì người tham gia giao thông chỉ được phép đi khi trên đường không còn nguy cơ mất an toàn giao thông.'
      },
      {
        signs: [],
        text: 'c) Để đảm bảo quyền ưu tiên rẽ tại nơi giao nhau cho người tham gia giao thông ưu tiên, đặt trên đường không ưu tiên biển số R.122 kèm theo biển số S.506b "Hướng đường ưu tiên" bên dưới.\nBiển có hiệu lực bắt buộc người tham gia giao thông trên đường không ưu tiên phải nhường đường (trừ các xe được quyền ưu tiên theo quy định) cho xe trên đường ưu tiên được đi trước qua vị trí giao nhau.'
      },
      {
        signs: [],
        text: 'd) Khi tầm nhìn tại nơi đường giao nhau không đảm bảo, cần bố trí biển số R.122 kết hợp với biển phụ ghi chữ "Dừng lại quan sát" và vạch sơn gờ giảm tốc trên đường không ưu tiên.'
      },
      {
        signs: [],
        text: 'đ) Trên đường không ưu tiên, trường hợp đã có biển số R.122 thì có thể không cần bố trí thêm biển W.208 báo hiệu giao với đường ưu tiên.'
      }
    ]
  },
  "D.1a": {
    appendix: "D",
    pages: "115–116",
    title: 'Biển số R.301 (a,b,c,d,e,f,g,h) "Hướng đi phải theo"',
    blocks: [
      {
        signs: [],
        text: 'a) Để báo cho các loại xe (thô sơ và cơ giới) phải đi theo hướng quy định, đặt một trong những kiểu biển số R.301(a,b,c,d,e,f,g,h) "Hướng đi phải theo".\nTùy theo hướng đi mà chọn kiểu biển cho phù hợp.'
      },
      {
        signs: [],
        text: 'b) Biển có hiệu lực bắt buộc các loại xe phải đi theo hướng mũi tên chỉ (trừ xe được quyền ưu tiên theo quy định):'
      },
      {
        signs: ["R.301a"],
        text: '- Biển số R.301a: các xe chỉ được đi thẳng;'
      },
      {
        signs: ["R.301b"],
        text: '- Biển số R.301b: các xe chỉ được rẽ phải;'
      },
      {
        signs: ["R.301c"],
        text: '- Biển số R.301c: các xe chỉ được rẽ trái;'
      },
      {
        signs: ["R.301d"],
        text: '- Biển số R.301d: các xe chỉ được rẽ phải;'
      },
      {
        signs: ["R.301e"],
        text: '- Biển số R.301e: các xe chỉ được rẽ trái;'
      },
      {
        signs: ["R.301f"],
        text: '- Biển số R.301f: các xe chỉ được đi thẳng và rẽ phải;'
      },
      {
        signs: ["R.301g"],
        text: '- Biển số R.301g: các xe chỉ được đi thẳng và rẽ trái;'
      },
      {
        signs: ["R.301h"],
        text: '- Biển số R.301h: các xe chỉ được rẽ trái và rẽ phải.'
      },
      {
        signs: ["R.301a"],
        text: 'c) Khi đặt biển số R.301a ở trước nơi đường giao nhau thì hiệu lực tác dụng của biển là ở phạm vi khu vực nơi đường giao nhau phía sau biển tức là cấm xe rẽ phải hay rẽ trái.\nNếu biển này đặt ở sau nơi đường giao nhau (bắt đầu vào đoạn đường phố) thì hiệu lực tác dụng của biển là từ vị trí đặt biển đến nơi đường giao nhau.\nTrong trường hợp này cấm rẽ trái và quay đầu trong vùng tác dụng của biển, chỉ cho phép rẽ vào cổng nhà hoặc ngõ phố có trên đoạn đường từ nơi đường giao nhau đặt biển đến nơi đường giao nhau tiếp theo.'
      },
      {
        signs: ["R.301b", "R.301c"],
        text: '- Biển số R.301(b,c) được đặt ở sau nơi đường giao nhau nhằm chỉ hướng cho phép xe đi ngang qua nơi đường giao nhau và ngăn chặn hướng đi ngược chiều trên đường phố với đường một chiều.\nBiển bắt buộc người tham gia giao thông chỉ được phép rẽ phải hoặc rẽ trái ở phạm vi nơi đường giao nhau trước mặt biển.'
      },
      {
        signs: ["R.301d", "R.301e"],
        text: '- Biển số R.301(d,e) được đặt ở trước nơi đường giao nhau.\nBiển bắt buộc người tham gia giao thông chỉ được phép rẽ phải hoặc rẽ trái ở phạm vi nơi đường giao nhau đằng sau mặt biển.'
      },
      {
        signs: ["R.301f"],
        text: '- Biển số R.301f được đặt ở trước nơi đường giao nhau.\nBiển bắt buộc người tham gia giao thông chỉ được phép đi thẳng hay rẽ phải ở phạm vi nơi đường giao nhau đằng sau mặt biển.'
      },
      {
        signs: ["R.301g"],
        text: '- Biển số R.301g được đặt ở trước nơi đường giao nhau và người tham gia giao thông chỉ được phép đi thẳng hay rẽ trái và được phép quay đầu xe để đi theo hướng ngược lại.'
      },
      {
        signs: ["R.301h"],
        text: '- Biển số R.301h được đặt ở sau nơi đường giao nhau nhằm ngăn ngừa chuyển động ngược chiều trên đường phố với đường một chiều.\nBiển bắt buộc người tham gia giao thông chỉ được phép rẽ trái, quay đầu hoặc rẽ phải ở phạm vi nơi đường giao nhau trước mặt biển.'
      }
    ]
  },
  "D.2": {
    appendix: "D",
    pages: "116–117",
    title: 'Biển số R.302 (a,b,c) "Hướng phải đi vòng chướng ngại vật"',
    blocks: [
      {
        signs: [],
        text: 'a) Để báo các loại xe (cơ giới và thô sơ) hướng đi để qua một chướng ngại vật, đặt biển số R.302(a,b,c) "Hướng phải đi vòng chướng ngại vật".\nBiển số R.302(a,b) còn dùng kết hợp với biển P.102 tại dải phân cách để báo hiệu chiều đi của phần đường một chiều.'
      },
      {
        signs: [],
        text: 'b) Biển được đặt trước chướng ngại vật và tùy theo hướng đi: chỉ được vòng sang phải; chỉ được vòng sang trái; hay phải vòng sang trái hoặc sang phải mà lựa chọn kiểu biển cho phù hợp.'
      },
      {
        signs: [],
        text: 'c) Biển có hiệu lực bắt buộc các loại xe phải đi vòng chướng ngại vật theo hướng mũi tên chỉ.'
      }
    ]
  },
  "D.3": {
    appendix: "D",
    pages: "117",
    title: 'Biển số R.303 "Nơi giao nhau chạy theo vòng xuyến"',
    blocks: [
      {
        signs: [],
        text: 'a) Để báo cho các loại xe (thô sơ và cơ giới) phải chạy vòng theo đảo an toàn ở nơi đường giao nhau phải đặt biển số R.303 "Nơi giao nhau chạy theo vòng xuyến".'
      },
      {
        signs: [],
        text: 'b) Biển có hiệu lực bắt buộc các loại xe muốn chuyển hướng phải chạy vòng theo đảo an toàn theo hướng mũi tên.'
      }
    ]
  },
  "D.4": {
    appendix: "D",
    pages: "117–118",
    title: 'Biển số R.304 "Đường dành cho xe thô sơ"',
    blocks: [
      {
        signs: [],
        text: 'a) Để báo đường dành cho xe thô sơ (kể cả xe của người khuyết tật) và người đi bộ, đặt biển số R.304 "Đường dành cho xe thô sơ".'
      },
      {
        signs: [],
        text: 'b) Biển có hiệu lực bắt buộc các loại xe thô sơ (kể cả xe của người khuyết tật) và người đi bộ phải dùng đường dành riêng này để đi và cấm các xe cơ giới kể cả xe gắn máy, các xe được ưu tiên theo quy định đi vào đường đã đặt biển này, trừ trường hợp đi cắt ngang qua nhưng phải đảm bảo tuyệt đối an toàn cho xe thô sơ và người đi bộ.'
      }
    ]
  },
  "D.5": {
    appendix: "D",
    pages: "118",
    title: 'Biển số R.305 "Đường dành cho người đi bộ"',
    blocks: [
      {
        signs: [],
        text: 'a) Để báo đường dành cho người đi bộ, đặt biển số R.305 "Đường dành cho người đi bộ".'
      },
      {
        signs: [],
        text: 'b) Các loại xe cơ giới và thô sơ (trừ xe đạp và xe lăn dành cho người khuyết tật), kể cả các xe được ưu tiên theo quy định không được phép đi vào trên đường đã đặt biển này, trừ trường hợp đi cắt ngang qua nhưng phải đảm bảo tuyệt đối an toàn cho người đi bộ.'
      }
    ]
  },
  "D.6": {
    appendix: "D",
    pages: "118",
    title: 'Biển số R.306 "Tốc độ tối thiểu cho phép"',
    blocks: [
      {
        signs: [],
        text: 'a) Để báo tốc độ tối thiểu cho phép các xe cơ giới chạy, đặt biển số R.306 "Tốc độ tối thiểu cho phép".'
      },
      {
        signs: [],
        text: 'b) Biển có hiệu lực bắt buộc các loại xe cơ giới vận hành với tốc độ không nhỏ hơn trị số ghi trên biển trong điều kiện giao thông thuận lợi và an toàn.\nCác loại xe có tốc độ tối đa theo quy định của nhà sản xuất không đạt tốc độ tối thiểu đã ghi trên biển không được phép đi vào đường này.'
      },
      {
        signs: [],
        text: 'c) Trị số ghi trên biển chỉ tốc độ tối thiểu cho phép tính bằng km/h và được quy định tùy theo tiêu chuẩn kỹ thuật của cầu đường và tổ chức giao thông, không được quy định trị số lớn hơn trị số tốc độ an toàn.'
      },
      {
        signs: [],
        text: 'd) Kiểu biển này chỉ áp dụng trên những đoạn đường cần nâng cao năng lực thông xe, ở ngoài khu đông dân cư, xe chạy với tốc độ cao.'
      }
    ]
  },
  "D.7": {
    appendix: "D",
    pages: "118–119",
    title: 'Biển số R.307 "Hết hạn chế tốc độ tối thiểu"',
    blocks: [
      {
        signs: [],
        text: 'a) Đến hết đoạn đường tốc độ tối thiểu, đặt biển số R.307 "Hết hạn chế tốc độ tối thiểu" (hoặc đặt biển số DP.135 "Hết tất cả các lệnh cấm", nếu đồng thời có nhiều biển cấm khác hết tác dụng).'
      },
      {
        signs: [],
        text: 'b) Biển có giá trị báo cho người tham gia giao thông biết hiệu lực của biển số R.306 hết tác dụng, kể từ biển này các xe được phép chạy chậm hơn trị số ghi trên biển nhưng không được gây cản trở các xe khác.'
      }
    ]
  },
  "D.8": {
    appendix: "D",
    pages: "119",
    title: 'Biển số R.308 (a,b) "Tuyến đường cầu vượt cắt qua"',
    blocks: [
      {
        signs: [],
        text: 'Biểu thị phía trước có cầu vượt, xe có thể đi thẳng hoặc theo chỉ dẫn trên hình vẽ để rẽ trái (hay rẽ phải), đặt biển số R.308 (a,b) "Tuyến đường cầu vượt cắt qua".\nBiển đặt tại vị trí thích hợp trước cầu vượt để hướng dẫn xe đi thẳng hoặc rẽ trái (hay rẽ phải).'
      }
    ]
  },
  "D.9": {
    appendix: "D",
    pages: "119",
    title: 'Biển số R.309 "Ấn còi"',
    blocks: [
      {
        signs: [],
        text: 'Biểu thị xe cộ đi đến vị trí đặt biển đó thì phải ấn còi.\nĐặt biển ở trước khúc đường ngoặt gấp hoặc sắp vào đường đèo dốc dọc lớn hơn 10%, tầm nhìn bị hạn chế.'
      }
    ]
  },
  "D.10": {
    appendix: "D",
    pages: "119–120",
    title: 'Biển số R.310(a,b,c) "Hướng đi phải theo cho các xe chở hàng nguy hiểm"',
    blocks: [
      {
        signs: [],
        text: 'Để báo cho các loại xe chở hàng nguy hiểm phải đi theo hướng quy định, đặt một trong những kiểu biển số R.310(a,b,c) "Hướng đi phải theo cho các xe chở hàng nguy hiểm".\nTùy theo hướng đi mà chọn kiểu biển cho phù hợp.'
      }
    ]
  },
  "D.11": {
    appendix: "D",
    pages: "120–121",
    title: 'Biển số R.403a "Đường dành cho xe ô tô", biển số R.403b "Đường dành cho xe ô tô, xe máy", biển số R.403c "Đường dành cho xe buýt", biển số R.403d "Đường dành cho xe ô tô con", biển số R.403e "Đường dành cho xe máy", biển số R.403f "Đường dành cho xe máy và xe đạp", biển số R.403g "Đường dành cho xe chở hàng bốn bánh gắn động cơ", biển số R.403h "Đường dành cho xe chở người bốn bánh gắn động cơ", biển số R.403k "Đường dành cho xe chở hàng, xe chở người bốn bánh gắn động cơ"',
    blocks: [
      {
        signs: ["R.403a"],
        text: 'a) Để báo hiệu bắt đầu đường dành cho các loại ô tô đi lại, đặt biển số R.403a "Đường dành cho xe ô tô".'
      },
      {
        signs: ["R.403b"],
        text: 'b) Để báo hiệu bắt đầu đường dành cho các loại ô tô, xe máy đi lại, đặt biển số R.403b "Đường dành cho xe ô tô, xe máy".'
      },
      {
        signs: ["R.403c"],
        text: 'c) Để báo hiệu bắt đầu đường dành cho xe buýt, đặt biển số R.403c "Đường dành cho xe buýt".'
      },
      {
        signs: ["R.403d"],
        text: 'd) Để báo hiệu bắt đầu đường dành cho xe ô tô con, đặt biển số R.403d "Đường dành cho xe ô tô con".'
      },
      {
        signs: ["R.403e"],
        text: 'e) Để báo hiệu bắt đầu đường dành cho xe máy, đặt biển số R.403e "Đường dành cho xe máy".'
      },
      {
        signs: ["R.403f"],
        text: 'f) Để báo hiệu bắt đầu đường dành cho xe máy (kể cả xe gắn máy) và xe đạp (kể cả xe thô sơ), đặt biển số R.403f "Đường dành cho xe máy và xe đạp".'
      },
      {
        signs: ["R.403g"],
        text: 'g) Để báo hiệu bắt đầu đường dành cho chở hàng bốn bánh gắn động cơ, đặt biển số R.403g "Đường dành cho xe chở hàng bốn bánh gắn động cơ".'
      },
      {
        signs: ["R.403h"],
        text: 'h) Để báo hiệu bắt đầu đường dành cho chở người bốn bánh gắn động cơ, đặt biển số R.403h "Đường dành cho xe chở người bốn bánh gắn động cơ".'
      },
      {
        signs: ["R.403k"],
        text: 'k) Để báo hiệu bắt đầu đường dành cho chở hàng, xe chở người bốn bánh gắn động cơ, đặt biển số R.403k "Đường dành cho xe chở hàng, xe chở người bốn bánh gắn động cơ".'
      },
      {
        signs: [],
        text: 'l) Ngoài các loại phương tiện quy định trên biển được đi lại, các loại phương tiện giao thông khác không được phép đi vào đoạn đường có đặt các biển số R.403a, R.403b, R.403c, R.403d, R.403e, R.403f, R.403g, R.403h, R.403k.'
      },
      {
        signs: [],
        text: 'm) Tùy loại phương tiện, nhóm phương tiện cần quy định mà bố trí hình vẽ, biểu tượng các phương tiện tương ứng trên biển cho phù hợp và đảm bảo mỹ quan.'
      }
    ]
  },
  "D.12": {
    appendix: "D",
    pages: "121–123",
    title: 'Biển số R.404a "Hết đoạn đường dành cho xe ô tô", biển số R.404b "Hết đoạn đường dành cho xe ô tô, xe máy", biển số R.404c "Hết đoạn đường dành cho xe buýt", biển số R.404d "Hết đoạn đường dành cho xe ô tô con", biển số R.404e "Hết đoạn đường dành cho xe máy", biển số R.404f "Hết đoạn đường dành cho xe máy và xe đạp", biển số R.404g "Hết đoạn đường dành cho xe chở hàng bốn bánh gắn động cơ", biển số R.404h "Hết đoạn đường dành cho xe chở người bốn bánh gắn động cơ", biển số R.404k "Hết đoạn đường dành cho xe chở hàng, xe chở người bốn bánh gắn động cơ".',
    editorNote: 'Ghi chú đối chiếu: Nguyên văn QCVN 41:2024 tại điểm l) in là "Giống như biển số R.404...", đối chiếu theo hình vẽ thực tế là nhóm biển R.403 (R.403a–R.403k) tương ứng có thêm vạch chéo đỏ.',
    blocks: [
      {
        signs: ["R.404a"],
        text: 'a) Đến hết đoạn đường dành cho ô tô đi lại, đặt biển số R.404a "Hết đoạn đường dành cho xe ô tô".'
      },
      {
        signs: ["R.404b"],
        text: 'b) Đến hết đoạn đường dành cho ô tô, xe máy đi lại, đặt biển số R.404b "Hết đoạn đường dành cho xe ô tô, xe máy".'
      },
      {
        signs: ["R.404c"],
        text: 'c) Đến hết đoạn đường dành cho xe buýt đi lại, đặt biển số R.404c "Hết đoạn đường dành cho xe buýt".'
      },
      {
        signs: ["R.404d"],
        text: 'd) Đến hết đoạn đường dành cho xe ô tô con đi lại, đặt biển số R.404d "Hết đoạn đường dành cho xe ô tô con".'
      },
      {
        signs: ["R.404e"],
        text: 'e) Đến hết đoạn đường dành cho xe máy đi lại, đặt biển số R.404e "Hết đoạn đường dành cho xe máy".'
      },
      {
        signs: ["R.404f"],
        text: 'f) Đến hết đoạn đường dành cho xe máy, xe đạp, kể cả xe gắn máy đi lại, đặt biển số R.404f "Hết đoạn đường dành cho xe máy và xe đạp".'
      },
      {
        signs: ["R.404g"],
        text: 'g) Đến hết đoạn đường dành cho xe chở hàng bốn bánh gắn động cơ, đặt biển số R.404g "Hết đoạn đường dành cho xe chở hàng bốn bánh gắn động cơ".'
      },
      {
        signs: ["R.404h"],
        text: 'h) Đến hết đoạn đường dành cho xe chở người bốn bánh gắn động cơ, đặt biển số R.404h "Hết đoạn đường dành cho xe chở người bốn bánh gắn động cơ".'
      },
      {
        signs: ["R.404k"],
        text: 'k) Đến hết đoạn đường dành cho xe chở hàng, xe chở người bốn bánh gắn động cơ, đặt biển số R.404k "Hết đoạn đường dành cho xe chở hàng, xe chở người bốn bánh gắn động cơ".'
      },
      {
        signs: [],
        text: 'l) Kích thước và màu sắc của hình vẽ trên biển:\n\nGiống như biển số R.404 nhưng có thêm vạch chéo đỏ từ góc phía trên bên phải xuống phía dưới bên trái.'
      }
    ]
  },
  "D.13": {
    appendix: "D",
    pages: "123",
    title: 'Biển số R.411 "Hướng đi trên mỗi làn đường phải theo"',
    blocks: [
      {
        signs: [],
        text: 'a) Để báo hiệu cho người tham gia giao thông biết số lượng làn đường trên mặt đường và hướng đi trên mỗi làn đường theo vạch kẻ đường, đặt biển số R.411 "Hướng đi trên mỗi làn đường theo vạch kẻ đường".\nBiển sử dụng phối hợp với vạch kẻ đường (loại vạch 9.3: vạch mũi tên chỉ hướng trên mặt đường).\nTùy theo tình hình thực tế về số lượng làn đường và hướng đi trên mỗi làn đường mà có ký hiệu phù hợp.\nBiển có tác dụng bắt buộc người tham gia giao thông phải đi đúng làn đường đã được chỉ dẫn hướng phù hợp với hành trình của xe.\n\nChú ý: số làn đường và hướng mũi tên tùy theo yêu cầu chỉ dẫn thực tế mà vẽ cho phù hợp.\nHình trên biến số R.411 chỉ là một trường hợp.'
      }
    ]
  },
  "D.14": {
    appendix: "D",
    pages: "123–125",
    title: 'Biển số R.412 (a,b,c,d,e,f,g,h) "Làn đường dành riêng cho từng loại xe hoặc nhóm xe"',
    blocks: [
      {
        signs: [],
        text: 'a) Để báo hiệu cho người tham gia giao thông biết có làn đường dành riêng cho từng loại xe hoặc nhóm xe riêng biệt, đặt biển số R.412 (a,b,c,d,e,f,g,h).\nBiển được đặt phía trên làn xe, ở đầu đường theo chiều xe chạy.\nTùy loại phương tiện, nhóm phương tiện cần quy định mà bố trí hình vẽ, biểu tượng các phương tiện tương ứng và mũi tên trên biển cho phù hợp và đảm bảo mỹ quan.\nCác loại xe khác không được đi vào làn đường có đặt biển này (trừ các xe được quyền ưu tiên theo quy định).\nRiêng biển số R.412e "Làn đường dành cho xe buýt", nếu vạch sơn phân làn dành cho xe buýt có dạng nét đứt, các xe khác có thể đi vào làn xe này nhưng phải ưu tiên cho xe buýt (phải nhường đường, chuyển sang làn khác để không ảnh hưởng đến việc vận hành của xe buýt); trường hợp vạch sơn phân làn dành cho xe buýt là nét liền, các phương tiện khác không được đi vào làn đường dành cho xe buýt.'
      },
      {
        signs: ["R.412a"],
        text: '- Biển số R.412a "Làn đường dành cho xe ô tô khách": làn đường dành riêng cho ô tô khách (kể cả ô tô buýt).\nTrong trường hợp cần phân làn các loại xe khách theo số chỗ ngồi thì ghi số chỗ ngồi cho phép của xe khách lên thân xe trong hình vẽ của biển (Ví dụ: "< 16c".\nKhi báo hiệu làn đường dành riêng cho xe buýt nhanh, bổ sung thêm cụm từ "BRT" trên biển số R.412a.'
      },
      {
        signs: ["R.412b"],
        text: '- Biển số R.412b "Làn đường dành cho xe ô tô con".'
      },
      {
        signs: ["R.412c"],
        text: '- Biển số R.412c "Làn đường dành cho xe ô tô tải".\nTrong trường hợp cần phân làn các loại xe tải theo khối lượng chuyên chở cho phép thì ghi trị số khối lượng chuyên chở cho phép của xe tải lên thân xe trong hình vẽ của biển (Ví dụ: "<3,5t").'
      },
      {
        signs: ["R.412d"],
        text: '- Biển số R.412d "Làn đường dành cho xe máy": làn đường dành riêng cho xe máy và xe gắn máy.'
      },
      {
        signs: ["R.412e"],
        text: '- Biển số R.412e "Làn đường dành cho xe buýt".'
      },
      {
        signs: ["R.412f"],
        text: '- Biển số R.412f "Làn đường dành cho xe ô tô": làn đường dành cho các loại xe ô tô.'
      },
      {
        signs: ["R.412g"],
        text: '- Biển số R.412g "Làn đường dành cho xe máy và xe đạp": làn đường dành riêng cho xe máy (kể cả xe gắn máy) và xe đạp (kể cả các loại xe thô sơ khác).'
      },
      {
        signs: ["R.412h"],
        text: '- Biển số R.412h "Làn đường dành cho xe đạp": làn đường dành riêng cho xe đạp (kể cả các loại xe thô sơ khác).'
      },
      {
        signs: [],
        text: 'b) Khi đến gần nơi đường bộ giao nhau, xe được phép chuyển làn để đi theo hành trình mong muốn.\nViệc chuyển làn phải thực hiện theo đúng các quy định.'
      }
    ]
  },
  "D.15": {
    appendix: "D",
    pages: "125–126",
    title: 'Biển số R.412 (i,j,k,l,m,n,o,p) "Kết thúc làn đường dành riêng cho từng loại xe hoặc nhóm xe"',
    editorNote: 'Ghi chú đối chiếu: Nguyên văn QCVN 41:2024 tại tiêu đề mục D.15 và chú thích ảnh (a–g) ghi mã R.412i–R.412o, nhưng nội dung các điểm a)–h), chú thích ảnh h) và Hình D.17 lại in là R.413i–R.413p. Ứng dụng giữ nguyên văn theo bản công bố và liên kết theo mã R.412i–R.412p trên poster.',
    blocks: [
      {
        signs: ["R.412i"],
        text: 'a) Khi kết thúc làn đường dành cho xe ô tô khách đi lại, đặt biển số R.413i "Kết thúc làn đường dành cho xe ô tô khách".'
      },
      {
        signs: ["R.412j"],
        text: 'b) Khi kết thúc làn đường làn đường dành cho xe ô tô con đi lại, đặt biển số R.413j "Kết thúc làn đường dành cho xe ô tô con".'
      },
      {
        signs: ["R.412k"],
        text: 'c) Khi kết thúc làn đường dành cho xe ô tô tải đi lại, đặt biển số R.413k "Kết thúc làn đường dành cho xe ô tô tải".'
      },
      {
        signs: ["R.412l"],
        text: 'd) Khi kết thúc làn đường dành cho xe máy đi lại, đặt biển số R.413l "Kết thúc làn đường dành cho xe máy".'
      },
      {
        signs: ["R.412m"],
        text: 'e) Khi kết thúc làn đường dành riêng cho xe buýt đi lại, đặt biển số R.413m "Kết thúc làn đường dành cho xe buýt".'
      },
      {
        signs: ["R.412n"],
        text: 'f) Khi kết thúc làn đường dành cho xe ô tô đi lại, đặt biển số R.413n "Kết thúc làn đường dành cho xe ô tô".'
      },
      {
        signs: ["R.412o"],
        text: 'g) Khi kết thúc làn đường dành cho xe máy và xe đạp đi lại, đặt biển số R.413o "Kết thúc làn đường dành cho xe máy và xe đạp".'
      },
      {
        signs: ["R.412p"],
        text: 'h) Khi kết thúc làn đường dành cho đạp đi lại, đặt biển số R.413p "Kết thúc làn đường dành cho xe đạp".'
      }
    ]
  },
  "D.16": {
    appendix: "D",
    pages: "126–127",
    title: 'Biển số R.415 "Biển gộp làn đường theo phương tiện" và "Kết thúc làn đường theo phương tiện"',
    blocks: [
      {
        signs: ["R.415a"],
        text: 'a) Để báo hiệu cho người tham gia giao thông biết số lượng làn đường và loại xe được phép lưu thông trên từng làn đường theo quy định, đặt biển số R.415a "Biển gộp làn đường theo phương tiện" (Hình D.18a).\nTùy theo tình hình thực tế về số lượng làn đường và phương án tổ chức giao thông mà sử dụng các ký hiệu phương tiện trên các làn cho phù hợp.\nHình trên biển số R.415a chỉ là một trường hợp.\nBiển không áp dụng với các xe chuyển làn để ra vào hoặc dừng, đỗ bên đường.\nCăn cứ vào vạch sơn thực tế trên đường để thực hiện việc chuyển làn cho phù hợp giữa các làn được phép lưu thông.'
      },
      {
        signs: ["R.415b"],
        text: 'Để chỉ dẫn hểt đoạn đường lưu thông trên từng làn đường theo quy định, đặt biển số R.415b "Kết thúc làn đường theo phương tiện" (Hình D.18b).'
      },
      {
        signs: [],
        text: 'b) Khi đến gần nơi đường bộ giao nhau, xe được phép chuyển làn để đi theo hành trình mong muốn.\nViệc chuyển làn phải thực hiện theo đúng các quy định.'
      },
      {
        signs: [],
        text: 'c) Biển số R.415 là biển hình chữ nhật nền màu xanh, trên đó thể hiện hình vẽ các loại phương tiện cho phép sử dụng trên từng làn đường.\nBiển đặt bên đường hoặc treo trên cột cần vươn, giá long môn.'
      },
      {
        signs: [],
        text: 'd) Biển này chỉ áp dụng với những đoạn đường có 2 đến 4 làn đường cơ giới cho mỗi hướng lưu thông.'
      }
    ]
  },
  "D.17": {
    appendix: "D",
    pages: "127",
    title: 'Biển số R.420 "Bắt đầu khu đông dân cư"',
    blocks: [
      {
        signs: [],
        text: 'a) Để báo hiệu bắt đầu đoạn đường vào phạm vi khu đông dân cư, đặt biển số R.420 "Bắt đầu khu đông dân cư".'
      },
      {
        signs: [],
        text: 'b) Biển có tác dụng báo cho người tham gia giao thông biết phạm vi phải tuân theo những quy định đi đường được áp dụng ở khu đông dân cư.'
      },
      {
        signs: [],
        text: 'c) Đoạn đường qua khu vực đông dân cư được xác định bắt đầu bằng biển số R.420 "Bắt đầu khu đông dân cư" và kết thúc bằng biển số R.421 "Hết khu đông dân cư".\n\nĐối với đoạn đường nằm trong đô thị: Căn cứ vào mức độ đô thị hóa và mật độ dân cư sinh sống bên đường để đặt biển báo hiệu "Bắt đầu khu đông dân cư" (Biển số R.420) và biển báo hiệu "Hết khu đông dân cư" (Biển số R.421) trên các tuyến đường ở vị trí vào, ra đô thị cho phù hợp (không đặt biển báo theo địa giới hành chính được quy hoạch, nếu chưa đô thị hóa hoặc dân cư thưa thớt); Biển số R.420 có hiệu lực khu đông dân cư đối với tất cả các tuyến đường nằm trong khu đông dân cư đô thị cho đến vị trí đặt biển số R.421.\n\nĐối với đoạn đường nằm ngoài đô thị: Đoạn đường được xác định là qua khu đông dân cư khi có chiều dài từ 500 m trở lên, khoảng cách từ nhà tới mép đường (phần xe chạy) từ 6m trở xuống và mật độ các lối ra vào nhà trung bình dưới 10 m; ngoài ra, trong trường hợp đặc biệt khác như tại các nút giao cần phải hạn chế tốc độ mà xen kẹp ngắn với khu dân cư cũng có thể kéo dài khu dân cư qua các nút giao.'
      },
      {
        signs: [],
        text: 'd) Trong phạm vi biển số R.420 có hiệu lực, khi gặp biển báo tốc độ tối đa cho phép (biển số P.127) người tham gia giao thông phải chấp hành quy định của biển số P.127.'
      }
    ]
  },
  "D.18": {
    appendix: "D",
    pages: "127–128",
    title: 'Biển số R.421 "Hết khu đông dân cư"',
    blocks: [
      {
        signs: [],
        text: 'Để báo hiệu hết đoạn đường qua phạm vi khu đông dân cư, đặt biển số R.421 "Hết khu đông dân cư".\nBiển có tác dụng báo cho người tham gia giao thông biết phạm vi phải tuân theo những quy định đi đường được áp dụng ở khu đông dân cư đã hết hiệu lực.'
      }
    ]
  },
  "D.19": {
    appendix: "D",
    pages: "128",
    title: 'Biển hiệu lệnh có tác dụng trong khu vực',
    blocks: [
      {
        signs: [],
        text: 'Để báo cấm, hạn chế hay chỉ dẫn có hiệu lực cho tất cả các tuyến đường trong một khu vực (hiệu lực cho cả khu vực), đặt biển "Bắt đầu vào khu vực" (Ví dụ: biển số R.E,9a; R.E,9b; R.E,9c; R.E,9d; ...).\nTừ ZONE được biểu thị ở phía trên và chi tiết cấm, hạn chế hay chỉ dẫn được biểu thị ở bên dưới.\nTùy theo chi tiết cấm, hạn chế hay chỉ dẫn mà bố trí biển tương ứng, ví dụ:'
      },
      {
        signs: ["R.E9a"],
        text: '- Để cấm đỗ xe trong khu vực, đặt biển số R.E,9a "Cấm đỗ xe trong khu vực";'
      },
      {
        signs: ["R.E9b"],
        text: '- Để cấm đỗ xe theo giờ trong khu vực, đặt biển số R.E,9b "Cấm đỗ xe theo giờ trong khu vực";'
      },
      {
        signs: ["R.E9c"],
        text: '- Để quy định khu vực đỗ xe, đặt biển số R.E,9c "Khu vực đỗ xe";'
      },
      {
        signs: ["R.E9d"],
        text: '- Để quy định hạn chế tốc độ tối đa trong khu vực, đặt biển số R.E,9d "Hạn chế tốc độ tối đa trong khu vực".'
      }
    ]
  },
  "D.20": {
    appendix: "D",
    pages: "128–129",
    title: 'Biển hết hiệu lực khu vực',
    blocks: [
      {
        signs: [],
        text: 'Để chỉ dẫn ra khỏi khu vực có báo cấm, hạn chế hay chỉ dẫn có hiệu lực trong một khu vực, đặt biển "Ra khỏi khu vực" tương ứng (Ví dụ: biển số R.E,10a; R.E,10b; R.E,10c; R.E,10d; ...).\nTùy theo chi tiết cấm, hạn chế hay chỉ dẫn mà bố trí biển tương ứng, ví dụ:'
      },
      {
        signs: ["R.E10a"],
        text: '- Để báo hiệu hết cấm đỗ xe trong khu vực, đặt biển số R.E,10a "Hết cấm đỗ xe trong khu vực";'
      },
      {
        signs: ["R.E10b"],
        text: '- Để báo hiệu hết cấm đỗ xe theo giờ trong khu vực, đặt biển số R.E,10b "Hết cấm đỗ xe theo giờ trong khu vực";'
      },
      {
        signs: ["R.E10c"],
        text: '- Để quy định hết khu vực đỗ xe, đặt biển số R.E,10c "Hết khu vực đỗ xe";'
      },
      {
        signs: ["R.E10d"],
        text: '- Để quy định hết hạn chế tốc độ tối đa trong khu vực, đặt biển số R.E,10d "Hết hạn chế tốc độ tối đa trong khu vực".'
      }
    ]
  },
  "D.21": {
    appendix: "D",
    pages: "129",
    title: 'Báo hiệu có hầm chui và kết thúc hầm chui (biển số R.E,11a; R.E,11b theo GMS)',
    blocks: [
      {
        signs: ["R.E11a"],
        text: 'a) Để chỉ dẫn đoạn đường qua hầm có áp dụng quy định giao thông riêng, đặt biển số R.E,11a "Đường hầm".'
      },
      {
        signs: ["R.E11b"],
        text: 'b) Để chỉ dẫn hết đoạn đường qua hầm, các quy định giao thông riêng không còn áp dụng, đặt biển số R.E,11b "Kết thúc đường hầm".'
      }
    ]
  },
  "C.1": {
    appendix: "C",
    pages: "98",
    title: 'Biển số W.201 (a,b) "Chỗ ngoặt nguy hiểm"',
    blocks: [
      {
        signs: [],
        text: 'a) Để báo trước sắp đến một chỗ ngoặt nguy hiểm, đặt biển số W.201 (a,b):'
      },
      {
        signs: ["W.201a"],
        text: '- Biển số W.201a chỗ ngoặt nguy hiểm vòng bên trái;'
      },
      {
        signs: ["W.201b"],
        text: '- Biển số W.201b chỗ ngoặt nguy hiểm vòng bên phải.'
      },
      {
        signs: [],
        text: 'b) Chỗ ngoặt nguy hiểm là vị trí đường cong như sau:\n- Ở vùng đồng bằng, đường cong có góc chuyển hướng lớn hơn hay bằng 45° hoặc có bán kính nhỏ hơn hay bằng 100 m.\n- Ở vùng núi, đường cong có góc ở chuyển hướng lớn hơn hay bằng 45° hoặc có bán kính nhỏ hơn hay bằng 40 m.'
      },
      {
        signs: [],
        text: 'c) Ở những vùng mà việc quan sát của người tham gia giao thông gặp khó khăn như vùng cây rậm rạp, vùng thường có sương mù thì các vị trí đường cong không phân biệt độ lớn góc ở tâm hoặc bán kính đều coi là chỗ ngoặt nguy hiểm.'
      },
      {
        signs: [],
        text: 'd) Sau đoạn thẳng dài từ 1 km trở lên thì đường cong đầu tiên không phân biệt độ lớn góc ở tâm hoặc bán kính đều coi là chỗ ngoặt nguy hiểm.'
      }
    ]
  },
  "C.1a": {
    appendix: "C",
    pages: "98",
    title: 'Biển số W.201(c,d) "Chỗ ngoặt nguy hiểm có nguy cơ lật xe"',
    blocks: [
      {
        signs: [],
        text: 'Để báo trước sắp đến chỗ ngoặt nguy hiểm có khả năng gây lật các xe có trọng tâm cao và trọng tải lớn như xe tải, xe buýt giường nằm, xe chở chất lỏng, v.v... đặt biển số W.201(c,d):'
      },
      {
        signs: ["W.201c"],
        text: '- Biển số W.201c chỗ ngoặt nguy hiểm có nguy cơ lật xe bên phải khi đường cong vòng sang trái ;'
      },
      {
        signs: ["W.201d"],
        text: '- Biển số W.201d chỗ ngoặt nguy hiểm có nguy cơ lật xe bên trái khi đường cong vòng bên phải.'
      }
    ]
  },
  "C.2": {
    appendix: "C",
    pages: "99",
    title: 'Biển số W.202(a,b) "Nhiều chỗ ngoặt nguy hiểm liên tiếp"',
    blocks: [
      {
        signs: [],
        text: 'a) Để báo trước sắp đến hai chỗ ngoặt ngược chiều nhau liên tiếp, đặt biển số W.202 (a,b):'
      },
      {
        signs: ["W.202a"],
        text: '- Biển số W.202a đặt trong trường hợp có từ 2 chỗ ngoặt, ở gần nhau trong đó có ít nhất một chỗ ngoặt nguy hiểm mà chỗ ngoặt đầu tiên hướng vòng bên trái;'
      },
      {
        signs: ["W.202b"],
        text: '- Biển số W.202b đặt trong trường hợp như biển số W.202a nhưng hướng vòng bên phải.'
      },
      {
        signs: [],
        text: 'b) Hai chỗ ngoặt gọi là gần nhau khi đoạn thẳng từ tiếp cuối của đường cong trước đến tiếp đầu của đường cong tiếp sau nhỏ hơn 160 m.'
      }
    ]
  },
  "C.3": {
    appendix: "C",
    pages: "99",
    title: 'Biển số W.203(a,b,c) "Đường bị thu hẹp"',
    blocks: [
      {
        signs: [],
        text: 'a) Để báo trước sắp đến một đoạn đường bị thu hẹp đột ngột, đặt biển số W.203 (a,b,c):'
      },
      {
        signs: ["W.203a"],
        text: '- Biển số W.203a đặt trong trường hợp đường bị thu hẹp cả hai bên;'
      },
      {
        signs: ["W.203b", "W.203c"],
        text: '- Biển số W.203b hoặc biển số W.203c đặt trong trường hợp đường bị thu hẹp về phía trái hoặc phía phải.'
      },
      {
        signs: [],
        text: 'b) Đoạn đường bị thu hẹp là đoạn đường mà phần xe chạy bị thu hẹp lại, các làn xe đi ngược chiều nhau gặp khó khăn, nguy hiểm và khả năng thông qua giảm đột ngột so với đoạn đường trước đó.'
      },
      {
        signs: [],
        text: 'c) Sau khi đặt biển số W.203 (a,b,c) nếu đường bị thu hẹp đến mức không có khả năng thông qua cho hai xe đi ngược chiều thì đặt trước vị trí thu hẹp các biển xác định quyền ưu tiên của chiều đi (biển số P.132 và biển số I.406).'
      },
      {
        signs: [],
        text: 'd) Ở tất cả những vị trí đường bị hẹp, người tham gia giao thông phải chú ý quan sát giao thông ngược chiều.\nXe đi ở chiều đường bị thu hẹp phải nhường đường cho xe đi ngược chiều.'
      },
      {
        signs: [],
        text: 'e) Nếu trước vị trí bị thu hẹp có đặt biển số P.132 thì phải nhường cho xe chạy ngược chiều; nếu đặt biển số I.406, thì xe được ưu tiên qua đường hẹp trước và xe ngược chiều có trách nhiệm chờ đợi.'
      }
    ]
  },
  "C.4": {
    appendix: "C",
    pages: "100",
    title: 'Biển số W.204 "Đường hai chiều"',
    blocks: [
      {
        signs: [],
        text: 'a) Để báo trước sắp đến đoạn đường do sửa chữa hoặc có trở ngại ở một phía đường mà phải tổ chức đi lại cho phương tiện cả hai chiều trên phía đường còn lại hoặc để báo trước đoạn đường đôi tạm thời hoặc đoạn đường có chiều xe đi và về đi chung thì đặt biển số W.204 "Đường hai chiều".'
      },
      {
        signs: [],
        text: 'b) Các đoạn đầu và cuối đường có dải phân cách giữa chuyển tiếp sang đường đi chung hai chiều hoặc khi hết đoạn đường một chiều, đặt biển số W.204.'
      }
    ]
  },
  "C.5": {
    appendix: "C",
    pages: "100",
    title: 'Biển số W.205(a,b,c,d,e) "Đường giao nhau"',
    blocks: [
      {
        signs: [],
        text: 'Để báo trước sắp đến nơi giao nhau cùng mức của các tuyến đường cùng cấp (không có đường nào ưu tiên) trên cùng một mặt bằng, đặt biển số W.205(a,b,c,d,e) "Đường giao nhau".\nBiển được đặt trước nơi đường giao nhau ở ngoài phạm vi nội thành, nội thị là chủ yếu.\nTrong nội thành, nội thị có thể châm chước không đặt biển này.'
      }
    ]
  },
  "C.6": {
    appendix: "C",
    pages: "100",
    title: 'Biển số W.206 "Giao nhau chạy theo vòng xuyến"',
    blocks: [
      {
        signs: [],
        text: 'Để báo trước nơi giao nhau có bố trí đảo an toàn ở giữa nút giao, các loại xe qua nút giao phải đi vòng xuyến quanh đảo an toàn theo chiều mũi tên, đặt biển số W.206 "Giao nhau chạy theo vòng xuyến".\nTrong nội thành, nội thị có thể không đặt biển này.'
      }
    ]
  },
  "C.7": {
    appendix: "C",
    pages: "100–101",
    title: 'Biển số W.207(a,b,c,d,e,f,g,h,i,k,l) "Giao nhau với đường không ưu tiên (đường nhánh)"',
    blocks: [
      {
        signs: [],
        text: 'a) Trên đường ưu tiên, để báo trước sắp đến nơi giao nhau với đường không ưu tiên, đặt biển số W.207(a,b,c,d,e,f,g,h,i,k,l).\nTùy theo hình dạng nơi giao nhau và hướng đường ưu tiên hay không ưu tiên để chọn kiểu biển hoặc vẽ hình dạng hình vẽ cho phù hợp với thực tế nút giao.\nTại chỗ đường giao với các ngõ, ngách, hẻm hoặc tương tự, tùy theo điều kiện giao thông có thể xem xét sử dụng biển số W.207 khi cần thiết.'
      },
      {
        signs: [],
        text: 'b) Biển số W.207(a,b,c,d,e,f,g,h,i,k,l) được đặt trước nơi đường giao nhau ở ngoài phạm vi nội thành, nội thị là chính (trong nội thành, nội thị tùy theo điều kiện thực tế để sử dụng biển cho phù hợp).\nCác xe đi trên đường có đặt biển này được quyền ưu tiên qua nơi giao nhau, chỉ phải nhường đường cho các loại xe được quyền ưu tiên theo quy định.'
      },
      {
        signs: [],
        text: 'c) Trên tất cả các nhánh đường giao với đoạn đường ưu tiên (đoạn đường nằm giữa biển số I.401 và biển số I.402) ở nơi đường giao nhau, đặt biển số W.208 "Giao nhau với đường ưu tiên".'
      },
      {
        signs: ["W.207d", "W.207e"],
        text: 'd) Khi đường ưu tiên giao với nhiều đường không ưu tiên liên tiếp với mật độ lớn thì sử dụng biển số W.207d hoặc biển số W.207e kết hợp với sử dụng biển phụ để xác định phạm vi tác dụng của biển (phạm vi đoạn đường giao với nhiều đường không ưu tiên liên tiếp).\nTrong phạm vi tác dụng của biển số W.207d và W.207e, không cần thiết phải đặt các biển số W.207 khác.'
      }
    ]
  },
  "C.8": {
    appendix: "C",
    pages: "102",
    title: 'Biển số W.208 "Giao nhau với đường ưu tiên (đường chính)"',
    blocks: [
      {
        signs: [],
        text: 'a) Trên đường không ưu tiên, để báo trước sắp đến nơi giao nhau với đường ưu tiên, đặt biển số W.208 "Giao nhau với đường ưu tiên".\nTrong nội thành, nội thị có thể không đặt biển này.'
      },
      {
        signs: [],
        text: 'b) Các xe đi trên đường có đặt biển số W.208 phải nhường đường cho xe đi trên đường ưu tiên khi qua nơi giao nhau (trừ các loại xe được quyền ưu tiên theo quy định).'
      },
      {
        signs: [],
        text: 'c) Bên dưới biển số W.208, có thể đặt biển số S.506b "Hướng đường ưu tiên" nếu ở nơi đường giao nhau đường ưu tiên thay đổi hướng (rẽ ngoặt).'
      },
      {
        signs: [],
        text: 'd) Trường hợp đặt biển số W.208 ở trong khu đông dân cư, biển được đặt trực tiếp trước vị trí giao nhau với đường ưu tiên.\nỞ ngoài khu đông dân cư, tùy theo đặt xa hay gần mà có thêm biển số S.502 "Khoảng cách đến đối tượng báo hiệu".'
      }
    ]
  },
  "C.9": {
    appendix: "C",
    pages: "102",
    title: 'Biển số W.209 "Giao nhau có tín hiệu đèn"',
    blocks: [
      {
        signs: [],
        text: 'a) Để báo trước nơi giao nhau có điều khiển giao thông bằng tín hiệu đèn trong trường hợp người tham gia giao thông khó quan sát thấy đèn để kịp thời xử lý, đặt biển số W.209 "Giao nhau có tín hiệu đèn".\nTrường hợp dễ dàng nhận biết đèn tín hiệu thì không nên đặt biển số W.209.'
      },
      {
        signs: [],
        text: 'b) Biển số W.209 có thể được dùng bổ sung hoặc thay thế cho các biển số W.205, W.206, W.207, W.208.'
      }
    ]
  },
  "C.10": {
    appendix: "C",
    pages: "102",
    title: 'Biển số W.210 "Giao nhau với đường sắt có rào chắn"',
    blocks: [
      {
        signs: [],
        text: 'Để báo trước sắp đến chỗ giao nhau giữa đường bộ và đường sắt có rào chắn (cần chắn hoặc giàn chắn), đặt biển số W.210 "Giao nhau với đường sắt có rào chắn"..'
      }
    ]
  },
  "C.11": {
    appendix: "C",
    pages: "103",
    title: 'Biển số W.211 "Giao nhau với đường sắt không có rào chắn"',
    blocks: [
      {
        signs: [],
        text: 'a) Để báo trước sắp đến chỗ giao nhau giữa đường bộ và đường sắt không có rào chắn, không có người điều khiển giao thông, đặt biển số W.211 "Giao nhau với đường sắt không có rào chắn".'
      },
      {
        signs: [],
        text: 'b) Trong trường hợp có từng đoạn đường bộ và đường sắt cùng đi chung với nhau, như cầu đi chung, đặt một trong hai biển số W.210 hoặc W.211 cho phù hợp với thực tế có hay không có rào chắn.'
      },
      {
        signs: [],
        text: 'c) Nơi đặt biển số W.211, đặt thêm biển số W.242(a,b) "Nơi đường sắt giao nhau vuông góc với đường bộ" đặt cách ray ngoài cùng của đường sắt là 10 m.'
      }
    ]
  },
  "C.12": {
    appendix: "C",
    pages: "103",
    title: 'Biển số W.212 "Cầu hẹp"',
    blocks: [
      {
        signs: [],
        text: 'Để báo trước sắp đến cầu hẹp là loại cầu có chiều rộng phần xe chạy nhỏ hơn hoặc bằng 4,50 m, đặt biển số W.212 "Cầu hẹp".\nKhi qua các cầu này lái xe phải đi chậm, quan sát, nhường nhau và dừng lại chờ ở hai đầu cầu.'
      }
    ]
  },
  "C.13": {
    appendix: "C",
    pages: "103",
    title: 'Biển số W.213 "Cầu tạm"',
    blocks: [
      {
        signs: [],
        text: 'a) Để báo trước sắp đến cầu tạm là loại cầu được làm để sử dụng tạm thời cho xe cộ qua lại, đặt biển số W.213 "Cầu tạm".'
      },
      {
        signs: [],
        text: 'b) Nếu trọng tải của cầu thấp và khổ cầu hẹp thì đặt thêm các biển số P.115 "Hạn chế trọng tải toàn bộ xe" và biển số P.118 "Hạn chế chiều ngang xe" hoặc các biển báo cần thiết khác.\nKhi gặp báo hiệu cầu tạm, người sử dụng phương tiện tham gia giao thông cần thận trọng, khi nước ngập nhất thiết không được qua cầu.'
      }
    ]
  },
  "C.14": {
    appendix: "C",
    pages: "103–104",
    title: 'Biển số W.214 "Cầu quay - cầu cất"',
    blocks: [
      {
        signs: [],
        text: 'Để báo phía trước gặp cầu quay, cầu cất là loại cầu trong từng thời gian có cắt giao thông đường bộ bằng cách quay hoặc nâng nhịp thông thuyền để cho tàu thuyền qua lại, đặt biển số W.214 "Cầu quay - cầu cất".\nCác phương tiện đi trên đường bộ phải dừng lại chờ đợi.'
      }
    ]
  },
  "C.15": {
    appendix: "C",
    pages: "104",
    title: 'Biển số W.215a "Kè, vực sâu phía trước", biển số W.215b “Kè, vực sâu bên đường phía bên phải” và biển số W.215c “Kè, vực sâu bên đường phía bên trái”',
    blocks: [
      {
        signs: [],
        text: 'Để báo trước sắp tới những vị trí có kè chắn vực sâu hoặc sông suối ở phía trước hoặc đi sát đường, cần đề phòng tình huống nguy hiểm rơi xuống vực sâu hoặc sông suối (thường có ở những chỗ ngoặt nguy hiểm), đặt biển số W.215a "Kè, vực sâu phía trước" hoặc biển số W.215b “Kè, vực sâu bên đường phía bên phải” hoặc biển số W.215c “Kè, vực sâu bên đường phía bên trái”.\nTrong trường hợp đường đã có tường bảo vệ, hộ lan thì không nhất thiết đặt biển này.'
      }
    ]
  },
  "C.16": {
    appendix: "C",
    pages: "104",
    title: 'Biển số W.216a "Đường ngầm" và biển số W.216b “Đường ngầm có nguy cơ lũ quét”',
    blocks: [
      {
        signs: [],
        text: 'a) Để báo trước những vị trí có đường ngầm (đường tràn) phải đặt biển số W.216a "Đường ngầm".\nTrường hợp đường ngầm thường xuyên có lũ quét phải đặt biển số W.216b “Đường ngầm có nguy cơ lũ quét”.\nKhi cần thiết thì đặt thêm biển phụ có chữ “LŨ” bên dưới biển này.'
      },
      {
        signs: [],
        text: 'b) Đường ngầm là những đoạn đường vượt qua sông, suối, khe cạn mà nước có thể chảy tràn qua thường xuyên hoặc khi có lũ.'
      },
      {
        signs: [],
        text: 'c) Ở hai đầu đường ngầm phải đặt cột báo mức nước (cột thủy chí).'
      }
    ]
  },
  "C.17": {
    appendix: "C",
    pages: "104–105",
    title: 'Biển số W.217 "Bến phà"',
    blocks: [
      {
        signs: [],
        text: 'Để báo trước sắp đến bến phà, phải đặt biển số W.217 "Bến phà".\nNgười tham gia giao thông phải tuân theo nội quy bến phà.'
      }
    ]
  },
  "C.18": {
    appendix: "C",
    pages: "105",
    title: 'Biển số W.218 "Cửa chui"',
    blocks: [
      {
        signs: [],
        text: 'Để báo trước sắp đến đường có cổng chắn ngang, kiểu cổng như cổng thành, cầu vượt đường bộ dạng cầu vòm, v.v... mà có ảnh hưởng đến giao thông, đặt biển số W.218 "Cửa chui".'
      }
    ]
  },
  "C.19": {
    appendix: "C",
    pages: "105",
    title: 'Biển số W.219 "Dốc xuống nguy hiểm"',
    blocks: [
      {
        signs: [],
        text: 'a) Để báo trước sắp tới đoạn đường xuống dốc nguy hiểm, đặt biển số W.219 "Dốc xuống nguy hiểm".'
      },
      {
        signs: [],
        text: 'b) Con số ghi trong biển chỉ độ dốc thực tế tính bằng % làm tròn không có số thập phân.\nChiều dài của đoạn dốc được chỉ dẫn bằng biển số S.501 "Phạm vi tác dụng của biển" đặt bên dưới biển chính.'
      },
      {
        signs: [],
        text: 'c) Những vị trí xuống dốc nguy hiểm là:\n- Độ dốc từ 6% trở lên và chiều dài dốc trên 600 m;\n- Độ dốc từ 10% trở lên và chiều dài dốc trên 140 m;\nNgười lái các phương tiện phải lựa chọn phương thức chạy xe cho phù hợp để xe xuống dốc một cách thuận lợi, an toàn.'
      }
    ]
  },
  "C.20": {
    appendix: "C",
    pages: "105–106",
    title: 'Biển số W.220 "Dốc lên nguy hiểm"',
    blocks: [
      {
        signs: [],
        text: 'a) Để báo trước sắp tới đoạn đường lên dốc nguy hiểm, đặt biển số W.220 "Dốc lên nguy hiểm".'
      },
      {
        signs: [],
        text: 'b) Con số ghi trong biển chỉ độ dốc thực tế tính bằng %, làm tròn đến %.\nChiều dài của đoạn dốc được chỉ dẫn bằng biển số S.501 "Phạm vi tác dụng của biển" đặt bên dưới biển chính.'
      },
      {
        signs: [],
        text: 'c) Những vị trí lên dốc nguy hiểm là:\n- Độ dốc từ 6% trở lên và chiều dài dốc trên 600 m;\n- Độ dốc từ 10% trở lên và chiều dài dốc trên 140 m;\nNgười lái các phương tiện phải lựa chọn phương thức chạy xe cho phù hợp để xe lên dốc một cách thuận lợi, an toàn.'
      }
    ]
  },
  "C.21": {
    appendix: "C",
    pages: "106",
    title: 'Biển số W.221(a,b) "Đường không bằng phẳng"',
    blocks: [
      {
        signs: [],
        text: 'Để báo trước sắp tới đoạn đường có mặt đường không bằng phẳng, lồi lõm, v.v... xe chạy với tốc độ cao sẽ nguy hiểm, đặt biển số W.221 (a,b):'
      },
      {
        signs: ["W.221a"],
        text: '- Biển số W.221a "Đường lồi lõm" đặt trong trường hợp đường đang tốt, xe chạy nhanh lại đột ngột chuyển sang những đoạn lồi lõm, gập ghềnh, ổ gà, lượn sóng;\n- Những đoạn đường khi xe chỉ chạy được tốc độ dưới 50 km/h hoặc khi bố trí vạch sơn giảm tốc thì không phải đặt biển số W.221a trong trường hợp trên.\n- Chiều dài của đoạn đường không bằng phẳng được chỉ dẫn bằng biển số S.501 "Phạm vi tác dụng của biển" đặt bên dưới biển chính.'
      },
      {
        signs: ["W.221b"],
        text: '- Biển số W.221b báo hiệu đoạn "Đường có gồ giảm tốc" để cảnh báo xe đi chậm trước khi qua những điểm có gồ giảm tốc phía trước hoặc những vị trí tiếp giáp với đầu cầu, cống bị lún, võng;'
      }
    ]
  },
  "C.22": {
    appendix: "C",
    pages: "106",
    title: 'Biển số W.222a "Đường trơn" và Biển số W.222b "Lề đường nguy hiểm"',
    blocks: [
      {
        signs: ["W.222a"],
        text: 'a) Để báo trước sắp tới đoạn đường có thể xảy ra trơn trượt đặc biệt là khi thời tiết xấu, mưa phùn, đặt biển số W.222a báo hiệu "Đường trơn".\nKhi gặp biển này, tốc độ xe chạy phải giảm phù hợp và người tham gia giao thông phải thận trọng.'
      },
      {
        signs: ["W.222b"],
        text: 'b) Để báo những nơi lề đường không ổn định, khi xe đi vào dễ gây văng đất đá hoặc bánh xe quay tại chỗ, đặt biển số W.222b "Lề đường nguy hiểm".'
      }
    ]
  },
  "C.23": {
    appendix: "C",
    pages: "107",
    title: 'Biển số W.223(a,b) "Vách núi nguy hiểm"',
    blocks: [
      {
        signs: [],
        text: 'Để báo hiệu đường đi sát vách núi, đặt biển báo nguy hiểm số W.223(a,b) "Vách núi nguy hiểm".\nBiển dùng để báo nguy hiểm cho người tham gia giao thông phải cẩn thận.\nBiển đặt ở nơi sắp vào đoạn đường đi sát vách núi vừa hẹp vừa hạn chế tầm nhìn.\nKhi dùng biển cần chú ý vách núi nằm ở bên trái hay bên phải đường để đặt biển W.223a hoặc biển W.223b cho phù hợp.'
      }
    ]
  },
  "C.24": {
    appendix: "C",
    pages: "107",
    title: 'Biển số W.224 "Đường người đi bộ cắt ngang"',
    blocks: [
      {
        signs: [],
        text: 'a) Để báo trước sắp tới phần đường dành cho người đi bộ sang qua đường, đặt biển số W.224 "Đường người đi bộ cắt ngang".\nGặp biển này các xe phải giảm tốc độ, nhường ưu tiên cho người đi bộ và chỉ được chạy xe khi không gây nguy hiểm cho người đi bộ.'
      },
      {
        signs: [],
        text: 'b) Phần đường dành cho người đi bộ cắt ngang tại nơi đường giao nhau, trong nội thành, nội thị nơi người qua lại nhiều phải được sơn kẻ vạch đường dành cho người đi bộ.'
      },
      {
        signs: [],
        text: 'c) Không cần phải đặt biển này tại các đoạn đường qua khu đông dân cư nếu người tham gia giao thông dễ thấy được phần đường sang ngang của người đi bộ, khi tốc độ hạn chế tối đa dưới 50 km/h hoặc tại vị trí này có hệ thống đèn điều khiển giao thông.'
      }
    ]
  },
  "C.25": {
    appendix: "C",
    pages: "107",
    title: 'Biển số W.225 "Trẻ em"',
    blocks: [
      {
        signs: [],
        text: 'a) Để báo trước là gần đến đoạn đường thường có trẻ em đi ngang qua hoặc tụ tập trên đường như ở vườn trẻ, trường học, câu lạc bộ, đặt biển số W.225 "Trẻ em".'
      },
      {
        signs: [],
        text: 'b) Chiều dài của đoạn đường này được chỉ dẫn bằng biển số S.501 "Phạm vi tác dụng của biển" đặt bên dưới biển chính.'
      },
      {
        signs: [],
        text: 'c) Gặp biển này, người tham gia giao thông phải đi chậm và thận trọng đề phòng khả năng xuất hiện và di chuyển bất ngờ của trẻ em trên mặt đường.'
      }
    ]
  },
  "C.26": {
    appendix: "C",
    pages: "108",
    title: 'Biển số W.226 "Đường người đi xe đạp cắt ngang"',
    blocks: [
      {
        signs: [],
        text: 'Để báo trước là gần tới vị trí thường có người đi xe đạp từ những đường nhỏ cắt ngang qua hoặc từ đường dành cho xe đạp đi nhập vào đường ô tô, đặt biển số W.226 "Đường người đi xe đạp cắt ngang".'
      }
    ]
  },
  "C.27": {
    appendix: "C",
    pages: "108",
    title: 'Biển số W.227 "Công trường"',
    blocks: [
      {
        signs: [],
        text: 'Để báo trước gần tới đoạn đường đang tiến hành thi công sửa chữa, cải tạo, nâng cấp có người và máy móc đang làm việc trên mặt đường, đặt biển số W.227 báo hiệu "Công trường".\nKhi gặp biển báo này tốc độ xe chạy phải giảm cho thích hợp, không gây nguy hiểm cho người và máy móc trên đoạn đường đó.'
      }
    ]
  },
  "C.28": {
    appendix: "C",
    pages: "108–109",
    title: 'Biển số W.228(a,b) "Đá lở" và biển số W.228c "Sỏi đá bắn lên" và biển số W.228d "Nền đường yếu"',
    blocks: [
      {
        signs: ["W.228a", "W.228b"],
        text: 'a) Để báo trước gần tới đoạn đường có hiện tượng đất đá từ trên ta luy dương sụt lở bất ngờ gây nguy hiểm cho xe cộ và người đi đường, đặc biệt là ở những đoạn đường miền núi, đặt biển số W.228 (a,b) "Đá lở".\nChiều dài của đoạn nguy hiểm, sử dụng biển số S.501 "Phạm vi tác dung của biển" đặt dưới biển chính.\nKhi sử dụng biển này phải căn cứ thực tế mà đặt biển số W.228a hoặc biển số W.228b cho phù hợp.\n\nGặp biển này, người tham gia giao thông phải chú ý; đặc biệt khi thời tiết xấu, hạn chế tầm nhìn, không dừng hay đỗ xe trong khu vực đá lở sau những trận mưa lớn.'
      },
      {
        signs: ["W.228c"],
        text: 'b) Để báo trước nơi có kết cấu mặt đường rời rạc, khi phương tiện đi qua, làm cho các viên đá, sỏi băng lên gây nguy hiểm và mất an toàn cho người và phương tiện tham gia giao thông, đặt biển số W.228c "Sỏi đá bắn lên".'
      },
      {
        signs: ["W.228d"],
        text: 'c) Để cảnh báo những đoạn nền đường yếu, đoạn đường đang theo dõi lún mà việc vận hành xe ở tốc độ cao có thể gây nguy hiểm, đặt biển số W.228d “Nền đường yếu”.\nLái xe cần chú ý giảm tốc độ hợp lý.'
      }
    ]
  },
  "C.29": {
    appendix: "C",
    pages: "109",
    title: 'Biển số W.229 "Dải máy bay lên xuống"',
    blocks: [
      {
        signs: [],
        text: 'Để báo trước đoạn đường ở vùng sát đường băng sân bay và cắt ngang qua hướng máy bay lên xuống ở độ cao không lớn, đặt biển số W.229 "Dải máy bay lên xuống".\nNếu cần thiết, tại những vị trí này phải điều khiển giao thông bằng tín hiệu cờ và đèn đỏ hoặc hiệu lệnh bằng tay của người chỉ huy giao thông.'
      }
    ]
  },
  "C.30": {
    appendix: "C",
    pages: "109",
    title: 'Biển số W.230 "Gia súc"',
    blocks: [
      {
        signs: [],
        text: 'Để báo trước gần tới đoạn đường thường có gia súc thả rông hoặc lùa qua ngang đường, đường ở vùng đồng cỏ của nông trường chăn nuôi, vùng thảo nguyên ..., đặt biển số W.230 "Gia súc".\nNgười tham gia giao thông có trách nhiệm đi chậm, quan sát và dừng lại bảo đảm cho gia súc có thể qua đường không bị nguy hiểm.'
      }
    ]
  },
  "C.31": {
    appendix: "C",
    pages: "109",
    title: 'Biển số W.231 "Thú rừng vượt qua đường"',
    blocks: [
      {
        signs: [],
        text: 'Để báo trước gần tới đoạn đường thường có thú rừng qua đường như đường đi qua rừng hay khu vực bảo tồn thiên nhiên cấm săn bắn, đặt biển số W.231 "Thú rừng vượt qua đường".\nChiều dài của đoạn đường này được chỉ dẫn bằng biển số S.501 "Phạm vi tác dụng của biển" đặt bên dưới biển chính, người tham gia giao thông phải đi chậm, chú ý quan sát hai bên đường và thận trọng đề phòng tai nạn.'
      }
    ]
  },
  "C.32": {
    appendix: "C",
    pages: "110",
    title: 'Biển số W.232 "Gió ngang"',
    blocks: [
      {
        signs: [],
        text: 'a) Để báo trước gần tới đoạn đường thường có gió ngang thổi mạnh gây nguy hiểm, đặt biển số W.232 "Gió ngang".\nNgười tham gia giao thông cần phải điều chỉnh tốc độ xe chạy cho thích hợp, đề phòng gió thổi mạnh gây lật xe.'
      },
      {
        signs: [],
        text: 'b) Biển này chỉ đặt ngoài phạm vi thành phố, khu đông dân cư.\nTại vị trí nguy hiểm nên đặt thiết bị đo gió để những người tham gia giao thông biết được hướng và cường độ gió.'
      }
    ]
  },
  "C.33": {
    appendix: "C",
    pages: "110",
    title: 'Biển số W.233 "Nguy hiểm khác"',
    blocks: [
      {
        signs: [],
        text: 'Nếu trên đường có những nguy hiểm mà không thể vận dụng được các kiểu biển từ biển số W.201a đến biển số W.232 theo quy định từ phần C.1 đến phần C.32 Phụ lục này, đặt biển số W.233 "Nguy hiểm khác".'
      }
    ]
  },
  "C.34": {
    appendix: "C",
    pages: "110",
    title: 'Biển số W.234 "Giao nhau với đường hai chiều"',
    blocks: [
      {
        signs: [],
        text: 'Trên đường một chiều, để báo trước sắp đến vị trí giao nhau với đường hai chiều, đặt biển số W.234 "Giao nhau với đường hai chiều".\nTrong nội thành, nội thị có thể không đặt biển này.'
      }
    ]
  },
  "C.35": {
    appendix: "C",
    pages: "110",
    title: 'Biển số W.235 "Đường đôi"',
    blocks: [
      {
        signs: [],
        text: 'Để báo trước sắp đến đoạn đường có chiều đi và chiều về phân biệt bằng dải phân cách cứng, đặt biển số W.235 "Đường đôi".\nTrong nội thành, nội thị có thể không đặt biển này.'
      }
    ]
  },
  "C.36": {
    appendix: "C",
    pages: "111",
    title: 'Biển số W.236 " Kết thúc đường đôi"',
    blocks: [
      {
        signs: [],
        text: 'Để báo trước sắp kết thúc đoạn đường có chiều đi và chiều về phân biệt bằng dải phân cách cứng, đặt biển số W.236 "Kết thúc đường đôi".\nĐường hai chiều được phân chia bằng vạch sơn không phải đặt biển này.\nTrong nội thành, nội thị có thể không đặt biển này.'
      }
    ]
  },
  "C.37": {
    appendix: "C",
    pages: "111",
    title: 'Biển số W.237 "Cầu vồng"',
    blocks: [
      {
        signs: [],
        text: 'Dùng để nhắc nhở lái xe phải thận trọng.\nBiển đặt ở trên đoạn đường sắp đến công trình có độ vồng lớn ảnh hưởng tới tầm nhìn.'
      }
    ]
  },
  "C.38": {
    appendix: "C",
    pages: "111",
    title: 'Biển số W.238 "Đường cao tốc phía trước"',
    blocks: [
      {
        signs: [],
        text: 'Biển số W.238 được đặt trên đường nhánh nhập vào đường cao tốc để báo cho các phương tiện đi trên đường này biết có "Đường cao tốc phía trước".'
      }
    ]
  },
  "C.39": {
    appendix: "C",
    pages: "111",
    title: 'Biển số W.239a "Đường cáp điện ở phía trên"; Biển số W.239b "Chiều cao tĩnh không thực tế"',
    blocks: [
      {
        signs: ["W.239a"],
        text: 'a) Ở những nơi có đường dây điện cắt ngang phía trên tuyến đường, đặt biển số W.239a "Đường cáp điện ở phía trên" và kèm theo biển số S.509a "Chiều cao an toàn" ở phía dưới.'
      },
      {
        signs: ["W.239b"],
        text: 'Để báo chiều cao tĩnh không thực tế của các vị trí có khoảng cách từ điểm cao nhất của mặt đường đến điểm thấp nhất của chướng ngại vật bị giới hạn phải đặt biển W.239b “Chiều cao tĩnh không thực tế”.'
      },
      {
        signs: [],
        text: 'b) Biển được đặt phía bên phải cho cả hai chiều đường xe chạy.'
      },
      {
        signs: [],
        text: 'c) Khi chiều cao an toàn > 5,5 m không phải đặt biển W.239(a, b), ngoại trừ các trường hợp các đoạn đường có yêu cầu khai thác đặc biệt\n\nChiều cao an toàn: là chiều cao từ điểm võng tĩnh thấp nhất ở trạng thái võng cực đại đến điểm cao nhất của công trình trừ đi chiều cao phóng điện an toàn theo cấp điện.\n\nChiều cao tĩnh không thực tế: là khoảng cách từ điểm cao nhất của mặt đường đến điểm thấp nhất của chướng ngại vật.'
      }
    ]
  },
  "C.40": {
    appendix: "C",
    pages: "112",
    title: 'Biển số W.240 "Đường hầm"',
    blocks: [
      {
        signs: [],
        text: 'Để nhắc lái xe chú ý chuẩn bị đi vào hầm đường bộ, đặt biển số W.240 "Đường hầm".'
      }
    ]
  },
  "C.41": {
    appendix: "C",
    pages: "112",
    title: 'Biển số W.241 "Ùn tắc giao thông"',
    blocks: [
      {
        signs: [],
        text: 'Để báo đoạn đường hay xảy ra ùn tắc giao thông, đặt biển số W.241 "Ùn tắc giao thông".'
      }
    ]
  },
  "C.42": {
    appendix: "C",
    pages: "112",
    title: 'Biển số W.242 (a,b) "Nơi đường sắt giao vuông góc với đường bộ"',
    blocks: [
      {
        signs: [],
        text: 'Để bổ sung cho biển số W.211 "Giao nhau với đường sắt không có rào chắn", đặt biển số W.242(a,b) để chỉ chỗ đường sắt giao vuông góc đường bộ.\nBiển đặt trên đường bộ cách ray gần nhất của đường sắt 10 m.'
      },
      {
        signs: ["W.242a"],
        text: 'Nếu tại chỗ giao nhau, đường sắt chỉ có một cặp đường ray cắt ngang đường bộ thì đặt biển số W.242a.'
      },
      {
        signs: ["W.242b"],
        text: 'Nếu tại chỗ giao nhau, đường sắt có từ hai cặp đường ray trở lên cắt ngang đường bộ thì đặt biển số W.242b.'
      }
    ]
  },
  "C.43": {
    appendix: "C",
    pages: "112–113",
    title: 'Biển số W.243 (a,b,c)"Nơi đường sắt giao không vuông góc với đường bộ"',
    blocks: [
      {
        signs: [],
        text: 'Để báo trước sắp đến vị trí giao cắt đường bộ với đường sắt cùng mức, không vuông góc và không có người gác, không có rào chắn, đặt biển số W.243 "Nơi đường sắt giao không vuông góc với đường bộ".\nBiển được đặt ở phía dưới biển số W.211 “Giao nhau với đường sắt không có rào chắn”.\nBáo hiệu đường sắt giao cắt không vuông góc với đường bộ gồm có 3 biển: biển số W.243a đặt ở nơi cách ray gần nhất nơi giao đường sắt 50 m, biển số W.243b và biển số W.243c đặt cách ray gần nhất nơi giao đường sắt 100 m và 150 m.'
      }
    ]
  },
  "C.44": {
    appendix: "C",
    pages: "113",
    title: 'Biển số W.244 "Đoạn đường hay xảy ra tai nạn"',
    blocks: [
      {
        signs: [],
        text: 'Dùng để cảnh báo nguy hiểm đoạn đường phía trước thường xảy ra tai nạn để lái xe cần đặc biệt chú ý, đặt biển số W.244 "Đoạn đường hay xảy ra tai nạn".\nBiển được đặt ở vị trí thích hợp nơi sắp vào đoạn đường thường xảy ra tai nạn.'
      }
    ]
  },
  "C.45": {
    appendix: "C",
    pages: "113",
    title: 'Biển số W.245 (a,b) "Đi chậm"',
    blocks: [
      {
        signs: [],
        text: 'Dùng để nhắc lái xe giảm tốc độ đi chậm, đặt biển số W.245 (a,b) "Đi chậm".\nBiển đặt ở vị trí thích hợp trước khi đến đoạn đường yêu cầu đi chậm.'
      },
      {
        signs: ["W.245b"],
        text: 'Đối với các tuyến đường đối ngoại, bắt buộc dùng biển số W.245b.'
      }
    ]
  },
  "C.46": {
    appendix: "C",
    pages: "114",
    title: 'Biển số W.246 (a,b,c)"Chú ý chướng ngại vật"',
    blocks: [
      {
        signs: [],
        text: 'Dùng để báo trước cho lái xe biết phía trước có chướng ngại vật, xe cần giảm tốc độ và đi theo chỉ dẫn trên biển báo, đặt biển số W.246a "Chú ý chướng ngại vật - Vòng tránh ra hai bên", biển số W.246b "Chú ý chướng ngại vật - Vòng tránh sang bên trái” và biển số W.246c "Chú ý chướng ngại vật - Vòng tránh sang bên phải”.\nBiển này đặt ở vị trí thích hợp trước khi đến đoạn đường có chướng ngại vật.'
      }
    ]
  },
  "C.47": {
    appendix: "C",
    pages: "114",
    title: 'Biển số W.247 "Chú ý xe đỗ"',
    blocks: [
      {
        signs: [],
        text: 'a) Để cảnh báo có các loại xe ô tô, máy kéo, rơ-moóc hoặc sơ-mi rơ moóc được kéo bởi xe ô tô hoặc ô tô đầu kéo, xe máy chuyên dùng đang đỗ chiếm một phần đường xe chạy, đặt trên mặt đường biển số W.247 “Chú ý xe đỗ”, biển được đặt cách xe phía trước và phía sau xe (theo chiều đi) tối thiểu 5 m;'
      },
      {
        signs: [],
        text: 'b) Đối với đường một chiều, chỉ đặt một biển sau xe (hoặc đoàn xe) đỗ.'
      },
      {
        signs: [],
        text: 'c) Đối với đoàn xe gồm nhiều xe cùng đỗ, chỉ đặt biển này ở phía trước xe đầu và sau xe cuối của đoàn xe trên đường hai làn xe.'
      },
      {
        signs: [],
        text: 'd) Biển đặt trực tiếp trên mặt đường.'
      }
    ]
  },
};

const SIGN_MAP = {
  "P.101": "B.1",
  "P.102": "B.2",
  "P.103a": "B.3",
  "P.103b": "B.3",
  "P.103c": "B.3",
  "P.104": "B.4",
  "P.105": "B.5",
  "P.106a": "B.6",
  "P.106b": "B.6",
  "P.106c": "B.6",
  "P.107": "B.7",
  "P.107a": "B.7a",
  "P.107b": "B.7b",
  "P.108": "B.8",
  "P.108a": "B.8a",
  "P.109": "B.9",
  "P.110a": "B.10",
  "P.110b": "B.10",
  "P.111a": "B.11",
  "P.111b": "B.11",
  "P.111c": "B.11",
  "P.111d": "B.11",
  "P.112": "B.12",
  "P.113": "B.13",
  "P.114": "B.14",
  "P.115": "B.15",
  "P.116": "B.16",
  "P.117": "B.17",
  "P.118": "B.18",
  "P.119": "B.19",
  "P.120": "B.20",
  "P.121": "B.21",
  "P.123a": "B.23",
  "P.123b": "B.23",
  "P.124a_1": "B.24",
  "P.124a_2": "B.24",
  "P.124b_1": "B.24",
  "P.124b_2": "B.24",
  "P.124c": "B.24",
  "P.124d": "B.24",
  "P.124e": "B.24",
  "P.124f": "B.24",
  "P.125": "B.25",
  "P.126": "B.26",
  "P.127": "B.27",
  "P.127a": "B.27a",
  "P.127b": "B.27b",
  "P.127c": "B.27c",
  "DP.127a": "B.27d",
  "DP.127b": "B.27d",
  "DP.127c": "B.27d",
  "P.128": "B.28",
  "P.129": "B.29",
  "P.130": "B.30",
  "P.131a": "B.31",
  "P.131b": "B.31",
  "P.131c": "B.31",
  "P.132": "B.32",
  "DP.133": "B.33",
  "DP.134": "B.34",
  "DP.135": "B.35",
  "P.136": "B.36",
  "P.137": "B.37",
  "P.138": "B.38",
  "P.139": "B.39",
  "P.140": "B.40",
  "R.122": "D.1",
  "R.301a": "D.1a",
  "R.301b": "D.1a",
  "R.301c": "D.1a",
  "R.301d": "D.1a",
  "R.301e": "D.1a",
  "R.301f": "D.1a",
  "R.301g": "D.1a",
  "R.301h": "D.1a",
  "R.302a": "D.2",
  "R.302b": "D.2",
  "R.302c": "D.2",
  "R.303": "D.3",
  "R.304": "D.4",
  "R.305": "D.5",
  "R.306": "D.6",
  "R.307": "D.7",
  "R.308a": "D.8",
  "R.308b": "D.8",
  "R.309": "D.9",
  "R.310a": "D.10",
  "R.310b": "D.10",
  "R.310c": "D.10",
  "R.403a": "D.11",
  "R.403b": "D.11",
  "R.403c": "D.11",
  "R.403d": "D.11",
  "R.403e": "D.11",
  "R.403f": "D.11",
  "R.403g": "D.11",
  "R.403h": "D.11",
  "R.403k": "D.11",
  "R.404a": "D.12",
  "R.404b": "D.12",
  "R.404c": "D.12",
  "R.404d": "D.12",
  "R.404e": "D.12",
  "R.404f": "D.12",
  "R.404g": "D.12",
  "R.404h": "D.12",
  "R.404k": "D.12",
  "R.411": "D.13",
  "R.412a": "D.14",
  "R.412b": "D.14",
  "R.412c": "D.14",
  "R.412d": "D.14",
  "R.412e": "D.14",
  "R.412f": "D.14",
  "R.412g": "D.14",
  "R.412h": "D.14",
  "R.412i": "D.15",
  "R.412j": "D.15",
  "R.412k": "D.15",
  "R.412l": "D.15",
  "R.412m": "D.15",
  "R.412n": "D.15",
  "R.412o": "D.15",
  "R.412p": "D.15",
  "R.415a": "D.16",
  "R.415b": "D.16",
  "R.420": "D.17",
  "R.421": "D.18",
  "R.E9a": "D.19",
  "R.E9b": "D.19",
  "R.E9c": "D.19",
  "R.E9d": "D.19",
  "R.E10a": "D.20",
  "R.E10b": "D.20",
  "R.E10c": "D.20",
  "R.E10d": "D.20",
  "R.E11a": "D.21",
  "R.E11b": "D.21",
  "W.201a": "C.1",
  "W.201b": "C.1",
  "W.201c": "C.1a",
  "W.201d": "C.1a",
  "W.202a": "C.2",
  "W.202b": "C.2",
  "W.203a": "C.3",
  "W.203b": "C.3",
  "W.203c": "C.3",
  "W.204": "C.4",
  "W.205a": "C.5",
  "W.205b": "C.5",
  "W.205c": "C.5",
  "W.205d": "C.5",
  "W.205e": "C.5",
  "W.206": "C.6",
  "W.207a": "C.7",
  "W.207b": "C.7",
  "W.207c": "C.7",
  "W.207d": "C.7",
  "W.207e": "C.7",
  "W.207f": "C.7",
  "W.207g": "C.7",
  "W.207h": "C.7",
  "W.207i": "C.7",
  "W.207k": "C.7",
  "W.207l": "C.7",
  "W.208": "C.8",
  "W.209": "C.9",
  "W.210": "C.10",
  "W.211a": "C.11",
  "W.212": "C.12",
  "W.213": "C.13",
  "W.214": "C.14",
  "W.215a": "C.15",
  "W.215b": "C.15",
  "W.215c": "C.15",
  "W.216a": "C.16",
  "W.216b": "C.16",
  "W.217": "C.17",
  "W.218": "C.18",
  "W.219": "C.19",
  "W.220": "C.20",
  "W.221a": "C.21",
  "W.221b": "C.21",
  "W.222a": "C.22",
  "W.222b": "C.22",
  "W.223a": "C.23",
  "W.223b": "C.23",
  "W.224": "C.24",
  "W.225": "C.25",
  "W.226": "C.26",
  "W.227": "C.27",
  "W.228a": "C.28",
  "W.228b": "C.28",
  "W.228c": "C.28",
  "W.228d": "C.28",
  "W.229": "C.29",
  "W.230": "C.30",
  "W.231": "C.31",
  "W.232": "C.32",
  "W.233": "C.33",
  "W.234": "C.34",
  "W.235": "C.35",
  "W.236": "C.36",
  "W.237": "C.37",
  "W.238": "C.38",
  "W.239a": "C.39",
  "W.239b": "C.39",
  "W.240": "C.40",
  "W.241": "C.41",
  "W.242a": "C.42",
  "W.242b": "C.42",
  "W.243a": "C.43",
  "W.243b": "C.43",
  "W.243c": "C.43",
  "W.244": "C.44",
  "W.245a": "C.45",
  "W.245b": "C.45",
  "W.246a": "C.46",
  "W.246b": "C.46",
  "W.246c": "C.46",
  "W.247": "C.47",
};
