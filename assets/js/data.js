/* DBSIS Lab 데이터 파일 — 논문·과제·소식은 이 파일만 고치면 사이트에 반영됩니다.
   출처: CV_SSJin_20261122.docx (연도·권호는 CV 표기 그대로) */

const PUBS = [
  // t: j = 국제 SCI(E) 저널, d = 국내 저널, p = 특허
  { y: 2027, t: "j", u: "https://doi.org/10.1016/j.engstruct.2026.124172", c: "S.S. Jin*, S.T. Kim, Y.S. Park, Y.H. Park and S.H. Park, “Quantifying the Limits of Single-Point Temperature Compensation for Stay-Cable Strain Monitoring with In-Strand Co-Located FBG and Distributed Temperature Sensing”, <i>Engineering Structures</i>, 372, 124172." },
  { y: 2027, t: "j", u: "https://doi.org/10.1016/j.net.2026.104845", c: "S.S. Jin, J.W. Park, W.J. Choi and J.B. Lee*, “Specimen-Level Evaluation of Machine-Learning-Based Eddy-Current Testing for Chromium Coating Thickness Estimation in Accident-Tolerant Fuel Cladding”, <i>Nuclear Engineering and Technology</i>, 59, 104845." },
  { y: 2026, t: "j", u: "https://www.sciencedirect.com/science/article/pii/S1093968726031348?via%3Dihub", c: "S.S. Jin, R.R. Kim, Y.S. Park, and J.Y. Min*, “Fully automated air-coupled ultrasonic inspection of concrete infrastructure via multi-sensor time-warping alignment”, <i>Computer-Aided Civil and Infrastructure Engineering</i>, 50, 1001148." },
  { y: 2025, t: "j", u: "https://doi.org/10.1016/j.istruc.2025.110751", c: "S.S. Jin, T.R. Park and Y.S. Park*, “Domain Knowledge-Informed Robust Modal Order Identification for Stay-Cables using Historical Data under Varying Excitation Conditions”, <i>Structures</i>, 82, 110751." },
  { y: 2025, t: "j", u: "https://doi.org/10.1016/j.engstruct.2024.119197", c: "T.M. Lee, S.S. Jin and J.Y. Min*, “Online anomaly detection for long-term structural health monitoring of caisson quay walls”, <i>Engineering Structures</i>, 323, 119197." },
  { y: 2025, t: "j", u: "https://www.techno-press.com/papers/5939", c: "H.K. Ju, S.S. Jin and H.J. Jung*, “Efficient estimation of structural response distribution for nonlinearly behaved nuclear power plant structures”, <i>Earthquakes and Structures</i>, 28(6), 479-487." },
  { y: 2024, t: "j", u: "https://doi.org/10.1080/19475705.2024.2425185", c: "S.S. Jin, G.G. Kim, S.Y. Kwag*, and S.H. Eem*, “Feasibility Study of Progressive Latin Hypercube Sampling and Quasi-Monte Carlo Simulation for Probabilistic Risk Assessment”, <i>Geomatics, Natural Hazards and Risk</i>, 15(1), 2425185." },
  { y: 2024, t: "j", u: "https://doi.org/10.1155/2024/8565150", c: "S.W. Jung, S.S. Jin and S.H. Sim*, “Modal property-based data anomaly detection method for autonomous stay-cable monitoring system in cable-stayed bridges”, <i>Structural Control and Health Monitoring</i>, 2024, 8565150." },
  { y: 2023, t: "j", u: "https://doi.org/10.1016/j.conbuildmat.2023.131361", c: "R.R. Kim, J.Y. Min*, J.S. Lee and S.S. Jin, “Development of Bayesian regularized artificial neural network for airborne chlorides estimation”, <i>Construction and Building Materials</i>, 20, 131361." },
  { y: 2023, t: "j", u: "https://www.techno-press.org/papers/19797", c: "E.B. Koh, S.S. Jin and R.E. Kim*, “Physical interpretation of concrete crack images from feature estimation and classification”, <i>Smart Structures and Systems</i>, 30(4), 385-395." },
  { y: 2022, t: "j", u: "https://doi.org/10.1016/j.autcon.2022.104269", c: "S.S. Jin, J.Y. Hong and H.J. Choi*, “Gaussian Process-Assisted Active Learning for Autonomous Data Acquisition of Impact Echo”, <i>Automation in Construction</i>, 139, 104269." },
  { y: 2021, t: "j", u: "https://doi.org/10.1016/j.asoc.2020.106909", c: "S.S. Jin*, “Accelerating Gaussian Process Surrogate modeling using Compositional Kernel Learning and Multi-stage Sampling framework”, <i>Applied Soft Computing</i>, 104, 106909." },
  { y: 2021, t: "j", u: "https://doi.org/10.1016/j.autcon.2021.103628", c: "S.S. Jin, S.H. Jeong*, S.H. Sim, D.W. Seo and Y.S. Park, “Fully automated peak-picking method for an autonomous stay-cable monitoring system in cable-stayed bridges”, <i>Automation in Construction</i>, 126, 103628." },
  { y: 2021, t: "j", u: "https://doi.org/10.1016/j.ymssp.2021.107725", c: "S.S. Jin*, S.T. Kim and Y.H. Park, “Combining point and distributed strain sensor for complementary data-fusion: A multi-fidelity approach”, <i>Mechanical Systems and Signal Processing</i>, 157, 107725." },
  { y: 2021, t: "j", u: "https://doi.org/10.1007/s00366-020-01030-x", c: "S.S. Jin*, Y.S. Park, S.T. Kim and Y.H. Park, “Model updating based on mixed-integer nonlinear programming under model-form uncertainty in finite element model”, <i>Engineering with Computers</i>, 37, 3699-3725." },
  { y: 2021, t: "j", u: "https://doi.org/10.3390/app11010359", c: "S.T. Kim, H.J. Yoon, Y.H. Park*, S.S. Jin, S.B. Shin and S.M. Yoon, “Smart Sensing of PSC Girders Using a PC Strand with a Built-in Optical Fiber Sensor”, <i>Applied Science</i>, 11, 359." },
  { y: 2020, t: "j", u: "https://doi.org/10.1016/j.conbuildmat.2020.120367", c: "S.L. Cha* and S.S. Jin, “Prediction of thermal stresses in mass concrete structures with experimental and analytical results”, <i>Construction and Building Materials</i>, 258, 120367." },
  { y: 2020, t: "j", u: "https://doi.org/10.1007/s00158-020-02559-7", c: "S.S. Jin*, “Compositional kernel learning using tree-based genetic programming for Gaussian process regression”, <i>Structural and Multidisciplinary Optimization</i>, 62, 1313-1351." },
  { y: 2020, t: "j", u: "https://www.techno-press.org/papers/16862", c: "G.Y. Lee, S.S. Jin and Y.H. Park*, “A natural frequency sensitivity-based stabilization in spectral stochastic finite element method for frequency response analysis”, <i>Structural Engineering and Mechanics</i>, 75(3), 311-325." },
  { y: 2020, t: "j", u: "https://doi.org/10.1016/j.compstruct.2020.112310", c: "H.Y. Kim*, K.T. Koh, Y.J. You, G.S. Ryu, D.W. Seo, S.S. Jin, G.H. Ahn, and J.H. Nam, “Load-deflection behaviour of concrete slab-type elements casted on stay-in-place TRC formwork”, <i>Composite Structures</i>, 244, 12310." },
  { y: 2020, t: "j", u: "https://doi.org/10.1680/jmacr.18.00373", c: "S.L. Cha, S.S. Jin, and J.K. Kim*, “Analysis of mass concrete structures with concrete properties by thermal stress device – part II: verification”, <i>Magazine of Concrete Research</i>, 72(8), 392-411." },
  { y: 2019, t: "j", u: "https://doi.org/10.1016/j.engstruct.2019.03.062", c: "S.S. Jin*, “Bayesian inference using generalized likelihood for non-traditional residuals”, <i>Engineering Structures</i>, 188, 613-626." },
  { y: 2019, t: "j", u: "https://doi.org/10.1080/15732479.2019.1628077", c: "S.S. Jin*, H.K. Ju and H.J. Jung, “Adaptive Markov Chain Monte Carlo algorithms for Bayesian Inference: Recent Advances and Comparative Study”, <i>Structure and Infrastructure Engineering</i>, 15(11), 1548-1565." },
  { y: 2019, t: "j", u: "https://doi.org/10.3390/s19235099", c: "S.H. Kim, N. Kim, Y.S. Park, and S.S. Jin*, “A Sequential Framework for Improving Identifiability of FE Model Updating using Static and Dynamic Data”, <i>Sensors</i>, 19." },
  { y: 2018, t: "j", u: "https://doi.org/10.1016/j.conbuildmat.2018.06.238", c: "S.S. Jin*, S.L. Cha and H.J. Jung, “Improvement of concrete creep prediction with probabilistic forecasting method under model uncertainty”, <i>Construction and Building Materials</i>, 184, 617-633." },
  { y: 2018, t: "j", u: "https://doi.org/10.1016/j.conbuildmat.2018.05.143", c: "S.L. Cha, S.S. Jin, G.H. An and J.K. Kim*, “A prediction approach of concrete properties at early ages by using a thermal stress device”, <i>Construction and Building Materials</i>, 178, 120-134." },
  { y: 2018, t: "j", u: "https://doi.org/10.3390/app8040481", c: "Y.M. Hwang, S.L. Cha, S.H. Kim, S.S. Jin* and H.J. Jung*, “The Multiple-Update-Infill Sampling Method Using Minimum Energy Design for Sequential Surrogate Modeling”, <i>Applied Science</i>, 8, 481." },
  { y: 2018, t: "j", u: "https://www.techno-press.com/papers/16231", c: "Y.M. Hwang, S.S. Jin, H.Y. Jung, S.H. Kim, J.J. Lee and H.J. Jung*, “Experimental validation of FE model updating based on multi-objective optimization using the surrogate model”, <i>Structural Engineering and Mechanics</i>, 65, 173-181." },
  { y: 2018, t: "j", u: "https://doi.org/10.1177/1475921717717310", c: "S.S. Jin* and H.J. Jung, “Vibration-based damage detection using online-learning algorithm for output-only structural health monitoring”, <i>Structural Health Monitoring</i>, 17(4), 724-746." },
  { y: 2016, t: "j", u: "https://doi.org/10.1016/j.compstruc.2016.02.005", c: "S.S. Jin and H.J. Jung*, “Sequential surrogate modeling for efficient finite element model updating”, <i>Computers & Structures</i>, 168, 30-45." },
  { y: 2016, t: "j", u: "https://doi.org/10.12989/sss.2016.17.4.611", c: "S.S. Jin and H.J. Jung*, “Self-adaptive sampling for sequential surrogate modeling of time-consuming finite element analysis”, <i>Smart Structures and Systems</i>, 17, 611-629." },
  { y: 2015, t: "j", u: "https://doi.org/10.1016/j.compstruc.2015.06.001", c: "S.S. Jin, S.J. Cho, and H.J. Jung*, “Adaptive reference updating for vibration-based structural health monitoring under varying environmental conditions”, <i>Computers & Structures</i>, 211-224." },
  { y: 2014, t: "j", u: "https://doi.org/10.1016/j.jsv.2014.01.015", c: "S.S. Jin, S.J. Cho*, H.J. Jung, J.J. Lee, and C.B. Yun, “A new multi-objective approach to finite element model updating”, <i>Journal of Sound and Vibration</i>, 333(11), 2323-2338." },
  { y: 2014, t: "j", u: "https://doi.org/10.1088/0964-1726/23/3/037002", c: "H. Kim, S.S. Jin, S.J. Jang, and H.J. Jung*, “A performance-enhanced energy harvester for low frequency vibration utilizing a corrugated cantilevered beam”, <i>Smart Materials and Structures</i>, 23(3)." },

  // 국내 저널
  { y: 2025, t: "d", u: "https://journal.kibse.or.kr/articles/article/Kgx2/", c: "J.S. Jung and S.S. Jin*, “Comparative study for enhancing PCA-Based Anomaly Detection with Missing Values”, <i>Journal of Structure Research and Practice</i>, 3(2), 123-136." },
  { y: 2024, t: "d", u: "https://www.kci.go.kr/kciportal/ci/sereArticleSearch/ciSereArtiView.kci?sereArticleSearchBean.artiId=ART003089175", c: "J.Y. Min, Y.S. Park, T.R. Park, Y.S. Kil and S.S. Jin*, “Development of Autonomous Cable Monitoring System of Bridge based on IoT and Domain Knowledge (In Korean)”, <i>Journal of the Korea Institute for Structural Maintenance and Inspection</i>, 28(3), 66-73." },
  { y: 2023, t: "d", u: "https://doi.org/10.20481/kscdp.2023.10.1.1", c: "S.S. Jin, J.Y. Min*, Y.T. Kim and R.R. Kim, “Development of Online-learning based Adaptive Anomaly Detection Algorithm for Monitoring Data Analysis on Caisson Type Breakwater (In Korean)”, <i>Journal of Coastal Disaster Prevention</i>, 10(1), 1-12." },
  { y: 2021, t: "d", u: "https://doi.org/10.4334/jkci.2021.33.4.353", c: "J.H. Park, D.Y. Kim, S.H. Sim, J.Y. Hong, H.J. Choi*, S.S. Jin, “Water-cement ratio estimation of cementitious materials using electrochemical impedance spectroscopy and machine learning (In Korean)”, <i>Journal of Korea Concrete Institute</i>, 33(4), 353-361." },
  { y: 2020, t: "d", u: "https://www.kci.go.kr/kciportal/ci/sereArticleSearch/ciSereArtiView.kci?sereArticleSearchBean.artiId=ART002585261", c: "Y.S. Park, K.Y. Song, S.S. Jin, Y.H. Park, S.T. Kim*, “Optical Fiber-Based Hybrid Nerve Measurement System for Static and Dynamic Behavior of Structures (In Korean)”, <i>Journal of the Korea Institute for Structural Maintenance and Inspection</i>, 31(6), 545-555." },
  { y: 2020, t: "d", u: "https://kscejournal.or.kr/jksce/XmlViewer/f407179", c: "Y.S. Park, S.S. Jin*, C.H. Yoo, S.T. Kim and Y.H. Park, “Multi-fidelity Data-fusion for Improving Strain accuracy using Optical Fiber Sensors (In Korean)”, <i>KSCE Journal of Civil and Environmental Engineering Research</i>, 40(6), 547-553." },
  { y: 2019, t: "d", u: "https://doi.org/10.4334/jkci.2019.31.6.545", c: "S.L. Cha and S.S. Jin*, “Multi-model Averaging Method for Time-dependent Deformation in Concrete (In Korean)”, <i>Journal of Korea Concrete Institute</i>, 31(6), 545-555." },

  // 특허 (국제 등록 2건 + 국내 등록 중 최근 일부)
  { y: 2024, t: "p", c: "지역별 군집 효과를 고려한 비래염분 추정 시스템 및 방법, 출원번호 10-2024-0133793 (출원)." },
  { y: 2023, t: "p", c: "사장교 케이블 모니터링을 위한 도메인 지식-기반 자동화 시스템, 출원번호 10-2023-0142807 (출원)." },
  { y: 2023, t: "p", c: "S.S. Jin, J.Y. Min, Y.S. Park, “콘크리트 비파괴검사를 위한 초음파 TOF 추정 자동화 장치 및 방법”, 출원번호 10-2021-0135262 (등록 2023.08.16)." },
  { y: 2019, t: "p", c: "H.J. Jung and S.S. Jin, “외부환경 변동을 고려한 적응적 다변량 통계적 공정 모니터링 기반 구조물 건전성 평가 방법”, 제 10-1988956호 (2019.06.04), 출원번호 10-2016-0165342." },
  { y: 2018, t: "p", c: "S.S. Jin, S.L. Cha and J.H. Kim, “콘크리트 크리프 예측 모델 생성 방법 및 장치”, 제 10-1866491호 (2018.06.04), 출원번호 10-2017-0134059." },
  { y: 2016, t: "p", c: "H.J. Jung*, S.S. Jin, and J.H. Lee, “구조물 상태 평가를 위한 크리깅 모델 기반 순차적 샘플링 방법”, 제 10-1633360호 (2016.06.20), 출원번호 10-2015-0004213." },
  { y: 2021, t: "p", c: "H.Y. Kim, K.T. Koh, G.S. Ryu, G.H. An, D.W. Seo and S.S. Jin, “Anchor pin for placing shotcrete and fixing textile grid and method of construction textile grid reinforced shotcrete using the same”, US 11,193,278 B2 (2021.12.07)." },
  { y: 2020, t: "p", c: "H.Y. Kim and S.S. Jin, “System and Method for Reinforced concrete structure employing Carbon Fiber Textile grid as both Reinforcement member and Anode”, US 10,822,706 B2 (2020.11.03)." },
  { y: 2023, t: "p", c: "S.Y. Lee, S.S. Jin, Y.S. Park, N.G. Kim, T.Y. Yoo, J.H. Bae, “와이어 기반의 무인체 위치제어 시스템과 3축 자유도 카메라 시스템을 이용한 교량 하면 점검용 영상 취득 방법”, 제 10-2611929호 (2023.12.05)." },
  { y: 2023, t: "p", c: "S.S. Jin, Y.S. Park, Y.H. Park, “임의 위치 계측 및 다중 공간분해능 계측이 가능한 분포형 센싱 기법을 활용한 구조물 건전성 모니터링 장치 및 방법”, 제 10-2568815호 (2023.09.14)." },
  { y: 2023, t: "p", c: "S.S. Jin, “가우시안 프로세스 기반 능동적 학습을 활용한 자율적 비파괴 검사 데이터 획득장치 및 방법”, 제 10-2587012호 (2023.10.04)." },
  { y: 2022, t: "p", c: "S.S. Jin, D.W. Seo and Y.S. Park, “첨두 자동추출 알고리즘을 이용한 진동법-기반 자동 케이블 모니터링 시스템 및 그 방법”, 제 10-2323526호 (2022.01.04)." },
  { y: 2021, t: "p", c: "J.Y. Min, S.S. Jin, K.T. Park and H.J. Choi, “비접촉 초음파를 활용한 아스팔트-콘크리트 교면 박리손상 평가 시스템 및 그 방법”, 제 10-2260598호 (2021.05.31)." },
  { y: 2020, t: "p", c: "S.S. Jin, S.T. Kim and Y.H. Park, “이종 광섬유 센서의 측정결과 융합을 이용한 구조물의 변형률 분포 측정방법 및 장치”, 제 10-2023701호 (2019.09.16)." },
];

