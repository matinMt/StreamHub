// ==================== ترجمه‌ها (کامل) ====================
window.STREAMHUB_CATEGORIES = [
  { fa:'بازی‌های دیگر', en:'Other Games', key:'gaming', icon:'🎮', color:'#9147ff' },
  { fa:'جاست چت', en:'Just Chatting', key:'chatting', icon:'💬', color:'#ff6b8a' },
  { fa:'موسیقی', en:'Music', key:'music', icon:'🎵', color:'#28c7b7' },
  { fa:'ورزشی', en:'Sports', key:'sports', icon:'🏆', color:'#45aaf2' },
  { fa:'تکنولوژی', en:'Technology', key:'tech', icon:'🧠', color:'#40c9a2' },
  { fa:'ماینکرفت', en:'Minecraft', key:'minecraft', icon:'⛏️', color:'#79b34b' },
  { fa:'کانتر استرایک ۲', en:'Counter-Strike 2', key:'cs2', icon:'🎯', color:'#d6a34b' },
  { fa:'جی‌تی‌ای', en:'Grand Theft Auto', key:'gta', icon:'🚘', color:'#e59c35' },
  { fa:'فورتنایت', en:'Fortnite', key:'fortnite', icon:'🪂', color:'#5975ed' },
  { fa:'ولورانت', en:'VALORANT', key:'valorant', icon:'🛡️', color:'#f15f6d' },
  { fa:'لیگ آو لجندز', en:'League of Legends', key:'lol', icon:'⚔️', color:'#bd9b40' },
  { fa:'دوتا ۲', en:'Dota 2', key:'dota2', icon:'🩸', color:'#c45454' },
  { fa:'ای‌ای اسپورتس اف‌سی', en:'EA SPORTS FC', key:'ea-fc', icon:'⚽', color:'#58aa7b' },
  { fa:'پابجی', en:'PUBG', key:'pubg', icon:'🪖', color:'#bd794e' },
  { fa:'ایپکس لجندز', en:'Apex Legends', key:'apex', icon:'🚀', color:'#dd5353' },
  { fa:'انیمه', en:'Anime', key:'anime', icon:'🌸', color:'#d36ca4' },
  { fa:'فیلم و سریال', en:'Movies & TV', key:'movies', icon:'🎬', color:'#9572dc' },
  { fa:'آموزش', en:'Education', key:'education', icon:'📚', color:'#37a7b3' },
  { fa:'هنر و طراحی', en:'Art & Design', key:'art', icon:'🎨', color:'#e78c56' },
  { fa:'پادکست', en:'Podcasts', key:'podcasts', icon:'🎙️', color:'#7c87d8' }
];
window.translateCategory = function(value) {
  const normalized=String(value||'').trim().toLowerCase();
  const match=window.STREAMHUB_CATEGORIES.find(cat=>[cat.fa,cat.en,cat.key,...(cat.key==='gaming'?['گیمینگ','Gaming']:[])].some(name=>name.toLowerCase()===normalized));
  return match ? (currentLang==='en'?match.en:match.fa) : String(value||'');
};
window.renderStreamHubCategories = function (container, { limit = Infinity } = {}) {
  if (!container) return;
  const categories = window.STREAMHUB_CATEGORIES.slice(0, limit);
  container.innerHTML = categories.map(cat => {
    const title = currentLang === 'en' ? cat.en : cat.fa;
    const click = document.body.classList.contains('page-categories') ? '' : ' onclick="filterByCategory(this.dataset.categoryName)"';
    return `<button type="button" class="category-card category-art-card" data-category-name="${escapeHtml(cat.fa)}" style="--category-accent:${cat.color}"${click}><span class="category-art-icon" aria-hidden="true">${cat.icon}</span><span class="category-info"><span class="category-name">${escapeHtml(title)}</span></span></button>`;
  }).join('');
};

const translations = {
  fa: {
    search: "جستجوی استریمر یا بازی...",
    profile: "پروفایل",
    logout: "خروج",
    notification: "StreamHub بهترین سایت استریم ایرانی شد!",
    categories: "دسته‌بندی‌ها",
    liquid_glass: "افکت شیشه‌ای (خاموش‌کردن، روانی را بیشتر می‌کند)",
    support_intro: "تیکت‌ها و پاسخ‌ها به حساب شما متصل می‌مانند.",
    all: "همه",
    gaming: "گیمینگ",
    chatting: "جاست چت",
    music: "موسیقی",
    sports: "ورزشی",
    tech: "تکنولوژی",
    suggested: "استریم‌های زنده پیشنهادی",
    followed: "کانال‌های دنبال شده",
    live_chat: "چت",
    live: "لایو",
    offline: "آفلاین",
    follow: "فالو",
    unfollow: "آنفالو",
    dashboard: "داشبورد",
    settings: "تنظیمات",
    support: "پشتیبانی",
    terms: "قوانین",
    report: "گزارش مشکل",
    viewers: "بازدید",
    followers: "دنبال‌کننده",
    send: "ارسال",
    save: "ذخیره",
    donate: "دونیت",
    stream: "استریم",
    analytics: "آمار",
    chat_bot: "ربات چت",
    polls: "نظرسنجی‌ها",
    no_tickets: "هیچ تیکتی ثبت نشده است",
    write_problem: "مشکل یا سوال خود را بنویسید...",
    stream_title: "عنوان استریم",
    category_label: "دسته‌بندی",
    mature_content: "محتوای بزرگسال (۱۸+)",
    donate_link: "لینک حمایت مالی",
    stream_key: "کلید استریم",
    rtmp_server: "سرور RTMP",
    regenerate_key: "ساخت کلید جدید",
    bitrate_guide: "راهنمای بیت‌ریت و کیفیت",
    resolution: "رزولوشن",
    video_bitrate: "بیت‌ریت ویدیو",
    fps: "فریم بر ثانیه",
    audio_bitrate: "بیت‌ریت صدا",
    keyframe_interval: "فاصله کلیدی",
    edit_profile: "ویرایش پروفایل",
    display_name: "نام نمایشی",
    email: "ایمیل",
    bio: "بیوگرافی",
    change_username: "تغییر نام کاربری",
    current_username: "نام کاربری فعلی",
    new_username: "نام کاربری جدید",
    phone_number: "شماره تماس",
    verify_number: "تایید شماره",
    upload_avatar: "آپلود عکس پروفایل",
    upload_thumbnail: "آپلود تامنیل استریم",
    no_notifications: "هیچ نوتیفیکیشنی نیست",
    is_live_now: "الان لایو شد!",
    follow_notify: "شما {name} را فالو کردید",
    reply: "پاسخ",
    close: "بستن",
    total_views: "بازدید کل",
    total_live_time: "زمان کل پخش",
    peak_viewers: "بیشترین بازدید",
    best_day: "بهترین روز",
    best_hour: "بهترین ساعت",
    statistics: "آمار",
    active_polls: "نظرسنجی‌های فعال",
    create_poll: "ایجاد نظرسنجی",
    poll_question: "سوال نظرسنجی",
    option: "گزینه",
    duration_seconds: "مدت زمان (ثانیه)",
    add_option: "افزودن گزینه",
    bot_messages: "پیام‌های ربات",
    new_bot_message: "پیام جدید ربات",
    interval_minutes: "فاصله (دقیقه)",
    add_bot_message: "افزودن پیام ربات",
    mark_all_read: "همه را خوانده شد",
    clear_all: "پاک کردن همه",
    about: "درباره",
    joined: "عضو شده در",
    subscribe: "دنبال کردن",
    stream_profile: "پروفایل",
    live_stream: "لایو",
    viewers_count: "نفر در حال تماشا",
    report_streamer: "گزارش استریمر",
    share_stream: "اشتراک‌گذاری استریم",
    copied: "لینک کپی شد!",
    social_links: "لینک‌های شبکه‌های اجتماعی",
    instagram: "اینستاگرام",
    youtube: "یوتیوب",
    telegram: "تلگرام",
    twitter: "توییتر",
    save_links: "ذخیره لینک‌ها",
    terms_title: "قوانین و مقررات",
    terms_1: "احترام به کاربران: هرگونه توهین، نفرت‌پراکنی و محتوای نامناسب ممنوع است.",
    terms_2: "محتوای استریم: استریم‌های حاوی محتوای غیراخلاقی، خشونت‌آمیز یا غیرقانونی حذف خواهند شد.",
    terms_3: "حقوق مالکیت فکری: بارگذاری محتوای دارای حق کپی‌رایت بدون اجازه ممنوع است.",
    terms_4: "تبلیغات: تبلیغات بدون هماهنگی با مدیریت ممنوع می‌باشد.",
    terms_5: "حریم خصوصی: اطلاعات شخصی کاربران محفوظ است و در اختیار هیچ شخص ثالثی قرار نمی‌گیرد.",
    terms_6: "تغییر قوانین: مدیریت سایت حق تغییر قوانین را بدون اطلاع قبلی دارد.",
    terms_date: "تاریخ آخرین بروزرسانی: ۱۴۰۵/۰۹/۰۲",
    change_title: "تغییر تایتل",
    change_category: "تغییر موضوع",
    clear_chat: "پاک کردن چت",
    admin_panel: "پنل مدیریت",
    new_title: "تایتل جدید",
    new_category: "موضوع جدید",
    report_reason_1: "محتوای نامناسب",
    report_reason_2: "توهین و نفرت‌پراکنی",
    report_reason_3: "کلاهبرداری یا فیشینگ",
    report_reason_4: "نقض کپی‌رایت",
    report_reason_5: "سایر موارد",
    report_placeholder: "توضیحات اضافی (اختیاری)",
    home: "خانه",
    following: "دنبال شده‌ها",
    browse: "مرور",
    select_report_reason: "لطفاً دلیل گزارش را انتخاب کنید:",
    report_extra_label: "توضیحات اضافی (اختیاری)",
    send_report: "ارسال گزارش",
    report_desc_1: "محتوای نامناسب، خشونت یا صحنه‌های جنسی",
    report_desc_2: "توهین، نفرت‌پراکنی یا تبعیض",
    report_desc_3: "کلاهبرداری، فیشینگ یا لینک‌های مخرب",
    report_desc_4: "استفاده غیرمجاز از محتوای دارای کپی‌رایت",
    report_desc_5: "سایر مواردی که در لیست نیست",
    advertisement: "تبلیغات",
    ad_space: "فضای تبلیغاتی شما",
    ad_contact: "با ما تماس بگیرید: ads@streamhub.com",
    popular_categories: "دسته‌بندی‌های محبوب",
    recommended_streams: "استریم‌های زنده پیشنهادی",
    view_all: "مشاهده همه",
    no_live_streams: "هیچ کس الان لایو نیست",
    lock_chat: "قفل چت",
    lock_chat_desc: "فقط مدیران و صاحب استریم می‌توانند پیام بفرستند",
    follow_only_mode: "حالت فالو (فقط دنبال‌کنندگان)",
    follow_only_desc: "فقط کاربرانی که استریمر را دنبال می‌کنند می‌توانند چت کنند",
    sub_only_mode: "حالت ساب‌اسکرایبر",
    sub_only_desc: "فقط اعضای ویژه می‌توانند پیام بفرستند (دمو)",
    min_follow_time: "حداقل زمان دنبال کردن (دقیقه)",
    min_follow_desc: "فعال در حالت فالو",
    moderation_actions: "اقدامات مدیریتی",
    end_stream: "پایان استریم",
    stream_info: "اطلاعات استریم",
    chat_settings: "تنظیمات چت",
    about_us: "درباره ما",
    site_admin_panel: "پنل مدیریت سایت",
    maintenance_mode: "حالت تعمیر و نگهداری",
    maintenance_message: "در حال حاضر استریم کردن در سایت غیرفعال است. سایت در حال بروزرسانی و بهبود است. به زودی بازمی‌گردیم.",
    stream_settings_desc: "عنوان، دسته‌بندی و لینک حمایت مالی استریم خود را تنظیم کنید.", cancel: "انصراف", report_placeholder_text: "مشکلی را که با آن روبه‌رو شدید شرح دهید...",
    open_chat: "باز کردن چت", close_chat: "بستن چت", registered_users: "کاربران ثبت‌نام‌شده", active_streams: "استریم‌های فعال", total_views_stat: "بازدید کل", online_viewers: "بینندگان آنلاین",
    site_settings: "تنظیمات سایت", maintenance_desc: "با فعال‌سازی، صفحات عمومی پیام تعمیرات را نشان می‌دهند و استریم‌ها آفلاین می‌شوند.", user_management: "مدیریت کاربران", add_demo_user: "افزودن کاربر نمونه", quick_actions: "اقدامات سریع", refresh_stats: "به‌روزرسانی آمار", clear_all_chats: "پاک کردن همهٔ چت‌ها", reset_streams: "بازنشانی وضعیت استریم‌ها", received_reports: "گزارش‌های دریافتی", stream_management: "مدیریت استریم‌ها", blacklist_warnings: "استریمرهای اخطارگرفته و مسدودشده", streamer_search: "جستجوی استریمر...", admin_workspace_desc: "مدیریت وضعیت استریم‌ها، گزارش‌ها و تنظیمات StreamHub", reports_tab: "گزارش‌ها", search_action: "جستجو", no_reports: "هنوز گزارشی ثبت نشده است", streamer_reports: "گزارش‌های استریمرها", site_public_reports: "گزارش‌های عمومی سایت", streamer_label: "استریمر", reporter_label: "گزارش‌دهنده", details_label: "توضیحات", no_details: "ندارد", time_label: "زمان", message_label: "متن", warn_action: "اخطار", ban_action: "بن", unban_action: "آنبن", online_state: "آنلاین", offline_state: "آفلاین", status_label: "وضعیت", viewers_label: "بینندگان", warning_label: "اخطار", banned_state: "مسدود شده", view_stream: "مشاهده", no_streams_found: "استریمری پیدا نشد", no_blacklist: "فهرست مسدودها خالی است", delete_action: "حذف", confirm_delete_user: "کاربر {username} حذف شود؟", active_state: "فعال", inactive_state: "غیرفعال", maintenance_active: "سایت در حالت تعمیرات است", maintenance_inactive: "سایت به‌طور عادی کار می‌کند", confirm_clear_chats: "همهٔ چت‌ها پاک شوند؟", chats_cleared: "همهٔ چت‌ها پاک شدند.", confirm_reset_streams: "وضعیت استریم‌ها به حالت اولیه بازگردد؟", streams_reset: "وضعیت استریم‌ها بازنشانی شد.", streamer_banned_warning: "{username} پس از سه اخطار مسدود شد!", streamer_warned: "{username} اخطار گرفت؛ تعداد اخطارها: {count}", streamer_banned: "{username} مسدود شد.", streamer_unbanned: "مسدودیت {username} برداشته شد."
  },
  en: {
    search: "Search streamer or game...",
    profile: "Profile",
    logout: "Logout",
    notification: "StreamHub has been selected as the best streaming site in Iran and the world!",
    categories: "Categories",
    liquid_glass: "Liquid Glass effects (turn off for smoother performance)",
    support_intro: "Tickets and replies stay attached to your account.",
    all: "All",
    gaming: "Gaming",
    chatting: "Just Chat",
    music: "Music",
    sports: "Sports",
    tech: "Technology",
    suggested: "Live Recommended Streams",
    followed: "Followed Channels",
    live_chat: "Chat",
    live: "LIVE",
    offline: "OFFLINE",
    follow: "Follow",
    unfollow: "Unfollow",
    dashboard: "Dashboard",
    settings: "Settings",
    support: "Support",
    terms: "Terms of Service",
    report: "Report a Problem",
    viewers: "viewers",
    followers: "followers",
    send: "Send",
    save: "Save",
    donate: "Donate",
    stream: "Stream",
    analytics: "Analytics",
    chat_bot: "Chat Bot",
    polls: "Polls",
    no_tickets: "No tickets found",
    write_problem: "Write your problem or question...",
    stream_title: "Stream Title",
    category_label: "Category",
    mature_content: "Mature content (18+)",
    donate_link: "Donate / Support Link",
    stream_key: "Stream Key",
    rtmp_server: "RTMP Server",
    regenerate_key: "Regenerate Key",
    bitrate_guide: "Bitrate & Quality Guide",
    resolution: "Resolution",
    video_bitrate: "Video Bitrate (kbps)",
    fps: "FPS",
    audio_bitrate: "Audio Bitrate",
    keyframe_interval: "Keyframe Interval",
    edit_profile: "Edit Profile",
    display_name: "Display Name",
    email: "Email",
    bio: "Bio",
    change_username: "Change Username",
    current_username: "Current Username",
    new_username: "New Username",
    phone_number: "Phone Number",
    verify_number: "Verify Number",
    upload_avatar: "Upload Profile Picture",
    upload_thumbnail: "Upload Stream Thumbnail",
    no_notifications: "No notifications",
    is_live_now: "is live now!",
    follow_notify: "You followed {name}",
    reply: "Reply",
    close: "Close",
    total_views: "Total Views",
    total_live_time: "Total Live Time",
    peak_viewers: "Peak Viewers",
    best_day: "Best Day",
    best_hour: "Best Hour",
    statistics: "Statistics",
    active_polls: "Active Polls",
    create_poll: "Create Poll",
    poll_question: "Poll Question",
    option: "Option",
    duration_seconds: "Duration (seconds)",
    add_option: "Add Option",
    bot_messages: "Bot Messages",
    new_bot_message: "New Bot Message",
    interval_minutes: "Interval (minutes)",
    add_bot_message: "Add Bot Message",
    mark_all_read: "Mark all as read",
    clear_all: "Clear all",
    about: "About",
    joined: "Joined",
    subscribe: "Subscribe",
    stream_profile: "Profile",
    live_stream: "Live",
    viewers_count: "watching",
    report_streamer: "Report Streamer",
    share_stream: "Share Stream",
    copied: "Link copied!",
    social_links: "Social Media Links",
    instagram: "Instagram",
    youtube: "YouTube",
    telegram: "Telegram",
    twitter: "Twitter",
    save_links: "Save Links",
    terms_title: "Terms of Service",
    terms_1: "Respect for users: Any insults, hate speech or inappropriate content is prohibited.",
    terms_2: "Stream content: Streams containing immoral, violent or illegal content will be removed.",
    terms_3: "Intellectual property: Uploading copyrighted content without permission is prohibited.",
    terms_4: "Advertising: Advertising without coordination with the management is prohibited.",
    terms_5: "Privacy: Users' personal information is protected and will not be shared with any third party.",
    terms_6: "Changes to rules: The site management reserves the right to change the rules without prior notice.",
    terms_date: "Last updated: November 23, 2026",
    change_title: "Change Title",
    change_category: "Change Category",
    clear_chat: "Clear Chat",
    admin_panel: "Admin Panel",
    new_title: "New Title",
    new_category: "New Category",
    report_reason_1: "Inappropriate content",
    report_reason_2: "Insults or hate speech",
    report_reason_3: "Scam or phishing",
    report_reason_4: "Copyright violation",
    report_reason_5: "Other",
    report_placeholder: "Additional details (optional)",
    home: "Home",
    following: "Following",
    browse: "Browse",
    select_report_reason: "Please select a reason for reporting:",
    report_extra_label: "Additional details (optional)",
    send_report: "Submit Report",
    report_desc_1: "Inappropriate content, violence, or sexual scenes",
    report_desc_2: "Insults, hate speech, or discrimination",
    report_desc_3: "Scam, phishing, or malicious links",
    report_desc_4: "Unauthorized use of copyrighted content",
    report_desc_5: "Other reasons not listed above",
    advertisement: "Advertisement",
    ad_space: "Your ad space",
    ad_contact: "Contact us: ads@streamhub.com",
    popular_categories: "Popular Categories",
    recommended_streams: "Recommended Live Streams",
    view_all: "View all",
    no_live_streams: "No one is live right now",
    lock_chat: "Lock Chat",
    lock_chat_desc: "Only mods and streamer can chat",
    follow_only_mode: "Follow-Only Mode",
    follow_only_desc: "Only followers can chat",
    sub_only_mode: "Subscribers-Only Chat",
    sub_only_desc: "Only subscribers can chat (demo)",
    min_follow_time: "Minimum follow time (minutes)",
    min_follow_desc: "Active in follow-only mode",
    moderation_actions: "Moderation Actions",
    end_stream: "End Stream",
    stream_info: "Stream Information",
    chat_settings: "Chat Settings",
    about_us: "About Us",
    site_admin_panel: "Site Admin Panel",
    maintenance_mode: "Maintenance Mode",
    maintenance_message: "Streaming is currently disabled. The site is being updated. Please come back soon.",
    stream_settings_desc: "Set your stream title, category, and donation link.", cancel: "Cancel", report_placeholder_text: "Describe the problem you encountered...",
    open_chat: "Open chat", close_chat: "Close chat", registered_users: "Registered users", active_streams: "Active streams", total_views_stat: "Total views", online_viewers: "Online viewers",
    site_settings: "Site settings", maintenance_desc: "When enabled, public pages show a maintenance message and streams are taken offline.", user_management: "User management", add_demo_user: "Add demo user", quick_actions: "Quick actions", refresh_stats: "Refresh statistics", clear_all_chats: "Clear all chats", reset_streams: "Reset stream status", received_reports: "Received reports", stream_management: "Stream management", blacklist_warnings: "Warned and banned streamers", streamer_search: "Search streamers...", admin_workspace_desc: "Manage stream status, reports, and StreamHub settings", reports_tab: "Reports", search_action: "Search", no_reports: "No reports have been submitted yet.", streamer_reports: "Streamer reports", site_public_reports: "Public site reports", streamer_label: "Streamer", reporter_label: "Reporter", details_label: "Details", no_details: "None", time_label: "Time", message_label: "Message", warn_action: "Warn", ban_action: "Ban", unban_action: "Unban", online_state: "Online", offline_state: "Offline", status_label: "Status", viewers_label: "Viewers", warning_label: "Warning", banned_state: "Banned", view_stream: "View", no_streams_found: "No streamers found", no_blacklist: "The blacklist is empty", delete_action: "Delete", confirm_delete_user: "Delete user {username}?", active_state: "Active", inactive_state: "Inactive", maintenance_active: "The site is under maintenance", maintenance_inactive: "The site is operating normally", confirm_clear_chats: "Clear all chats?", chats_cleared: "All chats were cleared.", confirm_reset_streams: "Reset stream statuses?", streams_reset: "Stream statuses were reset.", streamer_banned_warning: "{username} was banned after three warnings.", streamer_warned: "{username} received a warning. Total warnings: {count}", streamer_banned: "{username} was banned.", streamer_unbanned: "{username} was unbanned."
  }
};

