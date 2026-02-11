const database = [
    // --- 1. SINIF ---
    // 1. Dönem
    { id: 101, class: 1, term: 1, name: "FİZİK I", link: "https://drive.google.com/drive/folders/1-woB4KVEJszR-MLfn3rXucYIAmg4WjP8?usp=drive_link" },
    
    // 2. Dönem (Alfabetik Sıralı)
    { id: 102, class: 1, term: 2, name: "ELEKTRİK-ELEKTRONİK MÜHENDİSLİĞİNE GİRİŞ", link: "https://drive.google.com/drive/folders/1eUvDQ11qnYbyu-Q5WcjTEe2Wq59_SY9y?usp=drive_link" },
    { id: 103, class: 1, term: 2, name: "MATEMATİK-II", link: "https://drive.google.com/drive/folders/1x300MWA0VxoPmZF5E4uKFDl6EEo_MRcq?usp=drive_link" },
    { id: 104, class: 1, term: 2, name: "MÜHENDİSLER İÇİN LİNEER CEBİR", link: "https://drive.google.com/drive/folders/1negi5wi3nJHpi6oUGucI0et5lROmaYlC?usp=drive_link" },

    // --- 2. SINIF ---
    // 1. Dönem (Alfabetik Sıralı)
    { id: 201, class: 2, term: 1, name: "DEVRE ANALİZİ I", link: "https://drive.google.com/drive/folders/1ye7dbLet7NWXKcBWyRvXQVzZR1h1tOim?usp=drive_link" },
    { id: 202, class: 2, term: 1, name: "ELEKTRONİK ELEMANLAR", link: "https://drive.google.com/drive/folders/1vVaI20OJyvzp2aX6pEdLMAntq2fkrzyW?usp=drive_link" },
    { id: 203, class: 2, term: 1, name: "LOJİK DEVRELERE GİRİŞ", link: "https://drive.google.com/drive/folders/1escTlrAqpeCUUputvpGfZRH11YgI9-yy?usp=drive_link" },
    { id: 204, class: 2, term: 1, name: "MÜHENDİSLER İÇİN OLASILIK TEORİSİ VE İSTATİSTİK", link: "https://drive.google.com/drive/folders/1yo0OVeVf6_id6nCWoLZLYxJWPl3hxSdO?usp=drive_link" },
    { id: 205, class: 2, term: 1, name: "MÜHENDİSLİK İÇİN DİFERANSİYEL DENKLEMLER", link: "https://drive.google.com/drive/folders/1RXZRI71ndG_vGkwv-ccVBKbwKHKi6k7i?usp=drive_link" },
    { id: 206, class: 2, term: 1, name: "MÜHENDİSLİK MATEMATİĞİ I", link: "https://drive.google.com/drive/folders/1V9F8yTGH-34__UX53a6Lq_LlSS4R_onZ?usp=drive_link" },
    { id: 207, class: 2, term: 1, name: "ÖLÇME VE ANALİZ LABORATUARI", link: "https://drive.google.com/drive/folders/1niZa_9JoYfXsccaWqRQrMQKYhIrzSipm?usp=drive_link" },
    { id: 208, class: 2, term: 1, name: "TEKNİK YABANCI DİL I", link: "https://drive.google.com/drive/folders/1L8cOZV5Xa8TbuaTe2tKgxOpWoxF7chy-?usp=drive_link" },

    // 2. Dönem (Alfabetik Sıralı)
    { id: 211, class: 2, term: 2, name: "DEVRE ANALİZİ II", link: "https://drive.google.com/drive/folders/16SHUJSOx32PMofCdCiLQkUMkA9ncIZxY?usp=drive_link" },
    { id: 212, class: 2, term: 2, name: "ELEKTRONİK DEVRE LABORATUARI I", link: "https://drive.google.com/drive/folders/1qmpZ4CJiCaoBNfKMWGz98WxB0K6x5D29?usp=drive_link" },
    { id: 213, class: 2, term: 2, name: "ELEKTRONİK DEVRELER I", link: "https://drive.google.com/drive/folders/1tiwcduiATKuV5N_oHza2HpOgbISoD3_R?usp=drive_link" },
    { id: 214, class: 2, term: 2, name: "LOJİK DEVRE TASARIMI", link: "https://drive.google.com/drive/folders/1TX2KMM3cIz7-8EPWpUHGY5frs-fo2cSp?usp=drive_link" },
    { id: 215, class: 2, term: 2, name: "LOJİK LABORATUARI", link: "https://drive.google.com/drive/folders/1Exr0RqAEbgrqlpdCudjRDDinmmFKx1Wd?usp=drive_link" },
    { id: 216, class: 2, term: 2, name: "MÜHENDİSLİK MATEMATİĞİ II", link: "https://drive.google.com/drive/folders/1kCDpXLlLasXf2gTBZ9Pmgyy5hZlh7V9A?usp=drive_link" },
    { id: 217, class: 2, term: 2, name: "SAYISAL ÇÖZÜMLEME", link: "https://drive.google.com/drive/folders/1B6M32M8UM79IkfkKkHNO3p2XxjTjwebK?usp=drive_link" },
    { id: 218, class: 2, term: 2, name: "TEKNİK YABANCI DİL II", link: "https://drive.google.com/drive/folders/1L8cOZV5Xa8TbuaTe2tKgxOpWoxF7chy-?usp=drive_link" },

    // --- 3. SINIF ---
    // 1. Dönem (Alfabetik Sıralı)
    { id: 302, class: 3, term: 1, name: "BİLİM TEKNOLOJİ VE MÜHENDİSLİK", link: "https://drive.google.com/drive/folders/1Qkv_Gk2AGI4IMFw3TPFrABtgF5ZFbLXY?usp=drive_link" },
    { id: 304, class: 3, term: 1, name: "ELEKTRİK MAKİNALARI", link: "https://drive.google.com/drive/folders/17SB5Y0UAOhDGvFA3rFA5cvkfzx4tAYgK?usp=drive_link" },
    { id: 305, class: 3, term: 1, name: "ELEKTROMAGNETİK ALANLAR TEORİSİ", link: "https://drive.google.com/drive/folders/17bKDT2qEllo8EzaZzT7MnPWCO0Cqp4hv?usp=drive_link" },
    { id: 306, class: 3, term: 1, name: "ELEKTRONİK DEVRE LABORATUARI II", link: "https://drive.google.com/drive/folders/1xnjPC5kBcRGjhX5LG0ic9UQskJWcQJR_?usp=drive_link" },
    { id: 307, class: 3, term: 1, name: "ELEKTRONİK DEVRELER II", link: "https://drive.google.com/drive/folders/1fpTHkrYssXdb8fEIYwTTSD9cV_3NMnDK?usp=drive_link" },
    { id: 309, class: 3, term: 1, name: "İŞARETLER VE SİSTEMLER", link: "https://drive.google.com/drive/folders/1AqJ4eQqNkRGkCVMNRc5UzCvmEY6cso0E?usp=drive_link" },
    { id: 311, class: 3, term: 1, name: "MİKROİŞLEMCİLER", link: "https://drive.google.com/drive/folders/1oVIwT7-It9dTJ2jOIvZ5oWRG8JdhoDn0?usp=drive_link" },

    // 2. Dönem (Alfabetik Sıralı)
    { id: 321, class: 3, term: 2, name: "AR-GE, İNOVASYON VE TEKNOLOJİ YÖNETİMİ", link: "https://drive.google.com/drive/folders/1sekatucVRVhUEabrExiCCqNVbVZ71mMs?usp=drive_link" },
    { id: 322, class: 3, term: 2, name: "DİJİTAL ELEKTRONİK", link: "https://drive.google.com/drive/folders/1RE_OqdB2bVlxU7C54iukkGreA3qmGSln?usp=drive_link" },
    { id: 323, class: 3, term: 2, name: "ELEKTRİK TESİSLERİ", link: "https://drive.google.com/drive/folders/12fjJgJSuFB-O16gbX7UpPGP7eL8KZgQw?usp=drive_link" },
    { id: 324, class: 3, term: 2, name: "ELEKTROMAGNETİK DALGALAR TEORİSİ", link: "https://drive.google.com/drive/folders/1WHZArweYNYCpHwmJSTAfAlYR2dE8ijsc?usp=drive_link" },
    { id: 325, class: 3, term: 2, name: "ENDÜSTRİYEL ELEKTRONİK", link: "https://drive.google.com/drive/folders/1karzes7zVhpSliAVTTQudm2vbw9tl9or?usp=drive_link" },
    { id: 326, class: 3, term: 2, name: "HABERLEŞME MÜHENDİSLİĞİNİN TEMELLERİ", link: "https://drive.google.com/drive/folders/1tyPXJ0nA-yLvMILIyVYlUE6Xugqdf3CG?usp=drive_link" },
    { id: 327, class: 3, term: 2, name: "MİKRODENETLEYİCİLER", link: "https://drive.google.com/drive/folders/11EGICZPEqDO-reXG_VUcq8dqYtG9JZ_r?usp=drive_link" },
    { id: 328, class: 3, term: 2, name: "OTOMATİK KONTROL", link: "https://drive.google.com/drive/folders/1Hpq5X4Rr2G7y9o8IAHvCrM6GBQDOx7J1?usp=drive_link" },

    // --- 4. SINIF ---
    // 1. Dönem (Alfabetik Sıralı)
    { id: 401, class: 4, term: 1, name: "ANTENLER", link: "https://drive.google.com/drive/folders/1mgzgW0S7Yq5tKd54WXLP37p64iJlHW6T?usp=drive_link" },
    { id: 402, class: 4, term: 1, name: "BİLGİSAYAR DESTEKLİ DEVRE TASARIMI", link: "https://drive.google.com/drive/folders/1fv332jswLnchpNIf-welp-bgkj96bf9V?usp=drive_link" },
    { id: 403, class: 4, term: 1, name: "BİLGİSAYARLI GÖRÜ", link: "https://drive.google.com/drive/folders/1-xgTzV6CY6o05bkLoIjk7Wol_hPQbn6l?usp=drive_link" },
    { id: 404, class: 4, term: 1, name: "BİYOMEDİKAL ENSTRUMANTASYON", link: "https://drive.google.com/drive/folders/1YEeTvpoizZAW2QrZ_GQu5Zzl9VMoucIN?usp=drive_link" },
    { id: 405, class: 4, term: 1, name: "DEVRE SENTEZİ", link: "https://drive.google.com/drive/folders/1geKxKhhW1_fYO4tTulCOo8QGbyAHlobw?usp=drive_link" },
    { id: 406, class: 4, term: 1, name: "ELEKTROMAGNETİK ALANLARIN BİYOLOJİK ETKİLERİ", link: "https://drive.google.com/drive/folders/1AW4nY7PCeXNimeEEo0mhpv_2_s5X9Q47?usp=drive_link" },
    { id: 407, class: 4, term: 1, name: "FOTONİK UYGULAMALARI", link: "https://drive.google.com/drive/folders/14SZZDDmaczOdBX3_dLBA9SbiWKcRewLN?usp=drive_link" },
    { id: 408, class: 4, term: 1, name: "GÖMÜLÜ SİSTEMLERİN UYGULAMALARI", link: "https://drive.google.com/drive/folders/1arH5PGc0eFryDcZp3IV-B45xBV-A1SbG?usp=drive_link" },
    { id: 409, class: 4, term: 1, name: "HABERLEŞME LABORATUARI", link: "https://drive.google.com/drive/folders/1ViWaMwww25E3K7ZZtwPRYHnapw0mFcY2?usp=drive_link" },
    { id: 410, class: 4, term: 1, name: "HİBRİD VE ELEKTRİKLİ ARAÇ TEKNOLOJİSİ", link: "https://drive.google.com/drive/folders/1_bldkQwq7f6iwbivAB1x8xbBh-V85bsq?usp=drive_link" },
    { id: 411, class: 4, term: 1, name: "KONTROL LABORATUARI", link: "https://drive.google.com/drive/folders/1WcxkCD9Avybmh8R1nXfPsP98PpDmRoW8?usp=drive_link" },
    { id: 412, class: 4, term: 1, name: "NANOTEKNOLOJİNİN TEMELLERİ", link: "https://drive.google.com/drive/folders/1Gelb3NN6GO6gB6Y8cpjO81kcKmkQdbbt?usp=drive_link" },
    { id: 413, class: 4, term: 1, name: "OPTİK HABERLEŞME", link: "https://drive.google.com/drive/folders/1VQUd-sr4lVWiv0n_r6ni1OR83l8TJA8S?usp=drive_link" },
    { id: 414, class: 4, term: 1, name: "OPTO ELEKTRONİK", link: "https://drive.google.com/drive/folders/17U2LMHL9_M7FjigSjx5lXtutRfz1dlux?usp=drive_link" },
    { id: 415, class: 4, term: 1, name: "TASARIM ALGORİTMALARI", link: "https://drive.google.com/drive/folders/1oGgEPINGMi66DKxNOydbWzJfnD3ibw2l?usp=drive_link" },
    { id: 416, class: 4, term: 1, name: "TIP ELEKTRONİĞİ", link: "https://drive.google.com/drive/folders/1mUyz2FXZnlWHxIG3o-I2F-Q1M06eFw29?usp=drive_link" },
    { id: 417, class: 4, term: 1, name: "YAPAY ZEKA VE MÜHENDİSLİK UYGULAMALARI", link: "https://drive.google.com/drive/folders/1H3qq30Oo44BPkKdfSybRBGDGtwHJHIB0?usp=drive_link" },

    // 2. Dönem (Alfabetik Sıralı)
    { id: 420, class: 4, term: 2, name: "ANTENLER", link: "https://drive.google.com/drive/folders/1mgzgW0S7Yq5tKd54WXLP37p64iJlHW6T?usp=drive_link" },
    { id: 421, class: 4, term: 2, name: "BİLGİSAYAR DESTEKLİ DEVRE TASARIMI", link: "https://drive.google.com/drive/folders/1fv332jswLnchpNIf-welp-bgkj96bf9V?usp=drive_link" },
    { id: 422, class: 4, term: 2, name: "BİLGİSAYARLI GÖRÜ", link: "https://drive.google.com/drive/folders/1-xgTzV6CY6o05bkLoIjk7Wol_hPQbn6l?usp=drive_link" },
    { id: 423, class: 4, term: 2, name: "BİYOMEDİKAL ENSTRUMANTASYON", link: "https://drive.google.com/drive/folders/1YEeTvpoizZAW2QrZ_GQu5Zzl9VMoucIN?usp=drive_link" },
    { id: 424, class: 4, term: 2, name: "DEVRE SENTEZİ", link: "https://drive.google.com/drive/folders/1geKxKhhW1_fYO4tTulCOo8QGbyAHlobw?usp=drive_link" },
    { id: 425, class: 4, term: 2, name: "ELEKTROMAGNETİK ALANLARIN BİYOLOJİK ETKİLERİ", link: "https://drive.google.com/drive/folders/1AW4nY7PCeXNimeEEo0mhpv_2_s5X9Q47?usp=drive_link" },
    { id: 426, class: 4, term: 2, name: "FOTONİK UYGULAMALARI", link: "https://drive.google.com/drive/folders/1Vzte9X0UuD-w-amqRwUOA48fLXr3AoRQ?usp=sharing" },
    { id: 427, class: 4, term: 2, name: "GÖMÜLÜ SİSTEMLERİN UYGULAMALARI", link: "https://drive.google.com/drive/folders/1arH5PGc0eFryDcZp3IV-B45xBV-A1SbG?usp=drive_link" },
    { id: 428, class: 4, term: 2, name: "HİBRİD VE ELEKTRİKLİ ARAÇ TEKNOLOJİSİ", link: "https://drive.google.com/drive/folders/1_bldkQwq7f6iwbivAB1x8xbBh-V85bsq?usp=drive_link" },
    { id: 429, class: 4, term: 2, name: "KONTROL LABORATUARI", link: "https://drive.google.com/drive/folders/1WcxkCD9Avybmh8R1nXfPsP98PpDmRoW8?usp=drive_link" },
    { id: 430, class: 4, term: 2, name: "NANOTEKNOLOJİNİN TEMELLERİ", link: "https://drive.google.com/drive/folders/1inoXFTdjyQ7M4VdKLaNLEjQ7b59qto2T?usp=sharing" },
    { id: 431, class: 4, term: 2, name: "OPTİK HABERLEŞME", link: "https://drive.google.com/drive/folders/1VQUd-sr4lVWiv0n_r6ni1OR83l8TJA8S?usp=drive_link" },
    { id: 432, class: 4, term: 2, name: "OPTO ELEKTRONİK", link: "https://drive.google.com/drive/folders/17U2LMHL9_M7FjigSjx5lXtutRfz1dlux?usp=drive_link" },
    { id: 433, class: 4, term: 2, name: "TASARIM ALGORİTMALARI", link: "https://drive.google.com/drive/folders/1oGgEPINGMi66DKxNOydbWzJfnD3ibw2l?usp=drive_link" },
    { id: 434, class: 4, term: 2, name: "TIP ELEKTRONİĞİ", link: "https://drive.google.com/drive/folders/1mUyz2FXZnlWHxIG3o-I2F-Q1M06eFw29?usp=drive_link" },
    { id: 435, class: 4, term: 2, name: "YAPAY ZEKA VE MÜHENDİSLİK UYGULAMALARI", link: "https://drive.google.com/drive/folders/1H3qq30Oo44BPkKdfSybRBGDGtwHJHIB0?usp=drive_link" },
    { id: 436, class: 4, term: 2, name: "YÜKSEK GERİLİM TEKNİĞİ", link: "https://drive.google.com/drive/folders/1NH_uWdsXx-wN6wiomiaCYghlb_ZpzkvA?usp=drive_link" }
];