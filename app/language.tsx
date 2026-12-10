"use client";

import {
    Children,
    cloneElement,
    createContext,
    isValidElement,
    useCallback,
    useContext,
    useEffect,
    useSyncExternalStore,
    type ReactNode,
} from "react";

export type Language = "vi" | "en";

type LanguageContextValue = {
    language: Language;
    setLanguage: (language: Language) => void;
};

const STORAGE_KEY = "portfolio-language";
const USER_CHOICE_KEY = "portfolio-language-user-choice";
const CHANGE_EVENT = "portfolio-language-change";

const translations: Record<string, string> = {
    "Trang chủ": "Home",
    "Giới Thiệu": "About",
    "Giới thiệu": "About",
    "Kỹ Năng": "Skills",
    "Kỹ năng": "Skills",
    "mềm.": "soft skills.",
    "Gắn kết": "Connection",
    "Năng lực cá nhân": "Personal Skills",
    "Kỹ năng chuyên môn": "Technical Skills",
    "Kỹ năng mềm": "Soft Skills",
    "Dự Án": "Projects",
    "Dự án": "Projects",
    "Hoạt động": "Activities",
    "Hoạt Động": "Activities",
    "Cộng Đồng & Đóng Góp": "Community & Contribution",
    "Hoạt động ngoại khóa": "Extracurricular Activities",
    "Hoạt động học thuật": "Academic Activities",
    "Liên hệ": "Contact",
    "Blog": "Blog",
    "Về đầu trang": "Back to top",
    "Navigation": "Navigation",
    "Kết nối": "Connect",
    "Email": "Email",
    "Phone": "Phone",
    "Location": "Location",
    "Huế, Việt Nam": "Hue, Vietnam",
    "Một góc nhỏ nơi mình chia sẻ hành trình học tập, trải nghiệm và những điều tích cực trên con đường phát triển bản thân 🌸":
        "A little space where I share my learning journey, experiences, and positive moments along the way 🌸",
    "Xin chào, mình là": "Hello, I'm",
    "Mình là sinh viên Công nghệ Thông tin, yêu thích tìm hiểu công nghệ và những điều mới mẻ trong quá trình học tập.":
        "I am an Information Technology student who enjoys exploring technology and discovering new things as I learn.",
    "Mình thích ghi lại những gì mình học được, những trải nghiệm nho nhỏ và cả những suy nghĩ trên hành trình trưởng thành của bản thân.":
        "I enjoy documenting what I learn, the little experiences I have, and my thoughts as I grow.",
    "Hy vọng những chia sẻ này sẽ phần nào giúp bạn có thêm động lực và một góc nhìn mới trên con đường của riêng mình 😊":
        "I hope these stories bring you a little inspiration and a fresh perspective on your own journey 😊",
    "Không có khó khăn nào là mãi mãi. Chỉ cần bạn kiên trì, mọi thứ rồi sẽ ổn":
        "No hardship lasts forever. Stay persistent, and things will work out.",
    "“Không có khó khăn nào là mãi mãi. Chỉ cần bạn kiên trì, mọi thứ rồi sẽ ổn”":
        "“No hardship lasts forever. Stay persistent, and things will work out.”",
    "Nguyễn Khánh Linh": "Khanh Linh Nguyen",
    "NGUYỄN KHÁNH LINH": "Khanh Linh Nguyen",
    "Hành trình không ngừng nỗ lực khẳng định bản thân của Khánh Linh":
        "Khanh Linh's ongoing journey of growth and self-discovery",
    "& Dấu ấn": "& Milestones",
    "📜 Xem toàn bộ hồ sơ": "📜 View full record",
    "Kết nối cùng Khánh Linh": "Connect with Khanh Linh",
    "với mình": "me",
    "Gửi lời nhắn": "Send a message",
    "Họ và tên": "Full name",
    "Tên của bạn...": "Your name...",
    "Email / SĐT": "Email / Phone",
    "Email/SĐT của bạn...": "Your email/phone...",
    "Nội dung": "Message",
    "Bạn đang nghĩ gì?": "What would you like to say?",
    "Kết nối với mình": "Get in touch",
    "Mọi ý tưởng lớn đều bắt đầu từ một cuộc trò chuyện nhỏ. Hãy kết nối để chúng ta cùng tạo nên những giá trị bền vững!":
        "Every great idea begins with a small conversation. Let's connect and create something meaningful together!",
    "Rất vui được kết nối và cùng bạn chia sẻ, học hỏi những điều mới trên hành trình phía trước.":
        "I'd love to connect, share, and learn new things with you along the way.",
    "\"Rất vui được kết nối và cùng bạn chia sẻ, học hỏi những điều mới trên hành trình phía trước.\"":
        "\"I'd love to connect, share, and learn new things with you along the way.\"",
    "“Không chỉ học tập, mình còn": "“Beyond academics, I also",
    "qua những trải nghiệm và giá trị mang lại cho cộng đồng.”":
        "through experiences and the value I bring to my community.”",
    "Bắt đầu từ một lời chào,": "It starts with a hello,",
    "\"Bắt đầu từ một lời chào,": "\"It starts with a hello,",
    "mình cùng kết nối nhé 💕": "let's connect 💕",
    "Đóng lại nè": "Close",
    "Bạn ơi, cho mình biết tên của bạn trước nhé! ✨": "Please enter your name first! ✨",
    "Chào": "Hello,",
    "nhé!": "!",
    "Switch to English": "Switch to English",
    "Chuyển sang tiếng Việt": "Switch to Vietnamese",
    "Cảm ơn bạn đã gửi lời nhắn cho Linh. Mình đã nhận được thông tin và sẽ phản hồi bạn thật sớm qua":
        "Thank you for sending Linh a message. I have received it and will get back to you soon at",
    "tin nhắn": "your message",
    "Chúc bạn một ngày ngập nắng! 🌸": "Wishing you a bright and lovely day! 🌸",
    "Hành trình": "Journey",
    "Cô gái Công nghệ từ Cố đô": "A Tech Enthusiast from the Ancient Capital",
    "Mình là sinh viên năm cuối chuyên ngành Khoa học Máy tính tại ĐH Khoa học Huế. Với mình, lập trình không chỉ là những dòng code khô khan, mà là cách mình tạo ra giá trị cho cuộc sống.":
        "I am a final-year Computer Science student at the University of Sciences, Hue. To me, programming is more than lines of code; it is a way to create value in people's lives.",
    "Hiện là sinh viên năm 4 ngành": "Currently a fourth-year student majoring in",
    "Công nghệ Thông tin": "Information Technology",
    "tại Trường Đại học Khoa học Huế, mình định hướng phát triển trong lĩnh vực lập trình và công nghệ.":
        "at the University of Sciences, Hue, focused on software development and technology.",
    "Với mình, lập trình không chỉ dừng lại ở việc viết code mà còn là cách để giải quyết vấn đề và tạo ra":
        "To me, programming is more than writing code; it is a way to solve problems and create",
    "giá trị thực tế": "practical value",
    ". Vì vậy, mình luôn chủ động học hỏi mỗi ngày, kết hợp giữa lý thuyết và thực hành thông qua các dự án cá nhân, hoạt động học thuật và làm việc nhóm.":
        ". I keep learning, combining theory with hands-on work through personal projects, academic activities, and teamwork.",
    "Với mình, lập trình không chỉ dừng lại ở việc viết code mà còn là cách để giải quyết vấn đề và tạo ra giá trị thực tế. Vì vậy, mình luôn chủ động học hỏi mỗi ngày, kết hợp giữa lý thuyết và thực hành thông qua các dự án cá nhân, hoạt động học thuật và làm việc nhóm.":
        "To me, programming is more than writing code; it is a way to solve problems and create practical value. I keep learning, combining theory with hands-on work through personal projects, academic activities, and teamwork.",
    "Từ những ngày đầu còn nhiều bỡ ngỡ, mình đã dần xây dựng tư duy logic, khả năng tự học và sự kiên trì trong quá trình phát triển bản thân. Mỗi sản phẩm hoàn thành không chỉ là kết quả, mà còn là một bước tiến trong hành trình trưởng thành của mình.":
        "Starting from a place of uncertainty, I gradually developed logical thinking, self-learning skills, and perseverance. Every finished project is not just a result, but another step in my personal growth.",
    "Mình đặc biệt yêu thích việc học qua thực hành và không ngừng cải thiện qua từng dự án nhỏ. Hiện tại, mình đang tìm kiếm cơ hội thực tập để tích lũy kinh nghiệm thực tế, nâng cao kỹ năng lập trình và chuẩn bị tốt hơn cho con đường nghề nghiệp phía trước.":
        "I especially enjoy hands-on learning and improving through each small project. I am currently seeking an internship to gain practical experience, strengthen my programming skills, and prepare for my future career.",
    "Rất vui khi bạn ghé thăm không gian nhỏ này của mình. 🌸":
        "I'm glad you stopped by my little corner. 🌸",
    "XEM HÀNH TRÌNH": "VIEW MY JOURNEY",
    "Tâm thế": "Mindset",
    "Học hỏi là hơi thở": "Learning Is a Way of Life",
    "Linh luôn tin rằng sự chủ động là chìa khóa. Từ những buổi nghiên cứu khoa học đến các cuộc thi lập trình, mình luôn trân trọng từng bài học để hoàn thiện bản thân mỗi ngày.":
        "I believe initiative is the key. From scientific research to programming competitions, I value every lesson that helps me grow each day.",
    "Lan tỏa năng lượng": "Sharing Positive Energy",
    "Bên cạnh bàn phím, mình tìm thấy niềm vui trong các hoạt động Đoàn - Hội. Việc kết nối mọi người và cùng nhau tổ chức sự kiện giúp mình trưởng thành và tự tin hơn rất nhiều.":
        "Away from the keyboard, I find joy in student and community activities. Bringing people together and organizing events has helped me grow and become more confident.",
    "Ước mơ": "Dream",
    "Vươn mình ra biển lớn": "Reaching for New Horizons",
    "Hiện tại, mình đang tìm kiếm những cơ hội thực tập đầy thử thách để hiện thực hóa giấc mơ trở thành một Lập trình viên chuyên nghiệp, mang trí tuệ Việt vươn xa.":
        "I am currently seeking challenging internship opportunities to pursue my goal of becoming a professional developer and bringing Vietnamese innovation to the world.",
    "Gói ghém": "Wrapping",
    "yêu thương": "care",
    "vào từng dòng code,": "into every line of code,",
    "chạm tay đến những": "reach out to",
    "giấc mơ vươn tầm": "ambitious dreams",
    "Góc nhỏ của": "A little corner of",
    "Góc nhỏ của Linh...": "A Little Corner of Linh...",
    "Linh yêu: Biển xanh & Núi cao": "Linh loves: Blue seas & high mountains",
    "Khám phá →": "Explore →",
    "\"Hành trình không ngừng nỗ lực khẳng định bản thân của Khánh Linh \"": "\"Khanh Linh's journey of continuous growth and self-discovery\"",
    "Portfolio Intro": "Portfolio Introduction",
    "Góc nhỏ của ": "A little corner of ",
    "Từ những nỗ lực trong học tập đến các hoạt động sẻ chia — mỗi": "From academic efforts to acts of kindness, each",
    "dấu mốc đều là một phần trong hành trình trưởng thành của mình.":
        "milestone is part of my journey of growth.",
    "Từ những nỗ lực trong học tập đến các hoạt động sẻ chia — mỗi dấu mốc đều là một phần trong hành trình trưởng thành của mình.":
        "From academic efforts to acts of kindness, every milestone is part of my journey of growth.",
    "Thành tích": "Achievements",
    "Đáng nhớ.": "Worth Remembering.",
    "đáng nhớ.": "worth remembering.",
    "My Achievements": "My Achievements",
    "sinh viên 5 tốt": "Five-Good Student",
    "Sinh viên 5 tốt": "Five-Good Student",
    "Đạt danh hiệu Sinh viên 5 tốt 2 năm liên tiếp (2023 – 2024)":
        "Earned the Five-Good Student title for two consecutive years (2023–2024).",
    "Sinh viên xuất sắc": "Outstanding Student",
    "Đạt danh hiệu Sinh viên Giỏi, Xuất Sắc trong 3 năm học(2022 – 2024)":
        "Recognized as a Good and Outstanding Student over three academic years (2022–2024).",
    "Cán bộ Đoàn - hội": "Student Union Officer",
    "Thành tích công tác Đoàn": "Student Union Achievement",
    "Đã có thành tích xuất sắc trong công tác Đoàn năm 2024 - 2025":
        "Recognized for outstanding contributions to student union activities in 2024–2025.",
    "Học bổng": "Scholarship",
    "Học bổng “NEVER GIVE UP” (2024)": "“NEVER GIVE UP” Scholarship (2024)",
    "Đạt học bổng chương trình học bổng “NEVER GIVE UP” năm 2024":
        "Recipient of the “NEVER GIVE UP” scholarship in 2024.",
    "Giải Nhì Hue-ICT Challenge 2026": "Second Prize, Hue-ICT Challenge 2026",
    "Hạng mục Sản phẩm sáng tạo CNTT": "IT Innovation Product category",
    "Xem toàn bộ hồ sơ": "View All Achievements",
    "Xem hành trình": "View My Journey",
    "Xem Hành trình": "View My Journey",
    "Xem Hành Trình": "View My Journey",
    "Xem báo cáo nghiên cứu (PDF)": "View Research Report (PDF)",
    "Tham gia cuộc thi Front-End": "Participated in the Front-End Competition",
    "Tham gia cuộc thi ICPC Khoa": "Participated in the Faculty ICPC Competition",
    "Tham Gia Cuộc Thi Front-End": "Participated in the Front-End Competition",
    "Tham Gia Cuộc Thi ICPC Khoa": "Participated in the Faculty ICPC Competition",
    "Nghiên Cứu Khoa Học": "Scientific Research",
    "Giải Nhì - HUE-ICT Challenge": "Second Prize - HUE-ICT Challenge",
    "Xem bài báo trên tạp chí": "View Journal Article",
    "\"Những trải nghiệm này rèn luyện cho mình tư duy, sự kiên trì và khả năng làm việc trong môi trường thực tế.\"":
        "\"These experiences strengthened my critical thinking, perseverance, and ability to work in real-world settings.\"",
    "Ký ức & Trưởng thành": "Memories & Growth",
    "KÝ ỨC & TRƯỞNG THÀNH": "MEMORIES & GROWTH",
    "Hành trình sinh viên": "My Student Journey",
    "Hành trình Sinh viên": "My Student Journey",
    "NHỮNG SỞ THÍCH NHO NHỎ": "LITTLE THINGS I LOVE",
    "Những sở thích nho nhỏ": "Little Things I Love",
    "Vai trò & hành trình phát triển": "Roles & Growth Journey",
    "Vai trò & Hành trình phát triển": "Roles & Growth Journey",
    "Kỹ năng đúc kết": "Skills Gained",
    "2024 - Hiện tại": "2024 - Present",
    "2022 - Hiện tại": "2022 - Present",
    "CLB Hỗ trợ Lập trình": "Programming Support Club",
    "ình đến với Công nghệ Thông tin không phải từ đầu đã giỏi, mà bắt đầu từ sự tò mò và mong muốn tạo ra điều gì đó có giá trị. Từ những dòng code đầu tiên còn nhiều sai sót, mình đã dần học cách tư duy, giải quyết vấn đề và sự kiên trì qua từng đêm thức trắng.":
        "y journey in Information Technology did not begin with expertise, but with curiosity and a desire to create something valuable. From my first error-filled lines of code, I gradually learned to think critically, solve problems, and persevere through many late nights.",
    "Năm 1": "Year 1",
    "Năm 2": "Year 2",
    "Năm 3": "Year 3",
    "Năm 4": "Year 4",
    "Khởi đầu": "The Beginning",
    "Phát triển": "Development",
    "Bứt phá": "Breakthrough",
    "Hoàn thiện": "Refinement",
    "Bắt đầu từ những điều nhỏ nhất.": "“Starting with the smallest steps.”",
    "Không ngừng học hỏi và thử sức.": "“Never stop learning and challenging myself.”",
    "Trưởng thành qua từng trải nghiệm.": "“Growing through every experience.”",
    "Sẵn sàng cho hành trình phía trước.": "“Ready for the journey ahead.”",
    "Tốt nghiệp cấp 3 với số điểm THPT 25,55. Đạt danh hiệu Sinh viên giỏi năm 2022-2023. Gia nhập thành viên câu lạc Bộ Lửa Xanh. Tham gia các hoạt động ngoại khóa của Khoa, của trường.":
        "Graduated from high school with a national exam score of 25.55. Earned the Good Student title in 2022–2023, joined the Lua Xanh Club, and took part in faculty and university activities.",
    "Tham gia câu Lạc bộ Hỗ trợ Lập Trình với tư cách là thành viên đi hỗ trợ. Đạt danh hiệu Sinh viên giỏi năm 2023-2024. Tình nguyện viên IT-Campus và chào đón tân sinh viên. Tham gia buổi hỗ trợ nhập học cho tân sinh viên K47 năm 2023. Đạt danh hiệu Sinh viên 5 tốt cấp Trường. Tham gia văn nghệ của Khoa và Hội thảo nghiên cứu cấp Trường. Nhận học bổng Sinh viên Tài Năng “NEVER GIVE UP”. Tham gia tổ chức sự kiện 2 buổi seminar “Knowledge, Skills and Applications”. Tổ chức các hoạt động kỹ năng, ngoại khóa dành cho CLB.":
        "Joined the Programming Support Club as a volunteer mentor and earned the Good Student title in 2023–2024. Volunteered at IT-Campus, welcomed new students, supported K47 enrollment, and earned the university-level Five-Good Student title. Took part in faculty performances and a university research seminar, received the “NEVER GIVE UP” scholarship, co-organized two “Knowledge, Skills and Applications” seminars, and organized club skills and extracurricular activities.",
    "Giữ chức vụ Trưởng ban Kỹ năng trong CLB Hỗ trợ Lập Trình và Ủy viên Liên chi Hội Khoa CNTT. Đạt danh hiệu Sinh viên 5 tốt cấp trường năm 2023-2024. Đạt danh hiệu sinh viên Xuất sắc năm 2024-2025. Tham gia cuộc thi ICPC cấp Khoa. Tham gia văn nghệ chào mừng Tân Sinh Viên và 26-3. Tham gia nghiên cứu khoa học cấp Trường năm 2025. Tham gia và tổ chức các hoạt động ngoại khóa của Trường, Khoa. Thực tập tại Công ty DHY Solution với vai trò Intern.":
        "Became Head of Skills at the Programming Support Club and a committee member of the Faculty of IT Student Association. Earned the university-level Five-Good Student title in 2023–2024 and Outstanding Student title in 2024–2025. Competed in the faculty ICPC contest, performed at student events, joined university research in 2025, helped organize extracurricular activities, and interned at DHY Solution.",
    "Tiếp tục giữ chức vụ Trưởng ban Kỹ năng trong CLB Hỗ trợ Lập Trình. Tham gia ban tổ chức cuộc thi ICPC cấp Khoa và chương trình 'Polkadot' dành cho sinh viên Khoa CNTT. Thực tập tại Trung tâm Internet Việt Nam (VNNIC) chi nhánh Đà Nẵng với vai trò Intern. Làm lập trình viên tại PT Valley, phát triển ứng dụng di động. Đạt Giải Nhì Sản phẩm sáng tạo Công nghệ thông tin dành cho sinh viên tại Cuộc thi HUE-ICT Challenge 2026. Khép lại hành trình đại học với thành tích tốt nghiệp loại Xuất sắc.":
        "Continued as Head of Skills at the Programming Support Club, helped organize the faculty ICPC contest and the “Polkadot” student program, and interned at VNNIC's Da Nang branch. Developed mobile apps at PT Valley, won second prize in the student IT innovation category at HUE-ICT Challenge 2026, and graduated with outstanding honors.",
    "Vì sao mình chọn IT?": "Why I Chose IT",
    "Ban đầu là sự tò mò về cách website tạo ra giá trị. Càng học, mình càng nhận ra IT là lĩnh vực của tư duy, sáng tạo và giải quyết vấn đề thực tế.":
        "It began with curiosity about how websites create value. As I learned more, I discovered that IT combines critical thinking, creativity, and practical problem-solving.",
    "Thử thách & Khó khăn": "Challenges & Difficulties",
    "Từng mắc kẹt với lỗi nhỏ, từng nản lòng khi so sánh với người khác. Nhưng chính sự kiên nhẫn đã giúp mình làm quen với tư duy lập trình.":
        "I have struggled with small bugs and felt discouraged when comparing myself to others. Patience helped me develop a programmer's mindset.",
    "Bước ngoặt hành trình": "A Turning Point",
    "Tham gia CLB và dự án thực tế là lúc code không còn khô khan. Mình học được cách làm việc nhóm và tự tin hơn vào con đường đã chọn.":
        "Joining clubs and working on real projects made coding feel meaningful. I learned to work in a team and became more confident in my chosen path.",
    "Chuyên ngành": "Major",
    "Khoa học máy tính": "Computer Science",
    "Học vấn": "Education",
    "ĐH Khoa học Huế": "University of Sciences, Hue",
    "Định hướng &": "Vision &",
    "Thành tích & hoạt động nổi bật": "Achievements & Highlights",
    "Bài báo tạp chí được công bố": "Published Journal Article",
    "Khóa luận tốt nghiệp": "Graduation Thesis",
    "KHÓA LUẬN TỐT NGHIỆP": "GRADUATION THESIS",
    "NỔI BẬT": "FEATURED",
    "Kết hợp cùng với 2 thành viên thiết kế Website cho CLB “Hỗ trợ lập trình” với giao diện hiện đại và tối ưu trải nghiệm.":
        "Collaborated with two teammates to design a modern, user-friendly website for the Programming Support Club.",
    "Giải quyết các bài toán thuật toán và lập trình trong 4 tiếng. Rèn luyện tư duy giải thuật dưới áp lực thời gian.":
        "Solved algorithmic and programming problems in four hours, strengthening problem-solving skills under time pressure.",
    "Đề tài học sâu chẩn đoán viêm phổi từ ảnh X-quang. Kết hợp phân đoạn và phân lớp để tối ưu độ chính xác trong y tế.":
        "A deep-learning study on pneumonia diagnosis from X-ray images, combining segmentation and classification to improve diagnostic accuracy.",
    "Đạt Giải Nhì Sản phẩm sáng tạo công nghệ thông tin dành cho sinh viên với đề tài “Nghiên cứu phương pháp kết hợp đặc trưng đa nguồn dựa trên Gated Fusion cho bài toán chẩn đoán bệnh viêm phổi từ ảnh X-quang”.":
        "Won second prize in the student IT innovation category with research on Gated Fusion for pneumonia diagnosis from X-ray images.",
    "Công bố tại Trường Đại học Khoa học, Đại học Huế: “Phương pháp kết hợp đặc trưng thích nghi cho bài toán phân lớp bệnh viêm phổi từ hình ảnh X-quang lồng ngực”.":
        "Published by the University of Sciences, Hue: “An Adaptive Feature Fusion Method for Pneumonia Classification from Chest X-ray Images.”",
    "Những trải nghiệm này rèn luyện cho mình tư duy, sự kiên trì và khả năng làm việc trong môi trường thực tế.":
        "These experiences strengthened my critical thinking, perseverance, and ability to work in real-world settings.",
    "Xem dự án của mình tại đây nhé 🚀": "Explore my projects 🚀",
    "Hoàng hôn trên biển": "Seaside Sunset",
    "Khám phá tự nhiên": "Nature Exploration",
    "Ngắm sao đêm": "Stargazing",
    "Du lịch & Chill": "Travel & Relaxation",
    "Ngoài những dòng code và giờ học trên giảng đường, mình là một người yêu sự nhẹ nhàng, sáng tạo và luôn tìm kiếm cảm hứng từ những điều nhỏ bé xung quanh.":
        "Beyond coding and classes, I value a calm, creative life and find inspiration in the little things around me.",
    "Ngoài những dòng code và giờ học trên giảng đường, mình là một người yêu sự nhẹ nhàng, sáng tạo và luôn tìm kiếm cảm hứng từ những điều nhỏ bé xung quanh. Mình đặc biệt yêu biển – nhất là những buổi hoàng hôn, khi mọi thứ trở nên chậm lại và bình yên hơn. Mình cũng thích đi chill, khám phá thiên nhiên, du lịch và ngắm sao vào những đêm trời trong, như một cách để":
        "Beyond coding and classes, I value a calm, creative life and find inspiration in little things. I especially love the sea at sunset, when everything slows down and feels peaceful. I also enjoy relaxing, exploring nature, traveling, and stargazing on clear nights as a way to",
    "và nạp lại năng lượng sau những ngày bận rộn.": "and recharge after busy days.",
    "Gửi vào gió": "Sent to the breeze",
    "chút mộng mơ...": "a little daydream...",
    "\"Mình đi gom nhặt vẻ đẹp của thiên nhiên để nuôi dưỡng sự sáng tạo mỗi ngày.\"":
        "\"I gather inspiration from nature's beauty to nurture my creativity each day.\"",
    "Mình đặc biệt yêu biển – nhất là những buổi hoàng hôn, khi mọi thứ trở nên chậm lại và bình yên hơn.":
        "I especially love the sea at sunset, when everything slows down and feels peaceful.",
    "Mình cũng thích đi chill, khám phá thiên nhiên, du lịch và ngắm sao vào những đêm trời trong, như một cách để":
        "I also enjoy relaxing, exploring nature, traveling, and stargazing on clear nights as a way to",
    "Mình đi gom nhặt vẻ đẹp của thiên nhiên để nuôi dưỡng sự sáng tạo mỗi ngày.":
        "I gather inspiration from nature's beauty to nurture my creativity each day.",
    "Tìm thấy sự bình yên khi ngắm hoàng hôn tan vào lòng biển, nơi mọi áp lực dường như tan biến.":
        "I find peace in watching the sunset melt into the sea, where every worry seems to fade.",
    "Đắm mình dưới bầu trời sao để nhắc nhở bản thân rằng thế giới luôn tràn đầy những điều kỳ diệu chưa được khám phá.":
        "Under a starry sky, I remind myself that the world is full of wonders waiting to be discovered.",
    "Ủy viên Liên Chi Hội": "Student Association Committee Member",
    "Khoa Công nghệ Thông tin": "Faculty of Information Technology",
    "Tham gia tổ chức các hoạt động học thuật và phong trào, đồng thời là cầu nối vững chắc giữa sinh viên và Nhà trường.":
        "Help organize academic and student activities while fostering connections between students and the university.",
    "Tổ chức sự kiện": "Event Organization",
    "Kết nối sinh viên": "Student Engagement",
    "Trưởng ban Kỹ năng": "Head of Skills",
    "Hỗ trợ sinh viên học lập trình, giải đáp thắc mắc và chia sẻ kinh nghiệm giúp các bạn tiếp cận IT dễ dàng hơn.":
        "Support students in learning programming by answering questions and sharing practical experience.",
    "Đào tạo kỹ thuật": "Technical Training",
    "Dẫn dắt Mentor": "Mentoring",
    "Thủ quỹ / Lớp phó tài chính": "Treasurer / Class Finance Officer",
    "Ban cán sự Lớp": "Class Committee",
    "Quản lý thu chi minh bạch, lập kế hoạch tài chính và phân bổ chi phí hợp lý cho các hoạt động tập thể của lớp.":
        "Manage class finances transparently, plan budgets, and allocate funds for group activities.",
    "Tổ chức hoạt động": "Activity Planning",
    "Sự kết hợp giữa kiến thức chuyên môn và kỹ năng mềm là chìa khóa để tạo nên những giá trị bền vững.":
        "Combining technical knowledge with soft skills is key to creating lasting value.",
    "Mỗi trải nghiệm là một cơ hội để mình trưởng thành hơn mỗi ngày.":
        "Every experience is an opportunity to grow each day.",
    "Mục tiêu tương lai": "Future Goals",
    "Sinh viên Khoa học máy tính với định hướng phát triển lâu dài trong công nghệ":
        "A Computer Science student committed to a long-term career in technology",
    "Ngắn hạn": "Short-Term",
    "Trung hạn": "Mid-Term",
    "Dài hạn": "Long-Term",
    "Tìm kiếm cơ hội thực tập để tích lũy kinh nghiệm thực tế trong lĩnh vực Khoa học máy tính và phát triển phần mềm.":
        "Seek an internship to gain hands-on experience in computer science and software development.",
    "Xây dựng nền tảng vững chắc trong Khoa học máy tính, phát triển kỹ năng lập trình và tham gia các dự án phần mềm có tính ứng dụng thực tế.":
        "Build a strong computer science foundation, strengthen programming skills, and contribute to practical software projects.",
    "Theo đuổi hướng AI kết hợp phần mềm, phát triển các hệ thống thông minh và ứng dụng trí tuệ nhân tạo vào giải quyết bài toán thực tế.":
        "Pursue AI and software development by building intelligent systems that solve real-world problems.",
    "Định hướng tương lai": "Future Direction",
    "Đã tiếp cận Machine Learning và Nhận dạng thông qua học tập và thực hành cơ bản":
        "Explored machine learning and recognition through foundational study and practice",
    "Tư duy logic tốt và khả năng tự học cao": "Strong logical thinking and self-learning skills",
    "Khả năng làm việc nhóm tốt": "Strong teamwork skills",
    "Thích UI/UX & xây dựng sản phẩm": "Interested in UI/UX and product development",
    "Mình học tốt nhất khi được thực hành và tự trải nghiệm thay vì chỉ đọc lý thuyết.":
        "I learn best through hands-on practice and personal experience, rather than theory alone.",
    "Mình luôn tin rằng bản thân có thể cải thiện mỗi ngày nếu đủ cố gắng.":
        "I believe I can improve every day with consistent effort.",
    "Mình thích phân tích vấn đề và tìm ra cách giải quyết tối ưu nhất.":
        "I enjoy analyzing problems and finding the most effective solutions.",
    "Tư duy & Giá trị cốt lõi": "MINDSET & CORE VALUES",
    "Giá trị bản thân": "Personal Values",
    "“Mỗi dòng code là": "“Every line of code is",
    "một bước tiến": "a step forward",
    "— Hành trình phát triển bản thân mỗi ngày": "— Growing a little every day",
    "Phối hợp với các thành viên, trao đổi thông tin rõ ràng và cùng hướng đến mục tiêu chung trong dự án, hoạt động tập thể.":
        "Collaborate with teammates, communicate clearly, and work toward shared goals in projects and group activities.",
    "Lắng nghe chủ động": "Active Listening",
    "Chú ý tiếp nhận ý kiến, đặt câu hỏi khi cần và phản hồi tích cực để thấu hiểu vấn đề, phối hợp hiệu quả hơn.":
        "Listen carefully, ask questions when needed, and respond constructively to understand issues and collaborate effectively.",
    "Tiếp cận vấn đề theo từng bước, phân tích nguyên nhân và lựa chọn hướng xử lý phù hợp trong học tập, lập trình.":
        "Break problems down, identify their causes, and choose suitable solutions in study and programming.",
    "Chủ động cập nhật kiến thức": "Proactive Learning",
    "Tự tìm kiếm tài liệu, học hỏi công nghệ mới và chủ động bổ sung kiến thức phục vụ học tập, phát triển chuyên môn.":
        "Find learning resources independently, explore new technologies, and build knowledge for academic and professional growth.",
    "Sắp xếp công việc theo mức độ ưu tiên, cân đối thời gian học tập, hoạt động ngoại khóa và phát triển cá nhân.":
        "Prioritize tasks and balance study, extracurricular activities, and personal development.",
    "Tham gia tổ chức hoạt động, phân chia và theo dõi công việc, kết nối thành viên trong các hoạt động CLB và lớp học.":
        "Help organize events, assign and track tasks, and bring people together in club and class activities.",
    "VAI TRÒ & HÀNH TRÌNH PHÁT TRIỂN": "ROLES & GROWTH JOURNEY",
    "Thanh xuân và những vai trò": "Youth and the roles I've taken on",
    "2024 - HIỆN TẠI": "2024 - PRESENT",
    "2022 - HIỆN TẠI": "2022 - PRESENT",
    "CLB HỖ TRỢ LẬP TRÌNH": "PROGRAMMING SUPPORT CLUB",
    "Giá trị theo đuổi": "Values I Pursue",
    "\"Đối với mình, mỗi vai trò không chỉ là một vị trí đảm nhiệm, mà còn là cơ hội để học hỏi, phát triển và tạo ra những giá trị thiết thực cho cộng đồng.\"":
        "\"To me, every role is more than a position; it is an opportunity to learn, grow, and create meaningful value for the community.\"",
    "KỸ NĂNG ĐÚC KẾT": "SKILLS GAINED",
    "\"Hành trình này": "\"This journey",
    "mới chỉ bắt đầu": "has only just begun",
    "— còn rất nhiều điều phía trước để mình tiếp tục khám phá và phát triển.\"":
        "— and there is still so much ahead to explore and achieve.\"",
    "Sắc màu thanh xuân": "COLORS OF YOUTH",
    "Cùng nhau viết tiếp": "Let's continue writing",
    "những câu chuyện ý nghĩa ✨": "meaningful stories ✨",
    "\"Mọi ý tưởng lớn đều bắt đầu từ một cuộc trò chuyện nhỏ. Hãy kết nối để chúng ta cùng tạo nên những giá trị bền vững!\"":
        "\"Every great idea begins with a small conversation. Let's connect and create something meaningful together!\"",
    "Liên hệ ngay": "Contact Me",
    "Lưu hồ sơ": "Save Profile",
    "Gọi trực tiếp ngay": "Call Now",
    "Những cột mốc": "Milestones",
    "2026 - Hiện tại": "2026 - Present",
    "THAM GIA CUỘC THI FRONT-END": "PARTICIPATED IN THE FRONT-END COMPETITION",
    "THAM GIA CUỘC THI ICPC KHOA": "PARTICIPATED IN THE FACULTY ICPC COMPETITION",
    "NGHIÊN CỨU KHOA HỌC": "SCIENTIFIC RESEARCH",
    "Hỗ trợ giải thích kiến thức, hướng dẫn bài tập và đồng hành cùng sinh viên trong các nội dung học tập, lập trình cơ bản.":
        "Explain concepts, guide students through exercises, and support them with foundational study and programming.",
    "Sự thấu hiểu từ trái tim": "Understanding from the heart",
    "Phân tích & tìm giải pháp": "Analysis & Solution-Finding",
    "Quản trị thời gian": "Time Management",
    "Điều phối & Tổ chức": "Coordination & Organization",
    "Hỗ trợ giảng dạy": "Teaching Support",
    "Ứng dụng học sâu, thị giác máy tính và NLP vào các bài toán nhận diện, phân loại hình ảnh và xử lý ngôn ngữ.":
        "Applied deep learning, computer vision, and NLP to recognition, image classification, and language-processing tasks.",
    "Tiền xử lý, phân tích và trực quan hóa dữ liệu bằng các thư viện Python; thực hành mô hình trên Kaggle và Google Colab.":
        "Preprocessed, analyzed, and visualized data with Python libraries; practiced modeling with Kaggle and Google Colab.",
    "Xây dựng giao diện web với Next.js, React và Tailwind CSS, chú trọng bố cục rõ ràng và khả năng hiển thị trên nhiều thiết bị.":
        "Built web interfaces with Next.js, React, and Tailwind CSS, focusing on clear layouts and responsive design.",
    "Teamwork & Communication": "Teamwork & Communication",
    "Lắng nghe và thấu hiểu": "Listening and Understanding",
    "Giải quyết vấn đề": "Problem Solving",
    "Tư duy phản biện": "Critical Thinking",
    "Quản lý thời gian": "Time Management",
    "Lãnh đạo": "Leadership",
    "Mentoring": "Mentoring",
    "Giảng dạy": "Teaching",
    "Kỹ năng & Công cụ.": "Skills & Tools.",
    "Kỹ năng &": "Skills &",
    "Công cụ.": "Tools.",
    "\"Làm chủ công nghệ để hiện thực hóa những ý tưởng đột phá.\"":
        "\"Master technology to bring bold ideas to life.\"",
    "Công nghệ tiêu biểu": "Featured Technologies",
    "Năng lực chuyên môn": "Technical Skills",
    "Sử dụng Python, Java và C/C++ để xây dựng chương trình, xử lý logic và giải quyết các bài toán lập trình.":
        "Use Python, Java, and C/C++ to build programs, implement logic, and solve programming problems.",
    "Làm chủ công nghệ để hiện thực hóa những ý tưởng đột phá.":
        "Master technology to bring bold ideas to life.",
    "Nghiên cứu phương pháp kết hợp đặc trưng đa nguồn dựa trên Gated Fusion cho bài toán chẩn đoán viêm phổi từ ảnh X-quang":
        "Gated Fusion of Multi-Source Features for Pneumonia Diagnosis from Chest X-ray Images",
    "Khai thác nhiều nguồn đặc trưng để hỗ trợ chẩn đoán viêm phổi từ ảnh X-quang.":
        "Combining multiple feature sources to support pneumonia diagnosis from chest X-ray images.",
    "Triển khai Radiomics, Statistical Features và DenseNet-169": "Implemented radiomics, statistical features, and DenseNet-169",
    "Kết hợp đặc trưng truyền thống và học sâu bằng Gated Fusion": "Fused handcrafted and deep-learning features with Gated Fusion",
    "So sánh mô hình với KNN, Logistic Regression và MLP": "Compared models with KNN, logistic regression, and MLP",
    "Nghiên cứu khoa học": "Scientific Research",
    "Kết hợp phân đoạn và phân lớp bằng học sâu để chẩn đoán viêm phổi từ ảnh X-quang":
        "Combining Deep-Learning Segmentation and Classification for Pneumonia Diagnosis from Chest X-ray Images",
    "Từ định vị vùng phổi đến nhận diện dấu hiệu viêm phổi.":
        "From locating lung regions to identifying signs of pneumonia.",
    "Xây dựng quy trình phân đoạn và phân lớp ảnh X-quang": "Built an X-ray image segmentation and classification pipeline",
    "Ứng dụng học sâu vào bài toán chẩn đoán viêm phổi": "Applied deep learning to pneumonia diagnosis",
    "Thực nghiệm, phân tích và đánh giá kết quả mô hình": "Tested, analyzed, and evaluated model results",
    "Nghiên cứu phân đoạn • Phân lớp • Đánh giá mô hình": "Segmentation • Classification • Model Evaluation",
    "Phát triển Website": "Website Development",
    "Thiết kế và phát triển website giới thiệu CLB với giao diện hiện đại, thân thiện người dùng":
        "Designed and developed a modern, user-friendly website for a student club",
    "Đưa hoạt động và câu chuyện của CLB đến gần hơn với mọi người.":
        "Bringing the club's activities and stories closer to its community.",
    "Thiết kế giao diện trực quan, đồng nhất với hình ảnh CLB": "Designed an intuitive interface aligned with the club's identity",
    "Phát triển website tương thích nhiều kích thước màn hình": "Built a responsive website for multiple screen sizes",
    "Sắp xếp nội dung rõ ràng, thuận tiện tra cứu": "Organized content for easy browsing",
    "Thiết kế giao diện • Phát triển Frontend": "UI Design • Frontend Development",
    "Xử lý Video AI": "AI Video Processing",
    "Hoán đổi khuôn mặt trong video bằng mô-đun INSwapper của InsightFace":
        "Video Face Swapping with InsightFace's INSwapper Module",
    "Tạo video hoán đổi khuôn mặt tự nhiên với INSwapper.": "Created natural-looking face-swap videos with INSwapper.",
    "Tích hợp mô-đun INSwapper vào quy trình xử lý video": "Integrated INSwapper into a video-processing workflow",
    "Phát hiện và thay thế khuôn mặt qua các khung hình": "Detected and replaced faces across video frames",
    "Hoàn thiện video đầu ra liền mạch, tự nhiên": "Produced seamless, natural-looking output videos",
    "Dự án cá nhân": "Personal Project",
    "Xử lý ngôn ngữ tự nhiên": "Natural Language Processing",
    "Phân tích cảm xúc phản hồi sinh viên bằng mô hình PhoBERT":
        "Analyzing Student Feedback Sentiment with PhoBERT",
    "Chuyển phản hồi tiếng Việt thành góc nhìn hữu ích.": "Turning Vietnamese feedback into useful insights.",
    "Tiền xử lý văn bản phản hồi tiếng Việt": "Preprocessed Vietnamese feedback text",
    "Ứng dụng PhoBERT để phân loại cảm xúc": "Applied PhoBERT for sentiment classification",
    "Đánh giá kết quả nhằm khai thác sắc thái ý kiến sinh viên": "Evaluated results to identify sentiment in student feedback",
    "Tiền xử lý dữ liệu • Phân tích cảm xúc • Đánh giá mô hình":
        "Data Preprocessing • Sentiment Analysis • Model Evaluation",
    "Hệ thống AI đa giai đoạn": "Multi-Stage AI System",
    "Nhận dạng vùng phổi và chẩn đoán viêm phổi từ ảnh X-quang bằng mô hình đa giai đoạn kết hợp YOLOv8, VGG16 và Random Forest":
        "Multi-Stage Pneumonia Diagnosis from Chest X-rays Using YOLOv8, VGG16, and Random Forest",
    "Kết hợp định vị vùng phổi và phân loại để hỗ trợ chẩn đoán.":
        "Combining lung-region localization and classification to support diagnosis.",
    "Dùng YOLOv8 xác định vùng phổi trên ảnh X-quang": "Used YOLOv8 to locate lung regions in X-ray images",
    "Trích xuất đặc trưng bằng VGG16, phân loại với Random Forest": "Extracted features with VGG16 and classified them with Random Forest",
    "Kết nối các bước thành quy trình chẩn đoán đa giai đoạn": "Combined the steps into a multi-stage diagnostic pipeline",
    "Nhận diện vùng phổi • Trích xuất đặc trưng • Phân loại":
        "Lung Detection • Feature Extraction • Classification",
    "Website thương mại điện tử": "E-commerce Website",
    "Thiết kế và phát triển giao diện website bán hàng trực tuyến Đông Trùng Hạ Thảo":
        "Designed and developed an online store for cordyceps products",
    "Mang sản phẩm Đông Trùng Hạ Thảo đến gần hơn với khách hàng qua trải nghiệm mua sắm trực tuyến.":
        "Making cordyceps products more accessible through an online shopping experience.",
    "Thiết kế giao diện cửa hàng trực tuyến chỉn chu, dễ sử dụng": "Designed a polished, easy-to-use online storefront",
    "Trình bày sản phẩm và thông tin nổi bật một cách rõ ràng": "Presented products and key information clearly",
    "Tối ưu trải nghiệm mua sắm trên nhiều kích thước màn hình": "Optimized the shopping experience across screen sizes",
    "Công bố khoa học": "Scientific Publication",
    "Phương pháp kết hợp đặc trưng thích nghi cho bài toán phân lớp bệnh viêm phổi từ ảnh X-quang":
        "An Adaptive Feature Fusion Method for Pneumonia Classification from X-ray Images",
    "Bài báo được công bố trên Tạp chí Khoa học và Công nghệ, Trường Đại học Khoa học, Đại học Huế.":
        "Published in the Journal of Science and Technology, University of Sciences, Hue.",
    "Kết hợp đặc trưng học sâu và đặc trưng thủ công sau giảm chiều PCA": "Combined deep-learning and handcrafted features after PCA dimensionality reduction",
    "Đề xuất cơ chế Gated Fusion cho bài toán phân lớp viêm phổi từ ảnh X-quang": "Proposed Gated Fusion for pneumonia classification from X-ray images",
    "KNN đạt Accuracy 94,39% và F1-score 95,59% trên đặc trưng hợp nhất": "KNN achieved 94.39% accuracy and a 95.59% F1 score on fused features",
    "Nghiên cứu đặc trưng • Phân loại ảnh y tế": "Feature Research • Medical Image Classification",
    "Ứng dụng Android": "Android Application",
    "Phát triển ứng dụng NexaDoc – quét tài liệu và xử lý PDF":
        "Developed NexaDoc – a Document Scanner and PDF Processing App",
    "Ứng dụng Android giúp số hóa, nhận dạng và quản lý tài liệu ngay trên điện thoại.":
        "An Android app for digitizing, recognizing, and managing documents on a phone.",
    "Quét tài liệu, tự động nhận diện cạnh và hiệu chỉnh phối cảnh": "Scanned documents, detected edges, and corrected perspective automatically",
    "Nâng cao ảnh quét, nhận dạng văn bản OCR và xuất PDF": "Enhanced scans, recognized text with OCR, and exported PDFs",
    "Tích hợp công cụ chỉnh sửa, quản lý tài liệu và trợ lý AI": "Integrated editing tools, document management, and an AI assistant",
    "Ứng dụng Android • Xử lý ảnh • Tài liệu số": "Android App • Image Processing • Digital Documents",
    "Hành trình dự án": "Project Journey",
    "Dự án ": "Projects ",
    "của mình.": "by Me.",
    "Ghi lại những điều mình học được và tạo nên qua từng dự án — từ nghiên cứu đến những sản phẩm thực tế.":
        "A record of what I have learned and built—from research to practical products.",
    "Điểm nổi bật": "Highlights",
    "Công nghệ": "Technologies",
    "Trọng tâm": "Focus",
    "Chi tiết dự án": "Project Details",
    "Hình ảnh dự án: ": "Project image: ",
    "Xem tài liệu dự án: ": "View project document: ",
    "Mở ảnh minh chứng: ": "Open evidence image: ",
    "dấu ấn nổi bật ": "featured highlight ",
    "Danh sách ": "List of ",
    "🎭 Văn nghệ & phong trào": "🎭 Arts & Student Activities",
    "Mình tích cực tham gia các hoạt động văn nghệ và phong trào của khoa, xem đây là cách để cân bằng giữa học tập và cuộc sống sinh viên, đồng thời lan tỏa năng lượng tích cực đến mọi người xung quanh.":
        "I actively take part in faculty performances and student activities to balance academics with university life and share positive energy.",
    "Những trải nghiệm trên giúp mình tự tin hơn khi đứng trước đám đông và hòa nhập tốt hơn trong môi trường tập thể.":
        "These experiences have made me more confident speaking in public and more comfortable working in a team.",
    "Biểu diễn tại “HUSC’s Got Talent 2024”": "Performed at “HUSC’s Got Talent 2024”",
    "Văn nghệ chương trình IT-Campus – Khoa CNTT": "Performed at the Faculty of IT's IT-Campus event",
    "Chào đón Tân Sinh viên K49 nồng nhiệt": "Welcomed the new K49 students",
    "Kỷ niệm 30 năm thành lập Khoa CNTT": "Celebrated the Faculty of IT's 30th anniversary",
    "Một lần tự tin tỏa sáng dưới ánh đèn sân khấu.": "A memorable moment performing confidently under the spotlight.",
    "Góp thêm sắc màu cho ngày hội của khoa.": "Adding color to the faculty celebration.",
    "Cùng tạo nên khởi đầu thật đáng nhớ cho K49.": "Creating a warm and memorable welcome for K49.",
    "Lưu giữ niềm vui trong dịp đặc biệt của khoa.": "Celebrating a special milestone for the faculty.",
    "❤️ Hoạt động cộng đồng": "❤️ Community Service",
    "Bên cạnh đó, mình luôn mong muốn đóng góp cho cộng đồng thông qua những hoạt động ý nghĩa và nhân văn.":
        "I also hope to give back through meaningful and compassionate community activities.",
    "Những hoạt động này giúp mình hiểu rõ hơn về giá trị của sự sẻ chia, trách nhiệm và tinh thần cộng đồng.":
        "These activities have deepened my understanding of generosity, responsibility, and community spirit.",
    "Hiến tóc cho bệnh nhân ung thư (09/2024)": "Hair donation for cancer patients (Sep 2024)",
    "Hành trình “Uống nước nhớ nguồn” ý nghĩa": "A meaningful “Remember the Source” tribute",
    "Tưởng niệm các Anh hùng Liệt sĩ 27/7": "Honored fallen heroes on July 27",
    "Hỗ trợ nhiệt tình Tân SV K47 nhập học": "Helped welcome incoming K47 students",
    "Tham gia hiến máu tình nguyện": "Volunteered to donate blood",
    "Tình nguyện hỗ trợ cộng đồng trong mùa dịch COVID-19": "Supported the community during the COVID-19 pandemic",
    "Trao đi yêu thương bằng một hành động nhỏ.": "Sharing kindness through a small act.",
    "Trân trọng những giá trị và nghĩa tình xưa.": "Honoring lasting values and gratitude.",
    "Một phút lắng lòng để bày tỏ niềm tri ân.": "A quiet moment to express gratitude.",
    "Gửi lời chào thân thiện đến các bạn tân sinh viên.": "Offering a warm welcome to new students.",
    "Góp một phần nhỏ để sẻ chia và tiếp thêm hy vọng.": "Giving a little to share hope.",
    "Chung tay giúp đỡ mọi người trong giai đoạn khó khăn.": "Joining hands to support people through a difficult time.",
    "🌱 Đóng góp & tinh thần sinh viên": "🌱 Student Engagement & Contribution",
    "Mình tích cực góp sức cho hoạt động của CLB và Khoa, từ kết nối thành viên đến hỗ trợ các chương trình học thuật.":
        "I contribute to club and faculty activities by connecting members and supporting academic programs.",
    "Mỗi hoạt động là một cơ hội để sẻ chia trách nhiệm, kết nối mọi người và góp phần tạo nên tập thể gắn bó.":
        "Every activity is a chance to share responsibility, bring people together, and build a stronger community.",
    "Tổ chức trại team building cho các thành viên CLB": "Organized a club team-building camp",
    "Tình nguyện viên hỗ trợ các cuộc thi của Khoa": "Volunteered at faculty competitions",
    "Đồng hành cùng thành viên CLB Hỗ trợ Lập trình": "Supported members of the Programming Support Club",
    "Chung tay tổ chức hoạt động và phong trào của Khoa": "Helped organize faculty activities and events",
    "Tạo không gian giao lưu, gắn kết và cùng nhau trải nghiệm.": "Creating opportunities to connect and share experiences.",
    "Góp sức để các cuộc thi diễn ra chỉn chu, thuận lợi.": "Helping competitions run smoothly and professionally.",
    "Kết nối, chia sẻ và hỗ trợ các thành viên trong CLB.": "Connecting with and supporting club members.",
    "Cùng xây dựng môi trường sinh viên năng động.": "Building an active student community together.",
    "Những trải nghiệm không chỉ giúp mình trưởng thành, mà còn là cơ hội để đóng góp và tạo ra giá trị tích cực cho cộng đồng.":
        "These experiences help me grow and give me opportunities to contribute and create positive value for the community.",
    "\"Những trải nghiệm không chỉ giúp mình trưởng thành, mà còn là cơ hội để đóng góp và tạo ra giá trị tích cực cho cộng đồng.\"":
        "\"These experiences help me grow and give me opportunities to contribute and create positive value for the community.\"",
    "Xem các hoạt động khác": "Explore more activities",
    "Hoạt động tiêu biểu": "Featured Activities",
    "Hồ sơ dấu ấn cá nhân": "Personal Highlights",
    "Dấu ấn nổi bật": "Featured Highlights",
    "dấu mốc": "milestones",
    "dấu ấn tiêu biểu": "featured highlights",
    "thành tựu": "achievements",
    "Hoạt động Câu Lạc Bộ": "Club Activities",
    "Câu lạc bộ Hỗ trợ Lập trình": "Programming Support Club",
    "Sẻ chia tri thức, cùng nhau nâng cao kỹ năng thực tế cho cộng đồng sinh viên.":
        "Sharing knowledge and building practical skills together with the student community.",
    "Tham gia hỗ trợ kiến thức chuyên môn cho các bạn sinh viên, góp phần xây dựng môi trường học tập năng động và hiện đại.":
        "Supported students with technical knowledge and helped create a dynamic, modern learning environment.",
    "Hoạt động văn nghệ": "Performing Arts Activities",
    "Tham gia hoạt động văn nghệ": "Participated in performing arts activities",
    "Góp phần tạo nên những tiết mục ý nghĩa, kết nối tinh thần tập thể và lan tỏa năng lượng tích cực trong môi trường sinh viên.":
        "Helped create meaningful performances, strengthen team spirit, and share positive energy among students.",
    "Tham gia biểu diễn và hỗ trợ các hoạt động văn nghệ trong trường và câu lạc bộ, góp phần xây dựng môi trường sinh hoạt năng động, gắn kết và giàu cảm xúc.":
        "Performed and supported arts activities at the university and club, helping create a lively, connected, and engaging community.",
    "Cống hiến Cộng đồng": "Community Contribution",
    "Đồng hành cùng CLB Hỗ trợ Lập trình": "Supporting the Programming Support Club",
    "Sát cánh cùng đồng đội, biến những dòng code khô khan thành những giá trị thực tiễn cho sinh viên.":
        "Working with teammates to turn lines of code into practical value for students.",
    "Trực tiếp tham gia điều phối các buổi học nhóm, cố vấn kỹ thuật và xây dựng các tài liệu hướng dẫn lập trình, giúp các thành viên mới vượt qua rào cản công nghệ và cùng nhau phát triển trong môi trường chuyên nghiệp.":
        "Coordinated study groups, provided technical guidance, and created programming materials to help new members overcome technical challenges and grow together.",
    "Phụng sự Cộng đồng": "Community Service",
    "Chiến dịch Hỗ trợ Chống dịch COVID-19": "COVID-19 Community Support Campaign",
    "Sẻ chia khó khăn, lan tỏa sức trẻ để cùng cộng đồng vượt qua những giai đoạn thử thách.":
        "Sharing support and youthful energy to help the community through challenging times.",
    "Trực tiếp tham gia hỗ trợ công tác điều phối, phân phối nhu yếu phẩm và hỗ trợ lực lượng tuyến đầu, góp phần đảm bảo an sinh xã hội và lan tỏa năng lượng tích cực trong cộng đồng.":
        "Helped coordinate and distribute essential supplies and support frontline workers, contributing to community welfare and positive outreach.",
    "Trao đi một phần nhỏ của mình để mang lại niềm vui và hy vọng cho người khác.":
        "Giving a little of myself to bring others joy and hope.",
    "Tham gia chương trình hiến tóc nhằm hỗ trợ bệnh nhân ung thư, góp phần lan tỏa tinh thần sẻ chia và những giá trị nhân văn trong cộng đồng.":
        "Donated hair to support cancer patients and promote kindness and compassion in the community.",
    "Thứ tự các chặng trải nghiệm": "Experience timeline",
    "Kinh nghiệm thực tế": "Professional Experience",
    "của mình": "of mine",
    "Thực tập tại Trung tâm Internet Việt Nam (VNNIC)": "Internship at the Vietnam Internet Network Information Center (VNNIC)",
    "Ứng dụng giao hàng Pango": "Pango delivery app",
    "Xem thêm kỹ năng": "Show more skills",
    "Hành trình tham gia": "Participation Journey",
    "Những dấu ấn": "Highlights",
    "Điều mình trân trọng": "What I Value",
    "Những khoảnh khắc được lưu giữ": "Moments Captured",
    "Thu gọn": "Show less",
    "HOẠT ĐỘNG": "ACTIVITIES",
    "Không chỉ học tập, mình còn": "Beyond academics, I also",
    "trưởng thành": "grow",
    "qua những trải nghiệm và giá trị mang lại cho cộng đồng.": "through experiences and the value I bring to my community.",
    "Hoạt động chuyên môn": "Professional Activities",
    "Seminar & Workshop": "Seminars & Workshops",
    "Workshop “FINAL CEREMONY CODECAMP HUẾ 2026”": "“FINAL CEREMONY CODECAMP HUE 2026” Workshop",
    "Tích cực tham gia và đồng tổ chức các buổi seminar, workshop học thuật nhằm chia sẻ kiến thức trong cộng đồng sinh viên.":
        "Actively participated in and co-organized academic seminars and workshops to share knowledge with the student community.",
    "Năm 2024 & 2025": "2024 & 2025",
    "HÀNH TRÌNH HỌC TẬP": "LEARNING JOURNEY",
    "Ban tổ chức": "Organizer",
    "CLB & Hỗ trợ học tập": "Club & Academic Support",
    "Thành viên CLB Hỗ Trợ Lập Trình, đồng hành cùng sinh viên khóa dưới và tổ chức các hoạt động kỹ năng chuyên môn.":
        "A member of the Programming Support Club, mentoring junior students and organizing technical skills activities.",
    "Hỗ trợ học tập cho SV K47, K48": "Academic support for K47 and K48 students",
    "Mentor Lập trình": "Programming Mentor",
    "Tổ chức Trại kỹ năng CLB": "Organized the club skills camp",
    "Ban điều hành": "Executive Committee",
    "Workshop Kỹ năng mềm cho Dev": "Soft Skills Workshop for Developers",
    "Điều phối viên": "Coordinator",
    "Trải nghiệm thực tế": "Industry Experience",
    "Chủ động kết nối doanh nghiệp và tham gia các hội nghị khoa học để mở rộng góc nhìn thực tế.":
        "Built connections with companies and attended research conferences to broaden my industry perspective.",
    "Hội nghị Khoa học Sinh viên ICT 2024": "ICT Student Research Conference 2024",
    "Thành viên tham dự": "Attendee",
    "Office Tour tại FPT Software Đà Nẵng": "Office tour at FPT Software Da Nang",
    "Kiến tập tại RikkeiSoft Huế": "Industry visit to RikkeiSoft Hue",
    "Diễn đàn quốc tế ICT phát triển bền vững": "International Forum on Sustainable ICT Development",
    "Huế - 2025": "Hue - 2025",
    "Cuộc thi & Tổ chức": "Competitions & Organization",
    "Thử thách bản thân qua các kỳ thi lập trình quốc tế và tham gia công tác tổ chức sự kiện quy mô Khoa.":
        "Challenged myself in programming competitions and helped organize faculty-wide events.",
    "Cuộc thi ICPC cấp Khoa năm 2025": "Faculty-level ICPC contest 2025",
    "Thí sinh tham gia": "Contestant",
    "Tổ chức ICPC cấp Khoa năm 2026": "Organized the faculty-level ICPC contest in 2026",
    "Ban nội dung": "Content Team",
    "Học thuật & Giải thưởng": "Academics & Awards",
    "Hoạt động & Cộng đồng": "Activities & Community",
    "Giải Nhì SPIT Front-End 2024": "Second Prize, SPIT Front-End 2024",
    "Giải Nhì bảng Sinh viên – Phần thi Sản phẩm sáng tạo CNTT, Hue-ICT Challenge 2026":
        "Second Prize, Student IT Innovation category, Hue-ICT Challenge 2026",
    "Sinh viên Xuất sắc (2022–2026)": "Outstanding Student (2022–2026)",
    "Sinh viên Giỏi năm học 2022–2023": "Good Student, 2022–2023",
    "Sinh viên Giỏi năm học 2023–2024": "Good Student, 2023–2024",
    "Sinh viên Xuất sắc năm học 2024–2025": "Outstanding Student, 2024–2025",
    "Danh hiệu “Sinh viên 5 tốt” năm 2023": "“Five-Good Student” title, 2023",
    "Danh hiệu “Sinh viên 5 tốt” năm 2024": "“Five-Good Student” title, 2024",
    "Học bổng 5 kỳ liên tiếp": "Scholarship for five consecutive semesters",
    "Giấy khen: Thành tích xuất sắc trong hoạt động CLB Hỗ trợ Lập trình, nhiệm kỳ 2024–2025":
        "Certificate of Merit: Outstanding service with the Programming Support Club, 2024–2025",
    "Giấy khen: Thành tích xuất sắc trong hoạt động CLB Hỗ trợ Lập trình, nhiệm kỳ 2025–2026":
        "Certificate of Merit: Outstanding service with the Programming Support Club, 2025–2026",
    "Cộng tác viên Kỳ thi Lập trình Sinh viên Khoa Công nghệ thông tin – ICPC IT HUSC 2026":
        "Volunteer, Faculty of IT Student Programming Contest – ICPC IT HUSC 2026",
    "Giấy khen: Thành tích xuất sắc trong công tác Đoàn và phong trào thanh niên trường học năm học 2024–2025":
        "Certificate of Merit: Outstanding contributions to student union activities, 2024–2025",
    "Thành viên tích cực CLB HTLT": "Active member of the Programming Support Club",
    "Hiến tóc vì cộng đồng": "Hair donation for the community",
    "Hỗ trợ công tác nhập học cho tân sinh viên K47 năm 2023": "Supported K47 student enrollment in 2023",
    "Các thành tích nổi bật": "Selected Achievements",
    "Chặng đường Trải nghiệm": "Experience Journey",
    "03/2024 - 06/2024": "Mar 2024 - Jun 2024",
    "Thực tập sinh Tester": "Software QA Intern",
    "Dự án: App giao hàng Pango (Web & Mobile)": "Project: Pango delivery app (web & mobile)",
    "Kiểm thử các luồng cốt lõi như tạo đơn, tính phí và quản lý tài xế; viết test case cho thanh toán, định vị và push notification. Thực hiện kiểm thử chức năng, UI/UX, theo dõi lỗi và phối hợp với lập trình viên trước khi phát hành.":
        "Tested core flows such as order creation, pricing, and driver management; wrote test cases for payments, location, and push notifications. Performed functional and UI/UX testing, tracked issues, and worked with developers before release.",
    "09/2023 - 12/2023": "Sep 2023 - Dec 2023",
    "Thực tập sinh": "Intern",
    "Chi nhánh Đà Nẵng": "Da Nang Branch",
    "Tham gia gán nhãn, giám sát dữ liệu và nghiên cứu ứng dụng Qwen3-VL-2B-Instruct cùng Computer Vision để hỗ trợ phát hiện website vi phạm tên miền .vn. Đồng thời phát triển website bán hàng và portfolio, triển khai thực tế trên tên miền .vn.":
        "Labeled and monitored data and researched Qwen3-VL-2B-Instruct with computer vision to help detect websites violating .vn domain policies. Also developed e-commerce and portfolio websites and deployed them on .vn domains.",
    "Lập trình viên Di động": "Mobile Developer",
    "Phát triển ứng dụng di động": "Mobile App Development",
    "Phát triển các luồng giao diện UI/UX và triển khai tính năng cốt lõi theo yêu cầu sản phẩm. Tích hợp thư viện chuyên dụng, tối ưu hiệu năng và hoàn thiện ứng dụng sẵn sàng triển khai thực tế.":
        "Developed UI/UX flows and core product features, integrated specialized libraries, optimized performance, and prepared the app for release.",
    "Khám phá thêm kiến thức": "Explore More",
    "“Những trải nghiệm thực tập này là nền tảng quan trọng giúp mình hiểu rõ về môi trường chuyên nghiệp và định hướng tương lai.”":
        "“These internships gave me a valuable foundation for understanding professional environments and shaping my future direction.”",
};

