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
    "version": "2026-12-10 · v1.0.6 Beta",
    "size": "752 MB",
    "platform": "Windows 64-bit",
    "lock": {
      "iter": 250000,
      "salt": "zMrcytXMI1Ly1Fy+bnNCCg==",
      "iv": "sD9EpfVYTSz64KtI",
      "ct": "U4ubXxX3gOn5wdRwR9XiP4grJPNop79I7eIK3MOF/SRJ/AQjWXjTul3VquzG7wqyRcDFhEPbIR0/Jl6xSeIIt7bqhCaxJr9Jns0/XRwsK+WqWGSRFbUAkUCfk4Os0xgrmpzFMnwOt732ak2e0rzMPGNLMRMZQ7fcGyU6v5rHtlcSl6Pq4eTdA/dwa9aqHyN3W1azw3hUS4EeFwX8YOKKRsBOL947Iid5kKfLDtuaquvOP8nG4RzjRt9fY8HeC33VDM9nGC09JAZZLo8X+BOD3xKQs/ebCeqzl1Crs4CNoub9oQxw+DvN8La5Nhsc7JNPzdQh7lqhh3xGYfAdnCpTbxO61WUpJYcce1HnQRL7aucMEcFWnE0tmWWLUJFV4bM52CWSUQB6frlUxI6YaxIIDX9cQSnqPj5noTlZLVhx3i+svwoVgx5rmk7ygzjWZdvb6Tl+AQJyggmmClFXvgfr7Itc4loyK6wq6TktUNkT9LfAmd+Qq0zKpX+/Is3kvXC7UeSOIjpEzZxAzlTZ0Mem/bOp4EWRLLEoUqsJr021QGRZFxiNzrieVy6CqMuVXLcqxEOP2fZbyW3fBJKHYetvXis3T/LjnHe9BrPao+hRZWJBSfFwUlozIPnCLaWrMhJjA+1yVVquZN5j+yynt4mvbtb8qlD5+coY+R6RmBWCFniajop/TgyWcrTC7NE/5KCG1mH3Kx74RjlRR53r9XWJmZrPa6oR4zQMvO/jq5Ty28/KRVeC6wM8n/QwC/itQ6hUgJCvvgSsZPunrf3sL1+kveUCtiEpE8e2JTs816/1RX2HYDjx888jf0R9usoF2qXmMAgi7lmrumBRfMGa3AHIc5BD6zlhfZ9trlSPtQXQCVxhaFwLKPHPRnnBTq+eh8E2cvV6ziU8iqdUjAphtnlwWbBZ5UNjC0AR5Xz0ePw2Q7iaBaoARNho1sP/e7MawdAyiVFoswLhB8X13CJVTR93lxCLeZ/MDYd1J2P0C7QRVchaYqcJlBRxTHHa6iGBJ95+NQQhsIIPDMJ8x2ugYjxEHsp11kmHmuRHJeQRI7Kzj39t2QLchpI3gUGr5vok9ghrgdXynHhSVsHqIZcoaIvzTrl5fZhTmKWi4wfbQ/SWuklC0DTTVci7GN0+i5AAnEY0kdG0m2fsOeWXni0icCLbDVzp5fE1U3bKyDqry3+8zCTbY7YOSp6EuSix3h3sCfmuOfKYApCR00cOLaSGK8omiYpZXxLmbMOd87f8nDmMUU5rqztIEINrWCcGuKIOeHneRQQ0hoWN47if1GZXFMtkHnUmm4Ql2f/Pwf9Dxf9V"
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