Object.assign(translations.fa, {
  about_tagline: "زیرساختی سریع و قابل‌اعتماد برای گیمرها و تولیدکنندگان محتوای ایرانی", about_story_title: "داستان ما",
  about_story: "StreamHub در اسفند ۱۴۰۴ با نام SightGaming آغاز شد. با زیرساخت اختصاصی و همراهی جامعهٔ استریمرها، برای ساخت بستری قابل‌اعتماد و متناسب با نیازهای استریم و گیمینگ ایران تلاش می‌کنیم.",
  about_contact: "تماس با ما", about_team: "هدف تیم", about_team_text: "هدف ما فراهم کردن زیرساختی پایدار با فناوری بومی برای استریمرها و بینندگان ایرانی است.",
  about_team_text_2: "ابزارهای حرفه‌ای برای رشد، تعامل بهتر و درآمد پایدار تولیدکنندگان محتوا فراهم می‌کنیم.", server_status: "وضعیت لحظه‌ای سرورها",
  server_uptime: "آپتایم سرور", streaming_hours: "ساعت استریم", registered_users_stat: "کاربران ثبت‌نام‌شده", active_streams_stat: "استریم‌های فعال",
  temperature: "دما", bandwidth: "پهنای باند", contact_address: "تهران، خیابان ولیعصر، پلاک ۱۲۳", opening_hours: "شنبه تا پنجشنبه، ساعت ۹ تا ۱۸", default_profile_bio: "من یک استریمر هستم.",
  settings_intro: "مدیریت حساب، حریم خصوصی و ترجیحات پخش در یک جا.", notifications: "اعلان‌ها", live_notifications: "هنگام آنلاین‌شدن کانال‌های دنبال‌شده خبر بده", email_updates: "اعلان‌های ایمیلی", privacy_safety: "حریم خصوصی و امنیت", public_profile: "نمایش عمومی پروفایل", allow_chat_messages: "اجازهٔ پیام در چت‌ها", stream_preferences: "ترجیحات استریم", default_category: "دسته‌بندی پیش‌فرض", mature_streams: "استریم محتوای بزرگسال (+۱۸)", appearance: "ظاهر", dark_mode: "حالت تیره", save_preferences: "ذخیره ترجیحات", preferences_saved: "ترجیحات ذخیره شد.", settings_profile: "حساب کاربری", settings_security: "امنیت حساب", terms_intro: "این قوانین برای حفظ امنیت، انصاف و احترام در جامعهٔ StreamHub تنظیم شده‌اند. ادامهٔ استفاده از سرویس به‌معنای پذیرش آن‌هاست."
});
Object.assign(translations.en, {
  about_tagline: "Fast, reliable streaming infrastructure for Iranian gamers and creators", about_story_title: "Our Story",
  about_story: "StreamHub began in March 2026 as SightGaming. With dedicated infrastructure and support from streamers, we are building a trusted platform tailored to Iran's streaming and gaming community.",
  about_contact: "Contact Us", about_team: "Our Mission", about_team_text: "We aim to provide stable, locally powered infrastructure for Iranian streamers and viewers.",
  about_team_text_2: "We provide professional tools that help creators grow, connect, and build sustainable income.", server_status: "Live Server Status",
  server_uptime: "Server Uptime", streaming_hours: "Streaming Hours", registered_users_stat: "Registered Users", active_streams_stat: "Active Streams",
  temperature: "Temperature", bandwidth: "Bandwidth", contact_address: "Valiasr Street, Tehran", opening_hours: "Saturday to Thursday, 9:00–18:00", default_profile_bio: "I am a streamer.",
  settings_intro: "Manage your account, privacy, and streaming preferences in one place.", notifications: "Notifications", live_notifications: "Notify me when followed channels go live", email_updates: "Email updates", privacy_safety: "Privacy & safety", public_profile: "Show my profile publicly", allow_chat_messages: "Allow messages in chats", stream_preferences: "Streaming preferences", default_category: "Default category", mature_streams: "Mature content streams (+18)", appearance: "Appearance", dark_mode: "Dark theme", save_preferences: "Save preferences", preferences_saved: "Preferences saved.", settings_profile: "Account", settings_security: "Account security", terms_intro: "These rules help keep the StreamHub community safe, fair, and respectful. Continuing to use the service means you accept them."
});

Object.assign(translations.fa, {
  about_tagline: "جایی برای پیدا کردن استریمرها، همراهی با جامعه‌ها و ساختن تجربه‌های زنده.", about_story: "StreamHub پروژه‌ای برای نزدیک‌تر کردن استریمرها و بیننده‌هاست. هدف ما ساخت تجربه‌ای ساده، سریع و قابل‌دسترس برای کشف کانال‌ها و گفت‌وگو در جامعه‌های زنده است.", about_team_text: "شفافیت دربارهٔ قابلیت‌های فعال و فراهم‌کردن ابزارهای امن برای جامعه، بخشی از مسیر ماست.", about_team_text_2: "پخش ویدیوی زنده هنوز فعال نشده است. در حال حاضر کانال‌های نمونه و گفت‌وگوی متصل به حساب کاربری در دسترس‌اند.",
  about_channels: "کانال‌های فهرست‌شده", about_live_channels: "کانال‌های آنلاین", about_community: "رشد جامعه", about_status: "وضعیت سرویس", service_active: "فعال", service_checking: "در حال بررسی", service_coming: "هنوز فعال نیست",
  creator_dashboard: "داشبورد سازنده", dashboard_subtitle: "مدیریت کانال و ابزارهای جامعه در یک فضای کاری.", creator_overview: "نمای کلی", stream_url_key: "آدرس و کلید استریم", achievements: "دستاوردها", studio: "استودیو", analytics: "آمار", moderation: "مدیریت چت", community: "جامعه", connections: "اتصال‌ها",
  dashboard_channel_status: "وضعیت کانال", dashboard_live_viewers: "بینندگان آنلاین", dashboard_followers: "دنبال‌کنندگان", dashboard_total_views: "بازدید کل", channel_not_linked: "هنوز کانالی به این حساب وصل نشده است.", channel_not_linked_desc: "برای فعال‌شدن تنظیمات استریم، ابتدا باید یک کانال در پنل مدیریت به حساب سازنده متصل شود.",
  stream_preview: "پیش‌نمایش استریم", stream_offline: "آفلاین", stream_title: "عنوان استریم", category_label: "دسته‌بندی", stream_description: "توضیحات کانال", save_changes: "ذخیره تغییرات", upload_thumbnail: "بارگذاری تصویر بندانگشتی", upload_avatar: "بارگذاری تصویر کانال", stream_url: "آدرس استریم", stream_key: "کلید استریم", ingest_not_configured: "ورودی ویدیویی هنوز راه‌اندازی نشده است.", ingest_not_configured_desc: "تا زمان راه‌اندازی امن سرور پخش، آدرس RTMP یا کلید ساختگی نشان داده نمی‌شود.", no_analytics_yet: "هنوز دادهٔ تحلیلی برای این کانال ثبت نشده است.", no_achievements_yet: "دستاوردها بعد از راه‌اندازی پخش زنده فعال می‌شوند.",
  chat_enabled: "فعال‌بودن چت", followers_only: "فقط دنبال‌کنندگان", slow_mode: "حالت آهسته", slow_seconds: "فاصلهٔ پیام‌ها (ثانیه)", banned_words: "واژه‌های مسدود", save_chat_rules: "ذخیره قوانین چت", chat_rules_saved: "قوانین چت ذخیره شد.", select_channel_first: "ابتدا باید کانال به حساب شما متصل شود.",
  settings_account: "حساب کاربری", settings_security: "امنیت", settings_preferences: "ترجیحات", settings_notifications: "اعلان‌ها", settings_connections: "اتصال‌ها", current_password: "گذرواژهٔ فعلی", new_password: "گذرواژهٔ جدید", confirm_password: "تکرار گذرواژهٔ جدید", update_password: "به‌روزرسانی گذرواژه", password_updated: "گذرواژه به‌روزرسانی شد.", password_mismatch: "گذرواژه‌های جدید یکسان نیستند.",
  settings_saved: "تنظیمات ذخیره شد.", settings_profile_hint: "اطلاعاتی که در پروفایل نمایش داده می‌شود.", settings_security_hint: "برای امنیت حساب از گذرواژهٔ طولانی و یکتا استفاده کن.", settings_notifications_hint: "اعلان‌های داخل سایت و مرورگر را مدیریت کن.", settings_connections_hint: "سرویس‌های متصل به حساب را مدیریت کن.", account_provider: "روش ورود", sign_in_with_github: "ورود با GitHub", connection_unavailable: "اتصال حساب‌ها هنوز فعال نیست.",
  admin_overview: "نمای کلی مدیریت", admin_workspace: "فضای کاری مدیر", admin_reports: "گزارش‌ها", admin_users: "کاربران", admin_channels: "کانال‌ها", admin_maintenance: "تعمیر و نگهداری", admin_audit: "فعالیت‌های مدیریتی", admin_no_channel: "کانالی پیدا نشد", report_status_open: "باز", report_status_reviewing: "در حال بررسی", report_status_resolved: "رسیدگی‌شده", update_status: "ثبت وضعیت"
});
Object.assign(translations.en, {
  about_tagline: "A place to discover streamers, join communities, and share live experiences.", about_story: "StreamHub is a project to bring streamers and viewers closer. Our goal is a simple, fast, and accessible way to discover channels and talk with live communities.", about_team_text: "Being clear about what is available and providing safe tools for the community are part of our mission.", about_team_text_2: "Live video broadcasting is not enabled yet. Demo channels and account-backed chat are currently available.",
  about_channels: "Listed channels", about_live_channels: "Online channels", about_community: "Community growth", about_status: "Service status", service_active: "Active", service_checking: "Checking", service_coming: "Not available yet",
  creator_dashboard: "Creator dashboard", dashboard_subtitle: "Manage your channel and community tools in one workspace.", creator_overview: "Overview", stream_url_key: "Stream URL & key", achievements: "Achievements", studio: "Studio", analytics: "Analytics", moderation: "Chat moderation", community: "Community", connections: "Connections",
  dashboard_channel_status: "Channel status", dashboard_live_viewers: "Live viewers", dashboard_followers: "Followers", dashboard_total_views: "Total views", channel_not_linked: "No channel is linked to this account yet.", channel_not_linked_desc: "To enable stream settings, a channel must first be assigned to this creator account in the admin panel.",
  stream_preview: "Stream preview", stream_offline: "Offline", stream_title: "Stream title", category_label: "Category", stream_description: "Channel description", save_changes: "Save changes", upload_thumbnail: "Upload thumbnail", upload_avatar: "Upload channel picture", stream_url: "Stream URL", stream_key: "Stream key", ingest_not_configured: "Video ingest is not configured yet.", ingest_not_configured_desc: "No placeholder RTMP address or fake key is shown before secure ingest is deployed.", no_analytics_yet: "No analytics have been recorded for this channel yet.", no_achievements_yet: "Achievements will be available after live broadcasting is launched.",
  chat_enabled: "Enable chat", followers_only: "Followers only", slow_mode: "Slow mode", slow_seconds: "Message interval (seconds)", banned_words: "Blocked words", save_chat_rules: "Save chat rules", chat_rules_saved: "Chat rules saved.", select_channel_first: "A channel must be linked to your account first.",
  settings_account: "Account", settings_security: "Security", settings_preferences: "Preferences", settings_notifications: "Notifications", settings_connections: "Connections", current_password: "Current password", new_password: "New password", confirm_password: "Confirm new password", update_password: "Update password", password_updated: "Password updated.", password_mismatch: "The new passwords do not match.",
  settings_saved: "Settings saved.", settings_profile_hint: "Information shown on your profile.", settings_security_hint: "Use a long, unique password to protect your account.", settings_notifications_hint: "Manage in-site and browser notifications.", settings_connections_hint: "Manage services connected to your account.", account_provider: "Sign-in method", sign_in_with_github: "Sign in with GitHub", connection_unavailable: "Account linking is not available yet.",
  admin_overview: "Admin overview", admin_workspace: "Admin workspace", admin_reports: "Reports", admin_users: "Users", admin_channels: "Channels", admin_maintenance: "Maintenance", admin_audit: "Admin activity", admin_no_channel: "No channels found", report_status_open: "Open", report_status_reviewing: "Reviewing", report_status_resolved: "Resolved", update_status: "Update status"
});

let currentLang = safeStorageGet("lang") || "fa";
let currentTheme = "dark";
function isSiteAdmin() {
  return ['owner','admin'].includes(window.streamHubBackend?.profile?.role);
}

// Browser storage can be disabled, full, or contain data from an older build.
function safeStorageGet(key) {
  try { return window.localStorage.getItem(key); } catch (error) { return null; }
}
function safeStorageSet(key, value) {
  try { window.localStorage.setItem(key, value); return true; } catch (error) { return false; }
}
function safeStorageRemove(key) {
  try { window.localStorage.removeItem(key); return true; } catch (error) { return false; }
}
function readStoredJSON(key, fallback) {
  const raw = safeStorageGet(key);
  if (raw === null) return fallback;
  try {
    const value = JSON.parse(raw);
    if (Array.isArray(fallback)) return Array.isArray(value) ? value : fallback;
    if (fallback && typeof fallback === "object") return value && typeof value === "object" && !Array.isArray(value) ? value : fallback;
    return value;
  } catch (error) { return fallback; }
}
function safeImageUrl(value) {
  const raw = String(value ?? "").trim();
  if (/^data:image\/(?:png|jpe?g|gif|webp);base64,/i.test(raw)) return raw;
  try {
    const url = new URL(raw, window.location.href);
    if (url.protocol === "https:" || (url.protocol === "http:" && url.origin === window.location.origin) || url.protocol === "file:") return url.href;
  } catch (error) {}
  return "";
}
function cssImageUrl(value) {
  const url = safeImageUrl(value);
  return url ? `url("${url.replace(/["\\\n\r]/g, "\\$&")}")` : "none";
}
function safeExternalUrl(value) {
  try {
    const url = new URL(String(value ?? ""));
    return ["http:", "https:"].includes(url.protocol) ? url.href : "#";
  } catch (error) { return "#"; }
}

let streamsData = [
  { id: 1, title: "استریم هیجان‌انگیز", streamer: "Aria kexoer", category: "گیمینگ", viewers: 0, avatar: "AK", avatarImg: safeStorageGet("avatar_1") || null, bg: safeStorageGet("thumbnail_1") || "https://placehold.co/400x200/9147ff/white?text=Aria+kexoer", live: false, followers: 600000, totalViews: 6000000, donateLink: safeStorageGet("donateLink_1") || "", currentViewers: 0 },
  { id: 2, title: "گپ و گفت صمیمانه", streamer: "Sam saberi", category: "جاست چت", viewers: 0, avatar: "SS", avatarImg: safeStorageGet("avatar_2") || null, bg: safeStorageGet("thumbnail_2") || "https://placehold.co/400x200/9147ff/white?text=Sam+saberi", live: false, followers: 300000, totalViews: 3000000, donateLink: safeStorageGet("donateLink_2") || "", currentViewers: 0 },
  { id: 3, title: "چالش و خنده", streamer: "Parsalip", category: "جاست چت", viewers: 0, avatar: "PA", avatarImg: safeStorageGet("avatar_3") || null, bg: safeStorageGet("thumbnail_3") || "https://placehold.co/400x200/9147ff/white?text=Parsalip", live: false, followers: 100000, totalViews: 1000000, donateLink: safeStorageGet("donateLink_3") || "", currentViewers: 0 },
  { id: 4, title: "لحظات جذاب", streamer: "biGeZMoGe", category: "جاست چت", viewers: 0, avatar: "BG", avatarImg: safeStorageGet("avatar_4") || null, bg: safeStorageGet("thumbnail_4") || "https://placehold.co/400x200/9147ff/white?text=biGeZMoGe", live: false, followers: 200000, totalViews: 2000000, donateLink: safeStorageGet("donateLink_4") || "", currentViewers: 0 },
  { id: 5, title: "بازی حرفه‌ای", streamer: "Flame Hossein", category: "گیمینگ", viewers: 0, avatar: "FH", avatarImg: safeStorageGet("avatar_5") || null, bg: safeStorageGet("thumbnail_5") || "https://placehold.co/400x200/9147ff/white?text=Flame+Hossein", live: false, followers: 120000, totalViews: 1200000, donateLink: safeStorageGet("donateLink_5") || "", currentViewers: 0 },
  { id: 6, title: "ملودی‌های شاد", streamer: "Hipoplogist", category: "موسیقی", viewers: 0, avatar: "HP", avatarImg: safeStorageGet("avatar_6") || null, bg: safeStorageGet("thumbnail_6") || "https://placehold.co/400x200/9147ff/white?text=Hipoplogist", live: false, followers: 130000, totalViews: 1300000, donateLink: safeStorageGet("donateLink_6") || "", currentViewers: 0 },
  { id: 7, title: "مسابقه فوتبال", streamer: "Saeeid RAF", category: "ورزشی", viewers: 0, avatar: "SR", avatarImg: safeStorageGet("avatar_7") || null, bg: safeStorageGet("thumbnail_7") || "https://placehold.co/400x200/9147ff/white?text=Saeeid+RAF", live: false, followers: 100000, totalViews: 1000000, donateLink: safeStorageGet("donateLink_7") || "", currentViewers: 0 },
  { id: 8, title: "تکنولوژی روز", streamer: "Aref Trex", category: "تکنولوژی", viewers: 0, avatar: "AT", avatarImg: safeStorageGet("avatar_8") || null, bg: safeStorageGet("thumbnail_8") || "https://placehold.co/400x200/9147ff/white?text=Aref+Trex", live: false, followers: 500000, totalViews: 5000000, donateLink: safeStorageGet("donateLink_8") || "", currentViewers: 0 }
];

// Demo channels stay visibly marked as demos until real video ingest exists.
streamsData.forEach(stream => {
  stream.demoMode = true;
  stream.live = true;
  const storedDemoViewers = Number(safeStorageGet(`demo_viewers_${stream.id}`));
  stream.viewers = Number.isFinite(storedDemoViewers) && storedDemoViewers > 0 ? storedDemoViewers : 38 + ((Number(stream.id) * 29) % 112);
  stream.currentViewers = stream.viewers;
});

let followedStreamers = [];
let notifications = []; // Account notifications are loaded from the server.
if (!Array.isArray(notifications)) notifications = [];
let tickets = readStoredJSON("tickets", []);
if (!Array.isArray(tickets)) tickets = [];
let userAvatars = readStoredJSON("userAvatars", {});
if (!userAvatars || typeof userAvatars !== "object" || Array.isArray(userAvatars)) userAvatars = {};

const reportReasons = [
  { key: "inappropriate", icon: "🔞", label: "report_reason_1", desc: "report_desc_1" },
  { key: "hate", icon: "💢", label: "report_reason_2", desc: "report_desc_2" },
  { key: "scam", icon: "🎭", label: "report_reason_3", desc: "report_desc_3" },
  { key: "copyright", icon: "©️", label: "report_reason_4", desc: "report_desc_4" },
  { key: "other", icon: "❓", label: "report_reason_5", desc: "report_desc_5" }
];

// ========== توابع کمکی ==========
function escapeHtml(str) {
  return String(str ?? "").replace(/[&<>"']/g, function(m) {
    return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[m];
  });
}

function formatNumber(num) {
  const value = Number(num);
  if (!Number.isFinite(value)) return "0";
  return value >= 1000 ? (value / 1000).toFixed(1) + 'k' : String(value);
}

