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
    "version": "2026-12-07 (712694b)",
    "size": "89 MB",
    "platform": "Windows 64-bit",
    "lock": {
      "iter": 250000,
      "salt": "7T2zU++uHBLASN2J28bvhA==",
      "iv": "97Jt0p7dDe2g6fLL",
      "ct": "KEXaghlkAsXb0Apj1WMBbTw+v7StV+KiUemYNzhwionfFASPZaRbzrI5UaeWtVXsVMJ4CZfdE5VVwHRY4jpYVNRJdhawgm4Vcs/8F9C4Wx4qV2lKlur21YhmAJW79WXulHgO0wYk8sWo58+uPb0ffl3nVnf+jMA90duuFMkSH38idQ=="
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
    "version": "2026-12-05 · 시험판 0.1.1",
    "platform": "Windows 64-bit",
    "lock": {
      "iter": 250000,
      "salt": "/SWCsRssReZ1XzygSldbyw==",
      "iv": "GGNUnAbsSDUz1RAC",
      "ct": "iCtdX4LQD8Kl4fbC+j18k18eWRyeuVo2k7HXeOIjqmLnwDjFtKk+MV3DPiL8ccABzOM52ShzLnpiSYJwUZKwWYnASskJ8S2dHWmoOfk+pH3ZGaZTLz8JHI66ceR8POHDWot2rslf46V1CyCsfaWpg5GOB+q5nrddlfW3bG4Broq1sD1LcjtpyiZcEjHCt9FHeGlqhuucH+dK92Ocf6RFkIE5AhRsJ3UcvBEWhu8rkgmWki8WNOphlMWEbLnIkymRwSKj/EFvqD81lalErkT1rGDBD8XxYgQHtSjnhuW2KU+Yi72JVoLGMoWObvknclZKcXwvVXJHpwegLqsHlXbZUb5Xo5rExAkmWHVP+ypiR1f+UbuICQ3oMYDuKuzGR5+p1JjI4IB5xBX9"
    },
    "size": "105 MB"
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
    "version": "2026-12-04 · v1.0.2 Beta",
    "size": "752 MB",
    "platform": "Windows 64-bit",
    "lock": {
      "iter": 250000,
      "salt": "lgnbw+OL2f1VrqBOgKgULQ==",
      "iv": "601jUU1ALUPeVWCG",
      "ct": "b0QOh2tLHdyZ/iCNFbW4YMNzASVqZyx12MLjIZWtex0mtr0npwkOcxoHYuaypXD+GVTz77Yy1ygACrTP5C/RJLsWI9l55MEslspqdDkrnutru94F1Z6VZUW5w7puOYiddKmm2LeQH3TDKtA0Fly9pb3zMOklbYFCjsEybz4wVJPeqmiyFq81WdfMDEwh8P5whBu2bQe1UjKVWudzo2E3NEc+Is6mKGcmgQ7jWq8sK8ITTLPwaWQtwBXmbL1SyeutikTeuZKRBGWOvsDcWHJi5oudn4vrobI3GR9f5CCwmH+lFvByLEclajPZoeiHHdhAnsqBYsFGzs8L2JfL0zwz97oyHPgxjy8/cH1DIH0Mov+OFv92r5vRzIJa8ieXsIp4O29fl6b3iMQuQ7rgE+kiZKa8+3rXPh26PwQCmIXAn1wos6q93aWwtlHcOZUXjZd4Pb7VNAV8pWdKiSmpg9ZFDpiDNj38+oij+xpa5zkCPToyLAWBgvSVgoyWC3gs0xkLBsWuz+Ub64Jo+X23s3omRa1GpDSdbRZDCC3zUKq6W0UFfxZm7d1Z602m45qvITMlyRsnFm86cyzKiuG2rH+t4abxKHcPjKYJN91GXj4XmGOl90xK9KqmmNQWnP9gxtl4gy+QRkRxcvgIRVjgiKWYB7ltKwArKgGd0lEf4EwxTg6Xuphl8GTY/GHT2eXsXIyFirqYW8nncfYrcrDUvBbmmS8kBfRRQbfFEJxi728exBMpBMLy7qwb+EVORAN/S4wQ8rR+fIvyRhJ7bJDtBUP3L8n6BTRk3u7bG19xSDF3lMEba2MgsbpAB5q5SHGZ5Wm7cNzqlkwnwtu2O4qtVSgMzIJuajrcWm1n/dLV3lwGDeW6fRHTZj5yYKODjhZ4GiRH456GjeXeTh5Qu9yrGu1AoLZRMeqfyB/IrG1/zcEBR0Xz5NpIN7+PZ3FwUkF07kYru3HWDoXEL0i/m5fJoksFY91ahD56xhFuhfDR0zflSQj+TL4xMmhlDbAt1yMRPV6kx92q0EWnRBILVlrq3SXmE7u2fnDpNo8i/hN0NUo5JT4lYVRl2a9cIn2Qi83I1uMQdigdjjyu2adNrSaWCXhSOFfbg+BuN6PvUWyG13nUDkCs2pdUJBQ0S63DJ1y2Yvz4QG/J7BpfUXVSjS9iV/JeSVkIwRv0GzKIQrWVnvGTdnukPGyiPd0jUwVT/t+G5icZp17yUrd9N/7TQyuEc0q9+tUxhW9bCgsXnvVThbLpcB0FudeYLRMK4im/+DE5HeJwvazvfFNmf9JYuRfcvUu31XxNpWa61Bvydua4CbuR"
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
