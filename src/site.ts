// 사이트 전체에서 쓰는 값. 화면 문구 규칙은 게임과 같다: 이모지와 중앙점은 쓰지 않는다.
export const site = {
  operator: 'Jstudio',
  email: 'catstore@wlswo.me',
  // 시행일 (ISO). 페이지마다 언어에 맞게 표시한다.
  termsUpdated: '2026-12-05',
  privacyUpdated: '2026-12-05',
  oddsUpdated: '2026-12-05',
};

export type Lang = 'ko' | 'en' | 'ja';
export type Page = '' | 'privacy' | 'terms' | 'support' | 'odds' | 'delete-account';
export const langs: Lang[] = ['ko', 'en', 'ja'];

export const gameName: Record<Lang, string> = {
  ko: '고양이 편의점',
  en: 'Cat Convenience Store',
  ja: 'ねこのコンビニ',
};

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
/** 한국어는 /cat-store/, 영어는 /cat-store/en/, 일본어는 /cat-store/ja/ (GitHub Pages 가 끝에 / 를 붙이므로 맞춘다) */
export const href = (lang: Lang, page: Page) => `${base}/${lang === 'ko' ? '' : lang + '/'}${page ? page + '/' : ''}`;
export const asset = (path: string) => `${base}/${path}`;

export function formatDate(iso: string, lang: Lang): string {
  const [y, m, d] = iso.split('-').map(Number);
  if (lang === 'ko') return `${y}년 ${m}월 ${d}일`;
  if (lang === 'ja') return `${y}年${m}月${d}日`;
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return `${months[m - 1]} ${d}, ${y}`;
}

/** 메뉴, 하단 문구 같은 공통 UI 글자 */
export const ui = {
  ko: { support: '문의', privacy: '개인정보 처리방침', terms: '이용약관', odds: '확률 정보', updated: '시행일', home: '홈', deleteAccount: '계정 삭제' },
  en: { support: 'Support', privacy: 'Privacy Policy', terms: 'Terms of Service', odds: 'Drop Rates', updated: 'Effective date', home: 'Home', deleteAccount: 'Delete account' },
  ja: { support: 'お問い合わせ', privacy: 'プライバシーポリシー', terms: '利用規約', odds: '提供割合', updated: '施行日', home: 'ホーム', deleteAccount: 'アカウント削除' },
} satisfies Record<Lang, Record<string, string>>;