function compressImage(file, maxSizeKB, callback) {
  const reader = new FileReader();
  reader.onload = function(e) {
    const img = new Image();
    img.onload = function() {
      const canvas = document.createElement('canvas');
      let width = img.width;
      let height = img.height;
      const maxDim = 800;
      if (width > maxDim || height > maxDim) {
        if (width > height) {
          height = (height * maxDim) / width;
          width = maxDim;
        } else {
          width = (width * maxDim) / height;
          height = maxDim;
        }
      }
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, width, height);
      let quality = 0.8;
      let result = canvas.toDataURL('image/jpeg', quality);
      while (result.length > maxSizeKB * 1024 && quality > 0.2) {
        quality -= 0.1;
        result = canvas.toDataURL('image/jpeg', quality);
      }
      callback(result);
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

function saveAvatar(streamId, file) {
  compressImage(file, 200, (imgData) => {
    const stream = streamsData.find(s => s.id === streamId);
    const save = window.streamHubBackend?.configured ? window.streamHubBackend.updateStream(streamId,{avatar_url:imgData}) : Promise.reject(new Error('BACKEND_NOT_CONFIGURED'));
    save.then(()=>{if(stream)stream.avatarImg=imgData;safeStorageSet(`avatar_${streamId}`,imgData);renderStreams();renderFollowedSidebar();if(document.getElementById("streamerAvatarNew"))loadStreamPage();alert(currentLang==='fa'?'تصویر کانال در سرور ذخیره شد.':'Channel image saved to the server.');}).catch(()=>alert(currentLang==='fa'?'ذخیره تصویر کانال ناموفق بود. اتصال Supabase را بررسی کنید.':'Could not save the channel image. Check Supabase.'));
  });
}

function saveThumbnail(streamId, file) {
  compressImage(file, 300, (imgData) => {
    const stream = streamsData.find(s => s.id === streamId);
    const save = window.streamHubBackend?.configured ? window.streamHubBackend.updateStream(streamId,{thumbnail_url:imgData}) : Promise.reject(new Error('BACKEND_NOT_CONFIGURED'));
    save.then(()=>{if(stream)stream.bg=imgData;safeStorageSet(`thumbnail_${streamId}`,imgData);renderStreams();const bannerElement=document.querySelector('.card-banner');if(bannerElement&&streamId===Number(new URLSearchParams(location.search).get('id')))bannerElement.style.backgroundImage=cssImageUrl(imgData);alert(currentLang==='fa'?'تصویر بندانگشتی در سرور ذخیره شد.':'Thumbnail saved to the server.');}).catch(()=>alert(currentLang==='fa'?'ذخیره تصویر ناموفق بود. اتصال Supabase را بررسی کنید.':'Could not save the image. Check Supabase.'));
  });
}

function loadFollowed() {
  const saved = safeStorageGet("followed");
  if (saved) {
    followedStreamers = readStoredJSON("followed", []);
    followedStreamers = followedStreamers.map(f => streamsData.find(s => s.id === f.id) || f);
  } else {
    followedStreamers = [];
    saveFollowed();
  }
}
function saveFollowed() { safeStorageSet("followed", JSON.stringify(followedStreamers)); }
function isFollowed(id) { return followedStreamers.some(s => s.id === id); }

async function toggleFollow(stream, sourceButton = null) {
  const wasFollowed = isFollowed(stream.id);
  const backend = window.streamHubBackend;
  if (backend?.configured) {
    if (!backend.user) { location.href = betaPage(`login?next=${encodeURIComponent(location.href)}`); return; }
    try { if (wasFollowed) await backend.unfollowStream(stream.id); else await backend.followStream(stream.id); }
    catch (_) { alert(currentLang === 'fa' ? 'ذخیرهٔ دنبال‌کردن انجام نشد.' : 'Could not save this follow.'); return; }
  } else if (backend) {
    alert(currentLang === 'fa' ? 'برای دنبال‌کردن ابتدا اتصال سرور را تنظیم کنید.' : 'Follow is unavailable until the backend is configured.'); return;
  }
  if (wasFollowed) {
    followedStreamers = followedStreamers.filter(s => s.id !== stream.id);
    addNotification("فالو", `${translations[currentLang].unfollow} ${stream.streamer}`);
  } else {
    followedStreamers.push(stream);
    addNotification("فالو جدید", translations[currentLang].follow_notify.replace("{name}", stream.streamer));
  }
  saveFollowed();
  renderFollowedSidebar();
  ensureSidebarSuggestions();
  updateFollowButton(stream.id);
  const followBtn = sourceButton || document.getElementById("followStreamBtnNew") || document.getElementById('subscribeBtn');
  showFollowActionAnimation(followBtn, !wasFollowed);
  if (window.location.pathname.includes("following") && typeof renderFollowingPage === 'function') renderFollowingPage();
  if (window.location.pathname.includes("profile")) loadProfilePageData();
}

function showFollowActionAnimation(button, following) {
  if (!button) return;
  const rect = button.getBoundingClientRect();
  const effect = document.createElement('span');
  effect.className = `follow-action-fx ${following ? 'is-following' : 'is-unfollowing'}`;
  effect.setAttribute('aria-hidden','true');
  effect.style.left = `${rect.left + rect.width / 2}px`;
  effect.style.top = `${rect.top + rect.height / 2}px`;
  effect.innerHTML = following
    ? '<i class="fx-heart">💜</i><i class="fx-spark fx-spark-one">✨</i><i class="fx-spark fx-spark-two">💖</i>'
    : '<i class="fx-heart fx-broken-heart">💔</i><i class="fx-spark fx-spark-one">💔</i><i class="fx-spark fx-spark-two">✨</i>';
  document.body.appendChild(effect);
  button.classList.remove('follow-button-pulse'); void button.offsetWidth; button.classList.add('follow-button-pulse');
  window.setTimeout(() => { effect.remove(); button.classList.remove('follow-button-pulse'); }, 1000);
}

function updateFollowButton(streamId) {
  const btn = document.getElementById("followStreamBtnNew");
  if (btn) {
    btn.innerHTML = isFollowed(streamId) ? `❤️ ${translations[currentLang].unfollow}` : `🤍 ${translations[currentLang].follow}`;
  }
}

function addNotification(title, message) {
  if(window.streamHubBackend?.configured) return;
  notifications.unshift({ id: Date.now(), title, message, time: new Date().toLocaleTimeString(), read: false });
  notifications = notifications.slice(0, 50);
  safeStorageSet("notifications", JSON.stringify(notifications));
  renderNotifications();
}
async function refreshAccountNotifications(){
  const api=window.streamHubBackend;
  if(!api?.user){notifications=[];renderNotifications();return;}
  try { notifications=await api.listNotifications();renderNotifications(); } catch(_) {}
}
async function markAllNotificationsRead() { try{await window.streamHubBackend?.readNotifications();await refreshAccountNotifications();}catch(_){} }
async function clearAllNotifications() { await markAllNotificationsRead(); }
async function markAsRead(id) { try{await window.streamHubBackend?.readNotifications(id);await refreshAccountNotifications();}catch(_){} }
window.addEventListener('streamhub:auth-change',refreshAccountNotifications);
window.addEventListener('focus',refreshAccountNotifications);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshAccountNotifications();});
setInterval(()=>{if(!document.hidden&&window.streamHubBackend?.user)refreshAccountNotifications();},15000);
window.streamHubBackend?.ready?.then(refreshAccountNotifications);

function renderNotifications() {
  const container = document.getElementById("notificationList");
  if (!container) return;
  const t = translations[currentLang];
  const badge = document.getElementById("notificationBadge");
  const unread = notifications.filter(n => !n.read).length;
  if (badge) { badge.style.display = unread ? "flex" : "none"; badge.innerText = unread > 9 ? "9+" : unread; }
  container.dir = currentLang === "fa" ? "rtl" : "ltr";
  const trigger = container.parentElement?.querySelector('.notification-trigger');
  if (trigger) {
    const rect = trigger.getBoundingClientRect(), width = Math.min(370, Math.max(240, window.innerWidth - 20));
    const left = Math.max(10, Math.min(window.innerWidth - width - 10, currentLang === 'fa' ? rect.left : rect.right - width));
    container.style.position = 'fixed'; container.style.width = `${width}px`; container.style.left = `${left}px`; container.style.right = 'auto'; container.style.top = `${Math.min(window.innerHeight - 80, rect.bottom + 8)}px`;
  }
  const heading = currentLang === "fa" ? "اعلان‌ها" : "Notifications";
  const actions = `<div class="notification-header"><div><strong>🔔 ${heading}</strong><small>${unread} ${currentLang === "fa" ? "خوانده‌نشده" : "unread"}</small></div><div class="notification-actions"><button class="notification-action-btn" onclick="markAllNotificationsRead()" title="${escapeHtml(t.mark_all_read)}" aria-label="${escapeHtml(t.mark_all_read)}">✓</button><button class="notification-action-btn" onclick="clearAllNotifications()" title="${escapeHtml(t.clear_all)}" aria-label="${escapeHtml(t.clear_all)}">⌫</button></div></div>`;
  if (!notifications.length) { container.innerHTML = actions + `<div class="notification-empty"><span>🔕</span><strong>${escapeHtml(t.no_notifications)}</strong></div>`; return; }
  container.innerHTML = actions + `<div class="notification-list">${notifications.map(n => { const localized = localizeNotification(n); return `<button type="button" class="notification-item ${n.read ? 'is-read' : 'is-unread'}" onclick="markAsRead(${Number(n.id)})"><span class="notification-item-icon">${n.read ? '📨' : '✨'}</span><span class="notification-item-copy"><strong>${escapeHtml(localized.title)}</strong><small>${escapeHtml(localized.message)}</small><time>${escapeHtml(n.time)}</time></span>${n.read ? '' : '<i aria-label="Unread"></i>'}</button>`; }).join('')}</div>`;
}

function localizeNotification(notification) {
  let title = String(notification.title ?? ''), message = String(notification.message ?? '');
  if(notification.kind==='new_follow')return {title:currentLang==='fa'?'دنبال‌کننده جدید':'New follower',message};
  if(notification.kind==='stream_live')return {title:currentLang==='fa'?'استریمر مورد علاقه شما لایو شد':'Followed channel is live',message};
  if(notification.kind==='support_reply')return {title:currentLang==='fa'?'پاسخ پشتیبانی':'Support reply',message};
  if (currentLang !== 'en') return { title, message };
  const titles = { 'فالو':'Follow', 'فالو جدید':'New follow', 'مدیریت':'Moderation', 'داشبورد':'Dashboard', 'گزارش استریمر':'Streamer report', 'گزارش جدید':'New report', 'سیستم':'System', 'گزارش مشکل':'Report a problem' };
  title = titles[title] || title;
  const translationsByMessage = [
    [/^شما (.+) را فالو کردید$/, (_,name)=>`You followed ${name}`],
    [/^(?:لغو دنبال کردن|آنفالو) (.+)$/, (_,name)=>`You unfollowed ${name}`],
    [/^(.+) آنفالو شد$/, (_,name)=>`You unfollowed ${name}`],
    [/^(.+) الان لایو شد!$/, (_,name)=>`${name} is live now!`],
    [/^چت پاک شد$/, ()=>'Chat cleared'],
    [/^تنظیمات استریم ذخیره شد\.?$/, ()=>'Stream settings saved.'],
    [/^تایتل استریم به ["“](.+)["”] تغییر کرد$/, (_,value)=>`Stream title changed to “${value}”`],
    [/^دسته‌بندی استریم به (.+) تغییر کرد$/, (_,value)=>`Stream category changed to ${({ 'گیمینگ':'Gaming','جاست چت':'Just Chat','موسیقی':'Music','ورزشی':'Sports','تکنولوژی':'Technology' })[value] || value}`],
    [/^(.+) با ۳ اخطار بن شد\.$/, (_,name)=>`${name} was banned after 3 warnings.`],
    [/^(.+) توسط ادمین بن شد\.$/, (_,name)=>`${name} was banned by an admin.`],
    [/^(.+) آنبن شد\.$/, (_,name)=>`${name} was unbanned.`],
    [/^گزارش علیه استریمر: (.+)$/, (_,details)=>`Streamer report: ${details}`]
  ];
  for (const [pattern, render] of translationsByMessage) { const match=message.match(pattern); if (match) { message=render(...match); break; } }
  return { title, message };
}

function initNotificationToggle() {
  document.querySelectorAll('.notification-dropdown').forEach(dropdown => {
    const trigger = dropdown.querySelector('.notification-trigger'); if (!trigger) return;
    trigger.type = 'button'; trigger.setAttribute('aria-haspopup','true'); trigger.setAttribute('aria-expanded','false');
    trigger.onclick = event => { event.stopPropagation(); toggleAccountPanel(dropdown, trigger); };
  });
  document.querySelectorAll('.profile-dropdown').forEach(dropdown => {
    const trigger = dropdown.querySelector('.profile-trigger'); if (!trigger) return;
    trigger.type = 'button'; trigger.setAttribute('aria-haspopup','true'); trigger.setAttribute('aria-expanded','false');
    trigger.onclick = event => {
      event.stopPropagation();
      if (window.streamHubBackend && !window.streamHubBackend.user) { location.href = betaPage(`login?next=${encodeURIComponent(location.href)}`); return; }
      toggleAccountPanel(dropdown, trigger);
    };
  });
  if (!document.documentElement.dataset.accountPanelCloseBound) {
    document.addEventListener('click', event => {
      if (!event.target.closest('.notification-dropdown, .profile-dropdown')) closeAccountPanels();
    });
    document.addEventListener('keydown', event => { if (event.key === 'Escape') closeAccountPanels(); });
    document.documentElement.dataset.accountPanelCloseBound='true';
  }
}

function closeAccountPanels() {
  document.querySelectorAll('.notification-dropdown.is-open, .profile-dropdown.is-open').forEach(dropdown => {
    dropdown.classList.remove('is-open');
    dropdown.querySelector('.notification-trigger, .profile-trigger')?.setAttribute('aria-expanded','false');
  });
}

function toggleAccountPanel(dropdown, trigger) {
  const shouldOpen = !dropdown.classList.contains('is-open');
  closeAccountPanels();
  if (shouldOpen) {
    dropdown.classList.add('is-open');
    trigger.setAttribute('aria-expanded','true');
  }
}

function changeUsernameGlobal(oldName, newName) {
  if (!newName || newName.trim() === "") return false;
  if (streamsData.some(s => s.streamer === newName)) { alert("این نام کاربری قبلاً وجود دارد"); return false; }
  streamsData.forEach(stream => { if (stream.streamer === oldName) stream.streamer = newName; });
  followedStreamers = followedStreamers.map(f => streamsData.find(s => s.id === f.id) || f);
  saveFollowed();
  safeStorageSet('currentUser', newName);
  safeStorageSet('userName', newName);
  tickets.forEach(ticket => { if (ticket.user === oldName) ticket.user = newName; if (ticket.replies) ticket.replies.forEach(r => { if (r.user === oldName) r.user = newName; }); });
  safeStorageSet("tickets", JSON.stringify(tickets));
  return true;
}

function addChatMessage(streamId, username, message) {
  // Chat is server-owned once the Supabase backend is configured. Never fall
  // back to localStorage, which would falsely imply a shared conversation.
  if (window.streamHubBackend?.configured) {
    return window.streamHubBackend.sendChat(streamId, message);
  }
  if (!safeStorageGet('currentUser')) {
      window.location.href = betaPage(`login?next=${encodeURIComponent(window.location.href)}`);
    return Promise.reject(new Error('LOGIN_REQUIRED'));
  }
  return Promise.reject(new Error('BACKEND_NOT_CONFIGURED'));
}

function renderRemoteChatMessages(streamId, rows, canModerate = false) {
  const container = document.getElementById('chatMessages');
  if (!container) return;
  const previousTop=container.scrollTop;
  const followBottom=!container.childElementCount || container.scrollHeight-container.clientHeight-previousTop<48;
  container.innerHTML = rows.slice(-60).map(row => {
    const name = row.author?.display_name || row.author?.username || 'User';
    const avatar = safeImageUrl(row.author?.avatar_url);
    const time = new Date(row.created_at).toLocaleTimeString(currentLang === 'fa' ? 'fa-IR' : 'en-US', {hour:'2-digit', minute:'2-digit'});
    return `<div class="chat-message-item" data-chat-message-id="${Number(row.id)||0}" data-reply-to="${Number(row.reply_to)||0}" data-chat-user-id="${escapeHtml(row.user_id||'')}" data-chat-body="${escapeHtml(row.body||'')}"><div class="chat-avatar">${avatar ? `<img src="${escapeHtml(avatar)}" alt="">` : escapeHtml(name.slice(0,1).toUpperCase())}</div><div class="chat-content"><button type="button" class="chat-username chat-user-trigger">${escapeHtml(name)}</button><span class="chat-time">${escapeHtml(time)}</span>${row.reply_to?`<small class="chat-reply-reference">${escapeHtml(rows.find(r=>r.id===row.reply_to)?.body||'↪')}</small>`:''}<div class="chat-text" dir="auto">${escapeHtml(row.body)}</div></div><button type="button" class="chat-reply-trigger" aria-label="Reply" title="Reply">↩</button></div>`;
  }).join('');
  container.querySelectorAll('.chat-avatar img').forEach(image => {
    image.addEventListener('error', () => {
      const label = image.closest('.chat-message-item')?.querySelector('.chat-username')?.textContent?.trim() || '👤';
      image.replaceWith(document.createTextNode(label.slice(0, 1).toUpperCase()));
    }, { once: true });
  });
  container.querySelectorAll('.chat-user-trigger,.chat-avatar').forEach(button=>button.addEventListener('click',event=>{
    event.stopPropagation();const id=button.closest('[data-chat-user-id]')?.dataset.chatUserId;
    if(id) window.StreamHubChatActions.open({row:button.closest('[data-chat-user-id]'),streamId,canModerate,anchor:button,id:button.closest('[data-chat-user-id]').dataset.chatMessageId,userId:id,body:button.closest('[data-chat-user-id]').dataset.chatBody,name:button.closest('[data-chat-user-id]').querySelector('.chat-username')?.textContent||'User',input:document.getElementById('chatInput')});
  }));
  container.querySelectorAll('.chat-reply-trigger').forEach(button=>button.addEventListener('click',event=>{
    event.stopPropagation();const row=button.closest('[data-chat-message-id]');
    window.StreamHubChatActions.reply({row,streamId,canModerate,anchor:button,id:row.dataset.chatMessageId,userId:row.dataset.chatUserId,body:row.dataset.chatBody,name:row.querySelector('.chat-username')?.textContent,input:document.getElementById('chatInput')});
  }));
  container.querySelectorAll('.chat-user-menu-trigger').forEach(button=>button.addEventListener('click',event=>{event.stopPropagation();showChatUserPopover(button.closest('[data-chat-message-id]'),streamId,canModerate,button);}));
  container.scrollTop=followBottom ? container.scrollHeight : previousTop;
}

function showChatUserPopover(row,streamId,canModerate,anchor){
  if(!row)return;
  window.StreamHubChatActions.open({row,streamId,canModerate,anchor,id:row.dataset.chatMessageId,userId:row.dataset.chatUserId,body:row.dataset.chatBody,name:row.querySelector('.chat-username')?.textContent||'User',input:document.getElementById('chatInput')});
}

async function initRemoteStreamChat(streamId) {
  const backend = window.streamHubBackend;
  if (!backend) return;
  await backend.ready;
  const input = document.getElementById('chatInput');
  const send = document.getElementById('sendChatBtn');
  let status = document.getElementById('chatAuthHint');
  if (!status && input?.parentElement?.parentElement) {
    status = document.createElement('small'); status.id='chatAuthHint'; status.className='chat-auth-hint';
    input.parentElement.parentElement.insertAdjacentElement('beforebegin', status);
  }
  if (!backend.configured) {
    if (status) status.textContent = currentLang === 'fa' ? 'چت آنلاین پس از تنظیم اتصال سرور فعال می‌شود.' : 'Live chat will be available after backend setup.';
    if (input) input.disabled = true;
    if (send) send.disabled = true;
    return;
  }
  const auth = backend.user && backend.profile && !backend.profile.is_banned;
  if (input) { input.disabled = !auth; input.placeholder = auth ? (currentLang === 'fa' ? 'پیام خود را بنویسید…' : 'Write a message…') : backend.user ? (currentLang === 'fa' ? 'پروفایل حساب آماده نیست' : 'Account profile is not ready') : (currentLang === 'fa' ? 'برای گفتگو وارد شوید' : 'Sign in to chat'); }
  if (send) send.disabled = !auth;
  if (status && !auth) status.innerHTML = backend.user
    ? (currentLang === 'fa' ? 'ورود انجام شده؛ برای فعال‌شدن چت، ساخت پروفایل و migration دیتابیس Supabase باید کامل باشد.' : 'Signed in. Chat needs the Supabase profile and database migration to be installed.')
    : `<a href="login?next=${encodeURIComponent(location.href)}">${currentLang === 'fa' ? 'ورود یا ثبت‌نام برای ارسال پیام' : 'Sign in or create an account to chat'}</a>`;
  try {
    const ownedStream=auth?await backend.getOwnedStream().catch(()=>null):null;
    const canModerate=!!auth&&(isSiteAdmin()||Number(ownedStream?.id)===Number(streamId));
    if(canModerate&&input){
      let list=document.getElementById('streamChatCommandSuggestions');
      if(!list){list=document.createElement('datalist');list.id='streamChatCommandSuggestions';document.body.appendChild(list);}
      const commands=['/title ','/category ','/timeout ','/ban '];
      if(isSiteAdmin())commands.push('/clear','/warn','/unban');
      list.innerHTML=commands.map(command=>`<option value="${command}">`).join('');
      input.setAttribute('list',list.id);
    }
    let rows = await backend.loadChat(streamId);
    renderRemoteChatMessages(streamId, rows,canModerate);
    backend.subscribeChat(streamId, row => { rows = [...rows, row].slice(-60); renderRemoteChatMessages(streamId, rows,canModerate); });
    if (auth) {
      const sendMessage = async () => {
        const text = input?.value.trim();
        if (!text) return;
        send.disabled = true;
        try {
          const [command, ...args] = text.split(/\s+/);
          if(canModerate&&['/ban','/timeout'].includes(command)){
            const username=(args[0]||'').replace(/^@/,'').toLowerCase();
            const target=rows.findLast(row=>[row.author?.username,row.author?.display_name,row.user].some(name=>String(name||'').toLowerCase()===username));
            if(!username||!target?.user_id)throw new Error('CHAT_USER_NOT_FOUND');
            if(command==='/ban')await backend.banChatUser(streamId,target.user_id);
            else await backend.timeoutChatUser(streamId,target.user_id,Number(args[1])||10,'Chat moderation');
            input.value='';return;
          }
          if (canModerate && /^\/(ban|unban|warn|clear|title|category)$/.test(command)) {
            if(!isSiteAdmin()&&!['/title','/category'].includes(command))throw new Error('STAFF_ONLY');
            const action = ({'/ban':'ban_streamer','/unban':'unban_streamer','/warn':'warn_streamer','/clear':'clear_chat','/title':'update_stream'})[command];
            const payload = command === '/title' ? {title:args.join(' ')} : command === '/category' ? {category:args.join(' ')} : {};
            if (['/title','/category'].includes(command) && !Object.values(payload)[0]) throw new Error('VALUE_REQUIRED');
            if(command==='/title'||command==='/category') await backend.updateStream(streamId,payload); else await backend.adminAction(action, streamId, payload);
            if (command === '/title') { const stream=streamsData.find(item=>item.id===streamId); if(stream){stream.title=payload.title;const titleEl=document.getElementById('streamTitleLarge');if(titleEl)titleEl.textContent=payload.title;} }
            if (command === '/category') { const stream=streamsData.find(item=>item.id===streamId); if(stream){stream.category=payload.category;const catEl=document.getElementById('statCategory');if(catEl)catEl.textContent=payload.category;} }
            if (command === '/clear') { rows=[]; renderRemoteChatMessages(streamId, rows,canModerate); }
            input.value=''; return;
          }
          await backend.sendChat(streamId, text,window.__streamHubReply?.id||null); window.StreamHubChatActions.clearReply(); input.value = '';
        }
        catch (error) { if (status) status.textContent = error.message === 'ACCOUNT_BANNED' ? 'حساب شما اجازهٔ ارسال پیام ندارد.' : 'ارسال پیام ناموفق بود.'; }
        finally { send.disabled = false; }
      };
      send.onclick = sendMessage;
      input.onkeydown = event => { if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); sendMessage(); } };
    }
  } catch (error) { if (status) status.textContent = currentLang === 'fa' ? 'دریافت پیام‌های چت ناموفق بود.' : 'Could not load chat messages.'; }
  try {
    await window.__streamHubPresence?.leave?.();
    window.__streamHubPresence = await backend.joinPresence(streamId, viewers => {
      window.__streamHubOnlineViewers = viewers;
      const stream = streamsData.find(item => item.id === streamId);
      if (stream && !stream.demoMode) stream.currentViewers = stream.viewers = viewers.length;
      const count = document.getElementById('liveViewCount');
      if (count && stream && !stream.demoMode) animateViewerCount(count, viewers.length);
    });
  } catch (_) { /* Presence is optional until realtime is enabled in the project. */ }
}

