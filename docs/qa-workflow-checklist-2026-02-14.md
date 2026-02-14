# 컬러무드 QA 워크플로우 체크리스트 (2026-02-14)

## 참고 문서
- `workflow.md` (비게임 출시 체크리스트 / 반려사유)
- `task-slice/docs/qa-workflow-checklist-2026-02-13.md` (내부 QA 문서 포맷)
- 비게임 출시 가이드: https://developers-apps-in-toss.toss.im/checklist/app-nongame.md

## 1) 비게임 개발 가이드 체크리스트
- [x] 핵심 기능(오늘 색 기록)은 광고 없이 즉시 사용 가능.
- [x] 광고는 부가 기능(팔레트 보기, 분석 보기, 연속 기록 복구)에만 연결.
- [x] 광고 버튼에 `AD` 배지 + 사전 고지 문구(`ad-notice`) 노출.
- [x] 광고 ID 운영값 적용: `ait.v2.live.0813ac450c854c3e`.
- [x] 앱 내부 핵심 아이콘(이모티콘/액션) Remix 의존을 줄이고 SVG 컴포넌트로 통일.
- [x] 내비 중복 반려 예방: 내부 `뒤로가기 화살표 아이콘` 제거(상단 파트너 내비와 중복 방지).
- [ ] 토스 콘솔 `앱 기능` 최소 1개 이상 등록(콘솔 작업 필요).
- [ ] 토스 콘솔 메타(카테고리/키워드/설명) 최종 검수(콘솔 작업 필요).

## 2) 반려사유 체크리스트
- [x] 기능 불명확: 없음 (오늘 색 선택 → 기록 → 결과/팔레트/분석 흐름 명확).
- [x] 광고 예상 불가 노출: 없음 (광고 트리거 버튼에 AD/고지 적용).
- [x] 다크패턴 광고 배치: 없음 (핵심 기능 버튼은 무료).
- [x] 백버튼 중복 노출: 코드 기준 제거 완료.
- [x] 아이콘 스타일 일관성: 핵심 UI 아이콘 SVG 통일 적용.
- [ ] 아이콘 URL/콘솔 등록 아이콘 최종 일치 확인(콘솔 확인 필요).
- [ ] 기능스킴 미등록 여부 확인 및 등록(콘솔 확인 필요).

## 3) 이번 수정 내역 (코드)
- `color-mood/src/hooks/useInterstitialAd.ts`
  - 운영 광고 ID로 교체.
- `color-mood/src/components/BrandIcons.tsx`
  - 커스텀 SVG 아이콘 세트 추가(share, pie, fire, shield, close 등).
- `color-mood/src/App.tsx`
  - 로딩 아이콘을 SVG(`PaletteIcon`)로 교체.
- `color-mood/src/components/HomeScreen.tsx`
  - streak/check 아이콘을 SVG로 교체.
- `color-mood/src/components/ResultScreen.tsx`
  - share/palette/analysis 아이콘을 SVG로 교체.
- `color-mood/src/components/ColorAnalysis.tsx`
  - insight 아이콘을 SVG로 교체.
- `color-mood/src/components/StreakShield.tsx`
  - 모달 내 핵심 아이콘을 SVG로 교체.
- `color-mood/src/components/PaletteScreen.tsx`
  - 내부 뒤로가기 화살표 아이콘 제거.

## 4) 빌드 QA 결과
- 실행 일시: 2026-02-14
- `task-slice`: `npm run build` 통과 (`task-slice.ait` 생성)
- `color-mood`: `npm run build` 통과 (`color-mood.ait` 생성)

## 5) 배포 전 남은 수동 확인
- [ ] 토스 콘솔 기능스킴 1개 이상 등록 (`/home` 등 구체 경로).
- [ ] 토스 콘솔 아이콘과 GitHub 호스팅 아이콘 URL 최종 일치 확인.
- [ ] 콘솔 메타 정보(앱 설명/키워드/카테고리) 최신 문구 반영 확인.