const GRANTS = [
  { period: "2026.04 – 2029.12", pi: "Co-PI", agency: "KAIA",
    ko: "스마트 점검/진단 및 측량 기술 성능평가체계 개발 — SOC 시설물 스마트 점검용 로봇형 외관조사장비 성능평가 방법론, 공인성능검증체계 및 단체표준 인증 (4년)",
    en: "Performance evaluation framework for smart inspection/diagnosis and surveying technologies — evaluation methodology for robotic visual-inspection equipment for SOC facilities, certified verification and group standard (4 years)" },
  { period: "2026.06 – 2027.12", pi: "PI", agency: "KICT",
    ko: "교량 IoT 계측정보관리시스템 유지관리 및 기능개선 (도로교량관리시스템, 학술용역) (2년)", en: "Maintenance and functional improvement of the bridge IoT measurement-information management system (road & bridge management system; contract research) (2 years)" },
  { period: "2026.03 – 2031.02", pi: "PI", agency: "NRF",
    ko: "시공간·구조 데이터 이질성을 위한 혼합효과 기호회귀(MESR) 기반 통합 인프라 관리 프레임워크 개발 (5년)",
    en: "Integrated Infrastructure Management Framework Based on Mixed-Effects Symbolic Regression (MESR) for Spatiotemporal and Structural Data Heterogeneity (5 years)" },
  { period: "2025.01 – 2027.12", pi: "PI", agency: "KRISS",
    ko: "실시간 데이터 통합 역해석 기반 디지털 트윈 구축 자동화 및 갱신 방법론 개발",
    en: "Methodology for Automated Construction and Updating of Digital Twins Based on Real-Time Data-Integrated Inverse Analysis" },
  { period: "2025.11 – 2025.12", pi: "PI", agency: "KICT", ko: "중소규모 노후교량 내하성능평가 (학술용역)", en: "Load-carrying capacity evaluation of small/medium aged bridges (contract research)" },
  { period: "2025.10 – 2025.12", pi: "PI", agency: "KAERI", ko: "가속도계 기반 RCP 신호분석 및 상태평가를 위한 시간-주파수 변환의 최적 커널 (학술용역)", en: "Optimal time-frequency kernel for accelerometer-based RCP signal analysis and condition assessment" },
  { period: "2025.03 – 2025.10", pi: "PI", agency: "KAERI", ko: "가속도계 기반 혁신형 SMR 차수 분석 (학술용역)", en: "Accelerometer-based order analysis for innovative SMR" },
  { period: "2024.05 – 2024.12", pi: "Co-PI", agency: "NIPA", ko: "AIoT 기반 시설물 관리를 위한 SIMaaS 설계 및 개발 (1년)", en: "Design and development of SIMaaS for AIoT-based facility management (1 year)" },
  { period: "2024.04 – 2024.10", pi: "PI", agency: "KICT", ko: "추계론적 부공간 규명법 기반 케이블 모달해석 완전 자동화 기법 개발", en: "Fully automated cable modal analysis based on stochastic subspace identification" },
  { period: "2020.03 – 2023.02", pi: "PI", agency: "NRF", ko: "인프라 상태평가를 위한 계층적 자기학습 기반 가우시안 프로세스 다중 충실도 데이터 융합", en: "Multi-fidelity data-fusion using Gaussian process based on hierarchical self-learning for infrastructure condition assessment" },
  { period: "2017.06 – 2018.12", pi: "PI", agency: "KAIA", ko: "콘크리트 시간 의존 변형의 다중모델평균법 및 예측 소프트웨어 개발", en: "Multi-model averaging method and prognosis software for time-dependent deformation of concrete" },
];

