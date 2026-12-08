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
    "version": "2026-12-08 · v1.0.4 Beta",
    "size": "752 MB",
    "platform": "Windows 64-bit",
    "lock": {
      "iter": 250000,
      "salt": "WW/5nAxlYDDUcgqYdyM0BQ==",
      "iv": "J4hAINvY3j/D59dE",
      "ct": "e9SyU7sbR6Us2hGKVYI8xzncWQKWt5UHi+8bZTpk1Ji/WvNz92362gLNbbVs2vqiwfIEVMapAUvHF8xnTJS8UtwBRB29rTaKX9D9UOfIdtlM9GpKdu5NweW7/TC7o6FZt7CGNGzBwFO1VZkleGOCUuzqrpY0V7o7Q76gDaNtiwo4B+tbKPeLjDktn2P0hlc0hJ/u/yf1uv9cJ+F40fzVDGKCfvh2/Ys41x6PaIYyl2fkdAleGH4ojf7ZT0AFFkrkbNxwxuU05HRcB6ju/MZkCDcxtVGc1zMFW5j7GKz4bScAYtoe16KP/jwwKDp4oA7CwYaJ+ybfnyEWvyEXjA4WITqQSt66TtwQ1As0ic84MPGl1L+sgCAcqV7tlkJ1yVScX1n0jdfgQHkObCO8yqRfxM2a3ZcCTuTNXigAyEmIpiUHE5WSfr+mQ37qMwBao7dO0NZqmWXWMJaZ9WoekPJlH0EuIsOsWWiOUDT53DnW9wfbfarmRiEdvcdCjfWoVosXavgqzybGuIfHCjM9qrDGIzmN9w8LS+0ot4THP9Z5oQQUgKz0gYw7sX6+tUsY8wsYDe33LFQaETT+dq2n+sK1NLWoUtD7gf4iChGw5Df8LfiCdu1LRxZk94pK+9pUL4mCnDMBixWrWWmV1SjD17E6FefIAJcu+fZ2vQssXK4CLynOt+96pqHPs8DU0MhZk6F/pAuoSFdEQos1/p2fszgp4GpHRUKjOtBRv6MpARWifOo3FInQrAFoCABRGNcbTkGD+39/oWd/ZCjyR33JdP+HZZi4kQaEWtWA+Dct4zk0Lu0B5vV56AUz5jKxJDjVdeM+lI9LzHANKJEkN9kUoX8oSEaG1dx56VXvS5Q7PAQuhySwISpsGjvcJ6zcvMBVBE4GqvIG7ymWXkY9KOEnKixSydSS5L9yKOftq8GXTaQpgg33MeUuwd8A6DXVjsb7ywMsw0d8TFmp79NgGF0wKY1sjyutAGy5Dsqz/ePvhEhIzIAo0ClzUNSHyKnq+ijMkr4p1lWSlKkXC3vz0AituM/2LcQCgNaa7EkIMQiNv9LzFO57Sv+yp7zUYza+dDjJAc33rsvxi9C6HrBSreavU0i4lDySZwN4akiFPRhoH2jVvMrJ92ONvvLx281TSnS3ee5P0SLh7lEnKdpluLkhEiFt3AZ217iLgodJPiiTDChXXGTqvwwMfEZt4ctiRfWGsbKyD936a7oo4uqmin1SBZHZyNqGEE+e8iPP4O+HFp7tylCtlGTV4j4H3bALmULblHf7wN6JyHD1bwnbxLP+aTVEvATV+YEVpU2xHyVl89om"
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