function getStoredLanguage(): Language {
    if (window.localStorage.getItem(USER_CHOICE_KEY) !== "1") {
        return "vi";
    }

    return window.localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "vi";
}

function getServerLanguage(): Language {
    return "vi";
}

function subscribeToLanguage(listener: () => void) {
    window.addEventListener("storage", listener);
    window.addEventListener(CHANGE_EVENT, listener);

    return () => {
        window.removeEventListener("storage", listener);
        window.removeEventListener(CHANGE_EVENT, listener);
    };
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
    const language = useSyncExternalStore(subscribeToLanguage, getStoredLanguage, getServerLanguage);

    useEffect(() => {
        document.documentElement.lang = language;
    }, [language]);

    const setLanguage = useCallback((nextLanguage: Language) => {
        window.localStorage.setItem(STORAGE_KEY, nextLanguage);
        window.localStorage.setItem(USER_CHOICE_KEY, "1");
        window.dispatchEvent(new Event(CHANGE_EVENT));
    }, []);

    return (
        <LanguageContext.Provider value={{ language, setLanguage }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error("useLanguage must be used within LanguageProvider");
    }
    return context;
}

function translateString(value: string): string {
    const trimmed = value.trim();
    const translated = translations[trimmed];
    if (translated) return value.replace(trimmed, translated);

    const activityCount = trimmed.match(/^Xem thêm (\d+) hoạt động$/);
    if (activityCount) {
        return value.replace(trimmed, `View ${activityCount[1]} more activities`);
    }

    const itemCount = trimmed.match(/^Xem thêm \((\d+) mục\)$/);
    if (itemCount) {
        return value.replace(trimmed, `Show ${itemCount[1]} more items`);
    }

    const highlightImage = trimmed.match(/^(.*?) - dấu ấn nổi bật (\d+)$/);
    if (highlightImage) {
        return value.replace(
            trimmed,
            `${translateString(highlightImage[1])} - Featured highlight ${highlightImage[2]}`,
        );
    }

    const prefix = Object.keys(translations).find(
        (key) => key.endsWith(" ") && trimmed.startsWith(key),
    );
    if (prefix) {
        const suffix = trimmed.slice(prefix.length);
        return value.replace(trimmed, `${translations[prefix]}${translateString(suffix)}`);
    }

    return value;
}

export function translateText(value: string, language: Language) {
    return language === "en" ? translateString(value) : value;
}

function translateNode(node: ReactNode): ReactNode {
    if (typeof node === "string") return translateString(node);
    if (Array.isArray(node)) {
        return node.map((child, index) => {
            const translatedChild = translateNode(child);
            if (isValidElement(translatedChild) && translatedChild.key == null) {
                return cloneElement(translatedChild, { key: `translated-${index}` });
            }
            return translatedChild;
        });
    }
    if (!isValidElement<{ children?: ReactNode; [key: string]: unknown }>(node)) {
        return node;
    }

    const props = { ...node.props };
    for (const attribute of ["alt", "aria-label", "placeholder", "title"]) {
        const value = props[attribute];
        if (typeof value === "string") {
            props[attribute] = translateString(value);
        }
    }
    props.children = translateNode(props.children);
    return cloneElement(node, props);
}

export function LocalizedContent({ children }: { children: ReactNode }) {
    const { language } = useLanguage();
    if (language === "vi") return children;

    return <>{Children.toArray(translateNode(children))}</>;
}