/* Legacy local chat renderer retained for pages opened before backend setup. */
function addLegacyChatMessage(streamId, username, message) {
  const now = new Date();
  let hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12;
  const timeStr = `${hours}:${minutes.toString().padStart(2,'0')}:${seconds.toString().padStart(2,'0')} ${ampm}`;
  const key = `chat_${streamId}`;
  const messages = readStoredJSON(key, []);
  let userAvatar = null;
  const currentUser = safeStorageGet('currentUser') || 'کاربر';
  if (username === currentUser) userAvatar = safeStorageGet('userAvatar');
  else userAvatar = userAvatars[username];
  messages.push({ user: username, text: message, time: timeStr, avatar: userAvatar });
  safeStorageSet(key, JSON.stringify(messages.slice(-100)));
  displayChatMessages(streamId);
  updateViewersList(streamId, username, true);
}

function displayChatMessages(streamId) {
  const container = document.getElementById("chatMessages");
  if (!container) return;
  const key = `chat_${streamId}`;
  const messages = readStoredJSON(key, []);
  const newHtml = messages.slice(-50).map(m => `
    <div class="chat-message-item">
      <div class="chat-avatar">${m.avatar ? `<img src="${escapeHtml(m.avatar)}">` : (m.user ? escapeHtml(m.user.charAt(0).toUpperCase()) : '👤')}</div>
      <div class="chat-content">
        <span class="chat-username">${escapeHtml(m.user)}:</span>
        <span class="chat-time">${escapeHtml(m.time)}</span>
        <div class="chat-text" dir="auto">${escapeHtml(m.text)}</div>
      </div>
    </div>
  `).join('');
  container.innerHTML = newHtml;
  requestAnimationFrame(() => { container.scrollTop = container.scrollHeight; });
}

function updateViewersList(streamId, username, add = true) {
  const key = `viewers_${streamId}`;
  let viewers = readStoredJSON(key, []);
  if (add) { if (!viewers.includes(username)) viewers.push(username); }
  else { viewers = viewers.filter(v => v !== username); }
  safeStorageSet(key, JSON.stringify(viewers));
  return viewers;
}

function clearChat(streamId) {
  safeStorageSet(`chat_${streamId}`, JSON.stringify([]));
  displayChatMessages(streamId);
  addNotification("مدیریت", "چت پاک شد");
}
function changeStreamTitle(streamId, newTitle) {
  const stream = streamsData.find(s => s.id === streamId);
  if (stream) { stream.title = newTitle; renderStreams(); const titleEl = document.getElementById("streamTitleLarge"); if (titleEl) titleEl.innerText = newTitle; addNotification("مدیریت", `تایتل استریم به "${newTitle}" تغییر کرد`); }
}
function changeStreamCategory(streamId, newCategory) {
  const stream = streamsData.find(s => s.id === streamId);
  if (stream) { stream.category = newCategory; renderStreams(); const categoryEl = document.getElementById("statCategory"); if (categoryEl) categoryEl.innerText = newCategory; addNotification("مدیریت", `دسته‌بندی استریم به "${newCategory}" تغییر کرد`); }
}

function renderStreams(filter = "all") {
  const container = document.getElementById("streamsGrid");
  if (!container) return;
  let filtered = streamsData.filter(s => s.live === true);
  if (filter !== "all") filtered = filtered.filter(s => s.category === filter);
  filtered.sort((a, b) => b.viewers - a.viewers);
  if (filtered.length === 0 && window.location.pathname.includes("index")) {
    container.innerHTML = `<div class="empty-live-box" style="grid-column:1/-1; text-align:center; padding:60px; background:var(--bg-card); border-radius:24px;"><span style="font-size:48px;">📺</span><br><span data-i18n="no_live_streams">${currentLang==='fa'?'هیچ استریم زنده‌ای نیست':'No one is live right now'}</span><br><small style="color:var(--text-secondary);">${currentLang==='fa'?'بعداً دوباره سر بزنید':'Check back later'}</small></div>`;
    return;
  }
  container.innerHTML = filtered.map(s => `
    <div class="stream-card" data-stream-id="${s.id}" onclick="goToStream(${s.id})">
      <div class="card-banner">
        <button type="button" class="card-share-button" aria-label="${currentLang==='fa'?'اشتراک‌گذاری کانال':'Share channel'}" onclick="shareChannel(event,${Number(s.id)})">⋮</button>
        <span class="live-badge ${s.demoMode?'demo-live-badge':''}">● ${s.demoMode?(currentLang==='fa'?'دمو':'DEMO'):translations[currentLang].live}</span>
        <span class="view-count" data-viewer-count="${Number(s.viewers)||0}">👁️ <span class="viewer-value">${formatNumber(s.viewers)}</span></span>
      </div>
      <div class="card-info">
        <div class="stream-title-main">${escapeHtml(s.title)}</div>
        <div class="streamer-info-main">
          <div class="streamer-avatar-main">${s.avatarImg ? `<img src="${escapeHtml(s.avatarImg)}" style="width:100%;height:100%;object-fit:cover;">` : escapeHtml(s.avatar)}</div>
          <span class="streamer-name-main">${escapeHtml(s.streamer)}</span>
        </div>
        <div class="stream-category-main">${escapeHtml(translateCategory(s.category))}</div>
      </div>
    </div>
  `).join('');
  container.querySelectorAll('.stream-card .card-banner').forEach((banner, index) => {
    banner.style.backgroundImage = cssImageUrl(filtered[index]?.bg);
  });
}

function renderFollowedSidebar() {
  const container = document.getElementById("followedList");
  if (!container) return;
  if (followedStreamers.length === 0) { container.innerHTML = '<div style="padding:12px;text-align:center;color:var(--text-secondary);">هیچ کانالی دنبال نشده</div>'; return; }
  container.innerHTML = followedStreamers.map(s => `
    <div class="followed-item ${!s.live ? 'offline-item' : ''}" onclick="goToStream(${s.id})">
      <div class="followed-avatar">${s.avatarImg ? `<img src="${escapeHtml(s.avatarImg)}" style="width:100%;height:100%;object-fit:cover;">` : escapeHtml(s.avatar)}</div>
      <div><b>${escapeHtml(s.streamer)}</b><br><small>${s.live ? `🔴 ${translations[currentLang].live}` : `⚫ ${translations[currentLang].offline}`}</small></div>
    </div>
  `).join('');
}

// Static beta supports file URLs and ordinary local HTTP servers.
function betaPage(path){return window.StreamHubRoutes?.page(path) || path;}
function streamRoute(id){
  const stream=streamsData.find(s=>Number(s.id)===Number(id));
  const demoSlugs=['aria_kexoer','sam_saberi','parsalip','bigezmoge','flame_hossein','hipoplogist','saeeid_raf','aref_trex'];
  const raw=String(stream?.streamer||'').replace(/^@/,'').toLowerCase();
  const slug=/^[a-z0-9_]{3,32}$/.test(raw)?raw:demoSlugs[Number(id)-1];
  if(!window.StreamHubRoutes?.local && slug) return './'+slug+'/live';
  return betaPage('stream?id='+encodeURIComponent(id));
}
function currentStreamId(){
  const params=new URLSearchParams(location.search);
  const slug=params.get('channel')||window.streamHubChannelSlug||location.pathname.match(/\/([a-z0-9_]{3,32})\/live\/?$/i)?.[1];
  const aliases=['aria_kexoer','sam_saberi','parsalip','bigezmoge','flame_hossein','hipoplogist','saeeid_raf','aref_trex'];
  return slug ? Number(streamsData.find(s=>s.streamer.toLowerCase()===slug.toLowerCase())?.id||aliases.indexOf(slug.toLowerCase())+1) : Number(params.get('id')||0);
}
function isStreamPage(){return document.body?.classList.contains('page-stream') || /\/(?:stream(?:\.html)?|[a-z0-9_]{3,32}\/live)\/?$/i.test(location.pathname);}
function goToStream(id){location.href=streamRoute(id);}
async function shareChannel(event,id){
  event.preventDefault();event.stopPropagation();
  const url=new URL(streamRoute(id),document.baseURI).href;
  try{
    if(navigator.share){await navigator.share({url});return;}
    if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(url);alert(translations[currentLang].copied);return;}
  }catch(error){if(error.name==='AbortError')return;}
  prompt(currentLang==='fa'?'لینک کانال':'Channel link',url);
}
function goToProfile(streamerId) {
  const stream=streamsData.find(item=>String(item.id)===String(streamerId));
  window.location.href=betaPage(stream?.ownerId
    ? `profile?user=${encodeURIComponent(stream.ownerId)}`
    : `profile?id=${encodeURIComponent(streamerId)}`);
}

function saveStreamSettings(streamId, title, category, donateLink) {
  const stream = streamsData.find(s => s.id === streamId);
  if (stream) {
    if (title) stream.title = title;
    if (category) stream.category = category;
    if (donateLink !== undefined) { stream.donateLink = donateLink; safeStorageSet(`donateLink_${streamId}`, donateLink); }
    renderStreams();
    addNotification("داشبورد", "تنظیمات استریم ذخیره شد.");
  }
}

function shareStreamLink() {
  const link = window.location.href;
  if (!navigator.clipboard?.writeText) { alert("لینک: " + link); return; }
  navigator.clipboard.writeText(link).then(() => alert(translations[currentLang].copied)).catch(() => alert("لینک: " + link));
}

function renderReportOptions() {
  const container = document.getElementById('reportOptionsList');
  if (!container) return;
  const t = translations[currentLang];
  container.innerHTML = reportReasons.map(reason => `
    <label class="report-option-item">
      <input type="radio" name="reportReason" value="${reason.key}">
      <div class="report-option-content">
        <div class="report-option-title">
          <span class="report-option-icon">${reason.icon}</span>
          <span>${t[reason.label]}</span>
        </div>
        <div class="report-option-desc">${t[reason.desc] || ''}</div>
      </div>
    </label>
  `).join('');
}

function showReportStreamerModal(streamerName) {
  renderReportOptions();
  const modal = document.getElementById("reportStreamerModal");
  if (!modal) return;
  document.getElementById("reportStreamerName").innerText = streamerName;
  const submitBtn = document.getElementById("submitReportBtn");
  const closeBtn = document.getElementById("closeReportModalBtn");
  if (submitBtn) {
    submitBtn.removeEventListener('click', submitStreamerReport);
    submitBtn.addEventListener('click', submitStreamerReport);
  }
  if (closeBtn) {
    closeBtn.removeEventListener('click', closeReportStreamerModal);
    closeBtn.addEventListener('click', closeReportStreamerModal);
  }
  modal.classList.add("active");
}

function closeReportStreamerModal() {
  const modal = document.getElementById("reportStreamerModal");
  if (modal) modal.classList.remove("active");
  document.getElementById("reportExtraDesc").value = "";
  const radios = document.querySelectorAll('input[name="reportReason"]');
  radios.forEach(r => r.checked = false);
}

function submitStreamerReport() {
  const selected = document.querySelector('input[name="reportReason"]:checked');
  if (!selected) {
    alert(translations[currentLang].select_report_reason || "لطفاً یک دلیل را انتخاب کنید.");
    return;
  }
  const selectedReason = reportReasons.find(r => r.key === selected.value);
  const reasonText = translations[currentLang][selectedReason.label];
  const extra = document.getElementById("reportExtraDesc").value;
  addNotification("گزارش استریمر", `گزارش علیه استریمر: ${reasonText} ${extra ? "- " + extra : ""}`);
  alert(translations[currentLang].send_report || "گزارش با موفقیت ارسال شد.");
  closeReportStreamerModal();
}

function loadStreamPage() {
  const params = new URLSearchParams(location.search);
  const streamId = currentStreamId();
  if (!Number.isInteger(streamId) || streamId < 1) return;
  const stream = streamsData.find(s => s.id === streamId);
  if (!stream) return;
  // Canonicalize old shared links after the directory has supplied the slug.
  if (!window.StreamHubRoutes?.local && new URLSearchParams(location.search).has('id')) {
    const route=streamRoute(streamId);
    if (/^\.\/[a-z0-9_]+\/live$/.test(route)) history.replaceState(null,'',new URL(route,document.baseURI).href);
  }
  const demoNotice=document.getElementById('demoStreamNotice');
  if(demoNotice){
    demoNotice.hidden=!stream.demoMode;
    demoNotice.textContent=currentLang==='fa'?'نمایش آزمایشی · این کانال هنوز ویدیوی زنده ارسال نمی‌کند':'Demo listing · this channel is not sending live video yet';
  }
  const avatarNew = document.getElementById("streamerAvatarNew");
  if (avatarNew) {
    avatarNew.innerHTML = stream.avatarImg ? `<img src="${escapeHtml(stream.avatarImg)}" style="width:100%;height:100%;object-fit:cover;">` : escapeHtml(stream.avatar);
    avatarNew.style.background = stream.avatarImg ? "none" : "var(--gradient)";
    avatarNew.onclick = () => goToProfile(streamId);
  }
  const nameEl = document.getElementById("streamerNameLarge");
  if (nameEl) { nameEl.innerText = stream.streamer; nameEl.onclick = () => goToProfile(streamId); }
  const titleEl = document.getElementById("streamTitleLarge"); if (titleEl) titleEl.innerText = stream.title;
  const followersEl = document.getElementById("statFollowers"); if (followersEl) followersEl.innerText = Number(stream.followers || 0).toLocaleString();
  const viewsEl = document.getElementById("statTotalViews"); if (viewsEl) viewsEl.innerText = Number(stream.totalViews || 0).toLocaleString();
  const categoryEl = document.getElementById("statCategory"); if (categoryEl) categoryEl.innerText = translateCategory(stream.category);
  const liveCountEl = document.getElementById("liveViewCount"); if (liveCountEl) { liveCountEl.dataset.viewerCount=String(Number(stream.viewers)||0); liveCountEl.innerHTML = `👁️ <span class="viewer-value">${Number(stream.viewers || 0).toLocaleString()}</span>`; }
  const followBtn = document.getElementById("followStreamBtnNew");
  if (followBtn) { followBtn.innerHTML = isFollowed(stream.id) ? `❤️ ${translations[currentLang].unfollow}` : `🤍 ${translations[currentLang].follow}`; followBtn.onclick = () => toggleFollow(stream, followBtn); }
  const donateBtn = document.getElementById("donateBtnNew");
  if (donateBtn) donateBtn.onclick = () => { const link = safeExternalUrl(stream.donateLink); if (link !== "#") window.open(link, "_blank", "noopener,noreferrer"); else alert("لینک حمایت مالی ثبت نشده است"); };
  const shareBtn = document.getElementById("shareStreamBtn"); if (shareBtn) shareBtn.onclick = shareStreamLink;
  const reportBtn = document.getElementById("reportStreamerBtn"); if (reportBtn) reportBtn.onclick = () => showReportStreamerModal(stream.streamer);
  const currentUser = window.streamHubBackend?.profile?.display_name || window.streamHubBackend?.profile?.username || safeStorageGet('currentUser') || 'کاربر';
  const canAccessAdmin = isSiteAdmin();
  const adminContainer = document.getElementById("adminChatBtnContainer");
  if (adminContainer) adminContainer.innerHTML = canAccessAdmin ? `<button class="admin-gear-icon" onclick="showAdminModal(${stream.id})" title="پنل مدیریت">⚙️</button>` : '';
  document.querySelectorAll('.thumbnail-upload').forEach(s => s.style.display = canAccessAdmin ? '' : 'none');
  const chatColumn = document.querySelector('.chat-column');
  const chatHeader = chatColumn?.querySelector('.chat-header');
  if (chatColumn && chatHeader) {
    let chatToggle = chatHeader.querySelector('.chat-collapse-toggle');
    if (!chatToggle) {
      chatToggle = document.createElement('button');
      chatToggle.type = 'button';
      chatToggle.className = 'chat-collapse-toggle';
      chatToggle.setAttribute('aria-controls', 'chatMessages');
      chatHeader.querySelector('.chat-header-left')?.appendChild(chatToggle);
    }
    const updateChatToggle = () => {
      const expanded = !chatColumn.classList.contains('chat-collapsed');
      chatToggle.textContent = expanded ? `⌄ ${translations[currentLang].close_chat}` : `⌃ ${translations[currentLang].open_chat}`;
      chatToggle.setAttribute('aria-expanded', String(expanded));
    };
    chatToggle.onclick = () => { chatColumn.classList.toggle('chat-collapsed'); updateChatToggle(); };
    updateChatToggle();
  }
  const chatInput = document.getElementById("chatInput");
  const sendBtn = document.getElementById("sendChatBtn");
  if (sendBtn && chatInput) {
    const sendMessage = async () => {
      const message = chatInput.value.trim();
      if (!message) return;
      try {
        await addChatMessage(streamId, currentUser, message);
        chatInput.value = "";
        chatInput.focus();
      } catch (error) {
        if (error.message === 'LOGIN_REQUIRED') return;
        alert(currentLang === 'fa' ? 'چت سرور هنوز راه‌اندازی نشده است.' : 'Server chat is not configured yet.');
      }
    };
    sendBtn.onclick = sendMessage;
    chatInput.onkeydown = event => {
      if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
      }
    };
  }
  if (window.streamHubBackend) initRemoteStreamChat(streamId);
  else displayChatMessages(streamId);
  renderFollowedSidebar();
  const viewersIcon = document.getElementById("viewersIconBtn");
  if (viewersIcon) viewersIcon.onclick = showViewersModal;
  const fullChatBtn = document.getElementById("fullChatBtn");
  if (fullChatBtn) fullChatBtn.onclick = openFullChat;
  updateViewersList(streamId, currentUser, true);
  window.addEventListener('beforeunload', () => updateViewersList(streamId, currentUser, false));
  const thumbInput = document.getElementById("thumbnailUpload");
  if (thumbInput) thumbInput.onchange = function(e) { if (e.target.files[0]) saveThumbnail(streamId, e.target.files[0]); };
  const avatarInput = document.getElementById("avatarUpload");
  if (avatarInput) avatarInput.onchange = function(e) { if (e.target.files[0]) saveAvatar(streamId, e.target.files[0]); };
}

function showViewersModal() {
  const streamId = currentStreamId();
  const viewers = window.__streamHubOnlineViewers || readStoredJSON(`viewers_${streamId}`, []);
  const container = document.getElementById('viewersListContainer');
  if (!container) return;
  if (viewers.length === 0) container.innerHTML = '<div style="text-align:center;padding:20px;">هیچ بیننده‌ای آنلاین نیست</div>';
  else container.innerHTML = viewers.map(v => { const name=typeof v==='string'?v:(v.username||'Guest'); return `<div class="viewer-item"><div class="viewer-avatar">${escapeHtml(name.charAt(0).toUpperCase())}</div><span>${escapeHtml(name)}</span></div>`; }).join('');
  document.getElementById('viewersModal').classList.add('active');
}
function closeViewersModal() { document.getElementById('viewersModal').classList.remove('active'); }
function openFullChat() { const streamId = currentStreamId(); window.open(betaPage(`Fullchat?id=${encodeURIComponent(streamId || '')}`), '_blank', 'width=500,height=700,noopener,noreferrer'); }

