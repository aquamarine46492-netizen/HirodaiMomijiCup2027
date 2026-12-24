/**
 * ============================================================================
 * コンテストサイト 設定・データファイル (contest-data.js)
 * ============================================================================
 * 未定の項目（出演者・審査員・スポンサー・過去の開催歴・お問い合わせなど）が
 * 決定した際は、このファイル内の該当配列・オブジェクトにデータを追加するだけで
 * ページ上の表示が自動的に切り替わります。
 *
 * 配列が空 `[]` または各フィールドが空文字 `""` / null の場合、
 * 「準備中・拡張用プレースホルダー（外形）」が自動で表示されます。
 */

window.CONTEST_DATA = {
  // --------------------------------------------------------------------------
  // 1. 大会基本情報 (Hero / Header)
  // --------------------------------------------------------------------------
  event: {
    pageTitle: "HOME | Hiroshima University 3rd Momiji Cup",
    // ヘッダー左上の3行タイトル
    titleLine1: "Presented by 株式会社セトウチ",
    titleLine2: "第三回広島大学紅葉杯",
    titleLine3: "争奪英語弁論大会",
    // 主催表記
    organizerBadge: "広島大学ESSスピーチセクション主催",
    organizerFooter: "主催：広島大学ＥＳＳスピーチセクション",
    // 開催日（2027年1月17日は日曜日）
    dateText: "2027.1.17 [SUN] 開催",
    // 右下のバッジ（不要な場合は "" にする）
    admissionBadgeTop: "入場 自由・無料",
    admissionBadgeBottom: "事前申し込み不要",
  },

  // --------------------------------------------------------------------------
  // 2. 会場案内・タイムテーブル (Venue & Timetable)
  // --------------------------------------------------------------------------
  venue: {
    // 確定会場（会場案内）
    isTentative: false,
    tentativeLabel: "会場案内",
    hallNameLine1: "東広島芸術文化ホール くらら",
    hallNameLine2: "大ホール",
    accessInfo: [
      "〒739-0015 広島県東広島市西条栄町7番19号",
      "JR山陽本線 西条駅から徒歩約4分（広島駅から約40分）",
      "山陽新幹線 東広島駅からタクシー約15分",
      "山陽自動車道 西条ICから東広島市街方面へ約10分",
    ],
    parkingTitle: "近隣提携駐車場",
    parkingNotes: [
      "アットパーク西条岡町駐車場（東広島市西条岡町1111番地9・228台）：施設利用者は、駐車券をくらら総合案内・事務室へ提示すると2時間まで無料（受付後の割引内容は当日案内に従ってください）。",
      "東広島市役所駐車場（東広島市西条栄町8番29・166台）：土日祝日は終日利用可。平日は18時以降利用可（市役所利用者優先）。",
      "2時間を超えて8時間以内は1時間ごとに200円、8時間を超え24時間以内は800円。くらら敷地内には一般駐車場がありません。公共交通機関での来場を推奨します。",
      "近隣の商業施設への駐車、中央公民館跡地の栄町パーキングの利用はご遠慮ください。障がい者用駐車場をご利用希望の場合は、くらら総合案内・事務室へ事前予約ください。",
    ],
    // Googleマップ埋め込み（会場名・住所で検索）
    mapEmbedUrl: "https://www.google.com/maps?q=%E6%9D%B1%E5%BA%83%E5%B3%B6%E8%8A%B8%E8%A1%93%E6%96%87%E5%8C%96%E3%83%9B%E3%83%BC%E3%83%AB+%E3%81%8F%E3%82%89%E3%82%89+%E5%BA%83%E5%B3%B6%E7%9C%8C%E6%9D%B1%E5%BA%83%E5%B3%B6%E5%B8%82%E8%A5%BF%E6%9D%A1%E6%A0%84%E7%94%BA7%E7%95%AA19%E5%8F%B7&output=embed",
    mapPlaceholderText: "Googleマップを読み込んでいます",
    // タイムテーブル（空配列にすると「準備中」骨格が表示されます）
    timetablePlaceholderCount: 6,
    timetable: [
      { time: "11:45 ～", label: "DOORS OPEN" },
      { time: "12:30 ～ 13:00", label: "OPENING CEREMONY" },
      { time: "13:00 ～ 14:40", label: "1ST SESSION (1ST ～ 6TH)" },
      { time: "14:40 ～ 15:00", label: "INTERMISSION" },
      { time: "15:00 ～ 16:40", label: "2ND SESSION (7TH ～ 12TH)" },
      { time: "16:40 ～ 17:10", label: "JUDGING TIME & MINI SPEECH SESSION" },
      { time: "17:10 ～ 17:40", label: "CLOSING CEREMONY" },
      { time: "18:30", label: "ALL OVER" },
    ],
  },

  // --------------------------------------------------------------------------
  // 3. 運営情報・挨拶 (Management / Greetings)
  // --------------------------------------------------------------------------
  management: {
    subtitle: "チーフからの挨拶",
    isTentative: false,
    // 空配列にするとプレースホルダーカードが2枠表示されます
    placeholderCount: 2,
    messages: [
      {
        name: "Ari Namura",
        role: "Hiroshima University",
        paragraphs: [
          "Thank you very much for joining us at the Momiji Cup today.",
          "Two years ago, this contest was held for the first time. I still remember how excited I was as a speaker and how the other speakers broadened my world. The stage truly shone. I am deeply grateful to everyone who has built and shaped this high-quality speech competition here in Hiroshima. We have worked hard to share that same inspiration with more people.",
          "What I find amazing about speech is the effort and passion you put into refining your ideas, helping each other, and finding the right words to share your thoughts and connect with others. I believe the journey you have taken to get here is already something of great value.",
          "This year, we have introduced some new elements. Things may feel a little different, but what we value at its heart remains the same. I hope you will enjoy watching our competition grow year by year.",
          "My heartfelt thanks go to our judges, sponsors, speakers, audience members, and everyone who has made this event possible.",
          "Share, listen, and reflect. We are delighted to offer you a space to do just that. I hope that today, the Momiji Cup will broaden your world, just as it has broadened mine over the past two years."
        ],
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 4. 出演者 (Contestants)
  // --------------------------------------------------------------------------
  contestants: {
    subtitle: "第三回 広島大学紅葉杯争奪英語弁論大会",
    noticeText: "出演者は現在選考・調整中です。決定次第こちらに公開いたします。",
    placeholderCount: 12,
    items: [
      { honorific: "Ms.", name: "Tomoka Yamada", university: "Hiroshima Institute of Technology", speechTitle: "Concierge's Outlook on Being Human", order: 1 },
      { honorific: "Mr.", name: "Shotaro Noda", university: "Hiroshima University", speechTitle: "Hate Comes Smiling", order: 2 },
      { honorific: "Mx.", name: "Taketo Yoshikawa", university: "Ryukoku University", speechTitle: "Does Sexual Harassment Need a Gender?", order: 3 },
      { honorific: "Mr.", name: "Yoshitaka Ibaraki", university: "Hiroshima University", speechTitle: "Don't Be Mean to Your Meaning", order: 4 },
      { honorific: "Ms.", name: "Fuka Uemura", university: "Doshisha University", speechTitle: "Time Written on Paper", order: 5 },
      { honorific: "Ms.", name: "Win Pa Pa Phyo", university: "Okayama University", speechTitle: "How Tight is Your String", order: 6 },
      { honorific: "Ms.", name: "Kanna Ogura", university: "Dokkyo University", speechTitle: "From Distance to Dialogue", order: 7 },
      { honorific: "Mr.", name: "Hayato Yamaguchi", university: "Takasaki City University of Economics", speechTitle: "So What?", order: 8 },
      { honorific: "Mr.", name: "Yoya Nishino", university: "Waseda University", speechTitle: "We Are Not Alone", order: 9 },
      { honorific: "Mr.", name: "Kazuki Konishi", university: "Kansai University", speechTitle: "I'm Fat!", order: 10 },
      { honorific: "Ms.", name: "Sorairo Takahashi", university: "Mukogawa Women's University", speechTitle: "Living Beyond Pixels", order: 11 },
      { honorific: "Ms.", name: "Konomi Takahashi", university: "Sophia University", speechTitle: "Beyond the Ordinary", order: 12 }
    ],
  },

  // --------------------------------------------------------------------------
  // 5. 過去の開催歴 (Past History / Archive) ※未定・準備中のため外形のみ
  // --------------------------------------------------------------------------
  history: {
    subtitle: "第一回・第二回大会の受賞者とアーカイブ",
    noticeText:
      "第一回・第二回大会の受賞者記録および会場写真アーカイブは、掲載内容の確認・許諾後に公開予定です。",
    // 未定時に表示する受賞者プレースホルダー（1st / 2nd / 3rd の外形）
    placeholderRanks: ["1st Place Winner", "2nd Place Winner", "3rd Place Winner"],
    editions: [
      {
        editionTitle: "第一回 広島大学紅葉杯争奪英語弁論大会",
        winners: [
          {
            rankLabel: "1st Place",
            rankTier: "gold",
            name: "Aiki Shirakawa",
            university: "Waseda University"
          },
          {
            rankLabel: "2nd Place",
            rankTier: "silver",
            name: "Shunsuke Hama",
            university: "Hiroshima Institute of Technology"
          },
          {
            rankLabel: "3rd Place",
            rankTier: "crimson",
            name: "Hayato Yamaguchi",
            university: "Takasaki City University of Economics"
          }
        ],
        photos: [
          { src: "data/momiji1.png", caption: "第一回大会 集合写真" }
        ]
      },
      {
        editionTitle: "第二回 広島大学紅葉杯争奪英語弁論大会",
        winners: [
          {
            rankLabel: "1st Place",
            rankTier: "gold",
            name: "Ms. Risa Hirooka",
            university: "St. Paul's University"
          },
          {
            rankLabel: "2nd Place",
            rankTier: "silver",
            name: "Natsuki Toshima",
            university: "Waseda University"
          },
          {
            rankLabel: "3rd Place",
            rankTier: "crimson",
            name: "Haruka Kokoi",
            university: "Tsuda University"
          }
        ],
        photos: [
          { src: "data/momiji2.png", caption: "第二回大会 集合写真" }
        ]
      }
    ],
    // 写真ギャラリー単体（editionsが空でもphotosがあればカルーセル表示可能）
    placeholderGallerySlides: 4,
  },

  // --------------------------------------------------------------------------
  // 6. 審査員 (Judges) ※未定のため外形のみ
  // --------------------------------------------------------------------------
  judges: {
    noticeText: "",
    preliminaryTitle: "[Preliminary Judges]",
    preliminaryPlaceholderCount: 1,
    preliminary: [
      {
        name: "Dr. Higa Marshall Kiyoshi",
        affiliation: "Professor, Institute for Foreign Language Research and Education, Hiroshima University"
      }
    ],
    finalTitle: "[Final Judges]",
    finalPlaceholderCount: 3,
    final: [
      {
        name: "Dr. Katsuhiro Yamauchi",
        affiliation: "Professor, Institute for Foreign Language Research and Education, Hiroshima University"
      },
      {
        name: "Ms. Sachiko Takei",
        affiliation: "Chief Reviewer, The Toastmasters International"
      },
      {
        name: "Dr. Simon Fraser",
        affiliation: "Professor, Institute for Foreign Language Research and Education, Hiroshima University"
      }
    ],
  },

  // --------------------------------------------------------------------------
  // 7. スポンサー (Sponsor) ※未定のため外形のみ
  // --------------------------------------------------------------------------
  sponsors: {
    noticeText:
      "ご協賛企業・団体様を募集中です。確定次第、各ティアにロゴを掲載いたします。",
    tiers: [
      {
        id: "premier",
        title: "Premier Sponsor",
        columnsClass: "sponsor-grid--premier",
        placeholderCount: 1,
        items: [
          // { name: "企業名", logoUrl: "assets/sponsors/premier-1.png", url: "https://..." }
        ],
      },
      {
        id: "supporting",
        title: "Supporting Sponsor",
        columnsClass: "sponsor-grid--supporting",
        placeholderCount: 4,
        items: [
          // { name: "企業名", logoUrl: "assets/sponsors/supporting-1.png", url: "https://..." }
        ],
      },
      {
        id: "general",
        title: "General Sponsor",
        columnsClass: "sponsor-grid--general",
        placeholderCount: 14,
        items: [
          // { name: "企業名", logoUrl: "assets/sponsors/general-1.png", url: "https://..." }
        ],
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 8. お問い合わせ・SNS (Contact & Footer) ※未定のため外形のみ
  // --------------------------------------------------------------------------
  contact: {
    isUndecided: false,
    emailLabel: "お問い合わせ：",
    email: "hirodai.momiji.2027@gmail.com",
    emailPlaceholder: "準備中（窓口確定次第公開）",
    inquiryNote: "大会に関するお問い合わせは、下記メールアドレスまでお願いいたします。",
    snsHeading: "SNS | Social Media",
    socialLinks: [
      {
        platform: "instagram",
        label: "Instagram",
        handle: "@hirodai_ess",
        url: "https://www.instagram.com/hirodai_ess?utm_source=ig_web_button_share_sheet&avpt=ZDNlZDc0MzIxNw=="
      },
      {
        platform: "youtube",
        label: "YouTube",
        handle: "大会の映像はこちらから観れます。",
        url: "https://youtube.com/@speechconteststreaming?si=34LjVEQUAoydk0j"
      },
    ],
  },
};
