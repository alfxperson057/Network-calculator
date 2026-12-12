/* bahasa.js — terjemahan antarmuka NetCaltor.
   Kunci kamus = teks asli (Indonesia). Teks tanpa terjemahan tampil dalam bahasa Inggris, lalu Indonesia.
   Nama web (NetCaltor, NETWORK TOOLKIT, NETWORK CALCULATOR TOOLKIT) tidak ada di kamus, jadi tidak berubah.
   Tambah bahasa baru: salin blok `en` di bawah, ganti kodenya (ja, ko, ar, zh, es, fr, de, pt, ru, hi, tr, it, ms), lalu isi terjemahannya. */
(function () {
  var LANGS = [['id', 'Bahasa Indonesia'], ['en', 'English'], ['ja', '日本語'], ['ko', '한국어'], ['ar', 'العربية'], ['zh', '中文 (简体)'], ['es', 'Español'], ['fr', 'Français'], ['de', 'Deutsch'], ['pt', 'Português'], ['ru', 'Русский'], ['hi', 'हिन्दी'], ['tr', 'Türkçe'], ['it', 'Italiano'], ['ms', 'Bahasa Melayu']];

  var KAMUS = {
    en: {
      'Tidak ada': 'None', 'Dokumentasi': 'Documentation', 'Broadcast terbatas': 'Limited broadcast', 'Network utama disesuaikan menjadi:': 'Main network adjusted to:', 'Kebutuhan host melebihi kapasitas IPv4.': 'Host requirement exceeds IPv4 capacity.',
      'MENU UTAMA': 'MAIN MENU', 'Kalkulator Jaringan': 'Network Calculators', 'Tabel Prefix': 'Prefix Table', 'Biner, Desimal & Dll': 'Binary, Decimal & More', 'Kabel Jaringan': 'Network Cable', 'Informasi IP': 'IP Information', 'Konversi Satuan': 'Unit Conversion', 'Informasi': 'Information', 'Tes': 'Test', 'Komentar': 'Comments', 'Pengaturan': 'Settings',
      'Hitung jaringan.': 'Calculate networks.', 'Lebih cepat & tepat.': 'Faster & more accurate.',
      'Kumpulan alat bantu perhitungan jaringan komputer dalam satu tempat. Praktis untuk belajar TKJ dan kebutuhan administrasi jaringan.': 'A collection of computer network calculation tools in one place. Handy for learning networking and for network administration.',
      'Mulai menghitung': 'Start calculating', 'PILIH ALAT': 'CHOOSE A TOOL', 'Kalkulator jaringan': 'Network calculators', 'Akses perhitungan yang sering digunakan.': 'Quick access to the most used calculations.',
      'Network, broadcast, host, dan subnet mask': 'Network, broadcast, hosts, and subnet mask', 'Referensi prefix dari /0 sampai /32': 'Prefix reference from /0 to /32', 'Biner, Desimal & dll': 'Binary, Decimal & more', 'Konversi angka dan alamat IP': 'Convert numbers and IP addresses', 'Pembagian jaringan berdasarkan kebutuhan host': 'Split networks by host requirements', 'Estimasi waktu transfer data': 'Estimate data transfer time', 'Estimasi panjang kabel dan cadangan': 'Estimate cable length and spare',
      'Catatan:': 'Note:', 'Hasil kalkulator merupakan alat bantu belajar dan perencanaan. Periksa kembali konfigurasi sebelum diterapkan pada jaringan produksi.': 'Results are a study and planning aid. Double-check the configuration before applying it to a production network.',
      'Kalkulator IP & Subnetting': 'IP & Subnetting Calculator', 'Hitung informasi subnet IPv4 dan IPv6 secara otomatis.': 'Calculate IPv4 and IPv6 subnet information automatically.', 'Masukkan alamat jaringan': 'Enter a network address', 'Gunakan alamat IPv4/IPv6 dan prefix CIDR.': 'Use an IPv4/IPv6 address and a CIDR prefix.', 'Alamat IP': 'IP address', 'Prefix CIDR': 'CIDR prefix', 'Hitung subnet': 'Calculate subnet', 'Contoh: 192.168.1.10 atau 2001:db8::1': 'Example: 192.168.1.10 or 2001:db8::1',
      'Tabel Prefix CIDR': 'CIDR Prefix Table', 'Referensi subnet mask, jumlah alamat, dan host yang dapat digunakan.': 'Reference for subnet masks, address counts, and usable hosts.', 'Cari prefix atau subnet mask...': 'Search prefix or subnet mask...', 'Prefix': 'Prefix', 'Subnet Mask': 'Subnet Mask', 'Total IP': 'Total IPs', 'Usable Host': 'Usable Hosts', 'Catatan: /31 biasa digunakan untuk koneksi point-to-point; /32 menunjukkan satu alamat host.': 'Note: /31 is commonly used for point-to-point links; /32 denotes a single host address.',
      'Biner, Desimal & dll': 'Binary, Decimal & more', 'Klik tulisan di atas kotak untuk memilih sistem bilangan, lalu ketik angkanya.': 'Click the label above a box to choose the number system, then type the number.', 'Konversi sistem bilangan': 'Number system conversion', 'Ketik di salah satu kotak, kotak lainnya terisi otomatis. Maksimal 128 bit.': 'Type in either box and the other fills in automatically. Up to 128 bits.', 'BASIS 2 – 36': 'BASE 2 – 36',
      'Desimal': 'Decimal', 'Biner': 'Binary', 'Oktal': 'Octal', 'Heksadesimal': 'Hexadecimal', 'Basis 36': 'Base 36', 'Desimal (satu bilangan)': 'Decimal (single number)', 'Contoh: 192': 'Example: 192', 'Hasil konversi': 'Conversion result', 'Konversi alamat IPv4/IPv6 ke': 'Convert IPv4/IPv6 address to', 'Klik tulisan pada judul untuk memilih format hasil.': 'Click the highlighted word in the title to choose the output format.',
      'Kalkulator VLSM': 'VLSM Calculator', 'Alokasikan subnet berdasarkan kebutuhan jumlah host.': 'Allocate subnets by the number of hosts needed.', 'Jaringan utama': 'Main network', 'Masukkan network address dan prefix induk.': 'Enter the network address and parent prefix.', 'Network utama': 'Main network', 'Prefix utama': 'Main prefix', 'Kebutuhan host (pisahkan dengan koma)': 'Host requirements (separate with commas)', 'Buat alokasi VLSM': 'Create VLSM allocation', 'Contoh: 100, 50, 20': 'Example: 100, 50, 20',
      'Kalkulator Bandwidth': 'Bandwidth Calculator', 'Perkirakan waktu transfer berdasarkan ukuran file dan kecepatan internet.': 'Estimate transfer time from file size and internet speed.', 'Ukuran file': 'File size', 'Satuan file': 'File unit', 'Kecepatan koneksi': 'Connection speed', 'Satuan kecepatan': 'Speed unit', 'Hitung waktu transfer': 'Calculate transfer time', 'Masukkan ukuran file dan kecepatan koneksi.': 'Enter the file size and connection speed.', 'Estimasi teoritis; waktu nyata dapat lebih lama karena overhead jaringan, kondisi sinyal, dan server.': 'Theoretical estimate; real time may be longer due to network overhead, signal conditions, and the server.',
      'Kalkulator Kabel': 'Cable Calculator', 'Hitung kebutuhan kabel termasuk cadangan pemasangan.': 'Calculate cable needs including installation spare.', 'Total panjang jalur (meter)': 'Total run length (meters)', 'Cadangan kabel (%)': 'Cable spare (%)', 'Panjang per box (meter)': 'Length per box (meters)', 'Hitung kebutuhan kabel': 'Calculate cable needed',
      'Informasi Alamat IP': 'IP Address Information', 'Periksa format dan kategori alamat IPv4 atau IPv6.': 'Check the format and category of an IPv4 or IPv6 address.', 'Alamat IPv4/IPv6': 'IPv4/IPv6 address', 'Periksa alamat IP': 'Check IP address',
      'Konversi Satuan Data': 'Data Unit Conversion', 'Konversi ukuran data digital dengan basis desimal.': 'Convert digital data sizes using decimal units.', 'Nilai': 'Value', 'Dari': 'From', 'Ke': 'To', 'Konversi satuan': 'Convert units', 'Menggunakan standar desimal: 1 KB = 1.000 Byte, 1 MB = 1.000 KB, dan seterusnya.': 'Uses decimal standard: 1 KB = 1,000 Bytes, 1 MB = 1,000 KB, and so on.',
      'INFORMASI': 'INFORMATION', 'Tentang website ini dan informasi lainnya.': 'About this website and other information.', 'Tidak ada informasi': 'No information', 'Informasi akan ditambahkan nanti.': 'Information will be added later.',
      'LATIHAN': 'PRACTICE', 'Kerjakan soal, lalu periksa jawabanmu.': 'Answer the questions, then check your answers.', 'NILAI': 'SCORE', 'JUMLAH SOAL': 'TOTAL QUESTIONS', 'SALAH': 'WRONG', 'BENAR': 'CORRECT', 'Periksa jawaban': 'Check answers', 'Ulangi tes': 'Retry test',
      'KOMUNITAS': 'COMMUNITY', 'Tinggalkan komentar atau saran untuk website ini.': 'Leave a comment or suggestion for this website.', 'Komentar (': 'Comments (', 'Nama': 'Name', 'Masukkan nama kamu': 'Enter your name', 'Tulis komentar kamu di sini...': 'Write your comment here...', 'Foto Profil (opsional)': 'Profile photo (optional)', 'Pilih Foto Profil': 'Choose profile photo', 'Ukuran file maksimal 5 MB': 'Maximum file size 5 MB', 'Kirim Komentar': 'Send comment', 'Semoga komentar anda membantu kami': 'We hope your comment helps us',
      'PENGATURAN': 'SETTINGS', 'Sesuaikan tampilan website.': 'Customize how the website looks.', 'Mode tampilan': 'Display mode', 'Pilih mode gelap atau mode original (putih).': 'Choose dark mode or the original (white) mode.', 'Original (putih)': 'Original (white)', 'Mode gelap': 'Dark mode', 'Bahasa': 'Language', 'Pilih bahasa tampilan website.': 'Choose the website display language.',
      'Dibuat untuk belajar jaringan komputer': 'Made for learning computer networking'
    },
    ja: {
      'MENU UTAMA': 'メインメニュー', 'Kalkulator Jaringan': 'ネットワーク計算機', 'Tabel Prefix': 'プレフィックス表', 'Biner, Desimal & Dll': '2進数・10進数など', 'Kabel Jaringan': 'ネットワークケーブル', 'Informasi IP': 'IP情報', 'Konversi Satuan': '単位変換', 'Informasi': '情報', 'Tes': 'テスト', 'Komentar': 'コメント', 'Pengaturan': '設定',
      'Hitung jaringan.': 'ネットワークを計算。', 'Lebih cepat & tepat.': 'もっと速く、正確に。',
      'Kumpulan alat bantu perhitungan jaringan komputer dalam satu tempat. Praktis untuk belajar TKJ dan kebutuhan administrasi jaringan.': 'コンピュータネットワークの計算ツールを一か所にまとめました。ネットワーク学習やネットワーク管理に便利です。',
      'Mulai menghitung': '計算を始める', 'PILIH ALAT': 'ツールを選ぶ', 'Kalkulator jaringan': 'ネットワーク計算機', 'Akses perhitungan yang sering digunakan.': 'よく使う計算にすばやくアクセス。',
      'Network, broadcast, host, dan subnet mask': 'ネットワーク、ブロードキャスト、ホスト、サブネットマスク', 'Referensi prefix dari /0 sampai /32': '/0〜/32のプレフィックス一覧', 'Biner, Desimal & dll': '2進数・10進数など', 'Konversi angka dan alamat IP': '数値とIPアドレスを変換', 'Pembagian jaringan berdasarkan kebutuhan host': 'ホスト数に応じてネットワークを分割', 'Estimasi waktu transfer data': 'データ転送時間を見積もる', 'Estimasi panjang kabel dan cadangan': 'ケーブル長と予備を見積もる',
      'Catatan:': '注記:', 'Hasil kalkulator merupakan alat bantu belajar dan perencanaan. Periksa kembali konfigurasi sebelum diterapkan pada jaringan produksi.': '計算結果は学習と計画のための補助です。本番ネットワークに適用する前に設定を再確認してください。',
      'Kalkulator IP & Subnetting': 'IP・サブネット計算機', 'Hitung informasi subnet IPv4 dan IPv6 secara otomatis.': 'IPv4とIPv6のサブネット情報を自動で計算します。', 'Masukkan alamat jaringan': 'ネットワークアドレスを入力', 'Gunakan alamat IPv4/IPv6 dan prefix CIDR.': 'IPv4/IPv6アドレスとCIDRプレフィックスを使用します。', 'Alamat IP': 'IPアドレス', 'Prefix CIDR': 'CIDRプレフィックス', 'Hitung subnet': 'サブネットを計算', 'Contoh: 192.168.1.10 atau 2001:db8::1': '例: 192.168.1.10 または 2001:db8::1',
      'Tabel Prefix CIDR': 'CIDRプレフィックス表', 'Referensi subnet mask, jumlah alamat, dan host yang dapat digunakan.': 'サブネットマスク、アドレス数、利用可能ホスト数の一覧。', 'Cari prefix atau subnet mask...': 'プレフィックスまたはサブネットマスクを検索...', 'Prefix': 'プレフィックス', 'Subnet Mask': 'サブネットマスク', 'Total IP': '総IP数', 'Usable Host': '利用可能ホスト', 'Catatan: /31 biasa digunakan untuk koneksi point-to-point; /32 menunjukkan satu alamat host.': '注記: /31は一般にポイントツーポイント接続に使われ、/32は単一のホストアドレスを表します。',
      'Klik tulisan di atas kotak untuk memilih sistem bilangan, lalu ketik angkanya.': 'ボックス上のラベルをクリックして進数を選び、数値を入力してください。', 'Konversi sistem bilangan': '進数変換', 'Ketik di salah satu kotak, kotak lainnya terisi otomatis. Maksimal 128 bit.': 'どちらかのボックスに入力すると、もう一方が自動で入力されます。最大128ビット。', 'BASIS 2 – 36': '基数 2 – 36',
      'Desimal': '10進数', 'Biner': '2進数', 'Oktal': '8進数', 'Heksadesimal': '16進数', 'Basis 36': '36進数', 'Desimal (satu bilangan)': '10進数（単一の数値）', 'Contoh: 192': '例: 192', 'Hasil konversi': '変換結果', 'Konversi alamat IPv4/IPv6 ke': 'IPv4/IPv6アドレスの変換形式:', 'Klik tulisan pada judul untuk memilih format hasil.': 'タイトルの強調された語をクリックして出力形式を選択します。',
      'Kalkulator VLSM': 'VLSM計算機', 'Alokasikan subnet berdasarkan kebutuhan jumlah host.': '必要なホスト数に応じてサブネットを割り当てます。', 'Jaringan utama': 'メインネットワーク', 'Masukkan network address dan prefix induk.': 'ネットワークアドレスと親プレフィックスを入力します。', 'Network utama': 'メインネットワーク', 'Prefix utama': 'メインプレフィックス', 'Kebutuhan host (pisahkan dengan koma)': '必要なホスト数（カンマ区切り）', 'Buat alokasi VLSM': 'VLSM割り当てを作成', 'Contoh: 100, 50, 20': '例: 100, 50, 20',
      'Kalkulator Bandwidth': '帯域幅計算機', 'Perkirakan waktu transfer berdasarkan ukuran file dan kecepatan internet.': 'ファイルサイズとインターネット速度から転送時間を見積もります。', 'Ukuran file': 'ファイルサイズ', 'Satuan file': 'ファイルの単位', 'Kecepatan koneksi': '接続速度', 'Satuan kecepatan': '速度の単位', 'Hitung waktu transfer': '転送時間を計算', 'Masukkan ukuran file dan kecepatan koneksi.': 'ファイルサイズと接続速度を入力してください。', 'Estimasi teoritis; waktu nyata dapat lebih lama karena overhead jaringan, kondisi sinyal, dan server.': '理論上の見積もりです。実際の時間はネットワークのオーバーヘッド、電波状況、サーバーにより長くなる場合があります。',
      'Kalkulator Kabel': 'ケーブル計算機', 'Hitung kebutuhan kabel termasuk cadangan pemasangan.': '設置時の予備を含めたケーブル必要量を計算します。', 'Total panjang jalur (meter)': '配線の総延長（メートル）', 'Cadangan kabel (%)': 'ケーブル予備率（%）', 'Panjang per box (meter)': '1箱あたりの長さ（メートル）', 'Hitung kebutuhan kabel': '必要ケーブルを計算',
      'Informasi Alamat IP': 'IPアドレス情報', 'Periksa format dan kategori alamat IPv4 atau IPv6.': 'IPv4またはIPv6アドレスの形式と種類を確認します。', 'Alamat IPv4/IPv6': 'IPv4/IPv6アドレス', 'Periksa alamat IP': 'IPアドレスを確認',
      'Konversi Satuan Data': 'データ単位の変換', 'Konversi ukuran data digital dengan basis desimal.': '10進法でデジタルデータのサイズを変換します。', 'Nilai': '値', 'Dari': '変換元', 'Ke': '変換先', 'Konversi satuan': '単位を変換', 'Menggunakan standar desimal: 1 KB = 1.000 Byte, 1 MB = 1.000 KB, dan seterusnya.': '10進法を使用: 1 KB = 1,000 バイト、1 MB = 1,000 KB、以下同様。',
      'INFORMASI': '情報', 'Tentang website ini dan informasi lainnya.': 'このウェブサイトとその他の情報について。', 'Tidak ada informasi': '情報はありません', 'Informasi akan ditambahkan nanti.': '情報は後ほど追加されます。',
      'LATIHAN': '練習', 'Kerjakan soal, lalu periksa jawabanmu.': '問題に答えて、答え合わせをしましょう。', 'NILAI': 'スコア', 'JUMLAH SOAL': '問題数', 'SALAH': '不正解', 'BENAR': '正解', 'Periksa jawaban': '答えを確認', 'Ulangi tes': 'もう一度テスト',
      'KOMUNITAS': 'コミュニティ', 'Tinggalkan komentar atau saran untuk website ini.': 'このウェブサイトへのコメントやご提案をお寄せください。', 'Komentar (': 'コメント (', 'Nama': '名前', 'Masukkan nama kamu': 'お名前を入力', 'Tulis komentar kamu di sini...': 'ここにコメントを書いてください...', 'Foto Profil (opsional)': 'プロフィール写真（任意）', 'Pilih Foto Profil': 'プロフィール写真を選択', 'Ukuran file maksimal 5 MB': 'ファイルサイズは最大5 MBです', 'Kirim Komentar': 'コメントを送信', 'Semoga komentar anda membantu kami': 'あなたのコメントが私たちの助けになりますように',
      'PENGATURAN': '設定', 'Sesuaikan tampilan website.': 'ウェブサイトの見た目をカスタマイズします。', 'Mode tampilan': '表示モード', 'Pilih mode gelap atau mode original (putih).': 'ダークモードまたはオリジナル（白）モードを選択します。', 'Original (putih)': 'オリジナル（白）', 'Mode gelap': 'ダークモード', 'Bahasa': '言語', 'Pilih bahasa tampilan website.': 'ウェブサイトの表示言語を選択します。',
      'Dibuat untuk belajar jaringan komputer': 'コンピュータネットワークの学習のために作られました'
    },
    ar: {
      'MENU UTAMA': 'القائمة الرئيسية', 'Kalkulator Jaringan': 'حاسبات الشبكات', 'Tabel Prefix': 'جدول البادئات', 'Biner, Desimal & Dll': 'ثنائي وعشري وغيرها', 'Kabel Jaringan': 'كابل الشبكة', 'Informasi IP': 'معلومات IP', 'Konversi Satuan': 'تحويل الوحدات', 'Informasi': 'معلومات', 'Tes': 'اختبار', 'Komentar': 'التعليقات', 'Pengaturan': 'الإعدادات',
      'Hitung jaringan.': 'احسب الشبكات.', 'Lebih cepat & tepat.': 'أسرع وأدق.',
      'Kumpulan alat bantu perhitungan jaringan komputer dalam satu tempat. Praktis untuk belajar TKJ dan kebutuhan administrasi jaringan.': 'مجموعة أدوات لحساب شبكات الحاسوب في مكان واحد. مفيدة لتعلّم الشبكات وإدارتها.',
      'Mulai menghitung': 'ابدأ الحساب', 'PILIH ALAT': 'اختر أداة', 'Kalkulator jaringan': 'حاسبات الشبكات', 'Akses perhitungan yang sering digunakan.': 'وصول سريع إلى الحسابات الأكثر استخدامًا.',
      'Network, broadcast, host, dan subnet mask': 'الشبكة والبث والمضيفات وقناع الشبكة الفرعية', 'Referensi prefix dari /0 sampai /32': 'مرجع البادئات من /0 إلى /32', 'Biner, Desimal & dll': 'ثنائي وعشري وغيرها', 'Konversi angka dan alamat IP': 'تحويل الأرقام وعناوين IP', 'Pembagian jaringan berdasarkan kebutuhan host': 'تقسيم الشبكات حسب عدد المضيفات', 'Estimasi waktu transfer data': 'تقدير زمن نقل البيانات', 'Estimasi panjang kabel dan cadangan': 'تقدير طول الكابل والاحتياطي',
      'Catatan:': 'ملاحظة:', 'Hasil kalkulator merupakan alat bantu belajar dan perencanaan. Periksa kembali konfigurasi sebelum diterapkan pada jaringan produksi.': 'نتائج الحاسبة وسيلة مساعدة للتعلّم والتخطيط. راجع الإعدادات جيدًا قبل تطبيقها على شبكة فعلية.',
      'Kalkulator IP & Subnetting': 'حاسبة IP والشبكات الفرعية', 'Hitung informasi subnet IPv4 dan IPv6 secara otomatis.': 'احسب معلومات الشبكة الفرعية لـ IPv4 وIPv6 تلقائيًا.', 'Masukkan alamat jaringan': 'أدخل عنوان الشبكة', 'Gunakan alamat IPv4/IPv6 dan prefix CIDR.': 'استخدم عنوان IPv4/IPv6 وبادئة CIDR.', 'Alamat IP': 'عنوان IP', 'Prefix CIDR': 'بادئة CIDR', 'Hitung subnet': 'احسب الشبكة الفرعية', 'Contoh: 192.168.1.10 atau 2001:db8::1': 'مثال: 192.168.1.10 أو 2001:db8::1',
      'Tabel Prefix CIDR': 'جدول بادئات CIDR', 'Referensi subnet mask, jumlah alamat, dan host yang dapat digunakan.': 'مرجع لأقنعة الشبكة الفرعية وعدد العناوين والمضيفات المتاحة.', 'Cari prefix atau subnet mask...': 'ابحث عن بادئة أو قناع شبكة فرعية...', 'Prefix': 'البادئة', 'Subnet Mask': 'قناع الشبكة الفرعية', 'Total IP': 'إجمالي عناوين IP', 'Usable Host': 'المضيفات المتاحة', 'Catatan: /31 biasa digunakan untuk koneksi point-to-point; /32 menunjukkan satu alamat host.': 'ملاحظة: يُستخدم /31 عادةً للاتصالات من نقطة إلى نقطة، ويشير /32 إلى عنوان مضيف واحد.',
      'Klik tulisan di atas kotak untuk memilih sistem bilangan, lalu ketik angkanya.': 'انقر على العنوان فوق الحقل لاختيار نظام العد، ثم اكتب الرقم.', 'Konversi sistem bilangan': 'تحويل أنظمة العد', 'Ketik di salah satu kotak, kotak lainnya terisi otomatis. Maksimal 128 bit.': 'اكتب في أي حقل ليمتلئ الآخر تلقائيًا. بحد أقصى 128 بت.', 'BASIS 2 – 36': 'الأساس 2 – 36',
      'Desimal': 'عشري', 'Biner': 'ثنائي', 'Oktal': 'ثماني', 'Heksadesimal': 'سداسي عشري', 'Basis 36': 'الأساس 36', 'Desimal (satu bilangan)': 'عشري (رقم واحد)', 'Contoh: 192': 'مثال: 192', 'Hasil konversi': 'نتيجة التحويل', 'Konversi alamat IPv4/IPv6 ke': 'تحويل عنوان IPv4/IPv6 إلى', 'Klik tulisan pada judul untuk memilih format hasil.': 'انقر على الكلمة المميّزة في العنوان لاختيار صيغة النتيجة.',
      'Kalkulator VLSM': 'حاسبة VLSM', 'Alokasikan subnet berdasarkan kebutuhan jumlah host.': 'خصّص الشبكات الفرعية حسب عدد المضيفات المطلوب.', 'Jaringan utama': 'الشبكة الرئيسية', 'Masukkan network address dan prefix induk.': 'أدخل عنوان الشبكة والبادئة الأم.', 'Network utama': 'الشبكة الرئيسية', 'Prefix utama': 'البادئة الرئيسية', 'Kebutuhan host (pisahkan dengan koma)': 'عدد المضيفات المطلوب (افصل بفاصلة)', 'Buat alokasi VLSM': 'أنشئ تخصيص VLSM', 'Contoh: 100, 50, 20': 'مثال: 100, 50, 20',
      'Kalkulator Bandwidth': 'حاسبة عرض النطاق', 'Perkirakan waktu transfer berdasarkan ukuran file dan kecepatan internet.': 'قدّر زمن النقل حسب حجم الملف وسرعة الإنترنت.', 'Ukuran file': 'حجم الملف', 'Satuan file': 'وحدة الملف', 'Kecepatan koneksi': 'سرعة الاتصال', 'Satuan kecepatan': 'وحدة السرعة', 'Hitung waktu transfer': 'احسب زمن النقل', 'Masukkan ukuran file dan kecepatan koneksi.': 'أدخل حجم الملف وسرعة الاتصال.', 'Estimasi teoritis; waktu nyata dapat lebih lama karena overhead jaringan, kondisi sinyal, dan server.': 'تقدير نظري؛ قد يطول الزمن الفعلي بسبب حمل الشبكة وحالة الإشارة والخادم.',
      'Kalkulator Kabel': 'حاسبة الكابلات', 'Hitung kebutuhan kabel termasuk cadangan pemasangan.': 'احسب احتياج الكابلات مع احتياطي التركيب.', 'Total panjang jalur (meter)': 'إجمالي طول المسار (بالمتر)', 'Cadangan kabel (%)': 'احتياطي الكابل (%)', 'Panjang per box (meter)': 'الطول لكل علبة (بالمتر)', 'Hitung kebutuhan kabel': 'احسب الكابل المطلوب',
      'Informasi Alamat IP': 'معلومات عنوان IP', 'Periksa format dan kategori alamat IPv4 atau IPv6.': 'تحقق من صيغة وفئة عنوان IPv4 أو IPv6.', 'Alamat IPv4/IPv6': 'عنوان IPv4/IPv6', 'Periksa alamat IP': 'تحقق من عنوان IP',
      'Konversi Satuan Data': 'تحويل وحدات البيانات', 'Konversi ukuran data digital dengan basis desimal.': 'حوّل أحجام البيانات الرقمية بالنظام العشري.', 'Nilai': 'القيمة', 'Dari': 'من', 'Ke': 'إلى', 'Konversi satuan': 'حوّل الوحدات', 'Menggunakan standar desimal: 1 KB = 1.000 Byte, 1 MB = 1.000 KB, dan seterusnya.': 'النظام العشري: 1 KB = 1,000 بايت، 1 MB = 1,000 KB، وهكذا.',
      'INFORMASI': 'معلومات', 'Tentang website ini dan informasi lainnya.': 'عن هذا الموقع ومعلومات أخرى.', 'Tidak ada informasi': 'لا توجد معلومات', 'Informasi akan ditambahkan nanti.': 'ستُضاف المعلومات لاحقًا.',
      'LATIHAN': 'تدريب', 'Kerjakan soal, lalu periksa jawabanmu.': 'أجب عن الأسئلة ثم تحقق من إجاباتك.', 'NILAI': 'الدرجة', 'JUMLAH SOAL': 'عدد الأسئلة', 'SALAH': 'خطأ', 'BENAR': 'صحيح', 'Periksa jawaban': 'تحقق من الإجابات', 'Ulangi tes': 'أعد الاختبار',
      'KOMUNITAS': 'المجتمع', 'Tinggalkan komentar atau saran untuk website ini.': 'اترك تعليقًا أو اقتراحًا لهذا الموقع.', 'Komentar (': 'التعليقات (', 'Nama': 'الاسم', 'Masukkan nama kamu': 'أدخل اسمك', 'Tulis komentar kamu di sini...': 'اكتب تعليقك هنا...', 'Foto Profil (opsional)': 'صورة الملف الشخصي (اختياري)', 'Pilih Foto Profil': 'اختر صورة الملف الشخصي', 'Ukuran file maksimal 5 MB': 'الحجم الأقصى للملف 5 ميغابايت', 'Kirim Komentar': 'أرسل التعليق', 'Semoga komentar anda membantu kami': 'نأمل أن يفيدنا تعليقك',
      'PENGATURAN': 'الإعدادات', 'Sesuaikan tampilan website.': 'خصّص مظهر الموقع.', 'Mode tampilan': 'وضع العرض', 'Pilih mode gelap atau mode original (putih).': 'اختر الوضع الداكن أو الوضع الأصلي (الأبيض).', 'Original (putih)': 'الأصلي (أبيض)', 'Mode gelap': 'الوضع الداكن', 'Bahasa': 'اللغة', 'Pilih bahasa tampilan website.': 'اختر لغة عرض الموقع.',
      'Dibuat untuk belajar jaringan komputer': 'صُنع لتعلّم شبكات الحاسوب'
    },
        ko: {
      'MENU UTAMA': '메인 메뉴',
      'Kalkulator Jaringan': '네트워크 계산기',
      'Tabel Prefix': '프리픽스 표',
      'Biner, Desimal & Dll': '2진수, 10진수 등',
      'Kabel Jaringan': '네트워크 케이블',
      'Informasi IP': 'IP 정보',
      'Konversi Satuan': '단위 변환',
      'Informasi': '정보',
      'Tes': '테스트',
      'Komentar': '댓글',
      'Pengaturan': '설정',
      'Hitung jaringan.': '네트워크를 계산하세요.',
      'Lebih cepat & tepat.': '더 빠르고 정확하게.',
      'Mulai menghitung': '계산 시작',
      'PILIH ALAT': '도구 선택',
      'Desimal': '10진수',
      'Biner': '2진수',
      'Oktal': '8진수',
      'Heksadesimal': '16진수',
      'Basis 36': '36진수',
      'Prefix': '프리픽스',
      'Subnet Mask': '서브넷 마스크',
      'Total IP': '전체 IP',
      'Usable Host': '사용 가능한 호스트',
      'Nama': '이름',
      'Bahasa': '언어',
      'Mode gelap': '다크 모드',
      'Original (putih)': '기본 모드 (흰색)',
      'Kirim Komentar': '댓글 보내기',
      'Periksa jawaban': '정답 확인',
      'Ulangi tes': '테스트 다시 하기'
    },

    zh: {
      'MENU UTAMA': '主菜单',
      'Kalkulator Jaringan': '网络计算器',
      'Tabel Prefix': '前缀表',
      'Biner, Desimal & Dll': '二进制、十进制等',
      'Kabel Jaringan': '网络电缆',
      'Informasi IP': 'IP 信息',
      'Konversi Satuan': '单位转换',
      'Informasi': '信息',
      'Tes': '测试',
      'Komentar': '评论',
      'Pengaturan': '设置',
      'Hitung jaringan.': '计算网络。',
      'Lebih cepat & tepat.': '更快、更准确。',
      'Mulai menghitung': '开始计算',
      'PILIH ALAT': '选择工具',
      'Desimal': '十进制',
      'Biner': '二进制',
      'Oktal': '八进制',
      'Heksadesimal': '十六进制',
      'Basis 36': '三十六进制',
      'Prefix': '前缀',
      'Subnet Mask': '子网掩码',
      'Total IP': 'IP 总数',
      'Usable Host': '可用主机',
      'Nama': '姓名',
      'Bahasa': '语言',
      'Mode gelap': '深色模式',
      'Original (putih)': '原始模式（白色）',
      'Kirim Komentar': '发送评论',
      'Periksa jawaban': '检查答案',
      'Ulangi tes': '重新测试'
    },

    es: {
      'MENU UTAMA': 'MENÚ PRINCIPAL',
      'Kalkulator Jaringan': 'Calculadora de redes',
      'Tabel Prefix': 'Tabla de prefijos',
      'Biner, Desimal & Dll': 'Binario, decimal y más',
      'Kabel Jaringan': 'Cable de red',
      'Informasi IP': 'Información IP',
      'Konversi Satuan': 'Conversión de unidades',
      'Informasi': 'Información',
      'Tes': 'Prueba',
      'Komentar': 'Comentarios',
      'Pengaturan': 'Configuración',
      'Hitung jaringan.': 'Calcula redes.',
      'Lebih cepat & tepat.': 'Más rápido y preciso.',
      'Mulai menghitung': 'Comenzar a calcular',
      'PILIH ALAT': 'ELIGE UNA HERRAMIENTA',
      'Desimal': 'Decimal',
      'Biner': 'Binario',
      'Oktal': 'Octal',
      'Heksadesimal': 'Hexadecimal',
      'Basis 36': 'Base 36',
      'Prefix': 'Prefijo',
      'Subnet Mask': 'Máscara de subred',
      'Total IP': 'IP totales',
      'Usable Host': 'Hosts utilizables',
      'Nama': 'Nombre',
      'Bahasa': 'Idioma',
      'Mode gelap': 'Modo oscuro',
      'Original (putih)': 'Original (blanco)',
      'Kirim Komentar': 'Enviar comentario',
      'Periksa jawaban': 'Comprobar respuestas',
      'Ulangi tes': 'Repetir prueba'
    },

    fr: {
      'MENU UTAMA': 'MENU PRINCIPAL',
      'Kalkulator Jaringan': 'Calculateur réseau',
      'Tabel Prefix': 'Table des préfixes',
      'Biner, Desimal & Dll': 'Binaire, décimal et autres',
      'Kabel Jaringan': 'Câble réseau',
      'Informasi IP': 'Informations IP',
      'Konversi Satuan': 'Conversion d’unités',
      'Informasi': 'Informations',
      'Tes': 'Test',
      'Komentar': 'Commentaires',
      'Pengaturan': 'Paramètres',
      'Hitung jaringan.': 'Calculez les réseaux.',
      'Lebih cepat & tepat.': 'Plus rapide et plus précis.',
      'Mulai menghitung': 'Commencer le calcul',
      'PILIH ALAT': 'CHOISIR UN OUTIL',
      'Desimal': 'Décimal',
      'Biner': 'Binaire',
      'Oktal': 'Octal',
      'Heksadesimal': 'Hexadécimal',
      'Basis 36': 'Base 36',
      'Prefix': 'Préfixe',
      'Subnet Mask': 'Masque de sous-réseau',
      'Total IP': 'Nombre total d’IP',
      'Usable Host': 'Hôtes utilisables',
      'Nama': 'Nom',
      'Bahasa': 'Langue',
      'Mode gelap': 'Mode sombre',
      'Original (putih)': 'Original (blanc)',
      'Kirim Komentar': 'Envoyer un commentaire',
      'Periksa jawaban': 'Vérifier les réponses',
      'Ulangi tes': 'Recommencer le test'
    },

    de: {
      'MENU UTAMA': 'HAUPTMENÜ',
      'Kalkulator Jaringan': 'Netzwerkrechner',
      'Tabel Prefix': 'Präfixtabelle',
      'Biner, Desimal & Dll': 'Binär, Dezimal und mehr',
      'Kabel Jaringan': 'Netzwerkkabel',
      'Informasi IP': 'IP-Informationen',
      'Konversi Satuan': 'Einheitenumrechnung',
      'Informasi': 'Informationen',
      'Tes': 'Test',
      'Komentar': 'Kommentare',
      'Pengaturan': 'Einstellungen',
      'Hitung jaringan.': 'Netzwerke berechnen.',
      'Lebih cepat & tepat.': 'Schneller und genauer.',
      'Mulai menghitung': 'Berechnung starten',
      'PILIH ALAT': 'WERKZEUG AUSWÄHLEN',
      'Desimal': 'Dezimal',
      'Biner': 'Binär',
      'Oktal': 'Oktal',
      'Heksadesimal': 'Hexadezimal',
      'Basis 36': 'Basis 36',
      'Prefix': 'Präfix',
      'Subnet Mask': 'Subnetzmaske',
      'Total IP': 'IP insgesamt',
      'Usable Host': 'Nutzbare Hosts',
      'Nama': 'Name',
      'Bahasa': 'Sprache',
      'Mode gelap': 'Dunkelmodus',
      'Original (putih)': 'Original (weiß)',
      'Kirim Komentar': 'Kommentar senden',
      'Periksa jawaban': 'Antworten überprüfen',
      'Ulangi tes': 'Test wiederholen'
    },

    pt: {
      'MENU UTAMA': 'MENU PRINCIPAL',
      'Kalkulator Jaringan': 'Calculadora de redes',
      'Tabel Prefix': 'Tabela de prefixos',
      'Biner, Desimal & Dll': 'Binário, decimal e mais',
      'Kabel Jaringan': 'Cabo de rede',
      'Informasi IP': 'Informações de IP',
      'Konversi Satuan': 'Conversão de unidades',
      'Informasi': 'Informações',
      'Tes': 'Teste',
      'Komentar': 'Comentários',
      'Pengaturan': 'Configurações',
      'Hitung jaringan.': 'Calcule redes.',
      'Lebih cepat & tepat.': 'Mais rápido e preciso.',
      'Mulai menghitung': 'Começar a calcular',
      'PILIH ALAT': 'ESCOLHA UMA FERRAMENTA',
      'Desimal': 'Decimal',
      'Biner': 'Binário',
      'Oktal': 'Octal',
      'Heksadesimal': 'Hexadecimal',
      'Basis 36': 'Base 36',
      'Prefix': 'Prefixo',
      'Subnet Mask': 'Máscara de sub-rede',
      'Total IP': 'Total de IPs',
      'Usable Host': 'Hosts utilizáveis',
      'Nama': 'Nome',
      'Bahasa': 'Idioma',
      'Mode gelap': 'Modo escuro',
      'Original (putih)': 'Original (branco)',
      'Kirim Komentar': 'Enviar comentário',
      'Periksa jawaban': 'Verificar respostas',
      'Ulangi tes': 'Repetir teste'
    },

    ru: {
      'MENU UTAMA': 'ГЛАВНОЕ МЕНЮ',
      'Kalkulator Jaringan': 'Сетевой калькулятор',
      'Tabel Prefix': 'Таблица префиксов',
      'Biner, Desimal & Dll': 'Двоичная, десятичная и другие',
      'Kabel Jaringan': 'Сетевой кабель',
      'Informasi IP': 'Информация об IP',
      'Konversi Satuan': 'Преобразование единиц',
      'Informasi': 'Информация',
      'Tes': 'Тест',
      'Komentar': 'Комментарии',
      'Pengaturan': 'Настройки',
      'Hitung jaringan.': 'Рассчитывайте сети.',
      'Lebih cepat & tepat.': 'Быстрее и точнее.',
      'Mulai menghitung': 'Начать расчёт',
      'PILIH ALAT': 'ВЫБЕРИТЕ ИНСТРУМЕНТ',
      'Desimal': 'Десятичная',
      'Biner': 'Двоичная',
      'Oktal': 'Восьмеричная',
      'Heksadesimal': 'Шестнадцатеричная',
      'Basis 36': 'Основание 36',
      'Prefix': 'Префикс',
      'Subnet Mask': 'Маска подсети',
      'Total IP': 'Всего IP',
      'Usable Host': 'Доступные хосты',
      'Nama': 'Имя',
      'Bahasa': 'Язык',
      'Mode gelap': 'Тёмный режим',
      'Original (putih)': 'Оригинальный (белый)',
      'Kirim Komentar': 'Отправить комментарий',
      'Periksa jawaban': 'Проверить ответы',
      'Ulangi tes': 'Повторить тест'
    },

    hi: {
      'MENU UTAMA': 'मुख्य मेनू',
      'Kalkulator Jaringan': 'नेटवर्क कैलकुलेटर',
      'Tabel Prefix': 'प्रिफिक्स तालिका',
      'Biner, Desimal & Dll': 'बाइनरी, दशमलव और अन्य',
      'Kabel Jaringan': 'नेटवर्क केबल',
      'Informasi IP': 'IP जानकारी',
      'Konversi Satuan': 'इकाई रूपांतरण',
      'Informasi': 'जानकारी',
      'Tes': 'परीक्षण',
      'Komentar': 'टिप्पणियाँ',
      'Pengaturan': 'सेटिंग्स',
      'Hitung jaringan.': 'नेटवर्क की गणना करें।',
      'Lebih cepat & tepat.': 'तेज़ और अधिक सटीक।',
      'Mulai menghitung': 'गणना शुरू करें',
      'PILIH ALAT': 'उपकरण चुनें',
      'Desimal': 'दशमलव',
      'Biner': 'बाइनरी',
      'Oktal': 'ऑक्टल',
      'Heksadesimal': 'हेक्साडेसिमल',
      'Basis 36': 'आधार 36',
      'Prefix': 'प्रिफिक्स',
      'Subnet Mask': 'सबनेट मास्क',
      'Total IP': 'कुल IP',
      'Usable Host': 'उपयोग योग्य होस्ट',
      'Nama': 'नाम',
      'Bahasa': 'भाषा',
      'Mode gelap': 'डार्क मोड',
      'Original (putih)': 'मूल (सफेद)',
      'Kirim Komentar': 'टिप्पणी भेजें',
      'Periksa jawaban': 'उत्तर जाँचें',
      'Ulangi tes': 'परीक्षण दोहराएँ'
    },

    tr: {
      'MENU UTAMA': 'ANA MENÜ',
      'Kalkulator Jaringan': 'Ağ hesaplayıcıları',
      'Tabel Prefix': 'Önek tablosu',
      'Biner, Desimal & Dll': 'İkili, ondalık ve diğerleri',
      'Kabel Jaringan': 'Ağ kablosu',
      'Informasi IP': 'IP bilgileri',
      'Konversi Satuan': 'Birim dönüştürme',
      'Informasi': 'Bilgi',
      'Tes': 'Test',
      'Komentar': 'Yorumlar',
      'Pengaturan': 'Ayarlar',
      'Hitung jaringan.': 'Ağları hesaplayın.',
      'Lebih cepat & tepat.': 'Daha hızlı ve daha doğru.',
      'Mulai menghitung': 'Hesaplamaya başla',
      'PILIH ALAT': 'BİR ARAÇ SEÇİN',
      'Desimal': 'Ondalık',
      'Biner': 'İkili',
      'Oktal': 'Sekizli',
      'Heksadesimal': 'Onaltılık',
      'Basis 36': '36 tabanı',
      'Prefix': 'Önek',
      'Subnet Mask': 'Alt ağ maskesi',
      'Total IP': 'Toplam IP',
      'Usable Host': 'Kullanılabilir ana bilgisayar',
      'Nama': 'Ad',
      'Bahasa': 'Dil',
      'Mode gelap': 'Karanlık mod',
      'Original (putih)': 'Orijinal (beyaz)',
      'Kirim Komentar': 'Yorum gönder',
      'Periksa jawaban': 'Yanıtları kontrol et',
      'Ulangi tes': 'Testi tekrarla'
    },

    it: {
      'MENU UTAMA': 'MENU PRINCIPALE',
      'Kalkulator Jaringan': 'Calcolatore di rete',
      'Tabel Prefix': 'Tabella dei prefissi',
      'Biner, Desimal & Dll': 'Binario, decimale e altro',
      'Kabel Jaringan': 'Cavo di rete',
      'Informasi IP': 'Informazioni IP',
      'Konversi Satuan': 'Conversione delle unità',
      'Informasi': 'Informazioni',
      'Tes': 'Test',
      'Komentar': 'Commenti',
      'Pengaturan': 'Impostazioni',
      'Hitung jaringan.': 'Calcola le reti.',
      'Lebih cepat & tepat.': 'Più veloce e preciso.',
      'Mulai menghitung': 'Inizia a calcolare',
      'PILIH ALAT': 'SCEGLI UNO STRUMENTO',
      'Desimal': 'Decimale',
      'Biner': 'Binario',
      'Oktal': 'Ottale',
      'Heksadesimal': 'Esadecimale',
      'Basis 36': 'Base 36',
      'Prefix': 'Prefisso',
      'Subnet Mask': 'Maschera di sottorete',
      'Total IP': 'IP totali',
      'Usable Host': 'Host utilizzabili',
      'Nama': 'Nome',
      'Bahasa': 'Lingua',
      'Mode gelap': 'Modalità scura',
      'Original (putih)': 'Originale (bianco)',
      'Kirim Komentar': 'Invia commento',
      'Periksa jawaban': 'Controlla le risposte',
      'Ulangi tes': 'Ripeti il test'
    },

    ms: {
      'MENU UTAMA': 'MENU UTAMA',
      'Kalkulator Jaringan': 'Kalkulator Rangkaian',
      'Tabel Prefix': 'Jadual Prefix',
      'Biner, Desimal & Dll': 'Perduaan, Perpuluhan dan Lain-lain',
      'Kabel Jaringan': 'Kabel Rangkaian',
      'Informasi IP': 'Maklumat IP',
      'Konversi Satuan': 'Penukaran Unit',
      'Informasi': 'Maklumat',
      'Tes': 'Ujian',
      'Komentar': 'Komen',
      'Pengaturan': 'Tetapan',
      'Hitung jaringan.': 'Kira rangkaian.',
      'Lebih cepat & tepat.': 'Lebih pantas dan tepat.',
      'Mulai menghitung': 'Mula mengira',
      'PILIH ALAT': 'PILIH ALAT',
      'Desimal': 'Perpuluhan',
      'Biner': 'Perduaan',
      'Oktal': 'Oktal',
      'Heksadesimal': 'Heksadesimal',
      'Basis 36': 'Asas 36',
      'Prefix': 'Prefix',
      'Subnet Mask': 'Topeng subnet',
      'Total IP': 'Jumlah IP',
      'Usable Host': 'Hos boleh digunakan',
      'Nama': 'Nama',
      'Bahasa': 'Bahasa',
      'Mode gelap': 'Mod gelap',
      'Original (putih)': 'Asal (putih)',
      'Kirim Komentar': 'Hantar komen',
      'Periksa jawaban': 'Semak jawapan',
      'Ulangi tes': 'Ulangi ujian'
    }
  };

  var lang = 'id', asli = new WeakMap(), ATTR = ['placeholder', 'aria-label', 'title'];
  try { lang = localStorage.getItem('netcal-lang') || 'id'; } catch (e) {}
  if (!LANGS.some(function (l) { return l[0] === lang; })) lang = 'id';

  function t(k) {
    if (lang === 'id') return k;
    var d = KAMUS[lang];
    return (d && d[k]) || KAMUS.en[k] || k;
  }

  function tNode(n) {
    var p = n.parentNode;
    if (!p || /^(SCRIPT|STYLE)$/.test(p.nodeName) || (p.closest && p.closest('#heroTitle'))) return;
    var m = /^(\s*)([\s\S]*?)(\s*)$/.exec(n.nodeValue), key = asli.get(n) || m[2];
    if (!key) return;
    var v = t(key);
    if (v !== key || asli.has(n)) { asli.set(n, key); n.nodeValue = m[1] + v + m[3]; }
  }

  function tAttr(el) {
    ATTR.forEach(function (a) {
      var d = 'data-asli-' + a, v = el.getAttribute(a);
      if (v === null) return;
      var k = el.getAttribute(d) || v, r = t(k);
      if (r !== k || el.hasAttribute(d)) { el.setAttribute(d, k); el.setAttribute(a, r); }
    });
  }

  function walk(root) {
    if (root.nodeType === 3) return tNode(root);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n, a = [];
    while ((n = w.nextNode())) a.push(n);
    a.forEach(tNode);
    root.querySelectorAll('[placeholder],[aria-label],[title]').forEach(tAttr);
  }

  function set(l) {
    lang = l;
    try { localStorage.setItem('netcal-lang', l); } catch (e) {}
    document.documentElement.lang = l;
    document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
    walk(document.body);
    var s = document.getElementById('langSel'); if (s) s.value = l;
    document.dispatchEvent(new Event('bahasa'));
  }

  window.Bahasa = { t: t, set: set, lang: function () { return lang; }, LANGS: LANGS };

  var s = document.getElementById('langSel');
  if (s) {
    LANGS.forEach(function (l) { var o = document.createElement('option'); o.value = l[0]; o.textContent = l[1]; s.appendChild(o); });
    s.value = lang;
    s.addEventListener('change', function () { set(s.value); });
  }
  new MutationObserver(function (ms) {
    ms.forEach(function (m) { m.addedNodes.forEach(function (x) { if (x.nodeType === 3 || x.nodeType === 1) walk(x); }); });
  }).observe(document.body, { childList: true, subtree: true });
  if (lang !== 'id') set(lang);
})();