async function loadTickets() {
  const container = document.getElementById("supportTicketsList");
  if (!container) return;
  const t = translations[currentLang];
  const backend = window.streamHubBackend;
  if (!backend?.user) { container.innerHTML = `<div class="support-empty-state">${currentLang==='fa'?'برای دیدن و ساخت تیکت ابتدا وارد حساب شو.':'Sign in to view or create support tickets.'} <a href="login">${currentLang==='fa'?'ورود':'Sign in'}</a></div>`; return; }
  container.innerHTML = `<div class="support-empty-state">${currentLang==='fa'?'در حال دریافت تیکت‌ها…':'Loading tickets…'}</div>`;
  try {
    const rows = await backend.listMyTickets();
    if (!rows.length) { container.innerHTML = `<div class="support-empty-state">${escapeHtml(t.no_tickets || (currentLang==='fa'?'هنوز تیکتی ثبت نکرده‌ای.':'No tickets yet.'))}</div>`; return; }
    const replies = await Promise.all(rows.map(ticket => backend.listTicketReplies(ticket.id)));
    container.innerHTML = rows.map((ticket,index) => `<article class="ticket-item ${ticket.status==='closed'?'ticket-closed':''}"><header><strong>${currentLang==='fa'?'تیکت':'Ticket'} #${ticket.id} · ${escapeHtml(ticket.subject)}</strong><span>${escapeHtml(ticket.status)}</span></header><div class="ticket-thread">${(replies[index]||[]).map(reply=>`<p><strong>${escapeHtml(reply.profiles?.display_name||reply.profiles?.username||(reply.author_id===backend.user.id?(currentLang==='fa'?'شما':'You'):(currentLang==='fa'?'پشتیبانی':'Support')))}</strong><time>${escapeHtml(new Date(reply.created_at).toLocaleString(currentLang==='fa'?'fa-IR':'en-US'))}</time><br>${escapeHtml(reply.body)}</p>`).join('')}</div><div class="ticket-reply-row">${ticket.status==='closed'?`<span>${currentLang==='fa'?'این تیکت بسته شده است':'This ticket is closed'}</span>`:`<input id="replyInput_${ticket.id}" maxlength="4000" placeholder="${escapeHtml(t.reply||'Reply')}…"><button type="button" onclick="addReplyToTicket(${Number(ticket.id)})">${escapeHtml(t.reply||'Reply')}</button><button type="button" class="ticket-close-btn" onclick="closeSupportTicket(${Number(ticket.id)})">${currentLang==='fa'?'بستن تیکت':'Close ticket'}</button>`}</div></article>`).join('');
  } catch (error) { container.innerHTML = `<div class="support-empty-state">${currentLang==='fa'?'دریافت تیکت‌ها ناموفق بود؛ migration پشتیبانی را در Supabase اجرا کن.':'Could not load tickets. Apply the support migration in Supabase.'}</div>`; }
}
window.closeSupportTicket=async id=>{if(!confirm(currentLang==='fa'?'این تیکت بسته شود؟':'Close this ticket?'))return;try{await window.streamHubBackend.closeTicket(id);await loadTickets();}catch(_){alert(currentLang==='fa'?'بستن تیکت ناموفق بود.':'Could not close ticket.');}};
window.addReplyToTicket = async (id) => {
  const input = document.getElementById(`replyInput_${id}`);
  if (!input?.value.trim()) return;
  const button = input.nextElementSibling; if (button) button.disabled = true;
  try { await window.streamHubBackend.replyTicket(id,input.value); input.value=''; await loadTickets(); }
  catch (_) { alert(currentLang==='fa'?'ارسال پاسخ ناموفق بود. وضعیت تیکت یا اتصال را بررسی کن.':'Could not send the reply. Check the ticket and connection.'); }
  finally { if (button) button.disabled = false; }
};
async function createTicket(msg) { const titleField=document.getElementById('supportTicketSubject'); await window.streamHubBackend.createTicket(titleField?.value||'',msg); if(titleField)titleField.value=''; await loadTickets(); }

function updateTermsPage() {
  const t = translations[currentLang];
  const title = document.getElementById('termsTitle');
  const intro = document.getElementById('termsIntro');
  const container = document.getElementById('termsText');
  if (!container) return;
  if (title) title.textContent = `📜 ${t.terms_title}`;
  if (intro) intro.textContent = t.terms_intro;
  const rules = [
    { id:'general', fa:'قوانین کلی استفاده', en:'General use', faText:'اطلاعات درست ارائه کنید، حساب خود را امن نگه دارید و برای دسترسی غیرمجاز، حمله، اسپم یا اختلال در سرویس تلاش نکنید. StreamHub می‌تواند در صورت نقض قوانین، دسترسی را محدود کند.', enText:'Provide accurate information, protect your account, and do not attempt unauthorized access, attacks, spam, or service disruption. StreamHub may restrict access when these rules are broken.' },
    { id:'age', fa:'سن و محتوای بزرگسال', en:'Age and mature content', faText:'برای پخش زنده باید دست‌کم ۱۸ سال داشته باشید. در صورت وجود محتوای حساس، برچسب +۱۸ را پیش از شروع فعال کنید. محتوای جنسی صریح، سوءاستفاده از کودکان و محتوای غیرقانونی در هر شرایطی ممنوع است.', enText:'You must be at least 18 to broadcast. Mark a stream as mature before going live when it contains sensitive themes. Explicit sexual content, child exploitation, and illegal material are prohibited in all cases.' },
    { id:'approval', fa:'کیفیت و تایید استریمر', en:'Streamer quality and approval', faText:'استریمرها باید عنوان و دسته‌بندی درست انتخاب کنند، کیفیت تصویر و صدا را در حد قابل‌مشاهده نگه دارند، از اورلی خوانا استفاده کنند و امکانات مدیریتی چت را بشناسند. نشان تایید، در صورت ارائه، به بررسی مدیریت وابسته است.', enText:'Streamers should use accurate titles and categories, maintain watchable audio and video, keep overlays readable, and understand chat moderation tools. Any verification badge is subject to review.' },
    { id:'chat', fa:'چت و رفتار کاربران', en:'Chat and user conduct', faText:'تهدید، آزار، نفرت‌پراکنی، تبعیض، افشای اطلاعات شخصی، کلاهبرداری، هرزنامه و لینک‌های مخرب ممنوع است. مدیران کانال و تیم سایت می‌توانند پیام را حذف یا کاربر را محدود کنند.', enText:'Threats, harassment, hate speech, discrimination, doxxing, scams, spam, and malicious links are prohibited. Channel moderators and site staff may remove messages or restrict accounts.' },
    { id:'streaming', fa:'قوانین پخش زنده', en:'Live streaming', faText:'پخش محتوای غیرقانونی، خشونت افراطی، قمار، تبلیغ مواد مخدر، یا محتوایی که حقوق دیگران را نقض می‌کند ممنوع است. استریمر مسئول محتوای کانال و مدیریت چت خود است.', enText:'Illegal content, extreme violence, gambling, drug promotion, and material that violates others’ rights are not allowed. Streamers are responsible for their channel content and chat moderation.' },
    { id:'copyright', fa:'ویدئو، حق نشر و پخش', en:'Video, copyright, and broadcasts', faText:'فیلم، موسیقی، مسابقه یا پخش دیگران را بدون مجوز لازم بازنشر نکنید. حذف محتوا یا محدودیت حساب ممکن است در صورت دریافت گزارش معتبر یا احراز تخلف اعمال شود.', enText:'Do not rebroadcast films, music, events, or another creator’s stream without the required rights. Content may be removed and accounts restricted after a valid report or confirmed violation.' },
    { id:'payments', fa:'پرداخت و حمایت مالی', en:'Payments and donations', faText:'حمایت مالی باید داوطلبانه باشد. وعده یا درخواست فریبنده، فشار برای پرداخت و کلاهبرداری ممنوع است. تراکنش‌های خارج از ابزارهای رسمی سایت بر عهده طرفین است.', enText:'Donations must be voluntary. Deceptive promises, pressure to pay, and fraud are prohibited. Transactions outside official site tools are the responsibility of the parties involved.' },
    { id:'privacy', fa:'حریم خصوصی و داده‌ها', en:'Privacy and data', faText:'اطلاعات شخصی دیگران را بدون رضایت منتشر نکنید. اطلاعات حساب را در اختیار افراد دیگر نگذارید. داده‌های ذخیره‌شده در این نسخهٔ محلی فقط روی همین مرورگر قرار دارند؛ نسخهٔ عمومی باید سیاست حریم خصوصی و زیرساخت امن خود را داشته باشد.', enText:'Do not publish another person’s private information without consent or share your account credentials. Data in this local build stays in the browser; a public service needs its own privacy policy and secure infrastructure.' },
    { id:'penalties', fa:'رسیدگی به تخلف‌ها', en:'Enforcement and penalties', faText:'شدت و تکرار تخلف می‌تواند به حذف محتوا، اخطار، محدودیت چت، تعلیق پخش یا مسدودی حساب منجر شود. تخلف‌های شدید ممکن است بدون اخطار قبلی بررسی شوند. کاربر می‌تواند از مسیر پشتیبانی درخواست بازبینی بدهد.', enText:'Severity and repeated violations may lead to content removal, warnings, chat restrictions, stream suspension, or account bans. Serious cases may be handled without a prior warning. Users can request a review through support.' },
    { id:'suspension', fa:'مراحل محدودیت پخش زنده', en:'Streaming suspension ladder', faText:'در تخلف‌های تکرارشونده، مدیریت می‌تواند محدودیت را مرحله‌ای افزایش دهد: اخطار، تعلیق کوتاه‌مدت پخش، تعلیق طولانی‌تر و در نهایت مسدودی دائمی. این مراحل با توجه به شدت تخلف قابل تغییر است.', enText:'For repeated violations, staff may escalate from a warning to a short stream suspension, a longer suspension, and finally a permanent ban. The steps may vary based on severity.' },
    { id:'updates', fa:'به‌روزرسانی قوانین', en:'Updates to these rules', faText:'این قوانین ممکن است با تغییر سرویس به‌روزرسانی شوند. نسخهٔ جاری در همین صفحه منتشر می‌شود. در صورت انتشار عمومی، تاریخ اجرا و راه ارتباط برای پرسش‌ها باید مشخص باشد.', enText:'These rules may change as the service evolves. The current version will be published here. A public launch should state the effective date and how users can ask questions.' }
  ];
  container.innerHTML = `<nav class="terms-toc" aria-label="${currentLang === 'fa' ? 'فهرست قوانین' : 'Rules contents'}"><strong>${currentLang === 'fa' ? 'فهرست' : 'Contents'}</strong>${rules.map((rule,index)=>`<a href="#rule-${rule.id}">${String(index+1).padStart(2,'0')} · ${escapeHtml(currentLang === 'fa' ? rule.fa : rule.en)}</a>`).join('')}</nav><div class="terms-sections">${rules.map((rule,index)=>`<details class="terms-rule" id="rule-${rule.id}" ${index===0?'open':''}><summary><span class="terms-rule-number">${String(index+1).padStart(2,'0')}</span><span>${escapeHtml(currentLang === 'fa' ? rule.fa : rule.en)}</span></summary><div class="terms-rule-copy"><p>${escapeHtml(currentLang === 'fa' ? rule.faText : rule.enText)}</p><p class="terms-rule-alt"><strong>${escapeHtml(currentLang === 'fa' ? rule.en : rule.fa)}</strong><br>${escapeHtml(currentLang === 'fa' ? rule.enText : rule.faText)}</p></div></details>`).join('')}</div><p class="terms-last-updated">${escapeHtml(t.terms_date)}</p>`;
}

function legacyLoadProfilePageData() {
  const publicId=new URLSearchParams(location.search).get('user');
  if(publicId && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(publicId)){
    const backend=window.streamHubBackend;
    if(!backend)return;
    backend.ready.then(async()=>{
      const profile=await backend.getPublicProfile(publicId).catch(()=>null);
      document.getElementById('profileNameDisplay').textContent=profile?.display_name||profile?.username||(currentLang==='fa'?'پروفایل در دسترس نیست':'Profile unavailable');
      document.getElementById('profileBio').textContent=profile?.bio||'';
      const avatar=document.getElementById('profileAvatarDisplay');
      if(profile?.avatar_url && avatar){avatar.style.backgroundImage=cssImageUrl(profile.avatar_url);avatar.style.backgroundSize='cover';avatar.textContent='';}
      if(profile?.cover_url){const cover=document.querySelector('.profile-cover');if(cover){cover.style.backgroundImage=cssImageUrl(profile.cover_url);cover.style.backgroundSize='cover';cover.style.backgroundPosition='center';}}
      document.getElementById('subscribeBtn')?.style.setProperty('display','none');
      ['profileFollowers','profileViews'].forEach(id=>{const el=document.getElementById(id);if(el)el.textContent='—';});
    });
    return;
  }
  const params = new URLSearchParams(location.search);
  const rawProfileId = params.get("id");
  const profileId = rawProfileId && /^\d+$/.test(rawProfileId) ? Number(rawProfileId) : 0;
  const streamer = streamsData.find(s => s.id === profileId);
  const backend = window.streamHubBackend;
  if (!profileId && backend?.configured && !document.documentElement.dataset.profileAuthResolved) {
    backend.ready.then(() => {
      document.documentElement.dataset.profileAuthResolved = 'true';
      if (!backend.user) location.replace(betaPage(`login?next=${encodeURIComponent(location.href)}`));
      else loadProfilePageData();
    });
    return;
  }
  const account = backend?.profile;
  const cover=document.querySelector('.profile-cover');
  const coverUrl=!profileId ? account?.cover_url : null;
  if(cover && coverUrl){cover.style.backgroundImage=cssImageUrl(coverUrl);cover.style.backgroundSize='cover';cover.style.backgroundPosition='center';}
  const currentUser = String(account?.username || '').toLowerCase();
  if (!profileId && backend?.configured && !backend.user) { location.replace(betaPage(`login?next=${encodeURIComponent(location.href)}`)); return; }
  const isOwn = !profileId || (currentUser && currentUser === String(streamer?.streamer || '').toLowerCase());
  const savedAvatar = isOwn ? (account?.avatar_url || (backend?.configured && backend.user ? null : safeStorageGet('userAvatar'))) : streamer?.avatarImg;
  const profileAvatar = document.getElementById('profileAvatarDisplay');
  if (profileAvatar && savedAvatar && isOwn) { profileAvatar.style.backgroundImage = cssImageUrl(savedAvatar); profileAvatar.style.backgroundSize = 'cover'; profileAvatar.innerHTML = ''; }
  if (streamer && !isOwn) {
    if(streamer.ownerId && backend?.configured){
      backend.getPublicProfile(streamer.ownerId).then(profile=>{
        if(profile?.cover_url&&cover){cover.style.backgroundImage=cssImageUrl(profile.cover_url);cover.style.backgroundSize='cover';cover.style.backgroundPosition='center';}
      }).catch(()=>{});
    }
    document.getElementById('profileNameDisplay').innerText = streamer.streamer;
    document.getElementById('profileBio').innerText = streamer.title;
    document.getElementById('profileFollowers').innerText = streamer.followers;
    document.getElementById('profileViews').innerText = streamer.totalViews;
    if (streamer.avatarImg) { const div = document.getElementById('profileAvatarDisplay'); if (div) { div.style.backgroundImage = cssImageUrl(streamer.avatarImg); div.style.backgroundSize = 'cover'; div.innerHTML = ''; } }
    const subBtn = document.getElementById('subscribeBtn');
    if (subBtn) { subBtn.innerHTML = isFollowed(streamer.id) ? `❤️ ${translations[currentLang].unfollow}` : `🤍 ${translations[currentLang].follow}`; subBtn.onclick = () => toggleFollow(streamer, subBtn); }
  } else {
    const subBtn = document.getElementById('subscribeBtn');
    if (subBtn) subBtn.style.display = 'none';
    document.getElementById('profileNameDisplay').innerText = account?.display_name || account?.username || (backend?.configured && backend.user ? (currentLang==='fa'?'کاربر StreamHub':'StreamHub user') : safeStorageGet('userName')) || (currentLang==='fa'?'کاربر StreamHub':'StreamHub user');
    document.getElementById('profileBio').innerText = account?.bio || safeStorageGet('userBio') || translations[currentLang].default_profile_bio;
    document.getElementById('profileFollowers').innerText = safeStorageGet('userFollowers') || '2';
    document.getElementById('profileViews').innerText = safeStorageGet('userViews') || '191';
  }
  const insta = safeStorageGet('userInstagram'); const yt = safeStorageGet('userYoutube'); const tel = safeStorageGet('userTelegram'); const tw = safeStorageGet('userTwitter');
  if (document.getElementById('instagramLink')) document.getElementById('instagramLink').href = safeExternalUrl(insta);
  if (document.getElementById('youtubeLink')) document.getElementById('youtubeLink').href = safeExternalUrl(yt);
  if (document.getElementById('telegramLink')) document.getElementById('telegramLink').href = safeExternalUrl(tel);
  if (document.getElementById('twitterLink')) document.getElementById('twitterLink').href = safeExternalUrl(tw);
}

function translatePage() {
  document.documentElement.lang = currentLang === 'en' ? 'en' : 'fa';
  document.documentElement.dir = currentLang === 'en' ? 'ltr' : 'rtl';
  const t = translations[currentLang];
  document.querySelectorAll('#settingsDefaultCategory,#dashboardStreamCategory').forEach(select => {
    const saved = (select.dataset.settingStorage && safeStorageGet(select.dataset.settingStorage)) || select.value;
    select.innerHTML = (window.STREAMHUB_CATEGORIES || []).map(cat => `<option value="${escapeHtml(cat.fa)}">${escapeHtml(currentLang === 'en' ? cat.en : cat.fa)}</option>`).join('');
    if (saved && [...select.options].some(option => option.value === saved)) select.value = saved;
  });
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (!Object.prototype.hasOwnProperty.call(t, key)) return;
    const value = t[key];
    const attr = el.getAttribute('data-i18n-attr');
    if (attr) el.setAttribute(attr, value);
    else if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") el.placeholder = value;
    else if (el.children.length === 0) el.textContent = value;
    else {
      const target = el.querySelector('[data-i18n-text]');
      if (target) target.textContent = value;
    }
  });
  const navLinks = document.querySelectorAll('.nav-link');
  if (navLinks.length >= 3) {
    navLinks[0].innerHTML = `<span>🏠</span> <span>${t.home}</span>`;
    navLinks[1].innerHTML = `<span>⭐</span> <span>${t.following}</span>`;
    navLinks[2].innerHTML = `<span>🔍</span> <span>${t.browse}</span>`;
  }
  const sidebarTitle = document.querySelector(".sidebar-title"); if (sidebarTitle) sidebarTitle.innerHTML = `✨ ${t.followed}`;
  const notifText = document.querySelector(".notification-text"); if (notifText) notifText.innerText = t.notification;
  const searchInput = document.getElementById("searchInput"); if (searchInput) searchInput.placeholder = t.search;
  const streamId = parseInt(new URLSearchParams(location.search).get("id")); if (!isNaN(streamId)) updateFollowButton(streamId);
  const donateBtn = document.getElementById("donateBtnNew"); if (donateBtn) donateBtn.innerHTML = `💝 ${t.donate}`;
  document.querySelectorAll('[data-i18n-attr]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const attr = el.getAttribute('data-i18n-attr');
    if (key && attr && Object.prototype.hasOwnProperty.call(t, key)) el.setAttribute(attr, t[key]);
  });
  if (document.getElementById('reportOptionsList')) renderReportOptions();
  activateLangInProfileMenu();
  initSharedNavigation();
}

function toggleTheme() {
  const change = () => {
    currentTheme = currentTheme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", currentTheme);
    safeStorageSet("theme", currentTheme);
    const themeIcon = document.getElementById("themeToggle");
    if (themeIcon) themeIcon.innerHTML = currentTheme === "dark" ? "🌙" : "☀️";
  };
  const chat=document.getElementById('chatMessages')||document.querySelector('.fullchat-messages');
  const top=chat?.scrollTop;
  change();
  if(chat && top!==undefined)chat.scrollTop=top;
}

function setLanguage(lang) {
  document.documentElement.lang = lang === 'en' ? 'en' : 'fa';
  document.documentElement.dir = lang === 'en' ? 'ltr' : 'rtl';
  currentLang = lang;
  safeStorageSet("lang", lang);
  document.body.classList.toggle("ltr", lang === "en");
  translatePage();
  window.dispatchEvent(new CustomEvent('streamhub:language-change', { detail: { lang } }));
  ensureReportModal();
  renderFollowedSidebar();
  renderStreams();
  renderNotifications();
  initNotificationToggle();
  ensureSiteFooter();
  ensureSidebarSuggestions();
  ensureStreamChatStickers();
  initBrowseControls();
  if (isStreamPage()) loadStreamPage();
  if (window.location.pathname.includes("terms")) updateTermsPage();
  if (window.location.pathname.includes("profile")) loadProfilePageData();
  if (window.location.pathname.includes("following") && typeof renderFollowingPage === 'function') renderFollowingPage();
  activateLangInProfileMenu();
  if (document.querySelector('.streamhub-side-nav')) initSharedNavigation();
  addExtraProfileLinks();
}

