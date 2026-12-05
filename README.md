# 고양이 편의점 웹사이트

게임 소개, 개인정보 처리방침, 이용약관, 문의, 확률 정보 페이지. 한국어, 영어, 일본어. Astro 정적 사이트이고 `main` 에 push 하면 GitHub Pages 로 배포된다.

| 페이지 | 한국어 | English | 日本語 |
| --- | --- | --- | --- |
| 소개 | https://wlswo.me/cat-store/ | https://wlswo.me/cat-store/en/ | https://wlswo.me/cat-store/ja/ |
| 개인정보 처리방침 | /cat-store/privacy/ | /cat-store/en/privacy/ | /cat-store/ja/privacy/ |
| 이용약관 | /cat-store/terms/ | /cat-store/en/terms/ | /cat-store/ja/terms/ |
| 문의 | /cat-store/support/ | /cat-store/en/support/ | /cat-store/ja/support/ |
| 확률 정보 | /cat-store/odds/ | /cat-store/en/odds/ | /cat-store/ja/odds/ |
| 계정 삭제 (Play Console 계정 삭제 URL) | /cat-store/delete-account/ | /cat-store/en/delete-account/ | /cat-store/ja/delete-account/ |

스토어 등록과 게임 설정 화면에는 언어에 맞는 개인정보 처리방침 주소를 쓴다.

```bash
npm install
npm run dev      # http://localhost:4321/cat-store/
npm run build
```

- 문구 규칙은 게임과 같다: 이모지, 중앙점 금지. 운영자 이름, 문의 메일, 시행일은 `src/site.ts` 한 곳에서 바꾼다.
- 게임에서 쓰는 개인정보, 결제, 광고 방식이 바뀌면 `src/components/Privacy.astro` 세 언어를 같이 고친다.
- 뽑기 확률이나 고양이가 바뀌면 `src/cats.ts` 와 `src/components/Odds.astro` 를 게임(`GameState.pull_gacha`, `GoodsCatalog.CATS`)과 맞춘다.
- 그림은 우리가 만든 것만 쓴다 (고양이, 상품, 앱 아이콘). 구매한 UI 키트가 들어간 그림과 게임 화면 캡처는 넣지 않는다. 원스토어 모바일POP 글꼴 파일은 재배포 금지라 CDN 으로 불러온다.