const NEWS = [
  { date: "2026-04", ko: "KAIA 과제 시작: 스마트 점검/진단 및 측량 기술 성능평가체계 개발 (Co-PI, 2026.04–2029.12)", en: "KAIA project begins: performance evaluation framework for smart inspection/diagnosis and surveying technologies (Co-PI, Apr 2026 – Dec 2029)" },
  { date: "2026-03", ko: "국토교통부 중앙건설기술심의위원회 설계심의분과위원 위촉 (제16기, 2026.03–2027.02; 제15기 2025.03–2026.02 활동)", en: "Appointed to the MOLIT Central Construction Technology Review Committee, design review subcommittee (16th term, Mar 2026 – Feb 2027; served the 15th term, Mar 2025 – Feb 2026)" },
  { date: "2026-03", ko: "NRF 5년 과제(MESR 기반 통합 인프라 관리 프레임워크) 시작", en: "NRF 5-year project on MESR-based integrated infrastructure management begins" },
  { date: "2026-02", ko: "진승섭 교수, 2025학년도 우수강의 교수상 수상 (세종대학교)", en: "Prof. Jin receives the Excellent Teaching Professor Award for AY 2025 (Sejong University)" },
  { date: "2025-12", ko: "해양수산부 기술자문위원(제7기), 서울교통공사 기술자문위원 위촉", en: "Appointed to the technical advisory committees of the Ministry of Oceans and Fisheries and Seoul Metro" },
  { date: "2025-09", ko: "진승섭 교수, 세종대학교 건설환경공학과 학과장 부임", en: "Prof. Jin appointed Chair of the Dept. of Civil and Environmental Engineering, Sejong University" },
  { date: "2025-09", ko: "한국구조물진단유지관리공학회 논문상 수상", en: "KSMI Best Paper Award" },
  { date: "2025-01", ko: "KRISS 디지털 트윈 구축 자동화 및 갱신 방법론 과제 시작", en: "KRISS project on automated construction and updating of digital twins starts" },
  { date: "2024-11", ko: "2024 스마트건설 챌린지 경진대회 혁신상 수상 (도로 분야)", en: "Innovation Award, 2024 Smart Construction Challenge (road category)" },
  { date: "2024-08", ko: "자율 케이블 모니터링 기술 통상실시 계약 (KICT–㈜이노온)", en: "License agreement for autonomous cable-monitoring technology (KICT – Innoon Co.)" },
  { date: "2024-07", ko: "모드차수 자동산출 프로그램 기술이전 (세종대–㈜이노온)", en: "Technology transfer of the modal-order identification program (Sejong Univ. – Innoon Co.)" },
  { date: "2023-09", ko: "진승섭 교수, 세종대학교 건설환경공학과 부임", en: "Prof. Jin joined the Dept. of Civil and Environmental Engineering, Sejong University" },
];

