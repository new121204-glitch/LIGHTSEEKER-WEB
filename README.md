# LIGHTSEEKER-WEB v2

검정·흰색·CRT 녹색만 사용하는 정적 사이트입니다. 제공받은 타이포 원본 WEBP를 사용합니다. Discord 초대 링크는 https://discord.gg/wTbw8WkaMg 입니다. JavaScript는 언어 전환 및 내부 링크 유지에만 사용합니다. OAuth 콜백, 봇 코드, DB를 변경하지 않습니다.

## 배포
1. ZIP을 풀고 저장소 LIGHTSEEKER-WEB의 루트에 내부 파일과 assets 폴더를 업로드합니다. 기존 index.html, privacy.html, terms.html, style.css, site.js, README.md는 덮어씁니다. 기존 config.js는 더 이상 참조하지 않으므로 삭제해도 됩니다.
2. GitHub Settings → Pages → Deploy from a branch → main → /(root) → Save. 실제 브랜치가 다르면 해당 브랜치를 선택합니다.
3. Pages에서 표시하는 실제 HTTPS URL을 열어 확인합니다. 영문은 각 페이지에 ?lang=en 을 붙이면 됩니다.
4. Entry Link는 사이트 루트, Privacy Policy URL은 privacy.html?lang=en, Terms of Service URL은 terms.html?lang=en 을 사용합니다. 심사 제출은 아래 항목을 마친 뒤 진행합니다.

## 공개 심사 제출 전 확인 (아직 완료되지 않음)
- 정책 페이지는 한국어/영어 본문을 완성한 초안입니다. 실제 운영자/개인정보 보호 담당자 정보 및 서버 탈퇴자도 이용 가능한 공식 이메일 등 연락처를 정하고 양쪽 언어에 기입합니다. Discord 문의는 비공개 문의가 가능한지, 차단/탈퇴 이용자도 권리를 행사할 수 있는지 테스트합니다.
- 제안한 만 14세 이상 정책 및 지역별 플랫폼 나이 조건, 필요한 법정대리인 동의 절차를 확정하고 실제 인증 진입에서 적용합니다. 생년월일 수집을 새로 도입하라는 의미는 아닙니다.
- 계정/캐릭터 정보 보유기간, 연동 해제·삭제 및 FK 처리, 만료 OAuth 세션 정리, 백업/로그 보존 및 파기 절차를 실제 마련하고 방침에 구체화합니다. 현재 state는 10분 유효하며 성공 경로에서 소비되지만 만료 행 자동 삭제는 미구현입니다.
- Railway/Supabase/GitHub/Discord/Roblox의 실제 데이터 처리 관계, 국외이전 국가, 수탁자/연락처, 처리 항목, 시기/방법, 목적, 보유기간, 이전 법적 근거 및 거부 방법/효과를 확인하고 필요한 내용을 정책에 기입합니다. 계약상 필요한 동의나 고지를 구현합니다.
- 이용약관 및 개인정보처리방침을 /verify 실행 전에 확인하고 필요한 동의를 받을 수 있게 Discord 인증 안내를 설정합니다. 현재 봇에는 별도 정책 동의 기록이 구현되어 있지 않습니다.
- OAuth 인증 링크를 타인에게 공유하면 잘못된 계정 연동이 가능한 문제, Roblox scoped ID 일치 문제, 신규 사용자·중복·만료 테스트를 처리합니다. 심사자가 초대 링크로 들어와 /verify를 이용하고 결과를 확인할 수 있어야 합니다.
- 정책 시행일을 확정하고 양쪽 언어의 초안 문구를 제거합니다. 초안을 심사용 최종 정책이라고 제출하지 않습니다.
- 운영자가 실제 정책을 이행할 수 있는지 및 적용 법률을 검토합니다. 법률 검토 완료나 승인 보장을 뜻하지 않습니다.

## 공식 참고
- https://create.roblox.com/docs/cloud/auth/oauth2-registration
- https://en.help.roblox.com/hc/en-us/articles/15887203369620-Creator-Third-Party-App-Terms (section 10)
- https://en.help.roblox.com/hc/en-us/articles/37924211313044-Creator-Third-Party-App-Policy
- https://www.law.go.kr/ (개인정보 보호법 제22조의2, 제28조의8, 제30조 등)

구현 근거: LIGHTSEEKER_HANDOFF v2의 DB 스키마, Gateway /verify 및 OAuth 콜백 스냅샷. 실제 원격 운영 설정은 확인하지 않았습니다. 비밀 키는 이 공개 저장소에 절대 올리지 마세요.
