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
    },
    "more": {
      "mac": {
        "lock": {
          "iter": 250000,
          "salt": "ZqVZbf9x97lFc1cTFjgEyg==",
          "iv": "GpgccVjfiW7hiyiy",
          "ct": "v/4M6gn1Nh2l5nrjbY1mH8gUIwdsRkdncgpZPZ1JQKDS2AO/HGWSHwDTx/SmP3AX4xIb6jvZ3QSUp59zA+HylXGEVMJutPaMmW/AwEtRi98ycuYoC3DJNJPiVzjTj7qvXGtDmyXzeGCwLQFjKgxD/GEETBeVFw/VCZK4z48ot+xqEvhled6owx45e/9nk65mENOMkNphdrpQvp7ptdbtpE+FqbXB24gr+vRBSqdgBTPRwuAcLlSyu/CujpfrPZcqw20UngYAldiYVtrIOrWkGF7HGf8dSmyDHCANJnVtipJI8nOVNbmA1KPcouWKRAFDZqGJ7p941fIxcAals1AGQtVobtp+V3PujPpKp6KNZq6X0qlDuYi7K0qESlaZktiKZSy8kjQgZp9PowJh"
        },
        "version": "2026-12-10 (401a550)",
        "size": "101 MB"
      },
      "linux": {
        "lock": {
          "iter": 250000,
          "salt": "iWpmpuu+toDVu7gm2bZLTQ==",
          "iv": "Mdyxh21UiJgS4Nd9",
          "ct": "zLB4IBMtsesWojVVsNYdoQbwqwvRUNmoI8xRhFQHVk2TYZigKvQIF+vAHEICVNozdmZGQfTa+JmTLSyvGKjE4Dl4UDgRRSa9at/wRh81dFrrnh/CEAaNyuAH9uY6fFJalvnquofCrXvN3/G6U8DiJ8/00iSRF+4EtdvDn70oB8aQ9qyBag4imTp6BiygLSXJOU3IWcqaOQx/bvoTBnOWpMJUVYPbsqZw7kmEiiyK6CsopQy0UBrhF5ZlCqU57LM="
        },
        "version": "2026-12-10 (401a550)",
        "size": "91 MB"
      }
    }
  },
  {
    "id": "hanal",
    "title": "Pocket Dimension",
    "titleEn": "Pocket Dimension",
    "sub": "나무와 돌을 캐고 땅속 깊이 내려가 흑요석을 모아, 차원을 결정으로 압축하며 나아가는 1인칭 3D 게임",
    "subEn": "Mine wood and stone, drill deep for obsidian, and compress the whole dimension into crystals to push further: a first-person 3D game",
    "tag": "베타 테스트",
    "tagEn": "Beta test",
    "img": "img/hn_wide-720.webp",
    "imgAlt": "별빛 보라 하늘 아래 섬 위 받침대에 놓인 나무 그루터기",
    "imgAltEn": "A tree stump on a stand on a floating island under a violet starry sky",
    "version": "2026-12-31 · 시험판 0.9.10",
    "platform": "Windows 64-bit",
    "lock": {
      "iter": 250000,
      "salt": "Y4r1lMZNjYLvGGPgbp+4Cw==",
      "iv": "WuL6uFnP/XIevXdt",
      "ct": "18Ck0Z+uiNuRSiXXij1yAOS8B6KcfTaJ9b3E433HTFQ+ag37iyXp4ky49FaJCSFbr1AMuVbSNJ20u9NF9oDcdQxQDkr7dYu5YSNRzyU7wb0m/CPc4DiomEGBO+avzu4nbGvezteMjyokLGvqbR32IeftaYKnrPuv3fuGe1z+c1B1CHHm1zXgwTQ/mNh8jkPSyDI+BULyVPMrn8JQT+3870IIB/3HZ9ku9iyGREP9Y5z0EXS/aLw5zD5urAj0SYFkTUccWEW/HhqojjyiOJxb7KeEDys8WY+EAFkCj7iUlcTUBGjhMoPq6BCvZS7q4kPQQ7b3KICtJPUnxccUM35cae+SthI6MRCEPrnA2yBrExm1nQEz2rmYovBXgxbe5NWChv0hHflz8clqZjf95QPrYH0+tK2epqiPA52p4KprCMuOteN8Nu6XNtUDyKWd7gx+SNUpyioKK/2x6/JQ5Ult8eNrvWYHY1KoubH6jT2L6wVO2WIWLAGDSMdL5/piZmffTZ1UA7eyuqwmrphXcUA9P05lAsQxhwz2QYt1HLu251kgZ25FHrHwMc7/YBaDKnnCNqssjTClrrrRIEf+o3B7Y97G7jj2QxUoXxFGN7rBPjH6BkI7ecxFmqbkvS0rjIa3kmicccP+DegOTA3NJjW56ibcwXBtCPB29XO2eLvl52NVzEKfOPKnzcFt3g/rJdfEaNdkrt2ajrCKUBOR0u7vUIXQ8Cw/igSU7NuSUvrGMLN4N/eq0v+42oEnDXvlR/oR7DBudnIpmG4DZMh0YBudRH18MhpzTCvCi9z+AAKVIT97d8OQVxqAbf28JPYooFcl+/MmxyHSRsd/nuEy2J5wlla4NJfSxX+QLKppyO5ZuIfSUnztlg5bXfc+/jVHTPTXF0wQSZnANUgdBu42HonTa5ErctDAKze+DxbAJUaavOGR3Hc/fQpB03CQ+NCSSFrj25kwfWN3i4f97sSPr1pDdHs893npLzb6Jq9HEUal8lpev+W+317sSDrEg/rwfHujbvNFSU82z33GaA/DccNznT6bUaXK5b20Z6sZ65eYu7dgRGSS4WDq+U5RoA=="
    },
    "size": "123 MB",
    "more": {
      "mac": {
        "lock": {
          "iter": 250000,
          "salt": "xEAGj0AtXH8C0+K3wgOKHA==",
          "iv": "UHSRqzx/WpZ5Fj60",
          "ct": "A63b0rU2wlFmoGacv+m1AAzo8nIUkKiZvA4Iab2ZX4KUhb89Rfv5U/UE6nT+qXhhWor2TyTXg/BSCqmbVyZTdmC6u9MlYbOE3Yaq7mJufJY4WKbDjvc/K9ayMk31weVKYSxE1v13Ddl5coW8eLGYwIFZVppfTmF7xRhbtT5y8VAYplWksS7EraUNH+/ZCcUA42mBU8BcS9qZfnFCPEKSYHGJhe/UhARLkUjLqvmYPXydBb9pJd5DKT5JET+sjFmfsqWPYV+ubBCVlLzTyM2diPDl68Vdlhgn8XS1a0EFxmCMqNgtcuENgJns9X7VRhC2G1+OJAAmXNXPfirRL1kupJeVFAYFL5PFcq/3SSWEnkYWrVwaoTN/uAklqifCO+ltp87R"
        },
        "version": "2026-12-10 · 시험판 0.6 이후(2c9f9fc)",
        "size": "196 MB"
      },
      "linux": {
        "lock": {
          "iter": 250000,
          "salt": "qbRygnXtA+5IR9io5DAhgg==",
          "iv": "S+mJhqzMySyZalCI",
          "ct": "nYjgR2qd7lhLPsyRPIQ8fevOahINmLR6JTsRCR+/wGgyW3yf3CHIy37ecIJBTsxpKWp8g6QY4+GYVHHXAsgpTRQ7icz3EvOXUDsIy3OcBcSR9neOqjLYNULFpDAXPq94megqgvw9bUBfbgkwQph882TpeYqgDQ1ibf0HIDR+fNhHMS+TRBRYQxmAwZaApCPsNKQXFTe5kebKJuGQf4CV/3mjEvjDO6tMT72q7VEtSvmJCcVECHc6Dzevr4L+5D2OmW2nBKUZCUWdDenkSfUy1vCi+/ZPf9aXwkJ4NPgaJl3Wfiuv7zm43HDiaWdb4UguAOPpKh5nat++M5M8tyM3+E4ajBwaBXHqfHRIO9vITf7TWquYGdDg9VFGBjwE9qYEV0Mv1FrwathQ"
        },
        "version": "2026-12-10 · 시험판 0.6 이후(2c9f9fc)",
        "size": "185 MB"
      }
    }
  },
  {
    "id": "deepfold",
    "title": "Deepfold: One Day Deep",
    "titleEn": "Deepfold: One Day Deep",
    "sub": "종이로 만든 스토리 채굴 게임 · Steam 판매 중",
    "subEn": "Story-driven papercraft mining game · Out on Steam",
    "tag": "베타 테스트",
    "tagEn": "Beta test",
    "img": "img/keyart_1280-720.webp",
    "imgAlt": "노을 진 폐광촌 노을재와 권양탑",
    "imgAltEn": "The old mining town of Noeuljae at sunset, with its headframe",
    "version": "2026-12-10 · v1.0.8 Beta",
    "size": "752 MB",
    "platform": "Windows 64-bit",
    "lock": {
      "iter": 250000,
      "salt": "4uRYzO+BG5UAeXpnSMdV3g==",
      "iv": "azq2lcyvrwfnI1rP",
      "ct": "+XyBtfACS3rRUvk1hBcwLbJI9SSplc3+GIMCQk7GjQoY92v0WZIrejS4IaVBz8TdzKKHwaaVt79njdiLNUB2/mJJ3f3g8iBiqXNASK6+e7O4/5L5x5LvcyxftMRJ9svbI+cRPgp8IIS6Z06rl4cFDhjoMzvLqcX+1X4lybWYhMfTsZ7oOzD4dVAO2teC0DgnWgNhj9VIRx4MINy6wHLmi7HqOan58latPnUM4BVFO9dG8+Fg2H/qyBdLiUi1teEhs28Bi9T/ir3UfML4TLt2iqYMGwJs5gTv1/14rWZq0UWNkc9XP29B+myF3GnrCeWY2pBr09lCDnvM8nZVNyTXtQwt49oRY3CXME9XgF89Ee6TukWl09+UjKwj2Cu7yATH91s737MubahBr2usgZErDA5wuR5WiEH8nr+BjavAyD2sS/Ft9TJPpWfVeqfj43ZFIApK/cSWY6zDvh1yo4UXuBuBdV/BvSotQQ+1oZfcOymzXdZhcLfrr1zxKpIHMSqjEnPTDCoztfm6R7wYJy0buV4ZKhS/vDRWVBxmdCcYnt1jpHxlWcjUm978yDXM5ckMKaFUdxDS01Oeqnks6jnwxiaqQTU7OYq92stuIpefxxUFNBZTIIfGckrU+xLHfaDnUCsH0NbdLy6ET9ayDD86/t4wXNB2tAWBkv0x2m07YLL4jcArxt6OH4Es/jdKGkx1sO/1PVKYlwvmqfce+wYeLuxgkRTM5gTGZpx6L/905os7aJoxvQQpXrcH0IDbhevpChcTT3U+bUrlmBCxIb8z9ASC40jLGVXjC3X1nkPbPMVSQKzSDsnHJQcqdbE8dB8XBqbpZroyODz07qVTINYYo4NQZ2Dg2PFjqvT49r8CanWvL78YNIGlTcjGT2fodadI/vkezx0wY2tcNsWXX1lO3u6/SRYHdZitRZt+GP481KoFjphC2EibkZPGueRXBJcYWHVy5MN7on33O9Sgcpo3jafmfFxmD43p5TAc/YaJfw0bJMWR9ddxNxrFyU2mzlLl4z7hic9+2fEgSpOYDtu/P3yaChqc1q4ljF5BBuMPQLPN/MHSY00K4pGO75o4AGX1WzySNnTMOAkr6jQCOuqcMgqxkXkEZJb4CJAOTujxeyaShiUBM+Bhpnw66BhFCmI+HoZR7jdOs65WsCXPbg+WuDWHwQXTv4+6eq6qURB2qMHsk86+8875yHZBEZVYCBNMyQaU1raIqIbkj3cyS1v4Ba1m2zoh4ifIQNoiDb4c5BqQVd/WSEOxkNeyNPmrz/UJelhZfitCtYswmjoYeYfw9mBQLMyc2gi/SmX1yUhL"
    },
    "more": {
      "mac": {
        "lock": {
          "iter": 250000,
          "salt": "RGFVHPGdk9JKzyQxVyUftg==",
          "iv": "LgbDjQrVW9FKbtvz",
          "ct": "KxUbK+qHOzhvoUDC0mMxced3wx6hM69VUdETwHEpc4wU8SHIM0e3oiOUlv0duFK22+HPmYtZeVs9KRLNESXwWC6QB77VpXzd66t5I4Sgx3VGvkgfKOYQoFZGwOL+W7x1HdETom1jHAarSSq7RCJwrluBfy3NQezuf5yjbQCDUETlST2JtLdoLJrjaSdU3A/dVIgbqABqbdkAKUih89H83j1e0FAsJIfvSnpRHVFKErKJun/psm4qHEyjuibAjvAFkNhz5CVAB6vIOo0AP95n8hsotBgORgduSbGwgzUFshzEv5fKi/APxK8BYp+MBPx1L/EMOFPcvWveiO1TkSoaT3hZBTNz8khMFfk6yy+qyRce7giDrIHLtBajD5Cq5CCe5xIpjnv6UdiQKiQ1isWsrAMYpDVbGqWFRr7mS3B4zkaw7algY5Gosdka2urflFwwv5EHL7aCUfrkLMP2l5w1qML5wVBEMe3OBH9NdMS2QlR8hNXwEpuBa82XRdDOTDtuQd/XbwveSCxipVuTrf+GVW8a2lY4rO6lhKN0Ww+nEXqZTvEPVSrvgepPgmDGSL13mpxbr05yORLN6jkwzP4PC0azQNm2rP0943+1sMiDh0G71An7oioeMD3Xegt/xMvUgNMGEWbLA//W2eS3AX6qw0mR7RO8Y5kR8HPkcQWiKfDHA7fR/7Dm0P6BmyNWTtxAN0rmG4OTb4Qn/h/Jk4/U8+VpUSCzCl8qH58v1c1kHEKvF+IDJVTZ5+ULupZhYHTl4mwF58ZCkddECQqD+DFdTchH4GDt9erQlrW1ruz4knKOCksaVJ+xBVBfkLsCHn8xyjbk+70Pj4J0tlePVyzVk9Bj7OyF/0wsORwkL32cyuAb7PSg2+KTIeuuIm+62p3D+Ar6lQ/1/tA2/a8WFf+unnuBp3xf8HtZ6YVZyFT0AgeolPwoDKbrDYbZ8uqJC2l5Z5eGTV7Bk1A65eKPu6nJa1Zaa43z0TJgHfkIUtZlW+QX/gplePjpQwS5BjszuSd0kZ0d/H3mzBz27DK2sPITHp92ZYp5GffgAG9CWG3d2nTXrrvKknR9Ntytbvs7t/4xjWYM6bA+vF1BSC0UpcREr8ABlfyrdZ7oQyMrSRcgCK5nuOv5DD/8GhVYam6yI9Za2swTgaqo3E74NH4+9Pz9tJFApUXR5TFwMhDCYtMLKdeo1XaXWBKozY5PMG2UljNi65fX83gnfKg6gtghT1KhIWHZOfqOkBEdqDSvlRbONEzVODP63qbjyaypPKTYOXgjhatQ7WiYSno195ch"
        },
        "version": "2026-12-10 · v1.0.8 Beta",
        "size": "763 MB"
      },
      "linux": {
        "lock": {
          "iter": 250000,
          "salt": "oa/9/rWObvmQvHu3vzLIAw==",
          "iv": "IKEjPNy0IoMh0PMj",
          "ct": "L6vqVBUqZYrbyk+nmcy132yhVfYiDvci3jymRdBTBx0oUy9oY6Gzc2AcB5M6mevI8PAGTS6SjmArBHCNcOlJxWC5mG8Jgv8z+DsperHY1+82ajDMB5FmpdWF4Lr0qEkGr1hsatoWzM0MT6f77gkY1rpxRJIStE15XYMaqgsf1dD9Yq39fKW/aSeKrG5iYpkMl408sdz55yOX9o6ZsCr6mTPmKP/ETJ7LBkbelWx+9vYuNJBRM4AyIY2Meq10euCuJhOIB/WZNbcnqYQQqGwu9dM0tYV1eo2vEnPYZ2nqBbtrPQR8hKFyBGSM26EUcOIvLKZXXYobkqdunQZToYGBhe1fGGugpKx1pw5Dn8KCrTZvOXhCXFNF+oDe5oZExSuB20SJYa6QJHJI0ZjzgYKzKQwoXwMSP/rIcajxuFa/H1IYFqA8YIE4E+SQtIiUduSqeAfMBATR+xGgaTytIblT7InhP0hRrPcq6lRj/AByXlSTX9DZf+zddhuO4eRhuhu7JdvhxaQXlC4+4x/nacL0ISZ0tMgG6zPimojgk5rnxWV4ykzrRe2BAgvbtn2ySrgD3Xtlaebm6InJKR2a/u/mE0xXHwiurn4V/hRA7Ruku/w5evapNPnrOfAhk7J21qW36KZ+0TvnSrezMqbAeeKWw8gfmgOaHCM4N9XPIXJqae/m9yICQjOaNgncYHTyFHg7pt2UuOJQjaXA2nXJl+lr+L+smA8F2xs+L66hjZp7txekxAouS8esOtSJrfT4dUc8qpjDcS2102KBs7JbQBcuY4UJR4wh59M3lAjSV1AWO6x8Q3ywX/JZd2c46VMlwGwzQG19qDIVzygGqMGq5uUohMLCcObXc3iIHsHqCPfrWmexkofldU2etpINv3iAoCa/mZ9OiIQeH/zR6nRBWl7tlQL5AIk6x/HJ9zl/8XtmP7KCGyX5o8H9gtvepQox2VcdWC3pvgAi0OPvh2KreZ6/10R9MTem1hJTK8vXZSkkXAeAYLkD/M8XyQ9uDzEobmn4WX+z1uUJH+xWKuP+clqy3jfQG1Zk+hAdo5y07F2lrpzWYbdo6FCdCyafKPrA7j0gcFVq2tf6TnXLzWgBzvs/rFgNsrPT4h68tAkUwimg/yL1oilJZ5THD+sBU1vNhtT87DS90aghjn2b2NpmZfYtV6RSjVB9oS5JdOyV7sYcR3r4nNYIeg6Cq2A2fl+vsTkfz6MowyzMYGQ4/cKojnHhFN/hiQePIeDzPZhaj5cYerarU7XM9AbVQDG5uZtZarpHA0tprQtVzzqQU95ZOUFW0GIymfKjMIio5PtWSY1E"
        },
        "version": "2026-12-10 · v1.0.8 Beta",
        "size": "751 MB"
      }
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