const ACTIVITIES = [
  { d: "2026.03 – 2027.02", ko: "국토교통부 중앙건설기술심의위원회 설계심의분과위원 (제16기; 제15기 2025.03–2026.02)", en: "MOLIT Central Construction Technology Review Committee, design review subcommittee member (16th term; 15th term 2025.03–2026.02)" },
  { d: "2026.01 – 2027.12", ko: "인천광역시 지방건설기술심의위원회 위원", en: "Incheon Metropolitan City Local Construction Technology Review Committee member" },
  { d: "2026.01 – 2027.12", ko: "서울교통공사 기술자문위원회 자문위원", en: "Seoul Metro Technical Advisory Committee member" },
  { d: "2025.12 – 2027.11", ko: "해양수산부 기술자문위원회 위원 (제7기)", en: "Ministry of Oceans and Fisheries Technical Advisory Committee member (7th term)" },
  { d: "2025.01 – 2027.01", ko: "부산지방국토관리청 기술자문위원회 자문위원", en: "Busan Regional Office of Land Management Technical Advisory Committee member" },
  { d: "2024.01 – 2025.12", ko: "국토안전관리원 국토안전자문위원회 정보통신분과위원 (제2기)", en: "Korea Authority of Land & Infrastructure Safety (KALIS) Advisory Committee, ICT subcommittee member (2nd term)" },
  { d: "2021.03 – ", ko: "International Journal of Concrete Structures and Materials, Editorial Board", en: "Editorial Board, International Journal of Concrete Structures and Materials" },
];

