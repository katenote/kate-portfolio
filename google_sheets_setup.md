# 구글 스프레드시트 연동 안내 및 링크

이 포트폴리오 사이트의 문의 양식(Contact Form)을 구글 스프레드시트와 실시간으로 연동하기 위한 설정 가이드 및 유용한 링크 모음입니다.

## 🔗 유용한 구글 링크
1. **[새 구글 스프레드시트 즉시 만들기 (클릭)](https://sheet.new)**  
   * 이 링크를 클릭하면 선생님의 구글 계정에 즉시 새로운 스프레드시트가 개설됩니다.
2. **[구글 스프레드시트 목록 보기 (클릭)](https://docs.google.com/spreadsheets/)**  
   * 생성된 스프레드시트 목록을 확인하고 관리할 수 있습니다.
3. **[구글 드라이브 바로가기 (클릭)](https://drive.google.com/downloads/)**  
   * 모든 구글 문서가 보관되는 드라이브 공간입니다.

---

## 🛠️ 실시간 연동 방법 (간편 요약)

### 1단계. 스프레드시트 및 Apps Script 생성
1. **[스프레드시트 개설](https://sheet.new)** 후 첫 번째 행에 다음 항목을 적어 둡니다.
   * `A1`: 접수 시간 | `B1`: 성함 | `C1`: 이메일 | `D1`: 제목 | `E1`: 내용
2. 상단 메뉴에서 **[확장 프로그램] ➡️ [Apps Script]**를 클릭합니다.
3. 기존 코드를 모두 지우고 아래의 코드를 붙여넣습니다:

```javascript
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  try {
    var data = JSON.parse(e.postData.contents);
    sheet.appendRow([
      new Date(), 
      data.name, 
      data.email, 
      data.subject, 
      data.message
    ]);
    return ContentService.createTextOutput(JSON.stringify({ "result": "success" }))
                         .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ "result": "error", "error": error.toString() }))
                         .setMimeType(ContentService.MimeType.JSON);
  }
}
```
4. 상단의 **💾 저장 아이콘**을 클릭합니다.

### 2단계. 웹 앱으로 배포
1. 우측 상단의 **[배포] ➡️ [새 배포]**를 선택합니다.
2. 유형(톱니바퀴)에서 **[웹 앱]**을 선택합니다.
3. 설정을 다음과 같이 지정합니다:
   * **웹 앱을 실행할 사용자**: `나 (선생님 구글 계정)`
   * **액세스할 수 있는 사용자**: **`모든 사용자 (Anyone)`**
4. **[배포]** 버튼을 누르고 구글 계정 로그인 권한을 허용한 뒤 완료 화면에서 생성된 **웹 앱 URL**을 복사합니다.

### 3단계. 포트폴리오 코드에 URL 입력
1. **[index.html](file:///c:/Users/User/Desktop/portfolio/index.html)**을 열어 **459번째 줄**을 찾습니다.
2. 아래 태그의 `value` 값으로 복사한 URL을 입력하고 저장합니다.
   ```html
   <input type="hidden" id="google-sheet-url" value="이곳에_복사한_URL을_붙여넣으세요">
   ```
