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
    "version": "2026-12-08 · 베타 0.3.1",
    "platform": "Windows 64-bit",
    "lock": {
      "iter": 250000,
      "salt": "HafWA+V1qZfQb9Bo4tzf1w==",
      "iv": "2WMawY1MNCxyW+ja",
      "ct": "V2yIiL9SzPXVvDY0qFoASZ0W8CIpKJXLjK1Ys6HUJ/rKbsNR7pEK2gWov52VYoz4iFnIz/j6WE9p8/gdonwLc3/ksWdPyuqbdrxaEagtGZ0UlLN7fBzfLcu4DO5Rc8WKft2CLrU7NpTuYTXScl42206/8CDI7JWf4Zj32/pPl1BelKgjh5nnVgBhgHhM6j5rb2RbM2EhSO00loPi5jT2+xOUgFVCaZUZ4UIECtPycA22vwYaUFcZp8xERzfZxsOFaH8vnlHOFHxt/5xQDIBzzXWc0GbJC4U0NiiOVuM7zHFYCt0CtNvBSB08je0JcbJUTGk5X5MLhLYBVeaDGW9UoQB22BPLbHHSa2g1Mg+HJl20grkRUSrDonxYFL/M8047vtc69q85EvNa"
    },
    "size": "174 MB"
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
    "version": "2026-12-08 · v1.0.3 Beta",
    "size": "752 MB",
    "platform": "Windows 64-bit",
    "lock": {
      "iter": 250000,
      "salt": "Gss/H8NSayplGeWcA/5fCA==",
      "iv": "UFVA+LqaguTAyRyH",
      "ct": "aOpesRyWTQX8Li8FjlhcRqBqu1O0e0nm5J4NkQuEKG/FhAipbTQPYy3nzFcRt6d8WW3bHeTJAmkHNvS0D6gZpjCYdy55zASiNRk12hiKvIaH0FUrXjkbF6R6oCR7Sa1inwdjV3CowNOAV2t1YhGfAvbP89l2Wj00Fgw3bHYMfFtnlh+Px77RulxILsiaQTVR7bnSraeivjApKO/DLap6GR9E/2I2MvgnokvYX6/lFKkqdKKBy21FUwBjLuCTgPemGP/GHP/QLdry8jLxvcIDOxPzMC+GO6TWCtr7xKZMfETIYqtJII5dwKnQuuC21+oGQao9gPv5sARNV83d25W6EnLN/EVyUiimRUt/6eufTUHB19YEoNFuCPfFpKD7IRyI1iHfZERObckoqVLtnCEwK29E5w7CGj9vkS4qnzkCq1j5y9hV+YwSsDI9dC5JCqAb3KszHr8EOhi4NiXj3zpmJWFwi8k4wQO9S2OOYeCIg49GpNuzLUq/CjInssRdXhOUfrYrc2jEm8+egJ7q3pUSTL819SjCZ0cZjOQ2xnly2PlyMiE77M9Cgy69YxDkfV9b+SpfGkgl2aKgyWCeg4O23M0Uw2XxZhj3e47eAQAon8le2+8iy/FJrzhWZuOohC8OWIpbKHyvUG9if2nR04YOF2gSBb09gKjZX6NPzURhqzrdVEJN6xEMVNNmssHwlsnpVLcgwRDwt8fdiMuaSX33eFtNPUbfCbeDRoRnU9VifHxjNYWPWDUbgQqhuo7T3WFtcps7jZJbXAR/pxFbDBbV84w7eJBy3/8YMSnQkJiTkXYSbuzRvRJwlU49NLp2L65V5A1vWDzZN7xYrX2Mz24tHWM19oo9To+NHt9R/EuPqwXkcjcy9rOgLFnYuTVEhoTbQ+pJCLdmB1ZtvkE4rKJBFSat3OahNGUmKHADMX5Dm93GKgWl9vSFklRX6+7GZp83FnjOotRpPUSPnYsLlukiZYsQqXwq9ocf3BCQPruaBHUr2ijYycB/d3ouhV1vb8HetlnEVyKyG1ic3eERDrjPYxHB4u9KZYuwO7nkuhXG9saCju+8Fe9fpkUHXbTOpQFxAwz1Nu39/9XTxlziCaAwJle/PCFmYxjxTBZbMPP5a4CmkoRVThnv6ILU7y7cRAnX9/6jqyC5/G1ky/gnPXqkFdy6LJGUEZZYB5tzC1JGQUriVVvyQlwwnyDKr9iWPYlS/Zs9JhWwBiY7+WtEFSpjL30YyPatwbfkVIL1huJRJbfZUgJ3ywl9Oco7krn+fdeTHJuE8cklYJfA8MuQd1LEuZVTh/llCZ3Js9iRx67A"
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