const AWARDS = [
  { d: "2026.02", ko: "2025학년도 우수강의 교수상 — 세종대학교 총장", en: "Excellent Teaching Professor Award (AY 2025) — President of Sejong University" },
  { d: "2025.09", ko: "논문상 — 한국구조물진단유지관리공학회. “IoT 및 도메인 지식 기반 교량 케이블 모니터링 자동화 시스템 구축 연구”", en: "Best Paper Award — Korea Institute for Structural Maintenance and Inspection (KSMI): “A study on building an IoT- and domain-knowledge-based automated bridge-cable monitoring system”" },
  { d: "2024.11", ko: "2024 스마트건설 챌린지 경진대회 혁신상(도로 분야) — 한국도로공사 사장 (㈜이노온·한국건설기술연구원·세종대학교 산학협력단)", en: "2024 Smart Construction Challenge, Innovation Award (road category) — President of Korea Expressway Corporation (with Innoon Co., KICT and Sejong Univ. Industry-Academic Cooperation Foundation)" },
  { d: "2022.06", ko: "우수 신진연구자(연구창조) 표창 — 국가과학기술연구회(NST) 이사장", en: "Outstanding Young Researcher (Research Creation) Commendation — Chairperson, National Research Council of Science & Technology (NST)" },
  { d: "2022.01", ko: "연말포상 우수연구상(논문) — 한국건설기술연구원장", en: "Excellent Research Award (paper), year-end awards — President of KICT" },
];