function activateLangInProfileMenu() {
  const lang = safeStorageGet('lang') || 'fa';
  const faSpan = document.getElementById('lang-fa');
  const enSpan = document.getElementById('lang-en');
  if (faSpan && enSpan) {
    if (lang === 'fa') {
      faSpan.classList.add('active-lang');
      enSpan.classList.remove('active-lang');
    } else {
      enSpan.classList.add('active-lang');
      faSpan.classList.remove('active-lang');
    }
  }
}

// ========== مدیریت وضعیت استریم ==========
function loadAllStreamsStatus() {
  streamsData.forEach(stream => {
    const savedLive = safeStorageGet(`stream_live_${stream.id}`);
    if (savedLive !== null) stream.live = savedLive === 'true';
    const savedTitle = safeStorageGet(`stream_title_${stream.id}`);
    if (savedTitle) stream.title = savedTitle;
    const savedCategory = safeStorageGet(`stream_category_${stream.id}`);
    if (savedCategory) stream.category = savedCategory;
  });
  enforceMaintenanceOffline();
  if (typeof renderStreams === 'function') renderStreams();
  if (typeof renderFollowedSidebar === 'function') renderFollowedSidebar();
  if (typeof renderFollowingPage === 'function') renderFollowingPage();
}

function saveAllStreamsStatus() {
  streamsData.forEach(stream => {
    safeStorageSet(`stream_live_${stream.id}`, stream.live ? 'true' : 'false');
    safeStorageSet(`stream_title_${stream.id}`, stream.title);
    safeStorageSet(`stream_category_${stream.id}`, stream.category);
  });
}

function setStreamLiveStatus(streamId, isLive) {
  const stream = streamsData.find(s => s.id === streamId);
  if (stream) {
    stream.live = isLive;
    safeStorageSet(`stream_live_${stream.id}`, isLive ? 'true' : 'false');
    if (typeof renderStreams === 'function') renderStreams();
    if (typeof renderFollowedSidebar === 'function') renderFollowedSidebar();
    if (typeof renderFollowingPage === 'function') renderFollowingPage();
    if (isStreamPage() && typeof loadStreamPage === 'function') loadStreamPage();
  }
}

function enforceMaintenanceOffline() {
  if (isSiteMaintenance()) {
    streamsData.forEach(stream => { stream.live = false; });
  }
  const banned = readStoredJSON('bannedStreamers', []);
  streamsData.forEach(stream => {
    if (banned.includes(stream.streamer)) {
      stream.live = false;
      safeStorageSet(`stream_live_${stream.id}`, 'false');
    }
  });
}

async function refreshMaintenanceDirectory() {
  const backend=window.streamHubBackend;
  if (!backend?.configured) return;
  const state=await backend.getMaintenance();
  safeStorageSet('siteMaintenance',state.enabled?'true':'false');
  const rows=await backend.listStreams();
  if (Array.isArray(rows)) {
    streamsData=rows.map(row=>({
      ...streamsData.find(s=>s.id===row.id), id:row.id,ownerId:row.owner_id,streamer:row.slug,
      title:row.title,category:row.category,viewers:state.enabled?0:row.viewer_count,
      currentViewers:state.enabled?0:row.viewer_count,followers:row.follower_count,
      totalViews:row.total_views,avatarImg:row.avatar_url||null,
      bg:row.thumbnail_url||streamsData.find(s=>s.id===row.id)?.bg,
      live:!state.enabled&&row.is_live&&!row.is_banned,banned:row.is_banned,
      warningCount:row.warning_count,chatEnabled:row.chat_enabled,demoMode:row.demo_mode
    }));
    window.dispatchEvent(new CustomEvent('streamhub:directory-updated'));
    if(typeof renderStreams==='function')renderStreams();
    if(typeof renderHomeStreams==='function')renderHomeStreams();
    window.renderHomeSlider?.();
    if(typeof renderFollowedSidebar==='function')renderFollowedSidebar();
    if(typeof window.renderFollowingPage==='function')window.renderFollowingPage();
    if(isStreamPage())loadStreamPage();
  }
  applyMaintenanceMode();
}
// Refresh after a maintenance change in another tab or after returning to the site.
let lastMaintenanceRefresh=0, maintenanceRefreshPending=false;
function scheduleMaintenanceRefresh() {
  if (!window.streamHubBackend?.configured || maintenanceRefreshPending || Date.now()-lastMaintenanceRefresh<15000) return;
  maintenanceRefreshPending=true;lastMaintenanceRefresh=Date.now();
  refreshMaintenanceDirectory().catch(()=>{}).finally(()=>{maintenanceRefreshPending=false;});
}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')scheduleMaintenanceRefresh();});
window.addEventListener('pageshow',event=>{if(event.persisted)scheduleMaintenanceRefresh();});
window.addEventListener('storage',event=>{if(event.key==='siteMaintenance')scheduleMaintenanceRefresh();});

function setSiteMaintenance(mode) {
  const wasMaintenance = isSiteMaintenance();
  if (mode === wasMaintenance) return;
  if (mode) {
    const backup = streamsData.map(s => ({ id: s.id, live: s.live }));
    safeStorageSet('originalLiveStatusesBackup', JSON.stringify(backup));
    streamsData.forEach(stream => { stream.live = false; });
    safeStorageSet('siteMaintenance', 'true');
    safeStorageRemove('siteMaintenanceUntil');
  } else {
    const backup = safeStorageGet('originalLiveStatusesBackup');
    if (backup) {
      const originalStatuses = readStoredJSON('originalLiveStatusesBackup', []);
      originalStatuses.forEach(({ id, live }) => {
        const stream = streamsData.find(s => s.id === id);
        if (stream) stream.live = live;
      });
      safeStorageRemove('originalLiveStatusesBackup');
    } else {
      streamsData.forEach(stream => { stream.live = true; });
    }
    safeStorageSet('siteMaintenance', 'false');
  }
  if (typeof renderStreams === 'function') renderStreams();
  if (typeof renderFollowedSidebar === 'function') renderFollowedSidebar();
  if (typeof renderFollowingPage === 'function') renderFollowingPage();
  applyMaintenanceMode();
}

function isSiteMaintenance() {
  return safeStorageGet('siteMaintenance') === 'true';
}

function isSiteUpdateMode() { return !!safeStorageGet('siteUpdateUntil') && Number(safeStorageGet('siteUpdateUntil')) > Date.now(); }

function applyMaintenanceMode() {
  const maintenance = isSiteMaintenance();
  document.body?.classList.toggle('maintenance-active', maintenance);
  clearTimeout(applyMaintenanceMode.expiryTimer);
  const endAt=Number(safeStorageGet('siteUpdateUntil')||0);
  if(endAt>Date.now())applyMaintenanceMode.expiryTimer=setTimeout(()=>{safeStorageRemove('siteUpdateUntil');applyMaintenanceMode();},Math.min(endAt-Date.now(),2147480000));
  const gateId='siteMaintenanceGate';
  const updateMode=isSiteUpdateMode();
  let notice=document.getElementById('maintenanceNotice');
  if (maintenance && !updateMode) {
    if (!notice) {
      notice=document.createElement('aside'); notice.id='maintenanceNotice'; notice.className='maintenance-notice';
      notice.setAttribute('role','status'); document.body.appendChild(notice);
    }
    notice.textContent=currentLang==='fa'?'حالت تعمیر و نگهداری فعال است. پخش زنده موقتاً غیرفعال است.':'Maintenance is active. Live broadcasts are temporarily disabled.';
  } else notice?.remove();
  if (!updateMode || isSiteAdmin() || /\/login(?:\.html)?\/?$/i.test(location.pathname)) { document.getElementById(gateId)?.remove(); return; }
  let gate=document.getElementById(gateId);
  if (!gate) {
    gate=document.createElement('section'); gate.id=gateId; gate.setAttribute('role','alert');
    gate.innerHTML='<div class="maintenance-gate-card"><span class="maintenance-gate-icon" aria-hidden="true">⚙️</span><h1></h1><p></p><a href="login" class="maintenance-login"></a></div>';
    document.body.appendChild(gate);
  }
  const heading=gate.querySelector('h1'),message=gate.querySelector('p');
  gate.querySelector('.maintenance-login').textContent=currentLang==='fa'?'ورود مدیریت':'Staff sign in';
  if(heading)heading.textContent=updateMode?(currentLang==='fa'?'سایت در حال بروزرسانی است':'StreamHub is being updated'):(currentLang==='fa'?'سایت در حال تعمیر و نگهداری است':'StreamHub is under maintenance');
  if(message)message.textContent=updateMode?(currentLang==='fa'?'چند دقیقه دیگر برمی‌گردیم. لطفاً کمی بعد دوباره سر بزنید.':'We will be back shortly. Please check again in a few minutes.'):(currentLang==='fa'?'سایت باز است، اما همهٔ پخش‌های زنده متوقف شده‌اند و شروع پخش تازه غیرفعال است.':'The site remains available, but all streams are offline and new broadcasts are disabled.');
}

function simulateLiveStatus() {
  // Stream status is authoritative in the backend; do not fabricate live events.
}

window.renderFollowingPage = function() {
  const liveContainer = document.getElementById('liveFollowingList');
  const offlineContainer = document.getElementById('offlineFollowingList');
  const liveCountSpan = document.getElementById('liveCount');
  const offlineCountSpan = document.getElementById('offlineCount');
  const emptyMsg = document.getElementById('emptyFollowingMsg');
  if (!liveContainer) return;
  const liveChannels = followedStreamers.filter(s => s.live);
  const offlineChannels = followedStreamers.filter(s => !s.live);
  if (liveCountSpan) liveCountSpan.innerText = liveChannels.length;
  if (offlineCountSpan) offlineCountSpan.innerText = offlineChannels.length;
  if (followedStreamers.length === 0) {
    if (document.getElementById('liveSection')) document.getElementById('liveSection').style.display = 'none';
    if (document.getElementById('offlineSection')) document.getElementById('offlineSection').style.display = 'none';
    if (emptyMsg) emptyMsg.style.display = 'block';
    return;
  } else {
    if (document.getElementById('liveSection')) document.getElementById('liveSection').style.display = 'block';
    if (document.getElementById('offlineSection')) document.getElementById('offlineSection').style.display = 'block';
    if (emptyMsg) emptyMsg.style.display = 'none';
  }
  if (liveContainer) {
    liveContainer.innerHTML = liveChannels.map(s => `<div class="following-channel-card" onclick="goToStream(${s.id})"><div class="following-channel-avatar">${s.avatarImg ? `<img src="${escapeHtml(s.avatarImg)}">` : escapeHtml(s.avatar)}</div><div class="following-channel-info"><div class="following-channel-name">${escapeHtml(s.streamer)}</div><div class="following-channel-status"><span class="status-live">🔴 LIVE</span><span>${formatNumber(s.viewers)} بیننده</span></div><div style="font-size:11px;">${escapeHtml(s.title)}</div></div></div>`).join('');
    if (liveChannels.length === 0 && offlineChannels.length > 0) liveContainer.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:20px;">هیچ استریمر آنلاینی در حال حاضر وجود ندارد</div>';
  }
  if (offlineContainer) {
    offlineContainer.innerHTML = offlineChannels.map(s => `<div class="following-channel-card" onclick="goToStream(${s.id})"><div class="following-channel-avatar">${s.avatarImg ? `<img src="${escapeHtml(s.avatarImg)}">` : escapeHtml(s.avatar)}</div><div class="following-channel-info"><div class="following-channel-name">${escapeHtml(s.streamer)}</div><div class="following-channel-status"><span class="status-offline">⚫ OFFLINE</span></div></div></div>`).join('');
  }
};

window.filterByCategory = function(categoryName) {
  const key = String(categoryName || 'all').trim().toLowerCase();
  const cat=(window.STREAMHUB_CATEGORIES||[]).find(item=>[item.fa,item.en,item.key].filter(Boolean).some(label=>String(label).trim().toLowerCase()===key));
  const value = ['all','همه'].includes(key)?'all':(cat?.fa||categoryName);
  if (!window.location.pathname.toLowerCase().endsWith('/index')) {
    safeStorageSet('filterCategory', value);
    window.location.href = betaPage('index');
  } else applyStreamCategoryFilter(value);
};

function applyStreamCategoryFilter(categoryName) {
  const grid = document.getElementById('streamsGrid'); if (!grid) return;
  const normalize = value => {const raw=String(value||'').trim().toLowerCase().replace(/\s+/g,' ');const found=(window.STREAMHUB_CATEGORIES||[]).find(item=>[item.fa,item.en,item.key].filter(Boolean).some(label=>String(label).trim().toLowerCase()===raw));return found?found.fa:raw;};
  const wanted = normalize(categoryName);
  let visible = 0;
  grid.querySelectorAll('.stream-card').forEach(card => {
    const id = Number(card.dataset.streamId || (card.getAttribute('onclick') || '').match(/\d+/)?.[0] || 0);
    const stream = streamsData.find(item => item.id === id);
    const category = normalize(card.dataset.category || stream?.category);
    const match = wanted === 'all' || category === wanted;
    card.hidden = !match;
    if (match) visible++;
  });
  grid.querySelector('.category-filter-empty')?.remove();
  if (!visible) { const empty=document.createElement('div'); empty.className='category-filter-empty'; empty.textContent=currentLang==='fa'?'در این دسته‌بندی استریم زنده‌ای پیدا نشد.':'No live streams in this category.'; grid.appendChild(empty); }
  let indicator = document.querySelector('.active-category-filter');
  if (wanted === 'all') { indicator?.remove(); return; }
  if (!indicator) { indicator=document.createElement('div'); indicator.className='active-category-filter'; grid.parentElement.insertBefore(indicator,grid); }
  const item=(window.STREAMHUB_CATEGORIES||[]).find(cat=>cat.fa===wanted);
  const translated=item?(currentLang==='fa'?item.fa:item.en):categoryName;
  indicator.innerHTML=`<span>${currentLang==='fa'?'دسته‌بندی انتخاب‌شده':'Selected category'}: <strong>${escapeHtml(translated)}</strong></span><button type="button" onclick="filterByCategory('all')">${currentLang==='fa'?'نمایش همه':'Show all'} ×</button>`;
}

function ensureReportModal() {
  let modal = document.getElementById('reportModal');
  if (!modal) { modal = document.createElement('div'); modal.id = 'reportModal'; document.body.appendChild(modal); }
  modal.className = 'modal report-problem-modal';
  modal.setAttribute('role', 'dialog'); modal.setAttribute('aria-modal', 'true'); modal.setAttribute('aria-labelledby', 'reportProblemTitle');
  modal.innerHTML = `<div class="modal-content report-problem-card"><button class="report-close" type="button" onclick="closeReportModal()" aria-label="${currentLang === 'fa' ? 'بستن' : 'Close'}">×</button><div class="report-modal-icon">⚠️</div><h3 id="reportProblemTitle" data-i18n="report">${translations[currentLang].report}</h3><p class="report-modal-intro">${currentLang === 'fa' ? 'مشکل را برای بررسی تیم StreamHub شرح دهید.' : 'Describe the issue so the StreamHub team can review it.'}</p><label for="reportReason">${currentLang === 'fa' ? 'شرح مشکل' : 'Issue details'}</label><textarea id="reportReason" rows="5" maxlength="2000" data-i18n="report_placeholder_text" placeholder="${escapeHtml(translations[currentLang].report_placeholder_text)}"></textarea><div class="report-modal-actions"><button class="btn-secondary" type="button" onclick="closeReportModal()" data-i18n="cancel">${translations[currentLang].cancel}</button><button class="btn-primary" type="button" onclick="submitReport()" data-i18n="send_report">${translations[currentLang].send_report || translations[currentLang].send}</button></div></div>`;
  modal.onclick = event => { if (event.target === modal) closeReportModal(); };
}
function showReportModal() { ensureReportModal(); document.getElementById('reportModal').classList.add('active'); document.getElementById('reportReason')?.focus(); }
function closeReportModal() { document.getElementById('reportModal')?.classList.remove('active'); }
function submitReport() { const reason = document.getElementById("reportReason"); const value = reason?.value.trim(); if (!value) { reason?.focus(); return; } addNotification(translations[currentLang].report, value); alert(`${translations[currentLang].report} ${currentLang === 'fa' ? 'ارسال شد' : 'sent'}`); closeReportModal(); reason.value = ""; }

