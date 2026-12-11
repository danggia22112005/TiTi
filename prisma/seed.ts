import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding TiTi Studio database...");

  // 1. Seed Admin User (idempotent)
  const adminEmail = (process.env.ADMIN_SEED_EMAIL || "admin@titistudio.com").toLowerCase();
  const adminPassword = process.env.ADMIN_SEED_PASSWORD || "AdminPassword123!";
  const passwordHash = await bcrypt.hash(adminPassword, 10);

  const admin = await prisma.adminUser.upsert({
    where: { email: adminEmail },
    update: { name: "Studio Admin", role: "SUPER_ADMIN" },
    create: {
      email: adminEmail,
      name: "Studio Admin",
      passwordHash,
      role: "SUPER_ADMIN",
    },
  });
  console.log(`Admin ready: ${admin.email}`);

  // 2. Seed Services (4 services)
  const servicesData = [
    {
      slug: "content-strategy-scripting",
      title: "Content Strategy & Scripting",
      shortDescription:
        "Lộ trình nội dung theo dữ liệu và kịch bản giữ chân người xem giúp chuyển hóa lượt xem thành lịch hẹn tư vấn.",
      description:
        "Chúng tôi nghiên cứu sâu chân dung khách hàng, phân tích đối thủ và xây dựng hệ thống ý tưởng + kịch bản tối ưu cho YouTube, Instagram Reels và TikTok. Mọi kịch bản đều được thiết kế theo cấu trúc Hook - Value - Bridge CTA giúp tăng thời lượng xem và thu hút đúng tệp khách hàng sẵn sàng chi trả.",
      icon: "FileText",
      deliverables: JSON.stringify([
        "Audit toàn diện kênh & phễu nội dung hàng tháng",
        "16 kịch bản Short-form & 4 kịch bản YouTube Long-form",
        "Khung Hook & CTA tối ưu chuyển đổi lịch hẹn",
        "Họp chiến lược 1-1 hàng tuần cùng Creative Director",
      ]),
      startingPrice: "$3,500/mo",
      badge: "Core Offer",
      displayOrder: 1,
      isFeatured: true,
      isPublished: true,
    },
    {
      slug: "high-retention-video-editing",
      title: "High-Retention Video Editing",
      shortDescription:
        "Dựng video nhịp độ cao kết hợp motion graphics và sound design chuẩn studio giúp bứt phá tỷ lệ xem hết.",
      description:
        "Đội ngũ biên tập chuyên biệt cho các kênh giáo dục tài chính, công nghệ và personal brand. Chúng tôi xử lý toàn bộ khâu hậu kỳ từ cắt ghép nhịp độ, đồ họa trực quan hóa biểu đồ/số liệu, phụ đề động cho tới sound design cao cấp giúp video nổi bật ngay từ 3 giây đầu tiên.",
      icon: "Video",
      deliverables: JSON.stringify([
        "Dựng 20 video Short-form (Reels / Shorts / TikTok) mỗi tháng",
        "Dựng 4 video Long-form YouTube (10–25 phút)",
        "Motion graphics, trực quan hóa số liệu & sound design riêng",
        "Thời gian bàn giao 48h với quy trình feedback tập trung",
      ]),
      startingPrice: "$4,500/mo",
      badge: "Most Popular",
      displayOrder: 2,
      isFeatured: true,
      isPublished: true,
    },
    {
      slug: "thumbnail-packaging-design",
      title: "Thumbnail & Packaging Design",
      shortDescription:
        "Thiết kế bao bì nội dung và thumbnail tỷ lệ click cao (CTR) kết hợp A/B testing trên từng video chủ lực.",
      description:
        "Video hay sẽ không có lượt xem nếu không ai bấm vào. Chúng tôi thiết kế đồng thời tiêu đề và thumbnail với tư duy tâm lý học thị giác, kết hợp A/B testing trực tiếp để đẩy CTR lên mức 8%–12% trên các thị trường cạnh tranh cao.",
      icon: "Sparkles",
      deliverables: JSON.stringify([
        "2–3 concept thumbnail khác nhau cho mỗi video YouTube",
        "Tối ưu tiêu đề theo khung tò mò + lợi ích đo lường",
        "Theo dõi & thay thế thumbnail theo dữ liệu CTR 24h đầu",
        "Hệ thống nhận diện thị giác đồng nhất cho toàn kênh",
      ]),
      startingPrice: "$1,800/mo",
      badge: "High CTR",
      displayOrder: 3,
      isFeatured: true,
      isPublished: true,
    },
    {
      slug: "conversion-funnels-sales-systems",
      title: "Conversion Funnels & Sales Systems",
      shortDescription:
        "Kiến trúc landing page, VSL funnel và quy trình đặt lịch tự động biến người xem thành khách hàng trả phí.",
      description:
        "Lượt xem chỉ thực sự có ý nghĩa khi chuyển hóa thành doanh thu. Chúng tôi thiết kế trang VSL chuyển đổi cao, tích hợp phễu lọc lead tự động, chuỗi email nuôi dưỡng và quy trình đặt lịch Discovery Call giúp đội ngũ sales luôn có lịch hẹn chất lượng mỗi ngày.",
      icon: "TrendingUp",
      deliverables: JSON.stringify([
        "Thiết kế & triển khai VSL Landing Page tối ưu chuyển đổi",
        "Cấu trúc phễu đặt lịch & câu hỏi sàng lọc khách hàng",
        "Tích hợp theo dõi attribution từ video đến lịch hẹn",
        "Tối ưu CRO hàng tháng dựa trên dữ liệu thực tế",
      ]),
      startingPrice: "Custom Proposal",
      badge: "Full Growth",
      displayOrder: 4,
      isFeatured: true,
      isPublished: true,
    },
  ];

  const serviceBySlug = new Map<string, string>();
  for (const s of servicesData) {
    const record = await prisma.service.upsert({
      where: { slug: s.slug },
      update: s,
      create: s,
    });
    serviceBySlug.set(record.slug, record.id);
  }
  console.log(`Seeded ${servicesData.length} services.`);

  // 3. Seed Case Studies (4 published featured case studies)
  const caseStudiesData = [
    {
      slug: "alphatrade-academy-organic-growth",
      title: "Tăng trưởng doanh thu $120K/tháng từ hệ thống Organic Video cho AlphaTrade",
      clientName: "AlphaTrade Academy",
      clientLogoUrl: "/images/clients/alphatrade.svg",
      industry: "Trading Education",
      summary:
        "Tái cấu trúc toàn bộ kênh YouTube & Reels kết hợp VSL Funnel, giúp tăng 240% số lịch hẹn tư vấn đủ điều kiện trong 90 ngày.",
      challenge:
        "AlphaTrade có nền tảng chuyên môn sâu nhưng nội dung đăng tải rời rạc, giữ chân người xem dưới 28% và gần như phụ thuộc hoàn toàn vào quảng cáo trả phí có CPA ngày càng đắt đỏ.",
      solution:
        "TiTi Studio thiết lập lịch sản xuất 4 video YouTube chuyên sâu + 20 short-form/tháng, áp dụng công thức mở đầu trực diện vào nỗi đau trader và dẫn lưu lượng trực tiếp vào VSL Funnel sàng lọc tự động.",
      results:
        "Sau 90 ngày, kênh đạt hơn 4.8 triệu lượt xem tự nhiên, tỷ lệ click thumbnail trung bình tăng từ 5.6% lên 9.4% và mang về đều đặn $120K/tháng doanh thu từ nguồn organic.",
      metrics: JSON.stringify([
        { label: "Monthly Revenue", value: "$120K", delta: "+240%" },
        { label: "Organic Views (90d)", value: "4.8M", delta: "+410%" },
        { label: "Avg. YouTube CTR", value: "9.4%", delta: "+3.8%" },
      ]),
      coverImageUrl:
        "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1200&q=80",
      videoUrl: null,
      galleryUrls: JSON.stringify([
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
      ]),
      projectDuration: "90 Days",
      status: "PUBLISHED",
      isFeatured: true,
      displayOrder: 1,
      publishedAt: new Date("2026-10-15T09:00:00.000Z"),
      serviceSlugs: [
        "content-strategy-scripting",
        "high-retention-video-editing",
        "conversion-funnels-sales-systems",
      ],
    },
    {
      slug: "finpulse-coaching-lead-engine",
      title: "Xây dựng cỗ máy tạo 85 lịch Discovery Call mỗi tháng cho FinPulse Coaching",
      clientName: "FinPulse Coaching",
      clientLogoUrl: "/images/clients/finpulse.svg",
      industry: "FinTech & Coaching",
      summary:
        "Kết hợp sản xuất Short-form mật độ cao với hệ thống landing page VSL giúp tỷ lệ chuyển đổi đạt 6.2%.",
      challenge:
        "FinPulse sở hữu cộng đồng 40K follower nhưng tỷ lệ chuyển đổi sang cuộc gọi tư vấn dưới 0.4% do thiếu câu chuyện thương hiệu rõ ràng và trải nghiệm đặt lịch rườm rà.",
      solution:
        "Chúng tôi viết lại kịch bản định vị chuyên gia, triển khai hệ thống hậu kỳ tốc độ cao 48h và xây mới trang VSL tích hợp bộ lọc ngân sách giúp loại bỏ lead không phù hợp.",
      results:
        "Trong vòng 60 ngày, lượng cuộc gọi tư vấn đủ điều kiện tăng 310% (đạt 85 cuộc gọi/tháng), tỷ lệ chốt hợp đồng tăng từ 18% lên 31%.",
      metrics: JSON.stringify([
        { label: "Qualified Calls / Mo", value: "85", delta: "+310%" },
        { label: "Landing Conversion", value: "6.2%", delta: "+5.8%" },
        { label: "Close Rate", value: "31%", delta: "+13%" },
      ]),
      coverImageUrl:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
      videoUrl: null,
      galleryUrls: JSON.stringify([
        "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=80",
      ]),
      projectDuration: "60 Days",
      status: "PUBLISHED",
      isFeatured: true,
      displayOrder: 2,
      publishedAt: new Date("2026-10-28T09:00:00.000Z"),
      serviceSlugs: ["high-retention-video-editing", "conversion-funnels-sales-systems"],
    },
    {
      slug: "quantedge-labs-youtube-authority",
      title: "Nhân 5 lần tốc độ tăng trưởng Subscriber YouTube cho QuantEdge Labs",
      clientName: "QuantEdge Labs",
      clientLogoUrl: "/images/clients/quantedge.svg",
      industry: "SaaS & Analytics",
      summary:
        "Tối ưu hoàn toàn chiến lược Packaging (Tiêu đề + Thumbnail) và đồ họa giải thích dữ liệu cho nền tảng SaaS phân tích thị trường.",
      challenge:
        "Sản phẩm SaaS phức tạp khiến các video hướng dẫn trước đây khô khan, tỷ lệ click thấp (3.1%) và người xem rời bỏ ngay phút đầu tiên.",
      solution:
        "Thiết kế hệ thống visual storytelling chuyên dụng cho dữ liệu định lượng, thử nghiệm A/B 3 phiên bản thumbnail mỗi video và xây dựng chuỗi case study thực tế bằng sản phẩm.",
      results:
        "CTR trung bình nhảy vọt lên 10.2%, thời lượng xem trung bình tăng thêm 4 phút 20 giây và mang về hơn 1,400 lượt đăng ký dùng thử sản phẩm trả phí.",
      metrics: JSON.stringify([
        { label: "Avg. Video CTR", value: "10.2%", delta: "+7.1%" },
        { label: "New Subscribers", value: "+42K", delta: "5x Pace" },
        { label: "Paid Trial Signups", value: "1,420", delta: "+290%" },
      ]),
      coverImageUrl:
        "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80",
      videoUrl: null,
      galleryUrls: JSON.stringify([
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
      ]),
      projectDuration: "120 Days",
      status: "PUBLISHED",
      isFeatured: true,
      displayOrder: 3,
      publishedAt: new Date("2026-11-10T09:00:00.000Z"),
      serviceSlugs: [
        "content-strategy-scripting",
        "thumbnail-packaging-design",
        "high-retention-video-editing",
      ],
    },
    {
      slug: "velox-capital-founder-brand",
      title: "Định vị thương hiệu cá nhân Founder thu hút $2.4M dòng vốn & đối tác B2B",
      clientName: "Velox Capital Partners",
      clientLogoUrl: "/images/clients/velox.svg",
      industry: "Financial Advisory",
      summary:
        "Biến 2 giờ ghi hình mỗi tháng của Founder thành 24 tài sản nội dung đa nền tảng chuẩn editorial cao cấp.",
      challenge:
        "Nhà sáng lập bận rộn, chỉ có thể dành tối đa 2 giờ mỗi tháng cho truyền thông nhưng vẫn cần hiện diện uy tín trước tệp khách hàng tổ chức và nhà đầu tư cá nhân cao cấp.",
      solution:
        "Xây dựng quy trình phỏng vấn định hướng sẵn kịch bản 1 lần/tháng, cắt tách thông minh thành YouTube Podcast, LinkedIn Clips và Reels với màu sắc editorial tối giản sang trọng.",
      results:
        "Đạt 3.2 triệu lượt hiển thị nhắm đúng đối tượng mục tiêu trên YouTube & LinkedIn, tạo ra 19 cuộc họp đối tác chiến lược và đóng góp trực tiếp $2.4M giá trị hợp đồng mới.",
      metrics: JSON.stringify([
        { label: "Attributed Pipeline", value: "$2.4M", delta: "+185%" },
        { label: "Executive Impressions", value: "3.2M", delta: "+520%" },
        { label: "Founder Time / Mo", value: "2 hrs", delta: "-80%" },
      ]),
      coverImageUrl:
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
      videoUrl: null,
      galleryUrls: JSON.stringify([]),
      projectDuration: "6 Months",
      status: "PUBLISHED",
      isFeatured: true,
      displayOrder: 4,
      publishedAt: new Date("2026-11-24T09:00:00.000Z"),
      serviceSlugs: ["content-strategy-scripting", "thumbnail-packaging-design"],
    },
  ];

  const caseStudyBySlug = new Map<string, string>();
  for (const cs of caseStudiesData) {
    const { serviceSlugs, ...fields } = cs;
    const record = await prisma.caseStudy.upsert({
      where: { slug: fields.slug },
      update: fields,
      create: fields,
    });
    caseStudyBySlug.set(record.slug, record.id);

    // Sync M:N services
    await prisma.caseStudyService.deleteMany({ where: { caseStudyId: record.id } });
    const linkData = serviceSlugs
      .map((slug) => serviceBySlug.get(slug))
      .filter((id): id is string => Boolean(id))
      .map((serviceId) => ({ caseStudyId: record.id, serviceId }));

    if (linkData.length > 0) {
      await prisma.caseStudyService.createMany({ data: linkData });
    }
  }
  console.log(`Seeded ${caseStudiesData.length} case studies.`);

  // 4. Seed Testimonials (4 testimonials)
  const testimonialsData = [
    {
      authorName: "Marcus Vance",
      authorRole: "Founder & Head Trading Coach",
      companyName: "AlphaTrade Academy",
      avatarUrl:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&q=80",
      quote:
        "Chỉ sau 90 ngày đồng hành cùng TiTi Studio, lịch Discovery Call của chúng tôi luôn kín chỗ và doanh thu organic tăng hơn gấp đôi mà không cần đốt thêm ngân sách quảng cáo.",
      highlightMetric: "+240% Monthly Revenue",
      rating: 5,
      videoUrl: null,
      caseStudySlug: "alphatrade-academy-organic-growth",
      isFeatured: true,
      isPublished: true,
      displayOrder: 1,
    },
    {
      authorName: "Elena Tran",
      authorRole: "Co-Founder & Managing Director",
      companyName: "FinPulse Coaching",
      avatarUrl:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=256&q=80",
      quote:
        "Khác biệt lớn nhất của đội ngũ này là tư duy phễu kinh doanh. Họ không chỉ dựng video đẹp mà còn tối ưu từng câu hook và trang đặt lịch để mang về đúng khách hàng có ngân sách.",
      highlightMetric: "85 Qualified Calls / Mo",
      rating: 5,
      videoUrl: null,
      caseStudySlug: "finpulse-coaching-lead-engine",
      isFeatured: true,
      isPublished: true,
      displayOrder: 2,
    },
    {
      authorName: "David Chen",
      authorRole: "VP of Growth",
      companyName: "QuantEdge Labs",
      avatarUrl:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=256&q=80",
      quote:
        "Quy trình test thumbnail và kịch bản trực quan hóa dữ liệu giúp kênh YouTube SaaS của chúng tôi nhảy từ 3% lên trên 10% CTR. Đây là kênh mang lại user trả phí hiệu quả nhất năm nay.",
      highlightMetric: "10.2% Avg. YouTube CTR",
      rating: 5,
      videoUrl: null,
      caseStudySlug: "quantedge-labs-youtube-authority",
      isFeatured: true,
      isPublished: true,
      displayOrder: 3,
    },
    {
      authorName: "Jonathan Brooks",
      authorRole: "Managing Partner",
      companyName: "Velox Capital Partners",
      avatarUrl:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=256&q=80",
      quote:
        "Tôi chỉ mất đúng 2 tiếng mỗi tháng để quay theo kịch bản đội ngũ chuẩn bị sẵn. Phần còn lại từ dựng phim, đóng gói tới phân phối đều chạy như một cỗ máy chuyên nghiệp.",
      highlightMetric: "$2.4M Attributed Pipeline",
      rating: 5,
      videoUrl: null,
      caseStudySlug: "velox-capital-founder-brand",
      isFeatured: true,
      isPublished: true,
      displayOrder: 4,
    },
  ];

  // Reset and re-seed testimonials cleanly by checking authorName + companyName
  for (const t of testimonialsData) {
    const { caseStudySlug, ...fields } = t;
    const caseStudyId = caseStudySlug ? caseStudyBySlug.get(caseStudySlug) ?? null : null;
    const existing = await prisma.testimonial.findFirst({
      where: { authorName: fields.authorName, companyName: fields.companyName },
    });

    if (existing) {
      await prisma.testimonial.update({
        where: { id: existing.id },
        data: { ...fields, caseStudyId, status: "approved" },
      });
    } else {
      await prisma.testimonial.create({
        data: { ...fields, caseStudyId, status: "approved" },
      });
    }
  }
  console.log(`Seeded ${testimonialsData.length} testimonials.`);

  // 5. Seed FAQs (5 items)
  const faqsData = [
    {
      question: "Quy trình onboarding và bắt đầu triển khai diễn ra như thế nào?",
      answer:
        "Ngay sau buổi Discovery Call và chốt phạm vi hợp tác, chúng tôi tiến hành Kick-off Audit trong 5 ngày đầu tiên để xây dựng Content Roadmap, bộ nhận diện chỉnh sửa video và cấu trúc phễu chuyển đổi. Lô nội dung đầu tiên sẽ sẵn sàng xuất bản trong vòng 14 ngày.",
      category: "PROCESS",
      displayOrder: 1,
      isPublished: true,
    },
    {
      question: "Founder / chuyên gia cần dành bao nhiêu thời gian mỗi tuần để quay video?",
      answer:
        "Trung bình bạn chỉ cần dành từ 2 đến 3 giờ mỗi tháng cho các phiên ghi hình theo kịch bản đã được viết sẵn từ trước. Toàn bộ khâu nghiên cứu, viết script, dựng phim, thiết kế thumbnail và tối ưu phễu do đội ngũ TiTi Studio đảm nhiệm.",
      category: "PROCESS",
      displayOrder: 2,
      isPublished: true,
    },
    {
      question: "Chi phí hợp tác được tính như thế nào?",
      answer:
        "Chúng tôi cung cấp các gói dịch vụ lẻ theo tháng (từ $1,800/tháng) hoặc gói Full Growth Partner thiết kế riêng theo mục tiêu doanh thu và khối lượng sản xuất. Sau buổi Discovery Call, bạn sẽ nhận được đề xuất chi tiết, minh bạch deliverables và không có chi phí ẩn.",
      category: "PRICING",
      displayOrder: 3,
      isPublished: true,
    },
    {
      question: "Bao lâu thì kênh và hệ thống phễu bắt đầu mang lại lịch hẹn tư vấn?",
      answer:
        "Thông thường các chỉ số tương tác, CTR và thời lượng xem cải thiện rõ rệt ngay trong 30 ngày đầu tiên. Dòng khách hàng đặt lịch Discovery Call ổn định từ organic thường hình thành mạnh mẽ từ ngày thứ 45 đến 90 khi hệ thống video và VSL hoạt động đồng bộ.",
      category: "RESULTS",
      displayOrder: 4,
      isPublished: true,
    },
    {
      question: "Studio có làm việc với các lĩnh vực ngoài tài chính / trading không?",
      answer:
        "Có. Dù thế mạnh cốt lõi của chúng tôi là Trading Coaches, Financial Educators và FinTech, hệ thống Content + Conversion Funnel này đã chứng minh hiệu quả vượt trội cho B2B SaaS, Agency và các Founder xây dựng thương hiệu cá nhân cao cấp.",
      category: "GENERAL",
      displayOrder: 5,
      isPublished: true,
    },
  ];

  for (const f of faqsData) {
    const existing = await prisma.faqItem.findFirst({
      where: { question: f.question },
    });
    if (existing) {
      await prisma.faqItem.update({ where: { id: existing.id }, data: f });
    } else {
      await prisma.faqItem.create({ data: f });
    }
  }
  console.log(`Seeded ${faqsData.length} FAQ items.`);

  // 6. Seed 2 sample Booking Inquiries for Admin Dashboard preview
  const sampleBookings = [
    {
      type: "DISCOVERY_CALL",
      fullName: "Nguyễn Minh Quân",
      email: "quan.nguyen@apextrading.vn",
      phone: "+84 901 234 567",
      companyOrBrand: "Apex Trading Hub",
      websiteOrSocialUrl: "https://youtube.com/@apextradinghub",
      serviceInterestId: serviceBySlug.get("conversion-funnels-sales-systems") ?? null,
      budgetRange: "5K_10K",
      preferredDate: new Date("2026-12-20T09:00:00.000Z"),
      timezone: "Asia/Ho_Chi_Minh",
      message:
        "Chúng tôi muốn tái cấu trúc kênh YouTube (hiện có 18K sub) và xây hệ thống VSL funnel để tăng lượng học viên coaching trong quý tới.",
      status: "NEW",
      source: "LANDING_CTA",
    },
    {
      type: "GENERAL_CONTACT",
      fullName: "Sarah Jenkins",
      email: "sarah@luminaquant.io",
      phone: "+1 415 555 0198",
      companyOrBrand: "Lumina Quant",
      websiteOrSocialUrl: "https://luminaquant.io",
      serviceInterestId: serviceBySlug.get("high-retention-video-editing") ?? null,
      budgetRange: "3K_5K",
      preferredDate: null,
      timezone: "America/New_York",
      message:
        "Looking for a dedicated video editing & thumbnail partner for our weekly YouTube product breakdowns.",
      status: "SCHEDULED",
      adminNotes: "Đã xác nhận lịch gọi Google Meet thứ 4 tuần sau.",
      source: "CONTACT_PAGE",
    },
  ];

  for (const b of sampleBookings) {
    const existing = await prisma.bookingInquiry.findFirst({
      where: { email: b.email },
    });
    if (!existing) {
      await prisma.bookingInquiry.create({ data: b });
    }
  }
  console.log(`Seeded sample booking inquiries.`);
  console.log("Database seed completed successfully.");
}

main()
  .catch((error) => {
    console.error("Error seeding database:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