const TECH = [
  { d: "2024.08", ko: "첨두 자동추정 기반 자율 케이블 모니터링 기술(특허 출원 10-2023-0142807 및 소프트웨어) 통상실시 — 한국건설기술연구원 → ㈜이노온", en: "Non-exclusive license of autonomous cable-monitoring technology based on automated peak picking (patent application 10-2023-0142807 and software) — KICT → Innoon Co." },
  { d: "2024.07", ko: "“케이블 장력 추정을 위한 도메인지식 기반 모드차수 자동산출 프로그램”(프로그램등록 C-2024-023929) 통상실시 — 세종대학교 산학협력단 → ㈜이노온", en: "Non-exclusive license of “Domain-knowledge-based modal-order identification program for cable-tension estimation” (software registration C-2024-023929) — Sejong Univ. → Innoon Co." },
];

/* 학습·연구 자료: 각각 GitHub Pages로 공개된 사이트. cat: r=연구자료, u=학부 강의, g=대학원 강의 */
const RES_BASE = "https://seungsab.github.io/";
const RESOURCES = [
  { cat: "r", repo: "Linear_algebra", ko: "연구에 쓰이는 선형대수", en: "Linear Algebra for Our Research",
    dko: "행렬·고유값 분해·최소제곱·SVD·정칙화·공분산 행렬 — 학습 자료 6편", den: "Matrices, eigenvalue decomposition, least squares, SVD, regularization and covariance — 6 tutorials" },
  { cat: "r", repo: "Probability_and_Statistics", ko: "연구에 쓰이는 확률·통계", en: "Probability and Statistics for Our Research",
    dko: "확률·추정·베이즈 추론·MCMC·가우시안 프로세스·랜덤 신호 — 학습 자료 9편", den: "Probability, estimation, Bayesian inference, MCMC, Gaussian processes and random signals — 9 tutorials" },
  { cat: "r", repo: "femu-study", ko: "구조 FEM 베이지안 역해석 (FEMU)", en: "Bayesian Inverse Analysis for Structural FEM (FEMU)",
    dko: "유한요소모델 개선과 베이지안 역해석 — 학습 자료 13편 + 연구 구상 2편", den: "FE model updating and Bayesian inverse analysis — 13 tutorials + 2 research-idea notes" },
  { cat: "r", repo: "fem-study", ko: "유한요소법: 요소 하나에서 계측과의 비교까지", en: "The Finite Element Method: From One Element to Comparison with Measurement",
    dko: "FEM 기초부터 계측 데이터 비교까지 11편", den: "11 tutorials from the single element to comparison with measured data" },
  { cat: "r", repo: "System-identification", ko: "시스템 식별 학습 모듈", en: "System Identification Modules",
    dko: "진동 데이터로부터 구조물 모델 얻기 — 이론, 출력 전용 모달 해석(OMA), 불확실성, 자동화", den: "Getting a structural model from vibration data — theory, OMA, uncertainty and automation" },
  { cat: "r", repo: "Signal-Processing-and-Ridge-Extraction", ko: "신호처리에서 RCP 각속도 추정까지", en: "From Signal Processing to RCP Speed Estimation",
    dko: "스펙트럼 추정, 시간-주파수 해석, 릿지 추출 기반 RCP 회전속도 추정 (3편)", den: "Spectral estimation, time-frequency analysis and ridge extraction for RCP speed estimation (3 tutorials)" },
  { cat: "r", repo: "Structural-Dynamics", ko: "구조동역학: 운동방정식에서 지진응답까지", en: "Structural Dynamics: From Equations of Motion to Seismic Response",
    dko: "구조동역학 강의 필기 기반 6편", den: "6 tutorials based on structural-dynamics lecture notes" },
  { cat: "r", repo: "seungsab-DBSIS-paper-tutorials", ko: "구조 모니터링·불확실성·자동화 연구 논문 21편 (SCIE)", en: "21 SCIE Papers on Structural Monitoring, Uncertainty and Automation",
    dko: "연구실 대표 SCIE 논문 21편을 학생이 학습할 수 있도록 정리", den: "Study guides for 21 representative SCIE papers from the lab" },

  { cat: "u", repo: "Applied_mechanics1", ko: "응용역학1 사전학습", en: "Applied Mechanics 1 — Pre-study",
    dko: "정역학 + 재료역학, 수업 전 미리 읽는 자료", den: "Statics + mechanics of materials, to read before class" },
  { cat: "u", repo: "Applied_mechanics2", ko: "응용역학2 사전학습: 정역학에서 좌굴까지", en: "Applied Mechanics 2 Pre-class Study: From Statics to Buckling",
    dko: "재료역학 강의노트를 주제별로 묶은 9편", den: "9 topic-wise tutorials from the lecture notes" },
  { cat: "u", repo: "Structural-mechanics", ko: "구조공학 학습 자료: 하중에서 변위법까지", en: "Structural Engineering: From Loads to the Displacement Method",
    dko: "구조공학 한 학기 전 범위 11편", den: "11 tutorials covering a full semester" },
  { cat: "u", repo: "Concrete-Structural-Design", ko: "콘크리트구조설계 사전학습", en: "Concrete Structure Design: Pre-Study Tutorials",
    dko: "설계기준·재료에서 보·기둥·슬래브 설계까지 7편", den: "7 tutorials from design codes and materials to beams, columns and slabs" },
  { cat: "u", repo: "Engineering-Mathematics2", ko: "공업수학2 사전학습: 벡터 미적분에서 편미분방정식 수치해석까지", en: "Engineering Mathematics 2 Pre-study: From Vector Calculus to Numerical PDEs",
    dko: "5편", den: "5 tutorials" },
  { cat: "u", repo: "AI-Driven-Civil-and-Environmental-Data-Analytics", ko: "AI 건설환경 데이터분석 학습 자료", en: "AI-Driven Data Analysis in Civil & Environmental Engineering",
    dko: "16편 (1–11편 사전학습 포함)", den: "16 tutorials (1–11 are pre-class study)" },

  { cat: "g", repo: "Signal-Processing-and-Smart-Data-Analytics-for-Civil-Structures", ko: "건설구조신호처리: 신호처리·OMA 사전학습", en: "Signal Processing and OMA Pre-study for Structural Health Monitoring",
    dko: "신호 취득·전처리에서 OMA까지 6편", den: "6 tutorials from signal acquisition and preprocessing to OMA" },
  { cat: "g", repo: "Uncertainty-Quantification", ko: "불확실성 정량화·전파 사전학습", en: "Uncertainty Quantification and Propagation: Pre-study Guide",
    dko: "확률·통계, 몬테카를로, 베이지안, 가우시안 프로세스 대리모델 (4편)", den: "Probability, Monte Carlo, Bayesian inference and GP surrogates (4 tutorials)" },
  { cat: "g", repo: "Continuum-mechanics", ko: "연속체역학 사전학습: 벡터에서 구성방정식까지", en: "Continuum Mechanics Pre-study: From Vectors to Constitutive Models",
    dko: "5편", den: "5 tutorials" },
];

const MEDIA = [
  { date: "2022.06.16", t: "How Autonomous Non-destructive testing can change the future Construction Scenery", u: "https://www.eurekalert.org/news-releases/956044" },
  { date: "2021.05.06", t: "AI is not perfect — Domain knowledge is a key in engineering", u: "https://www.eurekalert.org/news-releases/584646" },
  { date: "2021.04.29", t: "KICT's solution for monitoring massive infrastructures", u: "https://www.eurekalert.org/news-releases/606138" },
];
