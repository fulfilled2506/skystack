# SkyStack

전 세계 출시용 하이퍼캐주얼 모바일 게임. 움직이는 블록을 탭해서 탑을 쌓고, 타이밍이 맞을수록 높이 올라갑니다.

**Tap. Stack. Perfect.**

iOS App Store와 Google Play를 목표로 한 [Expo](https://docs.expo.dev/versions/v57.0.0/) SDK 57 앱입니다. 원탭 조작, 짧은 세션, 14개 언어, 로컬 최고 기록, 햅틱 피드백을 포함합니다.

## 플레이

1. **시작**을 누릅니다.
2. 좌우(또는 앞뒤)로 움직이는 블록을 **탭**해서 아래 블록 위에 올립니다.
3. 어긋난 부분은 잘려 나가고, 탑은 점점 좁아집니다.
4. 거의 정확히 맞추면 **퍼펙트** 콤보가 이어집니다.
5. 완전히 빗나가면 게임 오버입니다.

하늘 색은 높이에 따라 새벽 → 낮 → 노을 → 밤 → 오로라로 바뀝니다.

## 개발

```bash
npm install
npm test
npm run typecheck
npx expo start
```

- 폰에서 실행: Expo Go로 QR 코드를 스캔합니다.
- 웹 미리보기: `npx expo start --web`

## 스토어 빌드 (iOS / Android)

[EAS Build](https://docs.expo.dev/build/introduction/)로 네이티브 바이너리를 만듭니다.

```bash
npm install -g eas-cli
eas login
eas build:configure
eas build --platform android --profile preview   # APK 테스트
eas build --platform all --profile production    # 스토어용
eas submit --platform all
```

앱 ID:

- iOS: `com.skystack.app`
- Android: `com.skystack.app`

출시 전에 `store/LISTING.md`의 스토어 카피와 `store/PRIVACY.md`를 공개 URL에 호스팅하세요. 개인정보 처리방침 URL은 App Store Connect와 Play Console에 필요합니다.

## 포함된 언어

English, 한국어, 日本語, 中文, Español, Português, العربية, Deutsch, Français, हिन्दी, Indonesia, Tiếng Việt, Русский, Türkçe

기기 언어를 따르거나 설정에서 직접 고를 수 있습니다.

## 프로젝트 구조

- `src/game/` — 순수 TypeScript 게임 엔진 (테스트 가능)
- `src/components/` — 아이소메트릭 렌더와 화면
- `src/i18n/` — UI 문자열
- `src/storage/` — 로컬 최고 기록 / 설정
- `store/` — 스토어 리스팅과 개인정보 처리방침

광고·계정·네트워크 리더보드는 넣지 않았습니다. 첫 출시는 오프라인 원탭 게임으로, 스토어 심사와 글로벌 캐주얼 유저 모두에 맞춥니다.
