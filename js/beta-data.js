/* 다운로드 탭의 게임 목록. lock 이 있는 게임은 베타 코드로만 받기 링크가 풀린다(js/beta-crypto.js).
   lock 은 tools/beta_add.mjs 가 쓴다. 손으로 고칠 때도 = 뒤는 JSON 그대로 둔다. */
window.MG_DOWNLOADS = [
  {
    "id": "moonrope",
    "title": "문로프",
    "titleEn": "Moonrope",
    "sub": "달을 당겨 갯벌을 캐는 타이쿤 게임",
    "subEn": "Pull the moon, dig the mudflat: a tycoon game",
    "tag": "베타 테스트",
    "tagEn": "Beta test",
    "img": "img/mr_wide-720.webp",
    "imgAlt": "달에 밧줄을 건 바퀴와 물이 빠진 갯벌",
    "imgAltEn": "A winch roped to the moon above the drained mudflat",
    "version": "2026-12-07 (f6256a3)",
    "size": "91 MB",
    "platform": "Windows 64-bit",
    "lock": {
      "iter": 250000,
      "salt": "3/thegvyl9v3DCz0rp9+Bg==",
      "iv": "8rlEi6rANF2bpDQC",
      "ct": "WHWAQdE1E0KpXQx5uLPZxgDpZAUiJD+iXAxMbaKGwnpIhluf9+jibvxs2mSyIhSvushQtaJV10FNQXp8IC+ISZPGAoT1J3LUfnYZzpjYSC62CmMxYonuAFlaBj3JUF9NdyzOTGn7xEkogoYHvN5FsW+c9C9OKWkLV4jPLtzhZP1IbQ=="
    }
  },
  {
    "id": "hanal",
    "title": "한 알 (가제)",
    "titleEn": "One Marble (working title)",
    "sub": "방을 캐고 키워 구슬 한 알에 담는 1인칭 3D 게임",
    "subEn": "Dig and grow a room, then press it into a single marble: a first-person 3D game",
    "tag": "베타 테스트",
    "tagEn": "Beta test",
    "img": "img/hn_wide-720.webp",
    "imgAlt": "햇살이 드는 오두막 방과 창밖의 산",
    "imgAltEn": "A sunlit cabin room with mountains outside the window",
    "version": "2026-12-09 · 시험판 0.6",
    "platform": "Windows 64-bit",
    "lock": {
      "iter": 250000,
      "salt": "x0Lim8eiA5SkUGbR4OgKCA==",
      "iv": "onZJp7LqmbRctBwB",
      "ct": "urduugyTP2NUVmhoFHK5JTNcLSAeYU3X/6KC7AyTxY86DmKbzBpfYCnvQfNIwmgJZkNZ7GCTXDq/G+4Q+0R9O24Oaxg9kZMvDaMNYukTj5lpa8lecJXfMOYdklw+lFU9A8U3bZCpCGxgyr3mCDn9TQFh80MTIqr74PA0La1Mr2kQmY/hP1V+n6qkyzFzePOQVoWV1GnAVF6q4omourumcJucV14npdkQ2zqxauGHIN2DWA5az39kbCiCF0BQdY84vikbOedcS2iBNyMUtHO7/17yWuxbLXyfyGLwm79bss7cyWJHcZljcc1Hsz3U++8hZRyUr4FKqC06Gj+Jvv54VFHZjZCB9jflWvoo80cTJj96FoKms5Ml78yLdxSlFhJq6ABqdHz+Ilfw"
    },
    "size": "178 MB"
  },
  {
    "id": "deepfold",
    "title": "Deepfold: One Day Deep",
    "titleEn": "Deepfold: One Day Deep",
    "sub": "종이로 만든 스토리 채굴 게임 · 2027년 출시 예정",
    "subEn": "Story-driven papercraft mining game · Coming 2027",
    "tag": "베타 테스트",
    "tagEn": "Beta test",
    "img": "img/keyart_1280-720.webp",
    "imgAlt": "노을 진 폐광촌 노을재와 권양탑",
    "imgAltEn": "The old mining town of Noeuljae at sunset, with its headframe",
    "version": "2026-12-09 · v1.0.5 Beta",
    "size": "752 MB",
    "platform": "Windows 64-bit",
    "lock": {
      "iter": 250000,
      "salt": "BexkEimPOaHjkpsjL0uqmg==",
      "iv": "BrmVhF3SLaDYI4P8",
      "ct": "18L812773u4SP4Rb220ZMN+M/xxbsaeT0vbQt13OAFw8+g0JA6QHJAWFT5Nvc/mv2tzlbiU3mEVeFzB7i/FeLcQnv8TNrzTuHY+PewQ2b9lsI/XPtSsCMEKgHGLbT8zLIxwZ0lspCFXCy4Jj1w2SZffJG4V0dvo8IGlCzjwjHOiejfqTLfGjiZykWzE9X5+py6fDn3FC3oFPV+yG5E7xF4eCE4ID7vMTBgMVPcSinlTihan6isyXQ37DepbHKjhzZut2iNoLN8XgcZA3zSRcCB6F3E18mfTaGkkM+zzj3JX5oKPmIGq/5Bdw13rSXduSTTbzr5UMf/pRTNs7MzLVqxITCaO96Ycy4dx33Z/grJMkPJlzwgjOlH7+1JV8kGfogFP/67y4HV7l6+3BVV/e1dScriPTdKfL1pWARQQC9w0DE8SgEipJk9rxv+o/dGp9VmlnW2Q7gObAeOxCQRKey25LTWkI0thcZjQoY0+Jp1WbdQ0XCbeclPVhfS+XjSgdueUuilrJ+qPeSuCr7/NpzswEB+bTcLhKdKAeC/aynlUjPR5a0HzJI8N2aYNYh0QCwjcbTDDZT1aQcemQYKcaK5RyCLsSM13PwsJeb+rYaLrQAJ3aMEBXn05BzNxQcHG3yiM2IAKM1p5cfBlK/QeXh1ghKRWi4Ovr6je+1aTQR3ZRHCXbjpBjzP08B18KJm8Li2ko/UWLit4NQ/9GONyxmz0tNqYu8AnxrJeVYyb2r+XShKRU1XlDdu0fuwDGd23poGNcFss27OBtf6jSefyaJ/T9fXXcgSBY63hFuzRaIUQy+NV83UGzHyXQCpcINSaycMd7gWd6zF72o3zdKuzq+ubMr+bPV4uohP/ST2o3oiRaqRD2TJz0RAzO7/3Df3lPN0v3Pct4Isbo3jqzp9A7mCgAMGwPdE2o4S9DybgTXfEr6l4tLk1spB/0pAs7uJKr8M0UMOqUNuHa3CcSZNAp5i/WSZJsRpakF5pDQyD0ojIOu3X3QvrPShO5ytW1Jnb7pwyZcoJYVAT0F0jP0f7MQEOoquaP5Fluq98vxbbzrrJkgoj61vW6AFovo2wNLtYL+VrfhEiZvqbCo5+WqsNBcbFHCm+EILMTSgnL1o1U/GSmeLlgOXhctdJ1ECUvys4l/Bo1JkjJUK+dOwxCJ4DdeXmNEtP+g5jxY3HuNrWZBDjEsWj60U2qpykD+5aoHAsiJit1HU1bwduZItLOQ80zpv2e7aRlFIyOeb9nxXKgAQ2P+M1vFQnI51OJMswKl9Pyux9IP+YpFww7L3b0qWaE7ounu0LcWac+gdwbjMO8"
    }
  },
  {
    "id": "soulsaver",
    "title": "Soul Saver",
    "titleEn": "Soul Saver",
    "sub": "도트 로그라이트 슈터 · Steam 판매 중",
    "subEn": "Pixel-art roguelite shooter · Out on Steam",
    "tag": "출시",
    "tagEn": "Released",
    "img": "img/ss_shot1-720.webp",
    "imgAlt": "총잡이가 결계에 둘러싸인 보스를 조준한다",
    "imgAltEn": "The gunner takes aim at a boss wrapped in its barrier",
    "platform": "Windows · Steam",
    "href": "https://store.steampowered.com/app/5328770/"
  }
];
