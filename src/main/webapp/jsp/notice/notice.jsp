<%@ page contentType="text/html;charset=UTF-8" pageEncoding="UTF-8" %>

<section class="notice-page">

  <!-- 1. 페이지 제목 -->
  <div class="notice-title">

    <span class="notice-kicker">DDANGO NEWS / 01</span>

    <h1>
            <span class="notice-translate"
                  data-ko="딴거의 새로운"
                  data-en="What's new at"
                  data-ja="DDANGOからの"
                  data-zh="DDANGO">딴거의 새로운</span>

      <em class="notice-translate"
          data-ko="소식."
          data-en="DDANGO."
          data-ja="お知らせ。"
          data-zh="最新动态。">소식.</em>
    </h1>

    <p class="notice-translate"
       data-ko="DDANGO의 공지사항과 서비스 소식을 확인해 보세요."
       data-en="Check out the latest announcements and service updates from DDANGO."
       data-ja="DDANGOの最新情報やサービスに関するお知らせをご確認ください。"
       data-zh="查看DDANGO的最新公告及服务资讯。">
      DDANGO의 공지사항과 서비스 소식을 확인해 보세요.
    </p>

  </div>


  <!-- 2. 공통 언어 선택 -->
  <div class="notice-language-selector">

    <span class="notice-language-label">LANGUAGE</span>

    <button type="button"
            class="notice-lang-button active"
            data-lang="ko"
            aria-pressed="true">한국어</button>

    <button type="button"
            class="notice-lang-button"
            data-lang="en"
            aria-pressed="false">English</button>

    <button type="button"
            class="notice-lang-button"
            data-lang="ja"
            aria-pressed="false">日本語</button>

    <button type="button"
            class="notice-lang-button"
            data-lang="zh"
            aria-pressed="false">中文</button>

  </div>


  <!-- 3. 공지사항 목록 상단 -->
  <div class="notice-list-top">

    <h2 class="notice-translate"
        data-ko="공지사항"
        data-en="Announcements"
        data-ja="お知らせ"
        data-zh="公告">공지사항</h2>

    <span>TOTAL 04</span>

  </div>


  <!-- 4. 공지사항 목록 -->
  <div class="notice-list">

    <!-- 목록 제목 -->
    <div class="notice-list-header">

            <span class="notice-translate"
                  data-ko="구분"
                  data-en="Category"
                  data-ja="区分"
                  data-zh="类别">구분</span>

      <span class="notice-translate"
            data-ko="제목"
            data-en="Title"
            data-ja="タイトル"
            data-zh="标题">제목</span>

      <span class="notice-translate"
            data-ko="등록일"
            data-en="Date"
            data-ja="掲載日"
            data-zh="发布日期">등록일</span>

      <span></span>

    </div>


    <!-- 공지사항 1 : DDANGO 서비스 이용 안내 -->
    <details class="notice-item">

      <summary>

                <span class="notice-tag tag-important notice-translate"
                      data-ko="공지"
                      data-en="Notice"
                      data-ja="重要"
                      data-zh="公告">공지</span>

        <strong class="notice-translate"
                data-ko="DDANGO 서비스 이용 안내"
                data-en="Welcome to DDANGO"
                data-ja="DDANGOサービスのご案内"
                data-zh="DDANGO服务使用指南">
          DDANGO 서비스 이용 안내
        </strong>

        <span class="notice-date">2026.11.30</span>
        <span class="notice-toggle"></span>

      </summary>

      <div class="notice-content">

        <p class="notice-translate"
           data-ko="안녕하세요, DDANGO입니다."
           data-en="Hello, this is DDANGO."
           data-ja="こんにちは、DDANGOです。"
           data-zh="您好，这里是DDANGO。">
          안녕하세요, DDANGO입니다.
        </p>

        <p class="notice-translate"
           data-ko="DDANGO는 여러분의 감정과 취향에 어울리는 음악을 발견할 수 있도록 도와주는 음악 큐레이션 서비스입니다."
           data-en="DDANGO is a music curation service designed to help you discover music that matches your mood and taste."
           data-ja="DDANGOは、あなたの感情や好みにぴったりの音楽と出会える音楽キュレーションサービスです。"
           data-zh="DDANGO是一款音乐策展服务，致力于帮助您发现契合当下心情与个人品味的音乐。">
          DDANGO는 여러분의 감정과 취향에 어울리는
          음악을 발견할 수 있도록 도와주는
          음악 큐레이션 서비스입니다.
        </p>

        <p class="notice-translate"
           data-ko="감정별 노래 추천과 도서별 노래 추천을 통해 나만의 새로운 음악을 발견해 보세요."
           data-en="Discover new music through our mood-based and book-based music recommendations."
           data-ja="気分や本に合わせた音楽のおすすめを通じて、あなただけの新しい音楽を見つけてみてください。"
           data-zh="通过基于情绪和书籍的音乐推荐，发现属于您的全新音乐体验。">
          감정별 노래 추천과 도서별 노래 추천을 통해
          나만의 새로운 음악을 발견해 보세요.
        </p>

        <p class="notice-translate"
           data-ko="감사합니다."
           data-en="Thank you."
           data-ja="ありがとうございます。"
           data-zh="谢谢。">감사합니다.</p>

      </div>

    </details>


    <!-- 공지사항 2 : 감정별 노래 추천 -->
    <details class="notice-item">

      <summary>

                <span class="notice-tag tag-service notice-translate"
                      data-ko="서비스"
                      data-en="Service"
                      data-ja="サービス"
                      data-zh="服务">서비스</span>

        <strong class="notice-translate"
                data-ko="감정별 노래 추천 기능 안내"
                data-en="Mood-based music recommendations"
                data-ja="気分に合わせた音楽のおすすめ"
                data-zh="情绪音乐推荐功能介绍">
          감정별 노래 추천 기능 안내
        </strong>

        <span class="notice-date">2026.11.30</span>
        <span class="notice-toggle"></span>

      </summary>

      <div class="notice-content">

        <p class="notice-translate"
           data-ko="오늘은 어떤 기분인가요?"
           data-en="How are you feeling today?"
           data-ja="今日はどんな気分ですか？"
           data-zh="今天您的心情如何？">
          오늘은 어떤 기분인가요?
        </p>

        <p class="notice-translate"
           data-ko="현재 느끼고 있는 감정에 어울리는 음악을 추천받아 보세요."
           data-en="Discover music that matches your current mood."
           data-ja="今の気分にぴったりの音楽を見つけてみましょう。"
           data-zh="发现适合您当前心情的音乐。">
          현재 느끼고 있는 감정에 어울리는
          음악을 추천받아 보세요.
        </p>

        <p class="notice-translate"
           data-ko="감정별 노래 추천 메뉴에서 새로운 음악을 발견할 수 있습니다."
           data-en="Explore new music through our mood-based music recommendation menu."
           data-ja="気分別の音楽おすすめメニューから、新しい音楽を発見できます。"
           data-zh="您可以通过情绪音乐推荐菜单发现新的音乐。">
          감정별 노래 추천 메뉴에서
          새로운 음악을 발견할 수 있습니다.
        </p>

      </div>

    </details>


    <!-- 공지사항 3 : 도서별 노래 추천 -->
    <details class="notice-item">

      <summary>

                <span class="notice-tag tag-book notice-translate"
                      data-ko="서비스"
                      data-en="Service"
                      data-ja="サービス"
                      data-zh="服务">서비스</span>

        <strong class="notice-translate"
                data-ko="도서별 노래 추천 기능 안내"
                data-en="Book-based music recommendations"
                data-ja="本に合わせた音楽のおすすめ"
                data-zh="书籍音乐推荐功能介绍">
          도서별 노래 추천 기능 안내
        </strong>

        <span class="notice-date">2026.11.30</span>
        <span class="notice-toggle"></span>

      </summary>

      <div class="notice-content">

        <p class="notice-translate"
           data-ko="책의 분위기를 음악으로 듣다."
           data-en="Experience the atmosphere of a book through music."
           data-ja="本の雰囲気を音楽で楽しむ。"
           data-zh="用音乐感受书籍的氛围。">
          책의 분위기를 음악으로 듣다.
        </p>

        <p class="notice-translate"
           data-ko="읽고 있는 책의 제목과 마음에 남은 문장을 바탕으로 어울리는 음악을 추천받아 보세요."
           data-en="Find music inspired by the title of the book you are reading and passages that have stayed with you."
           data-ja="読んでいる本のタイトルや心に残った文章をもとに、ぴったりの音楽を見つけてみてください。"
           data-zh="根据正在阅读的书名及令您印象深刻的句子，发现与之相契合的音乐。">
          읽고 있는 책의 제목과 마음에 남은 문장을
          바탕으로 어울리는 음악을 추천받아 보세요.
        </p>

        <p class="notice-translate"
           data-ko="책과 음악이 함께하는 새로운 경험을 DDANGO에서 만나보세요."
           data-en="Discover a new experience where books and music come together at DDANGO."
           data-ja="本と音楽が出会う新しい体験を、DDANGOでお楽しみください。"
           data-zh="在DDANGO体验书籍与音乐相结合的全新感受。">
          책과 음악이 함께하는 새로운 경험을
          DDANGO에서 만나보세요.
        </p>

      </div>

    </details>


    <!-- 공지사항 4 : 회원가입 및 플레이리스트 -->
    <details class="notice-item">

      <summary>

                <span class="notice-tag tag-info notice-translate"
                      data-ko="안내"
                      data-en="Guide"
                      data-ja="ご案内"
                      data-zh="指南">안내</span>

        <strong class="notice-translate"
                data-ko="회원가입 및 플레이리스트 이용 안내"
                data-en="Membership and playlist guide"
                data-ja="会員登録とプレイリストのご案内"
                data-zh="会员注册及播放列表使用指南">
          회원가입 및 플레이리스트 이용 안내
        </strong>

        <span class="notice-date">2026.11.30</span>
        <span class="notice-toggle"></span>

      </summary>

      <div class="notice-content">

        <p class="notice-translate"
           data-ko="회원가입 및 로그인 후 DDANGO의 음악 추천 기능을 이용할 수 있습니다."
           data-en="Sign up and log in to access DDANGO's music recommendation features."
           data-ja="会員登録とログイン後、DDANGOの音楽おすすめ機能をご利用いただけます。"
           data-zh="注册并登录后，即可使用DDANGO的音乐推荐功能。">
          회원가입 및 로그인 후 DDANGO의
          음악 추천 기능을 이용할 수 있습니다.
        </p>

        <p class="notice-translate"
           data-ko="마이페이지에서는 회원정보와 플레이리스트를 관리할 수 있습니다."
           data-en="You can manage your account information and playlists on My Page."
           data-ja="マイページでは、会員情報やプレイリストを管理できます。"
           data-zh="您可以在个人页面管理会员信息和播放列表。">
          마이페이지에서는 회원정보와
          플레이리스트를 관리할 수 있습니다.
        </p>

        <p class="notice-translate"
           data-ko="공지사항은 로그인하지 않아도 자유롭게 확인하실 수 있습니다."
           data-en="You can view announcements without logging in."
           data-ja="お知らせはログインしなくても自由にご覧いただけます。"
           data-zh="无需登录，即可自由查看公告。">
          공지사항은 로그인하지 않아도
          자유롭게 확인하실 수 있습니다.
        </p>

      </div>

    </details>

  </div>


  <!-- 5. 페이지 번호 -->
  <div class="notice-pagination">
    <span class="notice-current-page" aria-current="page">1</span>
  </div>

</section>