function initSidebar() {
  const sidebarContainer = document.querySelector('.sidebar');
  if (sidebarContainer) renderFollowedSidebar();
  else {
    const mainContainer = document.querySelector('.main-container');
    if (mainContainer && !isStreamPage()) {
      const newSidebar = document.createElement('aside');
      newSidebar.className = 'sidebar';
      newSidebar.innerHTML = `<div class="sidebar-title">✨ ${translations[currentLang].followed}</div><div id="followedList"></div>`;
      mainContainer.appendChild(newSidebar);
      renderFollowedSidebar();
    }
  }
}
function initSharedNavigation() {
  document.body.classList.add('streamhub-shell');
  document.body.classList.toggle('streamhub-sidebar-collapsed', safeStorageGet('streamhubSidebarCollapsed') === 'true');
  const labels = translations[currentLang] || translations.fa;
  const sidebar = document.querySelector('.sidebar');
  if (sidebar) {
    ensureSidebarSuggestions();
    let nav = sidebar.querySelector('.streamhub-side-nav');
    if (!nav) {
      nav = document.createElement('nav');
      nav.className = 'streamhub-side-nav';
      const title = sidebar.querySelector('.sidebar-title');
      sidebar.insertBefore(nav, title || sidebar.firstChild);
    }
    nav.setAttribute('aria-label', currentLang === 'fa' ? 'ناوبری اصلی' : 'Main navigation');
    nav.innerHTML = `<button type="button" class="sidebar-collapse-toggle" aria-label="${currentLang === 'fa' ? 'کوچک کردن منو' : 'Collapse menu'}" aria-expanded="${safeStorageGet('streamhubSidebarCollapsed') === 'true' ? 'false' : 'true'}"><span aria-hidden="true">${safeStorageGet('streamhubSidebarCollapsed') === 'true' ? '»' : '«'}</span><span class="sidebar-collapse-label">${currentLang === 'fa' ? 'جمع‌کردن منو' : 'Collapse menu'}</span></button>` + [
      ['home', '🏠', labels.home || 'خانه', 'home'],
      ['index', '🔍', labels.browse || 'مرور', 'browse'],
      ['following', '⭐', labels.following || 'دنبال‌شده‌ها', 'following']
    ].map(([href, icon, label, route]) => `<a class="streamhub-rail-link" data-route="${route}" href="${href}"><span class="streamhub-rail-icon" aria-hidden="true">${icon}</span><span>${escapeHtml(label)}</span></a>`).join('');
    const collapseButton = nav.querySelector('.sidebar-collapse-toggle');
    if (collapseButton) collapseButton.onclick = () => {
      const collapsed = !document.body.classList.contains('streamhub-sidebar-collapsed');
      document.body.classList.toggle('streamhub-sidebar-collapsed', collapsed);
      safeStorageSet('streamhubSidebarCollapsed', String(collapsed));
      collapseButton.setAttribute('aria-expanded', String(!collapsed));
      collapseButton.querySelector('span').textContent = collapsed ? '»' : '«';
      collapseButton.setAttribute('aria-label', collapsed ? (currentLang === 'fa' ? 'باز کردن منو' : 'Expand menu') : (currentLang === 'fa' ? 'کوچک کردن منو' : 'Collapse menu'));
    };
  }

  const header = document.querySelector('.main-header');
  if (header) {
    let hamburger = document.getElementById('mobileHamburgerBtn');
    if (!hamburger) {
      hamburger = document.createElement('button');
      hamburger.type = 'button';
      hamburger.className = 'mobile-hamburger';
      hamburger.id = 'mobileHamburgerBtn';
      hamburger.textContent = '☰';
      hamburger.setAttribute('aria-label', currentLang === 'fa' ? 'باز کردن منو' : 'Open menu');
      hamburger.setAttribute('aria-controls', 'mobileSideMenu');
      hamburger.setAttribute('aria-expanded', 'false');
      header.insertBefore(hamburger, header.firstChild);
    }
    hamburger.type = 'button';
    hamburger.setAttribute('aria-controls', 'mobileSideMenu');
    let overlay = document.getElementById('menuOverlay');
    if (!overlay) { overlay = document.createElement('div'); overlay.className = 'menu-overlay'; overlay.id = 'menuOverlay'; document.body.appendChild(overlay); }
    let drawer = document.getElementById('mobileSideMenu');
    if (!drawer) { drawer = document.createElement('nav'); drawer.className = 'mobile-side-menu'; drawer.id = 'mobileSideMenu'; document.body.appendChild(drawer); }
    drawer.setAttribute('aria-label', currentLang === 'fa' ? 'منوی کاربری' : 'Account menu');
    drawer.innerHTML = [
      ['profile', '👤', labels.stream_profile || 'پروفایل'],
      ['dashboard', '📊', labels.dashboard || 'داشبورد'],
      ['settings', '⚙️', labels.settings || 'تنظیمات'],
      ['support', '🎫', labels.support || 'پشتیبانی'],
      ['terms', '📜', labels.terms || 'قوانین'],
      ['about', 'ℹ️', labels.about_us || 'درباره ما']
    ].map(([href, icon, label]) => `<a href="${href}">${icon} <span>${escapeHtml(label)}</span></a>`).join('') +
      `<a href="index" class="drawer-report-link">⚠️ <span>${escapeHtml(labels.report || 'گزارش مشکل')}</span></a>` +
      `<button type="button" class="drawer-language-toggle">🌐 <span>${currentLang === 'fa' ? 'English' : 'فارسی'}</span></button>` +
      `<a href="#" onclick="streamHubLogout(event)" class="drawer-logout-link">🚪 <span>${escapeHtml(labels.logout || 'خروج')}</span></a>` +
      (isSiteAdmin() ? `<a href="admin-panel" class="admin-menu-link">🛠️ <span>${escapeHtml(labels.site_admin_panel || 'مدیریت سایت')}</span></a>` : '');
    const closeButton=document.createElement('button');
    closeButton.type='button';closeButton.className='drawer-close';closeButton.textContent='×';
    closeButton.setAttribute('aria-label',currentLang==='fa'?'بستن منو':'Close menu');
    drawer.prepend(closeButton);
    const closeDrawer = () => {
      drawer.classList.remove('active'); overlay.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false'); document.body.classList.remove('mobile-drawer-open');
      hamburger.textContent = '☰';
      hamburger.setAttribute('aria-label', currentLang === 'fa' ? 'باز کردن منو' : 'Open menu');
    };
    hamburger.setAttribute('aria-expanded', String(drawer.classList.contains('active')));
    hamburger.onclick = () => {
      const open = !drawer.classList.contains('active');
      drawer.classList.toggle('active', open); overlay.classList.toggle('active', open);
      hamburger.setAttribute('aria-expanded', String(open)); document.body.classList.toggle('mobile-drawer-open', open);
      hamburger.textContent = open ? '✕' : '☰';
      hamburger.setAttribute('aria-label', open ? (currentLang === 'fa' ? 'بستن منو' : 'Close menu') : (currentLang === 'fa' ? 'باز کردن منو' : 'Open menu'));
    };
    overlay.onclick = closeDrawer;
    closeButton.onclick=closeDrawer;
    drawer.querySelectorAll('a').forEach(link => link.addEventListener('click', closeDrawer));
    const drawerLanguage = drawer.querySelector('.drawer-language-toggle');
    if (drawerLanguage) drawerLanguage.onclick = () => { closeDrawer(); setLanguage(currentLang === 'fa' ? 'en' : 'fa'); };
    if (!document.documentElement.dataset.drawerEscapeBound) {
      document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && drawer.classList.contains('active')) closeDrawer();
      });
      document.documentElement.dataset.drawerEscapeBound = 'true';
    }
  }

  let bottomNav = document.querySelector('.bottom-nav-mobile');
  if (!bottomNav) {
    bottomNav = document.createElement('nav');
    bottomNav.className = 'bottom-nav-mobile';
    document.body.appendChild(bottomNav);
  }
  bottomNav.setAttribute('aria-label', currentLang === 'fa' ? 'ناوبری موبایل' : 'Mobile navigation');
  bottomNav.innerHTML = [
    ['home', '🏠', labels.home || 'خانه', 'home'],
    ['index', '🔍', labels.browse || 'مرور', 'browse'],
    ['following', '⭐', labels.following || 'دنبال‌شده‌ها', 'following'],
    ['profile', '👤', labels.stream_profile || 'پروفایل', 'profile']
  ].map(([href, icon, label, route]) => `<a href="${href}" class="bottom-nav-item" data-route="${route}" data-page="${route}"><span aria-hidden="true">${icon}</span><span>${escapeHtml(label)}</span></a>`).join('');
  updateActiveNav();
}
function updateHeaderAvatar() {
  const backend = window.streamHubBackend;
  const metadata = backend?.user?.user_metadata || {};
  const userAvatar = safeImageUrl(backend?.configured
    ? (backend.profile?.avatar_url || (backend.profile ? metadata.avatar_url || metadata.picture : null))
    : safeStorageGet('userAvatar'));
  const profileTrigger = document.querySelector('.profile-trigger');
  const bottomProfileIcon = document.querySelector('.bottom-nav-item[data-page="profile"] span:first-child');
  const bottomAvatar = userAvatar;
  if (bottomProfileIcon) {
    bottomProfileIcon.innerHTML = bottomAvatar ? `<img src="${escapeHtml(bottomAvatar)}" alt="">` : '👤';
    bottomProfileIcon.style.fontSize = bottomAvatar ? '0' : '';
  }
  if (profileTrigger) {
    if (backend?.configured && !backend.user) {
      profileTrigger.classList.remove('has-avatar', 'profile-trigger-needs-setup');
      profileTrigger.classList.add('profile-trigger-guest');
      profileTrigger.textContent = currentLang === 'fa' ? 'ورود / ثبت‌نام' : 'Sign in / Sign up';
      return;
    }
    const imageUrl = userAvatar;
    profileTrigger.classList.toggle('has-avatar', !!imageUrl);
    profileTrigger.innerHTML = imageUrl ? `<img src="${escapeHtml(imageUrl)}" alt="">` : '<span aria-hidden="true">👤</span>';
    if(imageUrl) profileTrigger.querySelector('img').onerror=()=>{profileTrigger.classList.remove('has-avatar');profileTrigger.textContent='👤';};
  }
}
function updateActiveNav() {
  const path = window.location.pathname;
  const route = path.includes('following') ? 'following'
    : path.includes('index') ? 'browse'
    : path.includes('profile') ? 'profile'
    : path.includes('dashboard') ? 'dashboard'
    : path.includes('settings') ? 'settings'
    : path.includes('support') ? 'support'
    : path.includes('terms') ? 'terms'
    : path.includes('about') ? 'about'
    : path.includes('admin-panel') ? 'admin'
    : 'home';
  document.querySelectorAll('.streamhub-rail-link, .bottom-nav-item[data-route]').forEach(link => {
    link.classList.toggle('active', link.dataset.route === route);
  });
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    if (path.includes('home') && link.getAttribute('href') === 'home') link.classList.add('active');
    else if (path.includes('following') && link.getAttribute('href') === 'following') link.classList.add('active');
    else if (path.includes('index') && link.getAttribute('href') === 'index') link.classList.add('active');
    else if (path.includes('about') && link.getAttribute('href') === 'about') link.classList.add('active');
  });
}

function addStreamerReport(streamerName, reason, details, reporter) {
  const reports = readStoredJSON('streamerReports', []);
  reports.unshift({ streamerName, reason, details, reporter, time: new Date().toLocaleString() });
  safeStorageSet('streamerReports', JSON.stringify(reports.slice(0, 100)));
}
function addSiteReport(title, message, reporter) {
  const reports = readStoredJSON('siteReports', []);
  reports.unshift({ title, message, reporter, time: new Date().toLocaleString() });
  safeStorageSet('siteReports', JSON.stringify(reports.slice(0, 100)));
}
window.submitReport = function() {
  const reason = document.getElementById("reportReason");
  const body = reason?.value.trim(); if (!body) { reason?.focus(); return; }
  const backend=window.streamHubBackend;
  if(!backend?.user){ location.href=betaPage('login'); return; }
  backend.createReport({category:'site',reason:body}).then(()=>{addNotification(translations[currentLang].report,body);alert(currentLang==='fa'?'گزارش برای تیم مدیریت ارسال شد.':'Your report was sent to the moderation team.');closeReportModal();reason.value='';}).catch(()=>alert(currentLang==='fa'?'ثبت گزارش ناموفق بود. اتصال Supabase و migration را بررسی کن.':'Could not submit the report. Check Supabase and its migration.'));
};
window.submitStreamerReport = function() {
  const selected = document.querySelector('input[name="reportReason"]:checked');
  if (!selected) {
    alert(translations[currentLang].select_report_reason || "لطفاً یک دلیل را انتخاب کنید.");
    return;
  }
  const selectedReason = reportReasons.find(r => r.key === selected.value);
  const reasonText = translations[currentLang][selectedReason.label];
  const extra = document.getElementById("reportExtraDesc").value;
  const streamerName = document.getElementById("reportStreamerName").innerText;
  const backend=window.streamHubBackend;
  if(!backend?.user){location.href=betaPage('login');return;}
  const streamId=Number(new URLSearchParams(location.search).get('id'))||null;
  backend.createReport({streamId,category:'streamer',reason:`${streamerName}: ${reasonText}${extra?` — ${extra}`:''}`}).then(()=>{addNotification(translations[currentLang].report_streamer,`${reasonText}${extra?` — ${extra}`:''}`);alert(translations[currentLang].send_report || "گزارش با موفقیت ارسال شد.");closeReportStreamerModal();}).catch(()=>alert(currentLang==='fa'?'ثبت گزارش ناموفق بود؛ اتصال یا migration را بررسی کن.':'Could not submit the report. Check the connection and migration.'));
};

function warnStreamer(streamerName) {
  let warnings = readStoredJSON('streamerWarnings', {});
  warnings[streamerName] = (warnings[streamerName] || 0) + 1;
  if (warnings[streamerName] >= 3) {
    let banned = readStoredJSON('bannedStreamers', []);
    if (!banned.includes(streamerName)) banned.push(streamerName);
    safeStorageSet('bannedStreamers', JSON.stringify(banned));
    const stream = streamsData.find(s => s.streamer === streamerName);
    if (stream) setStreamLiveStatus(stream.id, false);
    addNotification("سیستم", `${streamerName} با ۳ اخطار بن شد.`);
  }
  safeStorageSet('streamerWarnings', JSON.stringify(warnings));
}
function banStreamer(streamerName) {
  let banned = readStoredJSON('bannedStreamers', []);
  if (!banned.includes(streamerName)) banned.push(streamerName);
  safeStorageSet('bannedStreamers', JSON.stringify(banned));
  const stream = streamsData.find(s => s.streamer === streamerName);
  if (stream) setStreamLiveStatus(stream.id, false);
  addNotification("سیستم", `${streamerName} توسط ادمین بن شد.`);
}
function unbanStreamer(streamerName) {
  let banned = readStoredJSON('bannedStreamers', []);
  banned = banned.filter(name => name !== streamerName);
  safeStorageSet('bannedStreamers', JSON.stringify(banned));
  addNotification("سیستم", `${streamerName} آنبن شد.`);
}

// ========== منوی همبرگری موبایل و جستجوی موبایل ==========
(function addMobileSearchButton() {
  function initMobileSearch() {
    if (window.innerWidth > 768) {
      const existingBtn = document.querySelector('.mobile-search-icon');
      const existingPanel = document.querySelector('.mobile-search-panel');
      if (existingBtn) existingBtn.remove();
      if (existingPanel) existingPanel.remove();
      return;
    }
    if (document.querySelector('.mobile-search-icon')) return;
    
    const headerBtns = document.querySelector('.header-buttons');
    if (!headerBtns) return;

    const searchBtn = document.createElement('button');
    searchBtn.className = 'mobile-search-icon';
    searchBtn.innerHTML = '🔍';
    searchBtn.id = 'mobileSearchBtn';
    searchBtn.type = 'button';
    searchBtn.setAttribute('aria-label', currentLang === 'fa' ? 'جستجو' : 'Search');
    searchBtn.setAttribute('aria-expanded', 'false');
    searchBtn.setAttribute('aria-controls', 'mobileSearchPanel');
    headerBtns.insertBefore(searchBtn, headerBtns.firstChild);

    const panel = document.createElement('div');
    panel.className = 'mobile-search-panel';
    panel.id = 'mobileSearchPanel';
    panel.innerHTML = `
      <input type="text" id="mobileSearchInput" placeholder="${escapeHtml(translations[currentLang].search)}" aria-label="${escapeHtml(translations[currentLang].search)}">
      <div id="mobileSearchResults" class="mobile-search-results" style="display:none;"></div>
    `;
    document.body.appendChild(panel);

    const input = document.getElementById('mobileSearchInput');
    const resultsDiv = document.getElementById('mobileSearchResults');

    const closePanel = () => { panel.classList.remove('active'); searchBtn.setAttribute('aria-expanded', 'false'); };
    searchBtn.onclick = () => {
      const open = !panel.classList.contains('active');
      panel.classList.toggle('active', open); searchBtn.setAttribute('aria-expanded', String(open));
      if (open) setTimeout(() => input.focus(), 100);
    };
    input.addEventListener('keydown', event => { if (event.key === 'Escape') { closePanel(); searchBtn.focus(); } });
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && panel.classList.contains('active')) closePanel(); });

    input.addEventListener('input', function(e) {
      const term = e.target.value.trim().toLowerCase();
      if (term.length === 0) {
        resultsDiv.style.display = 'none';
        resultsDiv.innerHTML = '';
        return;
      }
      const matches = streamsData.filter(s => 
        s.streamer.toLowerCase().includes(term) || s.title.toLowerCase().includes(term)
      ).slice(0, 8);
      if (matches.length === 0) {
        resultsDiv.innerHTML = '<div class="result-item" style="justify-content:center;">نتیجه‌ای یافت نشد</div>';
        resultsDiv.style.display = 'block';
        return;
      }
      resultsDiv.innerHTML = matches.map(s => `
        <div class="result-item" onclick="goToStream(${s.id})">
          <div class="result-avatar" style="width:40px;height:40px;background:var(--gradient);border-radius:50%;display:flex;align-items:center;justify-content:center;overflow:hidden;">
            ${s.avatarImg ? `<img src="${s.avatarImg}" style="width:100%;height:100%;object-fit:cover;">` : s.avatar}
          </div>
          <div style="flex:1;">
            <div><strong>${escapeHtml(s.streamer)}</strong></div>
            <div style="font-size:12px;color:var(--text-secondary);">${escapeHtml(s.title)}</div>
          </div>
          <div style="font-size:12px;">${s.live ? '🔴 LIVE' : '⚫ OFFLINE'}</div>
        </div>
      `).join('');
      resultsDiv.style.display = 'block';
    });

    document.addEventListener('click', (e) => {
      if (panel.classList.contains('active') && !panel.contains(e.target) && e.target !== searchBtn) {
        closePanel();
      }
    });
  }

  initMobileSearch();
  window.addEventListener('resize', () => { initMobileSearch(); });
})();

// ========== راه‌اندازی اولیه ==========
document.addEventListener("DOMContentLoaded", () => {
  document.documentElement.classList.toggle('no-liquid-glass', safeStorageGet('liquidGlass') === 'false');
  loadAllStreamsStatus();
  const logoIcon = document.querySelector('.logo-icon');
  if (logoIcon?.style.animation.includes('infinite')) logoIcon.style.animation = '';
  const savedLang = safeStorageGet("lang") || "fa";
  const savedTheme = safeStorageGet("theme") || "dark";
  currentLang = savedLang; currentTheme = savedTheme;
  document.documentElement.lang = savedLang;
  document.documentElement.dir = savedLang === 'en' ? 'ltr' : 'rtl';
  document.documentElement.setAttribute("data-theme", savedTheme);
  document.body.classList.toggle("ltr", savedLang === "en");
  const themeIcon = document.getElementById("themeToggle");
  if (themeIcon) themeIcon.innerHTML = savedTheme === "dark" ? "🌙" : "☀️";
  loadFollowed();
  renderStreams();
  renderFollowedSidebar();
  translatePage();
  initSearch();
  renderNotifications();
  initNotificationToggle();
  updateHeaderAvatar();
  updateActiveNav();
  if (window.streamHubBackend) {
    window.streamHubBackend.ready.then(async backend => {
      updateAuthenticatedHeader();
      const protectedRoute = /\/(dashboard|settings)(?:\.html)?\/?$/i.test(location.pathname);
      if (backend.configured && !backend.user && protectedRoute) {
        location.replace(betaPage(`login?next=${encodeURIComponent(location.href)}`));
        return;
      }
      if (backend.configured) {
        try { const maintenance=await backend.getMaintenance(); safeStorageSet('siteMaintenance',maintenance.enabled?'true':'false'); if(maintenance.update_until)safeStorageSet('siteUpdateUntil',String(new Date(maintenance.update_until).getTime()));else safeStorageRemove('siteUpdateUntil'); safeStorageRemove('siteMaintenanceUntil'); enforceMaintenanceOffline(); applyMaintenanceMode(); }
        catch (_) {}
        try {
          const remoteStreams = await backend.listStreams();
          if (Array.isArray(remoteStreams)) {
            streamsData = remoteStreams.map(row => {
              const previous = streamsData.find(item => item.id === row.id) || {};
              return { ...previous, id: row.id, ownerId: row.owner_id, streamer: row.slug, title: row.title, category: row.category, viewers: isSiteMaintenance()?0:row.viewer_count, currentViewers: isSiteMaintenance()?0:row.viewer_count, followers: row.follower_count, totalViews: row.total_views, avatarImg: row.avatar_url || null, bg: row.thumbnail_url || previous.bg, live: !isSiteMaintenance() && row.is_live && !row.is_banned, banned: row.is_banned, warningCount: row.warning_count, chatEnabled: row.chat_enabled, demoMode: row.demo_mode };
            });
            window.dispatchEvent(new CustomEvent('streamhub:directory-updated'));
            if (typeof renderStreams === 'function') renderStreams();
            if (typeof renderHomeStreams === 'function') renderHomeStreams();
            if (typeof window.renderHomeSlider === 'function') window.renderHomeSlider();
            renderFollowedSidebar();
            if (isStreamPage()) loadStreamPage();
          }
          if (backend.user) {
            const followedIds = await backend.listFollows();
            followedStreamers = followedIds.map(id => streamsData.find(stream => stream.id === id)).filter(Boolean);
            saveFollowed(); renderFollowedSidebar();
          } else {
            followedStreamers=[]; saveFollowed(); renderFollowedSidebar();
          }
        } catch (error) { console.warn('StreamHub backend directory unavailable', error); }
      }
      if (isStreamPage()) initRemoteStreamChat(currentStreamId());
    });
    window.streamHubBackend.onAuthStateChange(() => updateAuthenticatedHeader());
  }
  if (isStreamPage()) loadStreamPage();
  if (window.location.pathname.includes("profile")) loadProfilePageData();
  if (window.location.pathname.includes("terms")) updateTermsPage();
  if (window.location.pathname.includes("support")) loadTickets();
  if (window.location.pathname.includes("following") && typeof window.renderFollowingPage === 'function') window.renderFollowingPage();
  initSidebar();
  initSharedNavigation();
  ensureReportModal();
  ensureSiteFooter();
  ensureSidebarSuggestions();
  ensureStreamChatStickers();
  initBrowseControls();
  const themeToggle = document.getElementById("themeToggle");
  if (themeToggle) themeToggle.onclick = (e) => { e.preventDefault(); toggleTheme(); };
  const langToggle = document.getElementById("langToggle");
  if (langToggle) langToggle.onclick = (e) => { e.preventDefault(); setLanguage(currentLang === "fa" ? "en" : "fa"); };
  const chips = document.querySelectorAll(".category-chip");
  chips.forEach(chip => { chip.onclick = (e) => { e.preventDefault(); chips.forEach(c => c.classList.remove("active")); chip.classList.add("active"); const map = { "همه": "all", "گیمینگ": "گیمینگ", "جاست چت": "جاست چت", "موسیقی": "موسیقی", "ورزشی": "ورزشی", "تکنولوژی": "تکنولوژی" }; renderStreams(map[chip.innerText] || "all"); }; });
  const savedFilter = safeStorageGet('filterCategory');
  if (savedFilter && window.location.pathname.includes("index")) {
    safeStorageRemove('filterCategory');
    renderStreams(savedFilter);
    document.querySelectorAll('.category-chip').forEach(chip => { if (chip.innerText === savedFilter) chip.classList.add('active'); else chip.classList.remove('active'); });
  }
  activateLangInProfileMenu();
  addExtraProfileLinks();
  applyMaintenanceMode();
  window.addEventListener('siteMaintenanceChanged', applyMaintenanceMode);
  simulateLiveStatus();
  startDemoViewerTicker();
});

function animateViewerCount(element, value, { compact = false } = {}) {
  if (!element) return;
  const next = Math.max(0, Number(value) || 0);
  const previous = Number(element.dataset.viewerCount);
  element.dataset.viewerCount = String(next);
  const number = compact ? formatNumber(next) : next.toLocaleString();
  const valueNode = element.querySelector('.viewer-value');
  if (valueNode) valueNode.textContent = number;
  else element.textContent = `👁️ ${number}`;
  element.classList.remove('viewer-up', 'viewer-down');
  if (Number.isFinite(previous) && previous !== next) {
    void element.offsetWidth;
    element.classList.add(next > previous ? 'viewer-up' : 'viewer-down');
    clearTimeout(element._viewerMotionTimer);
    element._viewerMotionTimer = setTimeout(() => element.classList.remove('viewer-up', 'viewer-down'), 900);
  }
}

function startDemoViewerTicker() {
  if (window.__streamHubDemoTicker) clearInterval(window.__streamHubDemoTicker);
  window.__streamHubDemoTicker = setInterval(() => {
    streamsData.forEach(stream => {
      if (!stream.demoMode || !stream.live || stream.banned) return;
      const baseline = Number(stream.viewers) || 40;
      stream.viewers = Math.max(1, Math.round(baseline + (Math.random() - .5) * Math.max(12, baseline * .18)));
      stream.currentViewers = stream.viewers;
      safeStorageSet(`demo_viewers_${stream.id}`, String(stream.viewers));
      document.querySelectorAll(`[data-stream-id="${stream.id}"] .view-count`).forEach(el => animateViewerCount(el, stream.viewers, { compact: true }));
      document.querySelectorAll(`#homeSlider [data-stream-id="${stream.id}"] .slider-viewers`).forEach(el => animateViewerCount(el, stream.viewers));
      if (isStreamPage() && currentStreamId() === stream.id) {
        const liveCount=document.getElementById('liveViewCount');
        if(liveCount) animateViewerCount(liveCount, stream.viewers);
      }
    });
  }, 4500);
}

