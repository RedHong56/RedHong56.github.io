// Portfolio Data — Hong Sun Kyu (Game Programmer)
// Ordered & titled to match the user's Notion PORTPOLIO database views 1:1.

window.PORTFOLIO_PROJECTS = [
  /* =========================================================
     1. C++ 자료구조 & 알고리즘 (Notion All #1 / Lectures #1)
  ========================================================= */
  {
    slug: "cpp-ds-algo",
    title: "C++ 자료구조 & 알고리즘",
    subtitle: "AI 미사용 순수 직접 작성 · 커스텀 STL(ya::Vector/List/String) · 알고리즘 LV01–07 · 방통대 자료구조",
    category: "Lectures",
    categoryLabel: "Lecture",
    year: "2026",
    thumb: "assets/thumbs/thumb_cpp_ds.jpg",
    summary:
      "STL을 그대로 쓰지 않고 ya::Vector · ya::List · ya::String · Stack · Queue · Heap · Union-Find · Graph를 C++로 바닥부터 직접 구현하고, NextPermutation·DFS/BFS·다익스트라·Kruskal MST 등 39개 알고리즘 주제를 AI 없이 손수 작성했습니다.",
    tags: ["Lecture", "C++", "Data Structure", "Algorithm", "AI 0% 직접 구현"],
    meta: [
      { label: "작성 원칙", value: "AI 미사용 · 100% 순수 직접 코딩" },
      { label: "커스텀 컨테이너", value: "ya::Vector, ya::List, ya::String, Heap, Union-Find, Graph" },
      { label: "학습 범위", value: "DS/Algo 39개 핵심 주제 (LV01–07) + 방통대 자료구조(01–15강)" }
    ],
    links: [
      { label: "GitHub 프로필 보기", url: "https://github.com/RedHong56", primary: false }
    ],
    callout: {
      type: "danger",
      title: "필수 표기 — 100% 순수 직접 작성",
      body: "<strong>이 프로젝트는 AI를 사용하지 않고 순수 직접 작성한 프로젝트입니다.</strong><br/>게임 클라이언트에서 프레임 드랍의 주원인이 되는 동적 재할당(Capacity 증설)·캐시 미스·시간복잡도를 몸으로 이해하기 위해, 모든 컨테이너와 알고리즘을 직접 설계하고 디버깅했습니다."
    },
    sections: [
      {
        heading: "1. 커스텀 자료구조 & 39개 알고리즘 트랙 요약",
        table: {
          headers: ["분류", "직접 구현 항목", "핵심 포인트"],
          rows: [
            ["커스텀 STL 컨테이너", "<code>ya::Vector</code>, <code>ya::List</code>, <code>ya::String</code>", "동적 배열 capacity 2배 재할당·이터레이터·이중 연결 리스트 포인터 연결·SSO/깊은 복사 직접 구현"],
            ["기본 자료구조", "Stack, Queue, Circular Queue, DAT(Direct Address Table)", "O(1) 인덱스 해싱(DAT), 배열/연결리스트 기반 큐 오버플로우 경계 처리"],
            ["트리 &amp; 그래프", "Binary Tree, BST, Heap(Priority Queue), Union-Find, Graph", "힙 업/다운 시프트 O(log N), 경로 압축(Path Compression) Union-Find, 인접 리스트/행렬"],
            ["Basic/Adv Algo (LV01–07)", "재귀/백트래킹, 순열(NextPermutation), 슬라이딩 윈도우, DFS/BFS, Dijkstra, Kruskal MST, DP", "상태 공간 트리 가지치기, 음수/가중치 그래프 최단 경로, MST 사이클 판별(Union-Find 결합)"],
            ["방통대 CS (01–15강)", "알고리즘 복잡도, 트리 순회, AVL/B-트리, 정렬(Quick/Merge/Heap), 해싱", "이론적 점근 표기법(Big-O)과 실제 C++ 코드 구현 간 1:1 대조 학습"]
          ]
        }
      },
      {
        heading: "2. 직접 구현 코드 하이라이트 — <code>NextPermutation</code> (C++)",
        code: {
          lang: "cpp",
          content: `// AI 미사용 순수 직접 구현 — 사전순 다음 순열 생성 O(N)
template <typename T>
bool NextPermutation(T* arr, int n) {
    // 1. 뒤에서부터 오름차순이 깨지는 첫 지점 i 탐색
    int i = n - 2;
    while (i >= 0 && arr[i] >= arr[i + 1]) {
        --i;
    }
    if (i < 0) return false; // 마지막 순열

    // 2. arr[i]보다 큰 가장 오른쪽 원소 j 탐색 후 교환
    int j = n - 1;
    while (arr[j] <= arr[i]) {
        --j;
    }
    Swap(arr[i], arr[j]);

    // 3. i + 1 ~ n - 1 구간을 뒤집어 최소 사전순 정렬
    int left = i + 1, right = n - 1;
    while (left < right) {
        Swap(arr[left++], arr[right--]);
    }
    return true;
}`
        }
      },
      {
        heading: "3. 트리 & 자료구조 핵심 구조 다이어그램",
        gallery: [
          { src: "assets/img/cs_ds_tree.png", caption: "이진 탐색 트리(BST) · 힙(Heap) · 순회(Pre/In/Post-Order) 핵심 구조 정리", wide: true }
        ]
      }
    ]
  },

  /* =========================================================
     2. C++ 기초 문법 & OOP (Notion All #2 / Lectures #2)
  ========================================================= */
  {
    slug: "cpp-basic-oop",
    title: "C++ 기초 문법 & OOP",
    subtitle: "AI 미사용 순수 직접 작성 · VS 디버거 메모리 검증 · 방통대 C 프로그래밍 병행",
    category: "Lectures",
    categoryLabel: "Lecture",
    year: "2026",
    thumb: "assets/thumbs/thumb_cpp_basic.jpg",
    summary:
      "AI 도구 없이 Clean Start 상태에서 LV01~15 기초 문법부터 OOP LV00~11_2(동적 할당·가상 함수 테이블·템플릿)까지 Visual Studio 디버거(F10·Watch·Memory 창)로 메모리 변화를 직접 추적하며 손수 작성한 C/C++ 핵심 트랙입니다.",
    tags: ["Lecture", "C++", "C", "OOP", "AI 0% 직접 구현"],
    meta: [
      { label: "작성 원칙", value: "AI 미사용 · 100% 순수 직접 코딩 (Clean Start)" },
      { label: "검증 방식", value: "Visual Studio F10 단계 실행 · Watch · Memory 주소 창 검증" },
      { label: "학습 범위", value: "C++ Core LV01–15 · OOP LV00–11_2 · 방통대 C 프로그래밍(01–15강)" }
    ],
    links: [
      { label: "GitHub 프로필 보기", url: "https://github.com/RedHong56", primary: false }
    ],
    callout: {
      type: "danger",
      title: "필수 표기 — 100% 순수 직접 작성",
      body: "<strong>이 프로젝트는 AI를 사용하지 않고 순수 직접 작성한 프로젝트입니다.</strong><br/>자동완성·LLM 코드 생성에 의존하지 않고, 모든 포인터 연산·스택/힙 메모리 배치·가상 함수 호출 흐름을 Visual Studio 디버거 메모리 창으로 직접 눈으로 검증하며 구현했습니다."
    },
    sections: [
      {
        heading: "1. C++ 핵심 문법 & OOP 단계별 커리큘럼 (19단계 요약)",
        table: {
          headers: ["트랙", "단계", "핵심 구현 및 메모리 검증 주제"],
          rows: [
            ["C++ Core", "LV01 – LV04", "자료형·비트/바이트 크기, 조건·반복문 흐름, 함수 스택 프레임(Call Stack) 추적"],
            ["C++ Core", "LV05 – LV08", "1·2차원 배열 연속 메모리 배치, 구조체 패딩(Padding)과 정렬, 포인터 산술 연산"],
            ["C++ Core", "LV09 – LV12", "다중 포인터, 동적 메모리 할당(<code>new</code>/<code>delete</code>), 메모리 누수(Leak) 탐지, 문자열 처리"],
            ["C++ Core", "LV13 – LV15", "함수 포인터·콜백, 비트 플래그(Bitmask) 상태 관리, 파일 입출력 및 분할 컴파일"],
            ["C++ OOP", "LV00 – LV04", "클래스 캡슐화, 생성자/소멸자 호출 순서, <code>this</code> 포인터, 얕은 복사 vs 깊은 복사(Copy Constructor)"],
            ["C++ OOP", "LV05 – LV08", "연산자 오버로딩, 상속과 메모리 레이아웃, 업캐스팅/다운캐스팅, <code>virtual</code> 가상 함수 &amp; <code>vtable</code>(가상 함수 테이블)"],
            ["C++ OOP", "LV09 – LV11_2", "순수 가상 함수·추상 인터페이스, 다형성 객체 관리, 함수/클래스 템플릿(Template) 제네릭 설계"],
            ["방통대 CS", "C 01 – 15강", "전처리기, 기억클래스(auto/static/extern), 포인터·배열 등가성, 동적 할당과 구조체 리스트"]
          ]
        }
      },
      {
        heading: "2. 메모리 구조 & 포인터·스택 프레임 정리",
        gallery: [
          { src: "assets/img/cs_c_mem.png", caption: "C/C++ 프로세스 메모리 영역(Code · Data · Heap · Stack) 및 포인터 참조 다이어그램", wide: true }
        ]
      }
    ]
  },

  /* =========================================================
     3. 선형대수 (방송통신대 CS) (Notion All #3 / Lectures #4)
  ========================================================= */
  {
    slug: "knou-linear-algebra",
    title: "선형대수 (방송통신대 CS)",
    subtitle: "01–15강 전 범위 개념 정리 + 최근 3개년 기출문제 완전 분석 (3D 그래픽스 수학 기반)",
    category: "Lectures",
    categoryLabel: "Lecture",
    year: "2026",
    thumb: "assets/thumbs/thumb_linalg.jpg",
    summary:
      "3D 게임 클라이언트(변환 행렬·카메라 투영·셰이더 벡터 연산)의 토대가 되는 선형대수 01~15강 전 범위와 3개년 기출문제를 정리했습니다. 가우스 소거법, 선형변환, 고유값/대각화, 그람-슈미트, 정사영과 최소제곱법까지 수식과 기하학적으로 연결했습니다.",
    tags: ["Lecture", "CS", "Linear Algebra", "3D Math"],
    meta: [
      { label: "소속 / 과정", value: "한국방송통신대학교 컴퓨터과학과 (GPA 3.5)" },
      { label: "정리 범위", value: "01강 ~ 15강 전 범위 + 3개년 기출문제 유형 분석" },
      { label: "게임 개발 연계", value: "World/View/Projection 행렬, 내적·외적, 정사영, 직교기저" }
    ],
    links: [
      { label: "Blog 학습 기록", url: "https://velog.io/@hong_sun_kyu/posts", primary: false }
    ],
    callout: {
      type: "info",
      title: "게임 엔진 3D 수학과의 연결",
      body: "단순 시험 암기를 넘어, 벡터 공간의 기저 변환을 <strong>로컬→월드→뷰 좌표계 변환</strong>으로, 직교 정사영(Orthogonal Projection)과 정규방정식(<code>M^T M x = M^T b</code>)을 <strong>충돌 투영·카메라 평면 투영</strong>의 원리로 연결해 정리했습니다."
    },
    sections: [
      {
        heading: "1. 핵심 단원 정리 (01–15강)",
        table: {
          headers: ["단원", "핵심 개념", "3D 그래픽스 / 클라이언트 응용"],
          rows: [
            ["연립선형방정식 &amp; 행렬", "가우스-조르단 소거법, 기본행연산, 역행렬, 행렬식(det)", "역변환 행렬 존재 여부(det ≠ 0), 크래머 공식, 광선-평면 교차점 해법"],
            ["벡터공간 &amp; 선형변환", "선형독립, 기저(Basis), 차원(Rank-Nullity), 행렬 표현", "로컬/월드 좌표계 기저 변환, Scale·Rotation·Translation(SRT) 아핀 변환"],
            ["고유값 &amp; 대각화", "특성방정식 det(A - λI) = 0, 고유벡터, 직교대각화", "OBB(Oriented Bounding Box) 주성분 축(PCA) 계산 및 관성 텐서"],
            ["내적공간 &amp; 직교화", "코시-슈바르츠 부등식, 그람-슈미트(Gram-Schmidt) 직교화", "카메라 LookAt(Right/Up/Forward) 직교 기저 생성, 탄젠트 공간(TBN) 구성"],
            ["정사영 &amp; 최소제곱법", "부분공간 직교 정사영, 정규방정식 M^T M x = M^T b", "슬라이딩 벡터(벽면 미끄러짐) 투영, 근사 곡선 피팅"]
          ]
        }
      },
      {
        heading: "2. 정사영(Orthogonal Projection) & 최소제곱법 시각화",
        gallery: [
          { src: "assets/img/cs_linalg_proj.png", caption: "부분공간 W로의 직교 정사영(proj_W b) 및 정규방정식 M^T M x = M^T b 기하 구조", wide: true }
        ]
      }
    ]
  },

  /* =========================================================
     4. 프로그래밍 언어론 (방송통신대 CS) (Notion All #4 / Lectures #5)
  ========================================================= */
  {
    slug: "knou-programming-languages",
    title: "프로그래밍 언어론 (방송통신대 CS)",
    subtitle: "01–15강 전 범위 개념 정리 + 최근 3개년 기출 분석 (컴파일러·스코프·다형성 런타임)",
    category: "Lectures",
    categoryLabel: "Lecture",
    year: "2026",
    thumb: "assets/thumbs/thumb_pl.jpg",
    summary:
      "C/C++/C#/Java/Python 등 다중 언어의 문법 정의(CFG·BNF·EBNF), 파스 트리 모호성 해소, 바인딩·정적/동적 스코프, 활성 레코드(Activation Record)·디스플레이, 그리고 VTab 기반 동적 다형성 메커니즘을 체계적으로 정리했습니다.",
    tags: ["Lecture", "CS", "Compiler", "Runtime"],
    meta: [
      { label: "소속 / 과정", value: "한국방송통신대학교 컴퓨터과학과 (GPA 3.5)" },
      { label: "정리 범위", value: "01강 ~ 15강 전 범위 + 3개년 기출문제 정리" },
      { label: "클라이언트 연계", value: "C++ VTab 동적 바인딩, 스택 활성 레코드, C# GC/타입 시스템 이해" }
    ],
    links: [
      { label: "Blog 학습 기록", url: "https://velog.io/@hong_sun_kyu/posts", primary: false }
    ],
    sections: [
      {
        heading: "1. 핵심 개념 체계 (01–15강)",
        table: {
          headers: ["영역", "핵심 이론", "실무 언어(C++ · C# · Python) 대조"],
          rows: [
            ["구문론 (Syntax)", "문맥 자유 문법(CFG), BNF / EBNF, 구문 도표, 파스 트리 모호성(Ambiguity) 제거", "연산자 우선순위·결합법칙(Dangling-else 해결)이 파서에 반영되는 원리"],
            ["바인딩 &amp; 스코프", "정적/동적 바인딩, 정적 스코프(Lexical) vs 동적 스코프, 참조 환경", "C++/C# 클로저(Lambda) 캡처와 변수 수명(Lifetime) 판별"],
            ["부프로그램 런타임", "활성 레코드(Activation Record), 동적 체인(Dynamic Link) vs 정적 체인(Access Link), Display", "함수 호출 스택 프레임 구조와 중첩 함수 비지역 변수 접근 비용"],
            ["매개변수 전달", "Call-by-Value, Reference, Value-Result, Name(Thunk)", "C++ <code>const T&amp;</code> 참조 전달과 복사 비용 최적화"],
            ["추상화 &amp; 다형성", "추상 자료형(ADT), 상속, 가상 함수 테이블(VTab) 동적 디스패치", "C++ <code>vptr → vtable</code> 간접 호출 vs C#/Java 메서드 테이블 비교"]
          ]
        }
      },
      {
        heading: "2. 구문 분석(Parse Tree) & 모호성 해소 구조",
        gallery: [
          { src: "assets/img/cs_pl_parse.png", caption: "CFG/BNF 기반 파스 트리(Parse Tree) 유도 및 연산자 우선순위 모호성 해소 다이어그램", wide: true }
        ]
      }
    ]
  },

  /* =========================================================
     5. Starry Tarot (Notion All #5 / Projects #1)
  ========================================================= */
  {
    slug: "starry-tarot",
    title: "Starry Tarot",
    subtitle: "Unity 6 기반 AI 인터랙티브 타로 모바일 앱 (1인 개발 · Google Play 정식 출시)",
    category: "Projects",
    categoryLabel: "Unity · Projects",
    year: "2026",
    thumb: "assets/thumbs/thumb_starry.jpg",
    summary:
      "Unity 6(C#) 클라이언트·URP 커스텀 셰이더부터 FastAPI AI 서버·ComfyUI 56장 자동화 파이프라인까지 1인 풀스택으로 개발하여 Google Play 스토어에 출시한 모바일 앱입니다.",
    tags: ["Unity", "Projects", "C#", "URP Shader", "FastAPI"],
    meta: [
      { label: "기간 / 형태", value: "2026 · 1인 개발 (기획·클라이언트·백엔드·배포)" },
      { label: "엔진 / 언어", value: "Unity 6 (URP), C#, HLSL, Python (FastAPI)" },
      { label: "인프라 / AI", value: "OpenAI API, MongoDB, ComfyUI 자동화" },
      { label: "핵심 성과", value: "Google Play 정식 출시 · 56장 카드 에셋 생성 자동화" }
    ],
    links: [
      { label: "GitHub Repository", url: "https://github.com/RedHong56/starry", primary: true },
      { label: "YouTube 시연 영상", url: "https://www.youtube.com/watch?v=RsbhOG4Q59g", primary: false }
    ],
    callout: {
      type: "info",
      title: "프로젝트 핵심 포인트",
      body: "모바일 환경에서 78장의 3D 타로 카드를 부드럽게 회전·선택하는 원형 캐러셀 UI와 URP 커스텀 셰이더(Star.shader)를 직접 구현하고, 비동기 FastAPI AI 해석 서버 연동 및 Google Play 스토어 심사·출시까지 완주한 실전 프로젝트입니다."
    },
    videos: [
      { id: "RsbhOG4Q59g", title: "Starry Tarot 플레이 및 기능 시연 영상" }
    ],
    sections: [
      {
        heading: "1. 시스템 아키텍처",
        mermaid: `flowchart LR
  U["Unity 6 Client (C# · URP)"] -->|"REST API (JSON)"| API["FastAPI AI Server"]
  API -->|"Prompt + 3-Card Context"| LLM["OpenAI API"]
  API -->|"Log & Reading History"| DB["MongoDB"]
  C["ComfyUI + Python Batch"] -->|"56 Minor Arcana Assets"| U`
      },
      {
        heading: "2. 클라이언트 핵심 구현 (Unity 6 · C#)",
        bullets: [
          "<strong>78장 원형 캐러셀(Circular Carousel) 인터랙션</strong>: 터치 드래그 속도 기반 관성(Inertia) 스크롤, 스냅 보간, 레이캐스트 기반 카드 호버·선택·뒤집기 연출 구현.",
          "<strong>URP 커스텀 셰이더 (<code>Star.shader</code>)</strong>: 모바일 GPU 부하를 최소화하면서 밤하늘 별빛 반짝임과 카드 오라(Glow) 효과를 표현하는 커스텀 HLSL 셰이더 작성.",
          "<strong>비동기 네트워크 &amp; UX 상태 머신</strong>: <code>UnityWebRequest</code> + 코루틴/비동기 흐름으로 AI 타로 해석 대기 중 자연스러운 셔플·로딩 애니메이션과 타임아웃/재시도 예외 처리 구축.",
          "<strong>Google Play 배포 파이프라인</strong>: Android AAB 빌드, 키스토어 서명, 해상도별 Safe Area 대응 및 스토어 정책 심사 통과."
        ]
      },
      {
        heading: "3. 콘텐츠 생산성 자동화 (ComfyUI + Python)",
        bullets: [
          "메이저 아르카나 22장 외 마이너 아르카나 <strong>56장의 카드 일러스트</strong>를 일관된 화풍으로 제작하기 위해 ComfyUI API 기반 Python 배치 생성 파이프라인을 구축.",
          "카드 메타데이터(정방향/역방향 키워드, 해석 프롬프트) JSON 스키마를 자동 매핑하여 Unity 리소스 임포트 공수를 대폭 단축."
        ]
      },
      {
        heading: "4. 실행 화면 스크린샷",
        gallery: [
          { src: "assets/img/starry_1.jpg", caption: "Starry Tarot — 메인 진입 및 밤하늘 URP 별빛 셰이더 화면" },
          { src: "assets/img/starry_2.jpg", caption: "Starry Tarot — 78장 타로 카드 원형 캐러셀 선택 인터페이스" },
          { src: "assets/img/starry_3.jpg", caption: "Starry Tarot — 선택한 3장 카드 기반 AI 맞춤 타로 해석 결과", wide: true }
        ]
      }
    ]
  },

  /* =========================================================
     6. Xflow (Notion All #6 / Projects #2)
  ========================================================= */
  {
    slug: "xflow",
    title: "Xflow",
    subtitle: "AI 기반 데이터 카탈로그 & 리니지 플랫폼 · 크래프톤 정글 11기 최종 팀 프로젝트 (5주 · 5인 팀)",
    category: "Projects",
    categoryLabel: "Projects",
    year: "2026",
    thumb: "assets/thumbs/thumb_xflow.jpg",
    summary:
      "대규모 데이터 파이프라인의 메타데이터 탐색·컬럼 단위 리니지 시각화·AI RAG 쿼리 어시스턴트·3계층 RBAC 권한 관리를 통합한 플랫폼으로, 조회 7초→0.1초 미만 및 리니지 11초→1초 등 체감 성능을 극대화했습니다.",
    tags: ["Projects", "Python", "React", "Docker", "RAG AI"],
    meta: [
      { label: "기간 / 규모", value: "2026.01 – 2026.02 (5주) · 크래프톤 정글 5인 팀" },
      { label: "주요 스택", value: "React, React Flow, FastAPI(Python), Docker" },
      { label: "데이터/AI", value: "OpenSearch, AWS Bedrock(Claude), Redis HNSW, PostgreSQL" },
      { label: "성능 개선", value: "카탈로그 7s→<0.1s · 리니지 11s→1s · RBAC 승인 68% 단축" }
    ],
    links: [
      { label: "GitHub Repository", url: "https://github.com/kckoh/xflow", primary: true },
      { label: "YouTube 최종 시연 영상", url: "https://www.youtube.com/watch?v=WNXGnw_Wg8Q", primary: false }
    ],
    callout: {
      type: "info",
      title: "정량적 성능 최적화 성과",
      body: "데이터 카탈로그 로딩 <strong>7초 → 0.1초 미만</strong>, 컬럼 단위 리니지 그래프 렌더링 <strong>11초 → 1초</strong>, Redis HNSW 벡터 캐시 기반 AI RAG 응답 <strong>0.14초</strong>, 3-Tier RBAC 권한 승인 프로세스 <strong>125초 → 40초(68% 단축)</strong>를 달성했습니다."
    },
    videos: [
      { id: "WNXGnw_Wg8Q", title: "Xflow 최종 발표 및 데모 시연 영상" }
    ],
    sections: [
      {
        heading: "1. 핵심 기능 & 최적화 내역",
        table: {
          headers: ["모듈", "Before (병목)", "After (개선 결과)", "적용 기술"],
          rows: [
            ["Data Catalog", "매 요청 풀 스캔 (~7s)", "0.1초 미만 응답", "OpenSearch 인덱싱 + 캐시 전략"],
            ["Column Lineage", "전체 노드 일괄 연산 (~11s)", "1초 이내 인터랙티브 탐색", "React Flow 기반 컬럼 단위 DAG 파싱"],
            ["AI RAG Assistant", "LLM 단독 추론 지연", "캐시 히트 시 0.14초", "AWS Bedrock Claude + Redis HNSW 시맨틱 캐시"],
            ["3-Tier RBAC", "수동 권한 요청 (~125s)", "40초 (68% 단축)", "역할 기반 3단계 자동 승인 워크플로우"]
          ]
        }
      },
      {
        heading: "2. 시스템 아키텍처 & 화면 구성",
        gallery: [
          { src: "assets/img/xflow_arch.jpg", caption: "Xflow 전체 시스템 아키텍처 (Frontend · FastAPI · OpenSearch · Bedrock · Redis)", wide: true },
          { src: "assets/img/xflow_lineage.jpg", caption: "React Flow 기반 테이블·컬럼 단위 데이터 리니지 그래프 UI" },
          { src: "assets/img/xflow_rag.jpg", caption: "OpenSearch + AWS Bedrock + Redis HNSW 기반 AI RAG 쿼리 어시스턴트" },
          { src: "assets/img/xflow_rbac.jpg", caption: "데이터 거버넌스를 위한 3-Tier RBAC 접근 제어 대시보드" },
          { src: "assets/img/xflow_poster.jpg", caption: "크래프톤 정글 11기 최종 발표회 Xflow 공식 포스터" }
        ]
      }
    ]
  },

  /* =========================================================
     7. PintOS (Notion All #7 / Projects #3)
  ========================================================= */
  {
    slug: "pintos",
    title: "PintOS",
    subtitle: "x86-64 OS 커널 직접 구현 · 크래프톤 정글 11기 (Week 9–13) · Threads / User Programs / Virtual Memory",
    category: "Projects",
    categoryLabel: "Projects",
    year: "2025",
    thumb: "assets/thumbs/thumb_pintos.jpg",
    summary:
      "KAIST PintOS(x86-64) 기반 운영체제 커널의 스레드 스케줄러·중첩 우선순위 기부, 시스템 콜·Fork/Wait, 그리고 Supplemental Page Table·Lazy Loading·Stack Growth·mmap 가상 메모리 서브시스템을 C로 직접 구현했습니다.",
    tags: ["Projects", "C", "C++", "OS Kernel", "Virtual Memory"],
    meta: [
      { label: "기간 / 소속", value: "2025.11 – 2025.12 · 크래프톤 정글 11기 (3인 팀)" },
      { label: "언어 / 환경", value: "C (GCC), x86-64 Assembly, QEMU, GDB" },
      { label: "구현 범위", value: "Project 1 Threads · Project 2 Userprog · Project 3 VM" },
      { label: "선행 성과", value: "CSAPP Malloc Lab 96/100 (Explicit Free List + Coalescing)" }
    ],
    links: [
      { label: "GitHub Repository", url: "https://github.com/RedHong56/JunglePintos-VirtualMemory", primary: true }
    ],
    callout: {
      type: "info",
      title: "게임 클라이언트 관점에서의 가치",
      body: "게임 엔진의 멀티스레딩 동기화(락 경합·우선순위 역전), 메모리 풀/페이지 폴트 비용, 스택 오버플로우 및 프로세스 격리 메커니즘을 커널 레벨(C · x86-64)에서 직접 디버깅하며 체득했습니다."
    },
    sections: [
      {
        heading: "1. 주차별 핵심 구현 요약",
        table: {
          headers: ["단계", "핵심 과제", "직접 해결한 엔지니어링 포인트"],
          rows: [
            [
              "Project 1\nThreads (W9)",
              "Alarm Clock · Priority Scheduling · Nested/Multiple Donation",
              "Busy-waiting 제거(sleep_list + global next_tick), 재귀 대신 <code>while (holder)</code> 반복문으로 중첩 우선순위 기부(depth=8) 스택 안전성 확보"
            ],
            [
              "Project 2\nUser Programs (W10)",
              "Argument Passing · Syscall · Fork / Exec / Wait · File Descriptor",
              "16바이트 스택 정렬, <code>intr_frame</code> 복사 및 세마포어 동기화로 <code>fork()</code> 부모-자식 레이스 컨디션 해결, 커널 영역 주소 접근 차단(<code>check_address</code>)"
            ],
            [
              "Project 3\nVirtual Memory (W11–13)",
              "SPT(Hash) · Frame Table · Lazy Loading · Stack Growth · Swap · mmap",
              "페이지 폴트 핸들러 분기 설계, <code>uninit_copy</code> 최적화로 불필요한 즉시 물리 프레임 할당 제거 및 메모리 복사 성능 개선"
            ]
          ]
        }
      },
      {
        heading: "2. 가상 메모리(VM) 페이지 폴트 처리 흐름",
        mermaid: `flowchart TD
  PF["Page Fault (CR2 addr)"] --> CHK{"Valid User Addr?"}
  CHK -->|"No"| EXIT["exit(-1)"]
  CHK -->|"Yes"| SPT{"Found in SPT?"}
  SPT -->|"Yes"| CLAIM["vm_do_claim_page()"]
  CLAIM --> FRAME["vm_get_frame() / Evict to Swap"]
  FRAME --> LOAD["uninit / anon / file_backed swap_in()"]
  SPT -->|"No"| STK{"Stack Growth Range? (rsp - 8 <= addr)"}
  STK -->|"Yes"| GROW["vm_stack_growth()"]
  STK -->|"No"| EXIT`
      },
      {
        heading: "3. 정글 발표 자료 & 핵심 트러블슈팅 슬라이드",
        gallery: [
          { src: "assets/img/pintos_w9_nested.png", caption: "Week 9 — Priority Inversion & Nested Donation 체인 구조 설계" },
          { src: "assets/img/pintos_w9_rec.png", caption: "Week 9 — 재귀 호출 대신 while(holder) 반복문으로 전환한 중첩 기부 개선" },
          { src: "assets/img/pintos_w10_fork.png", caption: "Week 10 — fork() 시 자식 프로세스 초기화 완료 전 부모 복귀 방지 세마포어 동기화" },
          { src: "assets/img/pintos_w12_opt.png", caption: "Week 12 — Supplemental Page Table 복사 시 uninit_copy 지연 복사 최적화" },
          { src: "assets/img/pintos_w12_perf.png", caption: "Week 12 — 최적화 전/후 VM 테스트 및 메모리 효율 개선 결과" },
          { src: "assets/img/pintos_vm.png", caption: "PintOS Virtual Memory — SPT · Frame Table · Page Table 전체 매핑 아키텍처" }
        ]
      }
    ]
  },

  /* =========================================================
     8. 언리얼 사운드 디자인 (Notion All #8 / Lectures #3)
  ========================================================= */
  {
    slug: "unreal-sound-design",
    title: "언리얼 사운드 디자인",
    subtitle: "Unreal Engine 5 (Game_ShowCase) · Blueprint · MetaSound · Physical Surface · Chaos Destruction",
    category: "Lectures",
    categoryLabel: "Lecture · Unreal",
    year: "2024",
    thumb: "assets/thumbs/thumb_unreal_sound.jpg",
    summary:
      "Unreal Engine 5에서 직접 제작한 기말 미니게임(Game_ShowCase)의 Level Blueprint 오디오 트리거, LineTrace Physical Surface 발소리, Chaos 유리 파괴음, 그리고 중간고사 공간 감쇠(AmbientTown)와 MetaSound DSP(Ladder Filter)를 구현했습니다.",
    tags: ["Lecture", "Unreal", "Blueprint", "MetaSound", "Chaos"],
    meta: [
      { label: "제작 환경", value: "Unreal Engine 5 · Blueprint · MetaSound" },
      { label: "핵심 기법", value: "Level Blueprint 이벤트, LineTrace Surface, Chaos 파괴, Ladder Filter" },
      { label: "구성 범위", value: "기말 프로젝트(Game_ShowCase) + 중간 프로젝트(AmbientTown · CollisionSound)" }
    ],
    links: [
      { label: "YouTube 기말 플레이 영상", url: "https://www.youtube.com/watch?v=yEPmewWY8jc", primary: true }
    ],
    callout: {
      type: "info",
      title: "게임 오디오 프로그래밍 & 블루프린트 제어",
      body: "단순한 사운드 에셋 배치를 넘어, 플레이어 충돌 속도·표면 재질(Physical Material)·오브젝트 파괴·낙하 트리거 등 게임플레이 상태 변수를 Blueprint와 MetaSound 파라미터로 실시간 바인딩했습니다."
    },
    videos: [
      { id: "yEPmewWY8jc", title: "UE5 언리얼 사운드 기말 프로젝트 (Game_ShowCase) 플레이 녹화" }
    ],
    sections: [
      {
        heading: "1. 기말 프로젝트 (Game_ShowCase) — 5대 Level Blueprint 구현",
        bullets: [
          "<strong><code>MS_BGM</code> &amp; 진입 트리거</strong>: 게임 시작 및 구간 이동에 따라 MetaSound 기반 동적 배경음악을 페이드 전환.",
          "<strong><code>Ball_Big</code> &amp; <code>BallSmall</code> 물리 충돌음</strong>: 굴러오는 거대/소형 구체 오브젝트와의 충돌 이벤트를 감지해 충격량 기반 사운드 재생.",
          "<strong><code>TB_Glass</code> + Chaos Destruction</strong>: 유리 벽면 트리거 통과 및 Chaos 지오메트리 컬렉션 파쇄 순간에 맞춘 다층 파편 사운드 동기화.",
          "<strong><code>Character_Fall</code> 낙하 감지</strong>: 추락 구간 진입 시 패닉·풍절음 및 리스폰 사운드 이벤트 제어.",
          "<strong>LineTrace Physical Surface 발소리</strong>: 캐릭터 발밑으로 LineTrace를 쏴 <code>Physical Material</code>(잔디/돌/금속/목재)을 판별하고 재질별 발소리 분기 재생."
        ]
      },
      {
        heading: "2. 중간 프로젝트 — 공간 감쇠 & 실시간 DSP",
        bullets: [
          "<strong><code>AmbientTown</code> 공간 오디오</strong>: 거리별 Attenuation Curve와 Occlusion 설정을 통해 실내·외 환경음(물소리, 바람, 군중)의 자연스러운 입체감 구현.",
          "<strong><code>CollisionSound</code> Ladder Filter DSP</strong>: MetaSound 내부에서 충돌 세기 파라미터를 Low-pass Ladder Filter 컷오프 주파수에 연결해, 약한 충격은 먹먹하게·강한 충격은 선명하게 실시간 변조."
        ]
      },
      {
        heading: "3. UE5 Level Blueprint 실제 캡처 (5종)",
        gallery: [
          { src: "assets/img/ue_bp_01.png", caption: "Level Blueprint 01 — 게임 시작 및 MS_BGM MetaSound 트리거 제어" },
          { src: "assets/img/ue_bp_02.png", caption: "Level Blueprint 02 — Ball_Big 거대 구체 물리 충돌 사운드 이벤트" },
          { src: "assets/img/ue_bp_03.png", caption: "Level Blueprint 03 — BallSmall 소형 구체 다중 충돌 오디오 분기" },
          { src: "assets/img/ue_bp_04.png", caption: "Level Blueprint 04 — TB_Glass 유리 벽면 트리거 & Chaos 파괴 사운드 동기화" },
          { src: "assets/img/ue_bp_05.png", caption: "Level Blueprint 05 — Character_Fall 낙하 구간 감지 및 리스폰 오디오 처리", wide: true }
        ]
      }
    ]
  },

  /* =========================================================
     9. 언리얼 활용 미디어 아트 (Notion All #9 / Projects #5)
  ========================================================= */
  {
    slug: "unreal-media-art",
    title: "언리얼 활용 미디어 아트 (안성 3.1운동 기념관 · 고양시 파사드)",
    subtitle: "Unreal Engine 5 · UMG 키오스크 UI · OSC UDP 7001 네트워크 · 4800×1920 3면 프로젝션",
    category: "Projects",
    categoryLabel: "Media Art · Unreal",
    year: "2023",
    thumb: "assets/thumbs/thumb_unreal_media.jpg",
    summary:
      "안성 3.1운동 기념관 인터랙티브 전시관의 UE5 UMG 원터치 키오스크 UI 및 OSC(UDP 7001) 클라이언트-서버 통신, 4800×1920 3면 프로젝션 시스템과 고양시 관광정보센터 3D 메시 파사드 프로젝트를 수행했습니다.",
    tags: ["Media Art", "Unreal", "Projects", "UMG", "OSC Network"],
    meta: [
      { label: "전시 현장", value: "안성 3.1운동 기념관 · 고양시 관광정보센터" },
      { label: "엔진 / 통신", value: "Unreal Engine 5, UMG, OSC (UDP Port 7001)" },
      { label: "디스플레이", value: "NVIDIA Surround 4800×1920 (3-Wall Multi-Projection)" },
      { label: "담당 역할", value: "UE5 UI/UX 프로그래밍, OSC 양방향 통신, 현장 캘리브레이션" }
    ],
    links: [
      { label: "안성 3.1운동 기념관 시연", url: "https://www.youtube.com/watch?v=lxRaecEu7Zs", primary: true },
      { label: "고양시 파사드 시연", url: "https://youtu.be/1MCgM0hAYfE", primary: false }
    ],
    callout: {
      type: "info",
      title: "다중 PC 실시간 네트워크 & 대형 공간 렌더링",
      body: "관람객이 조작하는 키오스크 PC(Client)와 4800×1920 3면 프로젝터를 구동하는 메인 렌더링 PC(Server)를 <strong>Event-Driven OSC(UDP 7001)</strong>로 분리 설계하여, 장시간 무중단 전시 환경에서 즉각적이고 안정적인 인터랙션을 달성했습니다."
    },
    videos: [
      { id: "lxRaecEu7Zs", title: "안성 3.1운동 기념관 — UE5 UMG 키오스크 & 3면 프로젝션 시연" },
      { id: "1MCgM0hAYfE", title: "고양시 관광정보센터 — Unreal Engine 3D 메시 파사드" }
    ],
    sections: [
      {
        heading: "1. 안성 3.1운동 기념관 — OSC Client/Server 통신 구조",
        mermaid: `flowchart LR
  K["Kiosk Touch PC (UE5 UMG Client)"] -->|"OSC UDP :7001 (/scene, /photo)"| S["Main Render Server (UE5)"]
  S -->|"NVIDIA Surround 4800x1920"| P1["Left Wall"]
  S -->|"3-Wall Edge Blend"| P2["Center Wall"]
  S -->|"Realtime FX"| P3["Right Wall"]`
      },
      {
        heading: "2. 세부 구현 내용",
        bullets: [
          "<strong>안성 3.1운동 기념관 — UMG 원터치 키오스크</strong>: 연령대 무관 직관적으로 조작 가능한 풀스크린 터치 UI, 씬 전환·포토존 촬영 이벤트 트리거 구현.",
          "<strong>Event-Driven OSC 네트워크 (UDP Port 7001)</strong>: Tick 폴링 부하 없이 버튼 입력 시점에만 OSC 패킷을 송신하고, 서버 블루프린트에서 Address 패턴 매칭으로 즉시 렌더링 씬을 전환.",
          "<strong>4800×1920 3면 멀티 프로젝션</strong>: NVIDIA Surround로 3개 프로젝터 출력을 단일 초광각 뷰포트로 통합하고 현장 왜곡 보정 수행.",
          "<strong>고양시 관광정보센터 파사드</strong>: 건축물 3D 스캔/모델링 메시 기반 언리얼 리얼타임 프로젝션 파사드 콘텐츠 제작."
        ]
      },
      {
        heading: "3. 현장 설치 · UMG UI · OSC 블루프린트",
        gallery: [
          { src: "assets/img/anseong_hall.jpg", caption: "안성 3.1운동 기념관 — 4800×1920 3면 프로젝션 실제 전시 현장", wide: true },
          { src: "assets/img/anseong_menu.jpg", caption: "UE5 UMG — 관람객용 원터치 메인 메뉴 키오스크 UI" },
          { src: "assets/img/anseong_photo.jpg", caption: "UE5 UMG — 인터랙티브 포토존 및 콘텐츠 선택 화면" },
          { src: "assets/img/anseong_osc_srv.jpg", caption: "Blueprint — Main Render Server OSC UDP 7001 수신 및 씬 전환 노드" },
          { src: "assets/img/anseong_osc_cli.jpg", caption: "Blueprint — Kiosk Client UI 입력 → OSC 패킷 송신 노드" }
        ]
      },
      {
        heading: "4. 고양시 미디어 파사드 야간 현장 투사 클립",
        localVideos: [
          { src: "assets/vid/goyang_facade_clip.mp4", title: "고양시 미디어 파사드 야간 현장 투사 영상" }
        ]
      }
    ]
  },

  /* =========================================================
     10. 미디어 아트 — 데이터 컨트롤 & 하드웨어 (Notion All #10 / Projects #4)
  ========================================================= */
  {
    slug: "media-art-hardware",
    title: "미디어 아트 — 데이터 컨트롤 & 하드웨어 (LED · 아두이노 · 매드맵퍼)",
    subtitle: "TouchDesigner · Art-Net/DMX512 · Arduino · MadMapper · 하드웨어 납땜 및 실시간 신호 제어",
    category: "Projects",
    categoryLabel: "Media Art · Projects",
    year: "2024",
    thumb: "assets/thumbs/thumb_media_hw.jpg",
    summary:
      "10개 LED 바(840픽셀) 직접 납땜·듀얼 SMPS 전원 분배·TouchDesigner Art-Net/DMX 실시간 오디오 비주얼라이징부터 세종 빛 축제·밸라코스타 갤러리 아두이노 센서/모터 제어, 청주 옥화 매드맵퍼 6-Quad 프로젝션 맵핑까지 하드웨어와 데이터를 통합 제어했습니다.",
    tags: ["Media Art", "Projects", "Touch Designer", "Arduino", "MadMapper"],
    meta: [
      { label: "구성 프로젝트", value: "LED 비주얼라이징 · 세종 빛 축제 · 밸라코스타 · 청주 옥화" },
      { label: "프로토콜/신호", value: "Art-Net / DMX512, PWM, Serial, Audio FFT" },
      { label: "하드웨어/SW", value: "ENTTEC OCTO MK2, Dual SMPS, Arduino, TouchDesigner, MadMapper" }
    ],
    links: [
      { label: "LED 비주얼라이징 공연 영상", url: "https://www.youtube.com/watch?v=ba9XLTivkzo", primary: true }
    ],
    callout: {
      type: "info",
      title: "소프트웨어 신호를 물리 하드웨어로 연결하는 통합 역량",
      body: "단순한 영상 재생이 아니라, 오디오 주파수(FFT)·센서 입력 데이터를 TouchDesigner와 Arduino로 가공하여 <strong>DMX512/Art-Net LED 840픽셀·모터·다중 빔프로젝터</strong>를 밀리초 단위로 동기화했습니다."
    },
    videos: [
      { id: "ba9XLTivkzo", title: "Part 1. LED 비주얼라이징 퍼포먼스 (TouchDesigner · ENTTEC OCTO MK2)" }
    ],
    sections: [
      {
        heading: "Part 1. LED 비주얼라이징 퍼포먼스 (납땜 · SMPS · TouchDesigner)",
        bullets: [
          "<strong>하드웨어 직접 제작</strong>: WS281x 계열 LED 스트립 10개 바(총 840픽셀)를 직접 납땜·배선하고, 전압 강하 방지를 위해 <strong>Dual SMPS</strong> 전원 병렬 분배 회로를 구성.",
          "<strong>TouchDesigner → ENTTEC OCTO MK2</strong>: 실시간 사운드 신호를 CHOP/TOP 파이프라인으로 분석해 RGB 픽셀 데이터로 변환한 뒤, Art-Net(DMX512 Universe) 프로토콜로 무대 조명에 실시간 송출."
        ],
        gallery: [
          { src: "assets/img/led_schematic.png", caption: "840px LED 10-Bar · Dual SMPS · ENTTEC OCTO MK2 · TouchDesigner 하드웨어 결선도", wide: true },
          { src: "assets/img/led_live.jpg", caption: "LED 비주얼라이징 — 실시간 오디오 리액티브 무대 구동 현장" },
          { src: "assets/img/led_td_net.jpg", caption: "TouchDesigner — 오디오 신호 분석 및 비주얼 생성 TOP/CHOP 네트워크" },
          { src: "assets/img/led_td_dmx.jpg", caption: "TouchDesigner — DMX Out / Art-Net Universe 픽셀 매핑 구성", wide: true }
        ]
      },
      {
        heading: "Part 2. 세종 빛 축제 — 백색소음 〈동심원〉 (Arduino LED · 모터 제어)",
        bullets: [
          "<strong>구분</strong>: 세종 빛 축제 팀 전시 프로젝트 (2023.12 · 팀원: 강찬웅·김현범·남서희·홍순규)",
          "<strong>담당 역할</strong>: <strong>Arduino 기반 LED 패턴·PWM 제어</strong> 및 모터 제어 / 다중 프로젝터 전시 공간 현장 셋업"
        ],
        mermaid: `flowchart LR
  MCU["Arduino 제어 보드 (C/C++ 펌웨어)"] --> LED["LED 제어 모듈 (밝기 · 패턴 · 파동)"]
  MCU --> MOTOR["모터 드라이버 & 모터 (속도 · 방향)"]
  LED --> OBJ["중앙 전시 오브제 (동심원)"]
  MOTOR --> OBJ
  PROJ["천장 다중 프로젝터"] --> SPACE["전시장 통합 공간 연출"]
  OBJ --> SPACE`,
        gallery: [
          { src: "assets/img/sejong_hall.jpg", caption: "세종 빛 축제 전시장 현장 — 중앙 조형물(아크릴 박스)과 양측 다중 프로젝터 투사 공간", wide: true }
        ],
        localVideos: [
          { src: "assets/vid/sejong_paxruina.mp4", title: "Arduino 센서 반응형 LED 스트립 구동 시연 (Paxruina 단편본)" }
        ]
      },
      {
        heading: "Part 3. 밸라코스타 갤러리 전시 (Arduino 센서 · 모터 제어)",
        bullets: [
          "<strong>구분</strong>: 영상대 학교 프로젝트 / 미디어 갤러리 카페 전시",
          "<strong>주요 내용</strong>: 아두이노 센서 입력에 연동해 물리 오브제의 모터를 실시간 제어한 인터랙티브 갤러리 전시"
        ],
        gallery: [
          { src: "assets/img/bellacosta_poster.jpg", caption: "밸라코스타 갤러리 전시 포스터", wide: true }
        ],
        localVideos: [
          { src: "assets/vid/bellacosta_exhibition.mp4", title: "밸라코스타 갤러리 전시 현장 영상" },
          { src: "assets/vid/bellacosta_motor.mp4", title: "아두이노 센서 연동 모터 제어 테스트" }
        ]
      },
      {
        heading: "Part 4. 청주 옥화 자연 휴양림 — 야외 산책로 프로젝션 맵핑 (MadMapper)",
        bullets: [
          "<strong>담당 역할</strong>: 경사·곡선이 있는 야외 아스팔트 산책로 노면에 6개 투사 구간이 끊김 없이 이어지도록 MadMapper 쿼드 메쉬·엣지 블렌딩 보정 및 폴대 프로젝터 현장 셋업"
        ],
        gallery: [
          { src: "assets/img/cheongju_trail.jpg", caption: "청주 옥화 자연 휴양림 야간 산책로 바닥면 프로젝션 맵핑 현장" },
          { src: "assets/img/cheongju_mm.jpg", caption: "MadMapper 멀티 프로젝터 6분할 쿼드(Quad) 맵핑 및 엣지 블렌딩 제어 화면" },
          { src: "assets/img/cheongju_day.jpg", caption: "야외 산책로 다중 빔프로젝터(폴대 하우징) 주간 현장 설치 및 점검", wide: true }
        ]
      }
    ]
  },

  /* =========================================================
     11. 언리얼, 블렌더 애니메이션 작품 (Notion All #11 / Projects #6)
  ========================================================= */
  {
    slug: "unreal-blender-animations",
    title: "언리얼, 블렌더 애니메이션 작품",
    subtitle: "〈Hell - Heaven〉 · 〈생(生)〉 · DB 드림빅아트어워즈 〈비너스의 해안〉",
    category: "Projects",
    categoryLabel: "Unreal · Projects",
    year: "2024",
    thumb: "assets/thumbs/thumb_anim.jpg",
    summary:
      "Unreal Engine 5의 Niagara VFX · 커스텀 머티리얼(Rainbow, M_Smoke) · Level Sequencer · Water/NiagaraFluids와 Blender 3D를 결합해 제작한 3편의 공모전·시네마틱 애니메이션 작품 모음입니다.",
    tags: ["Unreal", "Projects", "Niagara VFX", "Blender", "Sequencer"],
    meta: [
      { label: "사용 기술", value: "Unreal Engine 5 (Niagara VFX, Material Editor, Level Sequencer, Water, NiagaraFluids), Blender 3D" },
      { label: "수록 작품", value: "① 〈Hell - Heaven〉 · ② 〈생(生)〉 · ③ 〈비너스의 해안〉 (DB 제4회 드림빅아트어워즈)" }
    ],
    links: [
      { label: "〈Hell - Heaven〉 보기", url: "https://youtu.be/qiJnLOFDlZY", primary: true },
      { label: "〈생(生)〉 보기", url: "https://youtu.be/Iq4vKfo3HBg", primary: false }
    ],
    callout: {
      type: "info",
      title: "실시간 엔진 기반 VFX & 시네마틱 파이프라인",
      body: "Blender 3D 에셋 제작부터 Unreal Engine 5의 <strong>Niagara VFX · 커스텀 머티리얼 · 24fps Level Sequencer · Water/NiagaraFluids</strong> 시뮬레이션까지 리얼타임 렌더링 파이프라인 전반을 직접 구축했습니다."
    },
    videos: [
      { id: "qiJnLOFDlZY", title: "공모전 〈Hell - Heaven〉 — UE5 Niagara VFX & Level Sequencer" },
      { id: "Iq4vKfo3HBg", title: "공모전 〈생(生)〉 — Blender 3D 애니메이션" }
    ],
    sections: [
      {
        heading: "1. 공모전 〈Hell - Heaven〉 (Unreal Engine 5)",
        bullets: [
          "<strong>Niagara VFX &amp; 커스텀 머티리얼</strong>: 지옥의 화염·연기 입자(<code>M_Smoke</code>)와 천국의 무지개빛 빛줄기(<code>Rainbow</code>)를 Material Editor와 Niagara 파티클 시스템으로 직접 제작.",
          "<strong>Level Sequencer 연출</strong>: <code>NewLevelSequence</code>(24fps) 타임라인에서 <code>CineCameraActor</code> 트랙과 <code>Camera Cuts</code> 키프레임을 정교하게 제어.",
          "<strong>극적인 라이팅 대비</strong>: 어두운 붉은 톤의 Hell 구간에서 밝은 볼류메트릭 포그의 Heaven 공간으로 전환되는 시네마틱 무드 연출."
        ],
        localVideos: [
          { src: "assets/vid/contest_hh_scene.mp4", title: "UE5 〈Hell - Heaven〉 3인칭 씬 테스트 클립" }
        ]
      },
      {
        heading: "2. 공모전 〈생(生)〉 (Blender 3D)",
        bullets: [
          "생명의 탄생과 순환을 주제로 Blender 3D 모델링·머티리얼·카메라 애니메이션·렌더링 전 과정을 1인 제작."
        ]
      },
      {
        heading: "3. DB 제4회 드림빅아트어워즈 〈비너스의 해안〉 (2024.11)",
        bullets: [
          "<strong>Blender → UE5 파이프라인</strong>: 신전과 비너스 조각상을 Blender로 구성하고 Unreal Engine 5로 임포트해 리얼타임 씬 구축.",
          "<strong>Water &amp; NiagaraFluids</strong>: UE5 Water 플러그인과 NiagaraFluids 유체 시뮬레이션을 활용해 파도·물보라·해안 반사광을 사실적으로 구현."
        ]
      },
      {
        heading: "4. 에디터 시퀀서 & 렌더링 스틸컷",
        gallery: [
          { src: "assets/img/heaven_seq.jpg", caption: "〈Hell - Heaven〉 — UE5 NewLevelSequence(24fps) · CineCameraActor · Rainbow/M_Smoke 시퀀서 작업 화면", wide: true },
          { src: "assets/img/haean_overview.jpg", caption: "〈비너스의 해안〉 — UE5 Water 플러그인 기반 해안 전경 렌더링" },
          { src: "assets/img/haean_venus.jpg", caption: "〈비너스의 해안〉 — 중앙 비너스 조각상 및 라이팅 구도" },
          { src: "assets/img/haean_temple.jpg", caption: "〈비너스의 해안〉 — 고전 신전 건축물 & 해안 환경 디테일", wide: true }
        ]
      }
    ]
  },

  /* =========================================================
     12. 음향 (동시녹음 · 무대 음향 오퍼레이팅) (Notion All #12 / Others #1)
  ========================================================= */
  {
    slug: "audio-operating",
    title: "음향 (동시녹음 · 무대 음향 오퍼레이팅)",
    subtitle: "대한모발학회 컨퍼런스(M32R) · 뮤지컬 〈열 개의 인디언 인형〉 · 웹드라마 〈밝히는 ㄴ〉 · 단편영화 〈와류〉",
    category: "Others",
    categoryLabel: "Others",
    year: "",
    thumb: "assets/thumbs/thumb_audio.jpg",
    summary:
      "한국영상대학교 음향제작과(GPA 3.77 · Pro Tools 110 License) 전공을 바탕으로 학술 컨퍼런스 라이브 콘솔(Midas M32R) 오퍼레이팅, 뮤지컬 무대 음향, 웹드라마·단편영화 현장 동시녹음까지 실전 프로덕션 경험을 쌓았습니다.",
    tags: ["Others", "Audio", "Midas M32R", "Pro Tools 110"],
    meta: [
      { label: "전공 / 자격", value: "한국영상대학교 음향제작과 졸업 (GPA 3.77) · Pro Tools 110 License" },
      { label: "참여 분야", value: "라이브 SR 오퍼레이팅 · 뮤지컬 음향 · 영상 동시녹음(Boom/Pin)" },
      { label: "보유 강점", value: "게임 사운드 시스템 설계 및 사운드 디자이너와의 원활한 기술 커뮤니케이션" }
    ],
    links: [
      { label: "YouTube 관련 영상 보기", url: "https://www.youtube.com/watch?v=lZzW33oOR2Q", primary: true }
    ],
    videos: [
      { id: "lZzW33oOR2Q", title: "웹 드라마 〈밝히는 ㄴ〉" }
    ],
    sections: [
      {
        heading: "1. 주요 참여 작품 및 현장 경력",
        bullets: [
          "<strong>대한모발학회 컨퍼런스</strong>: Midas M32R 디지털 믹싱 콘솔 운용, 다채널 무선 마이크 라우팅·하울링 제어 및 실시간 라이브 SR 오퍼레이팅.",
          "<strong>뮤지컬 〈열 개의 인디언 인형〉</strong>: 공연장 음향 시스템 셋업, 배우 핀마이크 큐시트(Cue Sheet) 동기화 및 실시간 믹싱.",
          "<strong>웹 드라마 〈밝히는 ㄴ〉</strong>: 촬영 현장 동시녹음(붐 마이크·라발리에 세팅, 멀티트랙 레코딩 및 현장 노이즈 관리).",
          "<strong>단편 영화 〈와류〉</strong>: 야외·실내 로케이션 동시녹음 및 앰비언스/폴리 소스 확보."
        ],
        localVideos: [
          { src: "assets/vid/indian_stage_clip.mp4", title: "뮤지컬 〈열 개의 인디언 인형〉 공연장 현장 클립" }
        ]
      },
      {
        heading: "2. 현장 스케치 갤러리",
        gallery: [
          { src: "assets/img/audio_m32r.jpg", caption: "대한모발학회 컨퍼런스 — Midas M32R 디지털 믹서 라이브 오퍼레이팅" },
          { src: "assets/img/audio_indian.jpg", caption: "뮤지컬 〈열 개의 인디언 인형〉 — 공연장 무대 및 양측 메인 스피커 세팅" },
          { src: "assets/img/audio_indian_2.jpg", caption: "뮤지컬 〈열 개의 인디언 인형〉 — 공연장 후면 스피커 및 장비 세팅" },
          { src: "assets/img/audio_group.jpg", caption: "뮤지컬 〈열 개의 인디언 인형〉 — 출연진 및 스태프 단체 사진" },
          { src: "assets/img/audio_drama.jpg", caption: "웹 드라마 〈밝히는 ㄴ〉 — 촬영 세트 동시녹음 현장" },
          { src: "assets/img/audio_waryu.jpg", caption: "단편 영화 〈와류〉 — 로케이션 동시녹음 작업" }
        ]
      }
    ]
  }
];