function updateAuthenticatedHeader() {
  const backend = window.streamHubBackend;
  const trigger = document.querySelector('.profile-trigger');
  if (!trigger || !backend) return;
  if (backend.user) {
    const metadata=backend.user.user_metadata || {};
    const emailName=String(backend.user.email || '').split('@')[0];
    const displayName=backend.profile?.display_name || backend.profile?.username || (backend.profile ? metadata.display_name || metadata.username || emailName : (currentLang === 'fa' ? 'کاربر' : 'User'));
    trigger.classList.remove('profile-trigger-guest');
    trigger.setAttribute('aria-label', displayName);
    const avatar = safeImageUrl(backend.configured
      ? (backend.profile?.avatar_url || (backend.profile ? metadata.avatar_url || metadata.picture : null))
      : safeStorageGet('userAvatar'));
    trigger.innerHTML = avatar ? `<img src="${escapeHtml(avatar)}" alt="">` : `<span>${escapeHtml(displayName.slice(0,2).toUpperCase())}</span>`;
    const menu=trigger.closest('.profile-dropdown')?.querySelector('.dropdown-menu');
    if (menu) menu.hidden=false;
    trigger.classList.toggle('profile-trigger-needs-setup', !backend.profile);
  } else {
    trigger.setAttribute('aria-label', currentLang === 'fa' ? 'ورود یا ثبت‌نام' : 'Sign in or sign up');
    trigger.innerHTML = `<span aria-hidden="true">${currentLang === 'fa' ? 'ورود / ثبت‌نام' : 'Sign in / Sign up'}</span>`;
    trigger.classList.add('profile-trigger-guest');
    trigger.classList.remove('profile-trigger-needs-setup');
    const menu=trigger.closest('.profile-dropdown')?.querySelector('.dropdown-menu');
    if (menu) menu.hidden=true;
  }
  let setupNotice=document.getElementById('profileSetupNotice');
  if (backend.user && !backend.profile) {
    if (!setupNotice) {
      setupNotice=document.createElement('div'); setupNotice.id='profileSetupNotice'; setupNotice.className='profile-setup-notice';
      const header=document.querySelector('.main-header');
      if(header) header.insertAdjacentElement('afterend',setupNotice);
    }
    if(setupNotice) setupNotice.textContent=currentLang==='fa'
      ? 'حساب وارد شده، اما پروفایل دیتابیس پیدا نشد. migration پروژهٔ Supabase اجرا نشده یا پروفایل این حساب ساخته نشده است.'
      : 'You are signed in, but the database profile is missing. Apply the Supabase migration and create this account profile.';
  } else setupNotice?.remove();
  const mobileProfile=document.querySelector('.bottom-nav-item[data-page="profile"]');
  if (mobileProfile) {
    mobileProfile.href=backend.user?betaPage('profile'):betaPage(`login?next=${encodeURIComponent(location.href)}`);
    const label=mobileProfile.querySelector('span:last-child');
    if(label) label.textContent=backend.user?(currentLang==='fa'?'پروفایل':'Profile'):(currentLang==='fa'?'ورود':'Sign in');
  }
  document.querySelectorAll('#mobileSideMenu a[href="profile"],#mobileSideMenu a[href="profile.html"]').forEach(link=>{
    link.href=backend.user?betaPage('profile'):betaPage(`login?next=${encodeURIComponent(location.href)}`);
    const label=link.querySelector('span');
    if(label) label.textContent=backend.user?(currentLang==='fa'?'پروفایل':'Profile'):(currentLang==='fa'?'ورود / ثبت‌نام':'Sign in / Sign up');
  });
  const drawer = document.getElementById('mobileSideMenu');
  if (drawer) {
    let adminLink = drawer.querySelector('.admin-menu-link');
    if (isSiteAdmin() && !adminLink) {
      adminLink = document.createElement('a');
      adminLink.href = betaPage('admin-panel'); adminLink.className = 'admin-menu-link';
      adminLink.innerHTML = `<span class="drawer-icon" aria-hidden="true">🛡️</span><span>${escapeHtml(translations[currentLang].site_admin_panel || 'پنل مدیریت سایت')}</span>`;
      drawer.appendChild(adminLink);
    } else if (!isSiteAdmin()) adminLink?.remove();
  }
  document.querySelectorAll('.dropdown-menu .dropdown-item[onclick*="index"]').forEach(item => {
    item.onclick = event => streamHubLogout(event);
    item.hidden = !backend.user;
  });
  // The account menu is generated before the async Supabase session is ready.
  // Rebuild it after auth resolves so Owner/Admin links appear immediately.
  addExtraProfileLinks();
  if (isStreamPage()) loadStreamPage();
  document.querySelectorAll('.admin-menu-link').forEach(link => link.hidden = !isSiteAdmin());
  updateHeaderAvatar();
  if (location.pathname.includes('profile')) loadProfilePageData();
  if (location.pathname.includes('support')) loadTickets();
}

async function streamHubLogout(event) {
  event?.preventDefault?.();
  try {
    await window.streamHubBackend?.signOut();
    location.replace(betaPage('home'));
  } catch (error) {
    alert(currentLang === 'fa' ? 'خروج انجام نشد. دوباره تلاش کنید.' : 'Sign out failed. Please try again.');
  }
}

function ensureSiteFooter() {
  if (document.body.classList.contains('fullchat-page')) return;
  const main = document.querySelector('.main-container') || document.body;
  document.querySelectorAll('.site-footer').forEach((footer, index) => { if (index > 0 || footer.parentElement !== main) footer.remove(); });
  const existingFooter = main.querySelector(':scope > .site-footer');
  if (existingFooter) existingFooter.remove();
  const en = currentLang === 'en';
  const footer = document.createElement('footer'); footer.className = 'site-footer';
  footer.innerHTML = `<div class="site-footer-main"><div class="site-footer-brand"><a class="site-footer-logo" href="home"><span>🎬</span> StreamHub <small>v2026.12.27</small></a><p>${en ? 'A home for streamers, viewers, and live communities.' : 'خانه‌ای برای استریمرها، بیننده‌ها و جامعه‌های زنده.'}</p><div class="site-footer-social"><a href="mailto:support@streamhub.com" aria-label="Email">✉</a></div></div><div><h3>${en ? 'Useful links' : 'دسترسی سریع'}</h3><a href="about">${en ? 'About us' : 'درباره ما'}</a><a href="terms">${en ? 'Terms & rules' : 'قوانین و مقررات'}</a><a href="support">${en ? 'Support' : 'پشتیبانی'}</a><button type="button" onclick="showReportModal()">${en ? 'Report a problem' : 'گزارش مشکل'}</button><a href="settings">${en ? 'Settings' : 'تنظیمات'}</a></div><div><h3>${en ? 'Contact' : 'ارتباط با ما'}</h3><a href="mailto:support@streamhub.com">support@streamhub.com</a><span>${en ? 'Tehran, Iran' : 'تهران، ایران'}</span></div><div><h3>${en ? 'Join the community' : 'به جمع ما بپیوندید'}</h3><p>${en ? 'Discover live channels and find your next favorite stream.' : 'کانال‌های زنده را کشف کن و استریم محبوب بعدی‌ات را پیدا کن.'}</p><a class="footer-cta" href="index">${en ? 'Browse streams' : 'مرور استریم‌ها'} ↗</a></div></div><div class="site-footer-bottom"><span>© 2026 StreamHub · ${en ? 'All rights reserved' : 'تمام حقوق محفوظ است'}</span><span>${en ? 'Version' : 'نسخه'} 2026.12.27</span></div>`;
  main.appendChild(footer);
}

function ensureSidebarSuggestions() {
  const sidebar = document.querySelector('.sidebar'); if (!sidebar || !Array.isArray(streamsData)) return;
  let section = sidebar.querySelector('.sidebar-suggest');
  if (!section) { section = document.createElement('section'); section.className = 'sidebar-suggest'; sidebar.appendChild(section); }
  section.innerHTML = `<h3>${currentLang === 'fa' ? 'پیشنهادات' : 'Suggested channels'}</h3><div class="sidebar-suggest-list">${streamsData.filter(stream => stream.live && !isFollowed(stream.id)).sort((a,b) => b.viewers-a.viewers).slice(0,4).map(stream => `<a href="stream?id=${Number(stream.id)}" class="sidebar-suggest-item" title="${escapeHtml(stream.streamer)}"><span class="sidebar-suggest-avatar">${stream.avatarImg ? `<img src="${escapeHtml(stream.avatarImg)}" alt="">` : escapeHtml(stream.avatar)}</span><span><b>${escapeHtml(stream.streamer)}</b><small>${escapeHtml(stream.category)} · 👁 ${formatNumber(stream.viewers)}</small></span><i>●</i></a>`).join('') || `<p class="sidebar-suggest-empty">${currentLang === 'fa' ? 'فعلاً استریم زنده‌ای نیست' : 'No live streams right now'}</p>`}</div>`;
}

function ensureStreamChatStickers() {
  const picker = document.getElementById('emojiPicker'); if (!picker || picker.querySelector('.chat-sticker-row')) return;
  const row = document.createElement('div'); row.className = 'chat-sticker-row'; row.setAttribute('aria-label', currentLang === 'fa' ? 'استیکرهای سریع' : 'Quick stickers');
  ['🎉✨', '🔥💜', 'GG 😎', '😂😂'].forEach(value => { const button = document.createElement('button'); button.type='button'; button.className='chat-sticker'; button.textContent=value; button.onclick=()=>{ const input=document.getElementById('chatInput'); if(!input) return; const a=input.selectionStart ?? input.value.length, b=input.selectionEnd ?? input.value.length; input.value=input.value.slice(0,a)+value+input.value.slice(b); input.focus(); input.setSelectionRange(a+value.length,a+value.length); }; row.appendChild(button); });
  picker.appendChild(row);
}

function initBrowseControls() {
  const grid = document.getElementById('streamsGrid');
  if (!grid || !window.location.pathname.toLowerCase().endsWith('/index')) return;
  document.querySelector('.browse-sort-controls')?.remove();
  const controls = document.createElement('div');
  controls.className = 'browse-sort-controls';
  controls.setAttribute('role', 'group');
  controls.setAttribute('aria-label', currentLang === 'fa' ? 'مرتب‌سازی استریم‌ها' : 'Sort streams');
  const options = currentLang === 'fa' ? [['low','کمترین بیننده'],['random','تصادفی'],['high','بیشترین بیننده']] : [['low','Lowest viewers'],['random','Random'],['high','Most viewers']];
  controls.innerHTML = options.map(([mode,label]) => `<button type="button" class="browse-sort-btn ${mode === 'high' ? 'active' : ''}" data-sort="${mode}">${label}</button>`).join('');
  grid.parentElement.insertBefore(controls, grid);
  controls.addEventListener('click', event => {
    const button = event.target.closest('[data-sort]'); if (!button) return;
    controls.querySelectorAll('button').forEach(item => item.classList.toggle('active', item === button));
    const cards = [...grid.querySelectorAll('.stream-card')];
    const getId = card => Number((card.getAttribute('onclick') || '').match(/\d+/)?.[0] || 0);
    if (button.dataset.sort === 'random') cards.sort(() => Math.random() - .5);
    else cards.sort((a,b) => { const av=streamsData.find(stream=>stream.id===getId(a))?.viewers||0, bv=streamsData.find(stream=>stream.id===getId(b))?.viewers||0; return button.dataset.sort === 'high' ? bv-av : av-bv; });
    cards.forEach(card => grid.appendChild(card));
  });
}

function addExtraProfileLinks() {
  const dropdownMenu = document.querySelector('.profile-dropdown .dropdown-menu');
  if (!dropdownMenu) return;
  const t = translations[currentLang] || translations.fa;
  const icons = {
    profile:'<circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/>',
    dashboard:'<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="5" rx="1.5"/><rect x="13" y="10" width="8" height="11" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/>',
    settings:'<path d="M9.5 3h5l.6 2.5 2 .9 2.2-1.3 2.5 4.3-1.9 1.7v2.1l1.9 1.7-2.5 4.3-2.2-1.3-2 .9-.6 2.5h-5l-.6-2.5-2-.9-2.2 1.3-2.5-4.3 1.9-1.7v-2.1L2.2 9.4l2.5-4.3 2.2 1.3 2-.9z"/><circle cx="12" cy="12" r="3"/>',
    support:'<path d="M4 12a8 8 0 0 1 16 0v5a2 2 0 0 1-2 2h-2v-6h4M4 13h4v6H6a2 2 0 0 1-2-2z"/><path d="M8 20h5"/>',
    terms:'<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 12h7M9 16h7"/>',
    about:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    report:'<path d="m12 3 10 18H2z"/><path d="M12 9v5M12 17h.01"/>',
    language:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>',
    logout:'<path d="M10 17l5-5-5-5M15 12H3"/><path d="M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7"/>',
    admin:'<path d="M12 3 20 7v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z"/><path d="m9 12 2 2 4-4"/>'
  };
  const icon = name => `<span class="account-menu-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[name] || icons.about}</svg></span>`;
  const links = [
    ['profile','profile',t.stream_profile || t.profile,'profile-menu-profile'],
    ['dashboard','dashboard',t.dashboard,'profile-menu-dashboard'],
    ['settings','settings',t.settings,'profile-menu-settings'],
    ['support','support',t.support,'profile-menu-support'],
    ['terms','terms',t.terms,'profile-menu-terms'],
    ['about','about',t.about_us,'aboutUsLink']
  ];
  dropdownMenu.innerHTML = links.map(([href,iconName,label,id]) => `<a class="dropdown-item" id="${id}" href="${href}">${icon(iconName)}<span>${escapeHtml(label)}</span></a>`).join('') +
    `<button type="button" class="dropdown-item report-menu-link">${icon('report')}<span>${escapeHtml(t.report)}</span></button>` +
    `<div class="dropdown-item lang-switch-dropdown">${icon('language')}<div class="lang-option-dropdown"><button type="button" id="lang-fa" onclick="setLanguage('fa')">FA</button><button type="button" id="lang-en" onclick="setLanguage('en')">EN</button></div></div>` +
    `<a class="dropdown-item logout-menu-link" href="index">${icon('logout')}<span>${escapeHtml(t.logout)}</span></a>` +
    (isSiteAdmin() ? `<a class="dropdown-item admin-menu-link" id="adminPanelLink" href="admin-panel">${icon('admin')}<span>${escapeHtml(t.site_admin_panel || 'پنل مدیریت سایت')}</span></a>` : '');
  dropdownMenu.querySelector('.report-menu-link')?.addEventListener('click', () => { closeAccountPanels(); showReportModal(); });
  dropdownMenu.querySelector('.logout-menu-link')?.addEventListener('click', streamHubLogout);
  initNotificationToggle();
  activateLangInProfileMenu();
}

// ===== Codex UI fixes: desktop search wrapper/result positioning =====
function initSearch() {
  const searchInput = document.getElementById("searchInput");
  if (!searchInput) return;

  let wrapper = searchInput.closest(".desktop-search-wrap");
  if (!wrapper) {
    wrapper = document.createElement("div");
    wrapper.className = "desktop-search-wrap";
    searchInput.parentNode.insertBefore(wrapper, searchInput);
    wrapper.appendChild(searchInput);
  }

  let resultsContainer = document.getElementById("desktopSearchResults");
  if (resultsContainer) resultsContainer.remove();

  resultsContainer = document.createElement("div");
  resultsContainer.id = "desktopSearchResults";
  resultsContainer.style.display = "none";
  wrapper.appendChild(resultsContainer);

  searchInput.addEventListener("input", (e) => {
    const term = e.target.value.trim().toLowerCase();
    if (!term) {
      resultsContainer.style.display = "none";
      resultsContainer.innerHTML = "";
      return;
    }

    const matches = streamsData.filter(s =>
      s.streamer.toLowerCase().includes(term) ||
      s.title.toLowerCase().includes(term) ||
      String(s.category||'').toLowerCase().includes(term) ||
      translateCategory(s.category).toLowerCase().includes(term)
    ).slice(0, 6);

    if (matches.length === 0) {
      resultsContainer.innerHTML = '<div style="padding:12px;text-align:center;">No results found</div>';
      resultsContainer.style.display = "block";
      return;
    }

    resultsContainer.innerHTML = matches.map(s => `
      <div class="search-result-desktop" style="display:flex;align-items:center;gap:12px;padding:12px;cursor:pointer;border-bottom:1px solid var(--border-color);transition:0.2s;" onclick="goToStream(${s.id})">
        <div style="width:40px;height:40px;background:var(--gradient);border-radius:50%;display:flex;align-items:center;justify-content:center;overflow:hidden;flex-shrink:0;">
          ${s.avatarImg ? `<img src="${escapeHtml(s.avatarImg)}" style="width:100%;height:100%;object-fit:cover;">` : escapeHtml(s.avatar)}
        </div>
        <div style="flex:1;min-width:0;">
          <div><strong>${escapeHtml(s.streamer)}</strong></div>
          <div style="font-size:12px;color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(s.title)}</div>
        </div>
        <div style="font-size:12px;flex-shrink:0;">${s.live ? 'LIVE' : 'OFFLINE'}</div>
      </div>
    `).join("");
    resultsContainer.style.display = "block";
  });

  document.addEventListener("click", (e) => {
    if (!wrapper.contains(e.target)) {
      resultsContainer.style.display = "none";
    }
  });
}

// Profiles are loaded by account ID, with private fields governed by Supabase RLS.
async function loadProfilePageData() {
 const backend=window.streamHubBackend;
 if(!backend)return;
 await backend.ready;
 const params=new URLSearchParams(location.search);
 let id=params.get('user');
 const streamId=Number(params.get('id')||0);
 if(!id && streamId){
   const stream=streamsData.find(s=>Number(s.id)===streamId);
   id=stream?.ownerId;
   if(!id && backend.configured){
     try {const rows=await backend.listStreams();id=rows.find(s=>Number(s.id)===streamId)?.owner_id;}catch(_){}
   }
 }
 if(!id && !streamId)id=backend.user?.id;
 if(!id){
   if(streamId){return legacyLoadProfilePageData();}
   if(backend.configured&&!backend.user)location.replace(betaPage('login?next='+encodeURIComponent(location.href)));
   return;
 }
 let profile=backend.user?.id===id?backend.profile:await backend.getPublicProfile(id).catch(()=>null);
 const set=(key,value)=>{const node=document.getElementById(key);if(node)node.textContent=value;};
 if(!profile){set('profileNameDisplay',currentLang==='fa'?'پروفایل در دسترس نیست':'Profile unavailable');set('profileBio','');return;}
 set('profileNameDisplay',profile.display_name||profile.username);
 set('profileBio',profile.bio||'');
 const avatar=document.getElementById('profileAvatarDisplay'),cover=document.querySelector('.profile-cover');
 if(avatar&&profile.avatar_url){avatar.style.backgroundImage=cssImageUrl(profile.avatar_url);avatar.style.backgroundSize='cover';avatar.textContent='';}
 if(cover&&profile.cover_url){cover.style.backgroundImage=cssImageUrl(profile.cover_url);cover.style.backgroundSize='cover';}
 const subscribe=document.getElementById('subscribeBtn');
 if(subscribe){
   subscribe.style.display=backend.user?.id===id?'none':'';
   let following=await backend.profileFollowStatus(id).catch(()=>false);
   const update=()=>{subscribe.textContent=following?(currentLang==='fa'?'لغو دنبال‌کردن':'Unfollow'):(currentLang==='fa'?'دنبال کردن':'Follow');};
   update();
   subscribe.onclick=async()=>{
     if(!backend.user){location.href=betaPage('login?next='+encodeURIComponent(location.href));return;}
     subscribe.disabled=true;
     try{await backend.setProfileFollow(id,!following);following=!following;update();}
     catch(_){alert(currentLang==='fa'?'ذخیره دنبال‌کردن ناموفق بود.':'Could not save follow.');}
     finally{subscribe.disabled=false;}
   };
 }
 ['profileFollowers','profileViews'].forEach(key=>set(key,'—'));
 const formatDate=date=>date?new Date(date).toLocaleDateString(currentLang==='fa'?'fa-IR':'en-US',{year:'numeric',month:'short'}):'—';
 set('profileJoined',formatDate(profile.created_at));
 const fmt=n=>Number(n||0).toLocaleString(currentLang==='fa'?'fa-IR':'en-US');
 try{
   const stats=await backend.profileStats(id);
   set('profileFollowers',fmt(stats.followers));set('profileViews',fmt(stats.views));set('profileJoined',formatDate(stats.joined_at));
   const list=document.getElementById('profileFollowersList');
   if(list){
     list.hidden=false;const items=list.querySelector('div');items.replaceChildren();
     for(const follower of stats.followers_list||[]){const a=document.createElement('a');a.href=betaPage('profile?user='+encodeURIComponent(follower.id));a.textContent=follower.display_name||follower.username;items.append(a);}
     if(!items.childElementCount)items.textContent=currentLang==='fa'?'هنوز دنبال‌کننده‌ای ندارید.':'No followers yet.';
   }
 }catch(_){}
 if(backend.user?.id!==id){
   let visitor=safeStorageGet('streamhub:profile-visitor');
   if(!visitor&&window.crypto?.randomUUID){visitor=crypto.randomUUID();safeStorageSet('streamhub:profile-visitor',visitor);}
   if(visitor)backend.recordProfileView(id,visitor).catch(()=>{});
 }
}
