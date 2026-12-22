# Kurala — Metin Sözlüğü (i18n)

Varsayılan dil: **İngilizce (`en`)**. Desteklenen diller: Türkçe (`tr`), Deutsch (`de`), Español (`es`), 日本語 (`ja`), 中文 简体 (`zh-CN`).

Kurallar:
- Her metin bir anahtarla (`key`) çağrılır. Kodda metin yazılmaz; yalnızca anahtar.
- Eksik bir çeviri varsa İngilizce metin gösterilir.
- `{n}`, `{k}`, `{pct}`, `{name}` yer tutucuları çevrilmez, sırası dile göre değişebilir.
- Marka adı **Kurala** her dilde aynı kalır. Örnek seçenekler (Ronaldo, Messi…) özel ad olduğu için çevrilmez.
- Sayılar ve yüzdeler `Intl.NumberFormat` ile biçimlenir (`16.7%` / `16,7 %`).
- Tırnak ve noktalama dile göre: Almanca „…", İspanyolca ¿…?, ¡…!, Japonca 「」, Çince “”.

## Uygulama ve gizlilik

| key | en | tr | de | es | ja | zh-CN |
| --- | --- | --- | --- | --- | --- | --- |
| app.name | Kurala | Kurala | Kurala | Kurala | Kurala | Kurala |
| privacy.badge | Your data stays in your browser | Verileriniz tarayıcınızda saklanır, sunucuya iletilmez | Deine Daten bleiben in deinem Browser | Tus datos se quedan en tu navegador | データはブラウザにのみ保存され、サーバーへは送信されません | 数据仅保存在您的浏览器中，不会发送到服务器 |
| privacy.card | Everything you enter stays in this browser. No options, votes or results are sent to any server. | Girdiğiniz tüm liste elemanları yalnızca web tarayıcınızda saklanır. Hiçbir girdi, oylama verisi veya sonuç uzak sunuculara iletilmez. | Alles, was du eingibst, bleibt nur in diesem Browser. Keine Optionen, Abstimmungen oder Ergebnisse werden an einen Server gesendet. | Todo lo que escribes se queda en este navegador. Ninguna opción, voto ni resultado se envía a ningún servidor. | 入力した内容はすべてこのブラウザにのみ保存されます。選択肢・投票・結果がサーバーに送信されることはありません。 | 您输入的所有内容仅保存在此浏览器中。选项、投票和结果都不会发送到任何服务器。 |

## Navigasyon ve dil seçici

| key | en | tr | de | es | ja | zh-CN |
| --- | --- | --- | --- | --- | --- | --- |
| nav.wheel | Wheel | Karar Çarkı | Rad | Ruleta | ルーレット | 转盘 |
| nav.language | Language | Dil | Sprache | Idioma | 言語 | 语言 |
| nav.theme | Theme | Tema | Design | Tema | テーマ | 主题 |
| nav.help | Help | Yardım | Hilfe | Ayuda | ヘルプ | 帮助 |
| lang.name | English | Türkçe | Deutsch | Español | 日本語 | 中文 |

Dil adları her dilde kendi dilinde yazılır (İngilizce kullanıcı da "Deutsch" görür). Dil seçici üst çubukta, `aria-label` = "Language".

## Çark

| key | en | tr | de | es | ja | zh-CN |
| --- | --- | --- | --- | --- | --- | --- |
| wheel.hint | Press Spin or Space to spin | Döndürmek için Döndür'e veya Space tuşuna basın | Drücke „Drehen“ oder die Leertaste | Pulsa Girar o la barra espaciadora | 「回す」を押すか、スペースキーを押してください | 点击“转动”或按空格键 |
| wheel.title | Wheel title | Çark başlığı | Titel des Rads | Título de la ruleta | ルーレットのタイトル | 转盘标题 |
| wheel.titlePlaceholder | Add a title | Başlık ekle | Titel hinzufügen | Añade un título | タイトルを追加 | 添加标题 |
| wheel.share | Share the wheel | Çarkı paylaş | Rad teilen | Compartir la ruleta | ルーレットを共有 | 分享转盘 |
| wheel.save | Save the wheel | Çarkı kaydet | Rad speichern | Guardar la ruleta | ルーレットを保存 | 保存转盘 |
| action.save | Save | Kaydet | Speichern | Guardar | 保存 | 保存 |
| saved.title | My wheels | Çarklarım | Meine Räder | Mis ruletas | マイルーレット | 我的转盘 |
| saved.saved | {name} saved in My wheels. | {name} Çarklarım'a kaydedildi. | {name} in „Meine Räder“ gespeichert. | {name} guardada en Mis ruletas. | {name} をマイルーレットに保存しました。 | 已将“{name}”保存到我的转盘。 |
| saved.updated | {name} updated in My wheels. | {name} Çarklarım'da güncellendi. | {name} in „Meine Räder“ aktualisiert. | {name} actualizada en Mis ruletas. | マイルーレットの {name} を更新しました。 | 已更新我的转盘中的“{name}”。 |
| saved.needsTitle | Give the wheel a name to save it. | Kaydetmek için çarka bir ad ver. | Gib dem Rad einen Namen, um es zu speichern. | Ponle un nombre a la ruleta para guardarla. | 保存するにはルーレットに名前を付けてください。 | 请先给转盘起个名字再保存。 |
| saved.full | My wheels holds up to {n} wheels. Delete one to save a new one. | Çarklarım en fazla {n} çark tutar. Yenisini kaydetmek için birini silin. | „Meine Räder“ fasst höchstens {n} Räder. Lösche eines, um ein neues zu speichern. | Mis ruletas guarda hasta {n} ruletas. Elimina una para guardar otra. | マイルーレットに保存できるのは{n}件までです。新しく保存するには1件削除してください。 | 我的转盘最多保存 {n} 个转盘。请先删除一个再保存新的。 |
| saved.storageFailed | Couldn't save in this browser. | Bu tarayıcıda kaydedilemedi. | Konnte in diesem Browser nicht gespeichert werden. | No se pudo guardar en este navegador. | このブラウザに保存できませんでした。 | 无法在此浏览器中保存。 |
| saved.delete | Delete | Sil | Löschen | Eliminar | 削除 | 删除 |
| saved.deleteLabel | Delete {name} | {name} çarkını sil | {name} löschen | Eliminar {name} | {name}を削除 | 删除“{name}” |
| saved.deleted | {name} deleted from My wheels. | {name} Çarklarım'dan silindi. | {name} aus „Meine Räder“ gelöscht. | {name} eliminada de Mis ruletas. | {name} をマイルーレットから削除しました。 | 已从我的转盘中删除“{name}”。 |
| wheel.spin | Spin | Döndür | Drehen | Girar | 回す | 转动 |
| wheel.spinning | Spinning… | Dönüyor… | Dreht sich… | Girando… | 回転中… | 转动中… |
| wheel.shuffle | Shuffle | Karıştır | Mischen | Mezclar | シャッフル | 打乱 |
| wheel.fullscreen | Full screen | Tam Ekran | Vollbild | Pantalla completa | 全画面表示 | 全屏 |
| wheel.fairness | Equal chance per option: {pct}% | Seçenek başına eşit şans: %{pct} | Gleiche Chance pro Option: {pct} % | Probabilidad igual por opción: {pct} % | 各選択肢の確率：{pct}%（均等） | 每个选项机会均等：{pct}% |
| wheel.needTwo | At least two options are needed. | En az iki seçenek gerekir. | Mindestens zwei Optionen sind nötig. | Se necesitan al menos dos opciones. | 選択肢は2つ以上必要です。 | 至少需要两个选项。 |

## Seçenek listesi

| key | en | tr | de | es | ja | zh-CN |
| --- | --- | --- | --- | --- | --- | --- |
| list.title | Options | Seçenekler | Optionen | Opciones | 選択肢 | 选项 |
| list.count | {n} options | {n} seçenek | {n} Optionen | {n} opciones | {n}件 | {n} 个选项 |
| list.edit | Edit | Düzenle | Bearbeiten | Editar | 編集 | 编辑 |
| list.delete | Delete option | Seçeneği sil | Option löschen | Eliminar opción | 選択肢を削除 | 删除选项 |
| list.autoRemove | Remove the winner from the wheel automatically | Kazananı çarktan otomatik çıkar | Gewinner nach dem Drehen automatisch entfernen | Quitar al ganador de la ruleta automáticamente | 当選した選択肢を自動的に外す | 自动移除获胜选项 |
| list.confetti | Confetti on result | Sonuç konfeti kutlaması | Konfetti bei Ergebnis | Confeti al mostrar el resultado | 結果に紙吹雪を表示 | 结果时显示彩纸 |

## Ekleme ve içe aktarma

| key | en | tr | de | es | ja | zh-CN |
| --- | --- | --- | --- | --- | --- | --- |
| input.placeholder | Add an option (e.g. Pizza, Central Park…) | Yeni seçenek ekle (ör. Lahmacun, Kadıköy…) | Option hinzufügen (z. B. Pizza, Stadtpark …) | Añade una opción (p. ej. Pizza, Retiro…) | 選択肢を追加（例：ピザ、公園…） | 添加选项（例如：披萨、中央公园…） |
| input.add | Add | Ekle | Hinzufügen | Añadir | 追加 | 添加 |
| input.empty | Please enter a name. | Lütfen bir ad yazın. | Bitte gib einen Namen ein. | Escribe un nombre, por favor. | 名前を入力してください。 | 请输入名称。 |
| input.duplicate | This option is already in the list. | Bu seçenek zaten listede. | Diese Option ist bereits in der Liste. | Esta opción ya está en la lista. | この選択肢はすでにリストにあります。 | 该选项已在列表中。 |
| input.max | You can add up to {n} options. | En fazla {n} seçenek ekleyebilirsiniz. | Du kannst bis zu {n} Optionen hinzufügen. | Puedes añadir hasta {n} opciones. | 選択肢は最大{n}件まで追加できます。 | 最多可添加 {n} 个选项。 |
| input.maxLength | Up to 60 characters. | Seçenek en fazla 60 karakter olabilir. | Höchstens 60 Zeichen. | Máximo 60 caracteres. | 60文字以内で入力してください。 | 最多 60 个字符。 |
| import.button | Bulk add / import CSV & Excel | Toplu Ekle / CSV & Excel İçe Aktar | Mehrere hinzufügen / CSV & Excel importieren | Añadir varias / importar CSV y Excel | 一括追加 / CSV・Excel から読み込み | 批量添加 / 导入 CSV 和 Excel |
| import.reading | Reading file… | Dosya okunuyor… | Datei wird gelesen… | Leyendo el archivo… | ファイルを読み込んでいます… | 正在读取文件… |
| import.result | {n} new options added, {k} duplicates skipped. | {n} yeni seçenek eklendi, {k} mükerrer kayıt atlandı. | {n} neue Optionen hinzugefügt, {k} Duplikate übersprungen. | {n} opciones nuevas añadidas, {k} duplicados omitidos. | {n}件を追加、{k}件の重複をスキップしました。 | 已添加 {n} 个新选项，跳过 {k} 个重复项。 |
| import.noNew | No new options to add. All names are already in the list. | Eklenecek yeni seçenek yok. Tüm adlar listede zaten var. | Keine neuen Optionen. Alle Namen sind schon in der Liste. | No hay opciones nuevas. Todos los nombres ya están en la lista. | 追加できる新しい選択肢はありません。すべての名前がすでにリストにあります。 | 没有可添加的新选项，所有名称都已在列表中。 |
| import.error | Could not read the file. Choose a CSV, TXT or XLSX file. | Dosya okunamadı. CSV, TXT veya XLSX dosyası seçin. | Die Datei konnte nicht gelesen werden. Wähle eine CSV-, TXT- oder XLSX-Datei. | No se pudo leer el archivo. Elige un archivo CSV, TXT o XLSX. | ファイルを読み込めませんでした。CSV、TXT か XLSX のファイルを選んでください。 | 无法读取文件，请选择 CSV、TXT 或 XLSX 文件。 |
| import.tooLarge | The file is too large. Up to 250 options can be imported. | Dosya çok büyük. En fazla 250 seçenek alınabilir. | Die Datei ist zu groß. Es können höchstens 250 Optionen importiert werden. | El archivo es demasiado grande. Se pueden importar hasta 250 opciones. | ファイルが大きすぎます。取り込めるのは最大250件です。 | 文件太大，最多可导入 250 个选项。 |

## Eylemler ve ortak metinler

| key | en | tr | de | es | ja | zh-CN |
| --- | --- | --- | --- | --- | --- | --- |
| action.clear | Clear | Temizle | Leeren | Borrar | クリア | 清空 |
| action.examples | Examples | Örnekler | Beispiele | Ejemplos | サンプル | 示例 |
| action.share | Share | Paylaş | Teilen | Compartir | 共有 | 分享 |
| action.loadExamples | Load examples | Örnekleri yükle | Beispiele laden | Cargar ejemplos | サンプルを読み込む | 加载示例 |
| common.cancel | Cancel | Vazgeç | Abbrechen | Cancelar | キャンセル | 取消 |
| common.close | Close (Esc) | Kapat (Esc) | Schließen (Esc) | Cerrar (Esc) | 閉じる（Esc） | 关闭（Esc） |
| common.undo | Undo | Geri al | Rückgängig | Deshacer | 元に戻す | 撤销 |

## Temizle onayı

| key | en | tr | de | es | ja | zh-CN |
| --- | --- | --- | --- | --- | --- | --- |
| clear.title | Delete all options? | Tüm seçenekler silinsin mi? | Alle Optionen löschen? | ¿Eliminar todas las opciones? | すべての選択肢を削除しますか？ | 要删除所有选项吗？ |
| clear.body | This can't be undone. You can load the examples again later. | Bu işlem geri alınamaz. Örnek listeyi daha sonra yeniden yükleyebilirsiniz. | Das lässt sich nicht rückgängig machen. Die Beispiele kannst du später wieder laden. | Esto no se puede deshacer. Puedes volver a cargar los ejemplos más tarde. | この操作は元に戻せません。サンプルはあとで再読み込みできます。 | 此操作无法撤销。之后可以重新加载示例。 |
| clear.confirm | Yes, clear | Evet, temizle | Ja, leeren | Sí, borrar | はい、クリアする | 是，清空 |

## Boş durum ve ilk açılış

| key | en | tr | de | es | ja | zh-CN |
| --- | --- | --- | --- | --- | --- | --- |
| empty.title | Your option list is empty | Seçenek listeniz boş | Deine Optionsliste ist leer | Tu lista de opciones está vacía | 選択肢リストは空です | 选项列表为空 |
| empty.body | Add options above, or load the example list to spin the wheel. | Çarkı döndürmek için yukarıdan yeni seçenekler ekleyin ya da hızlı örnek listeyi yükleyin. | Füge oben Optionen hinzu oder lade die Beispielliste, um das Rad zu drehen. | Añade opciones arriba o carga la lista de ejemplo para girar la ruleta. | 上で選択肢を追加するか、サンプルリストを読み込んでルーレットを回してください。 | 在上方添加选项，或加载示例列表后转动转盘。 |
| onboarding.title | Build your own list | Kendi listenizi oluşturun | Erstelle deine eigene Liste | Crea tu propia lista | 自分のリストを作ろう | 创建你自己的列表 |
| onboarding.body | The example list is ready. Add options one by one, or import a CSV or Excel file. Your changes stay in this browser. | Örnek liste hazır. Seçenekleri yukarıdan tek tek ekleyebilir ya da CSV / Excel dosyasından içe aktarabilirsiniz. Değişiklikleriniz bu tarayıcıda saklanır. | Die Beispielliste ist fertig. Füge Optionen einzeln hinzu oder importiere eine CSV- oder Excel-Datei. Deine Änderungen bleiben in diesem Browser. | La lista de ejemplo está lista. Añade opciones una a una o importa un archivo CSV o Excel. Tus cambios se quedan en este navegador. | サンプルリストの準備ができました。選択肢を1つずつ追加するか、CSV・Excel ファイルから読み込めます。変更はこのブラウザにのみ保存されます。 | 示例列表已准备好。您可以逐个添加选项，也可以导入 CSV 或 Excel 文件。更改仅保存在此浏览器中。 |
| onboarding.gotIt | Got it | Anladım | Verstanden | Entendido | わかりました | 知道了 |
| onboarding.removeExamples | Remove examples | Örnekleri kaldır | Beispiele entfernen | Quitar ejemplos | サンプルを削除 | 移除示例 |
| input.counter | {n}/{max} | {n}/{max} | {n}/{max} | {n}/{max} | {n}/{max} | {n}/{max} |

## Sonuç penceresi

| key | en | tr | de | es | ja | zh-CN |
| --- | --- | --- | --- | --- | --- | --- |
| result.badge | Kurala result | Kurala Sonucu | Kurala-Ergebnis | Resultado de Kurala | Kurala の結果 | Kurala 结果 |
| result.title | Decided! | Karar Verildi! | Entschieden! | ¡Decidido! | 決まりました！ | 已决定！ |
| result.detail | Picked from {n} options, each with a {pct}% chance. | {n} seçenek arasından %{pct} eşit şans oranıyla seçildi. | Aus {n} Optionen mit je {pct} % Chance gewählt. | Elegida entre {n} opciones, cada una con un {pct} % de probabilidad. | {n}件の選択肢から、各{pct}%の確率で選ばれました。 | 从 {n} 个选项中选出，每个选项机会均为 {pct}%。 |
| result.body | Done. You can remove the winner from the list or spin again. | Seçim tamamlandı. Kazananı listeden çıkarabilir veya yeni bir tur başlatabilirsiniz. | Fertig. Du kannst den Gewinner aus der Liste entfernen oder noch einmal drehen. | Listo. Puedes quitar al ganador de la lista o girar de nuevo. | 決まりました。当選した選択肢をリストから外すか、もう一度回せます。 | 已完成。您可以将获胜选项移出列表，或再转一次。 |
| result.spinAgain | Spin again | Tekrar Çevir | Erneut drehen | Girar de nuevo | もう一度回す | 再转一次 |
| result.remove | Remove from list | Listeden Çıkar | Aus der Liste entfernen | Quitar de la lista | リストから外す | 从列表移除 |
| result.copy | Share / copy result | Sonucu Paylaş / Kopyala | Ergebnis teilen / kopieren | Compartir / copiar resultado | 結果を共有 / コピー | 分享 / 复制结果 |

## Paylaşım

| key | en | tr | de | es | ja | zh-CN |
| --- | --- | --- | --- | --- | --- | --- |
| share.copied | Link copied! Share it with your friends. | Bağlantı panoya kopyalandı! Arkadaşlarınızla paylaşabilirsiniz. | Link kopiert! Teile ihn mit deinen Freunden. | ¡Enlace copiado! Compártelo con tus amigos. | リンクをコピーしました。友だちと共有できます。 | 链接已复制！快分享给朋友吧。 |
| share.failed | Couldn't copy. Copy the link from the box under the Share button. | Kopyalanamadı. Bağlantıyı Paylaş düğmesinin altındaki alandan kopyalayın. | Kopieren nicht möglich. Kopiere den Link aus dem Feld unter der Schaltfläche „Teilen“. | No se pudo copiar. Copia el enlace desde el campo debajo del botón Compartir. | コピーできませんでした。「共有」ボタンの下の欄からリンクをコピーしてください。 | 复制失败，请从“分享”按钮下方的框中复制链接。 |
| share.tooLong | The list is too long for a link. Use fewer options. | Liste bağlantıya sığmayacak kadar uzun. Seçenek sayısını azaltın. | Die Liste ist zu lang für einen Link. Verwende weniger Optionen. | La lista es demasiado larga para un enlace. Usa menos opciones. | リストが長すぎてリンクに収まりません。選択肢を減らしてください。 | 列表太长，无法生成链接。请减少选项。 |
| share.opened | This wheel was opened from a link. Your changes are saved only in this browser. | Bu çark bağlantıdan açıldı. Değişiklikleriniz yalnızca bu tarayıcıda saklanır. | Dieses Rad wurde über einen Link geöffnet. Deine Änderungen werden nur in diesem Browser gespeichert. | Esta ruleta se abrió desde un enlace. Tus cambios solo se guardan en este navegador. | このルーレットはリンクから開かれました。変更はこのブラウザにのみ保存されます。 | 此转盘通过链接打开。您的更改仅保存在此浏览器中。 |

## Hazır şablonlar

| key | en | tr | de | es | ja | zh-CN |
| --- | --- | --- | --- | --- | --- | --- |
| templates.title | Ready-made lists | Hazır Şablonlar | Fertige Vorlagen | Listas predefinidas | テンプレート | 现成模板 |
| templates.intro | Pick a list and we'll add its options. | Bir şablon seçin; seçenekleri listenize ekleyelim. | Wähle eine Vorlage, dann fügen wir ihre Optionen hinzu. | Elige una lista y añadiremos sus opciones. | リストを選ぶと、その選択肢を追加します。 | 选择一个模板，我们会把它的选项添加到列表中。 |
| templates.use | Use this list | Bu şablonu kullan | Diese Vorlage verwenden | Usar esta lista | このリストを使う | 使用此模板 |
| templates.howAdd | How should we add it? | Şablon nasıl eklensin? | Wie soll die Vorlage hinzugefügt werden? | ¿Cómo quieres añadirla? | どのように追加しますか？ | 如何添加？ |
| templates.addToList | Add to list | Listeye ekle | Zur Liste hinzufügen | Añadir a la lista | リストに追加 | 添加到列表 |
| templates.replace | Replace current list | Mevcut listenin yerine koy | Aktuelle Liste ersetzen | Reemplazar la lista actual | 現在のリストを置き換える | 替换当前列表 |
| templates.loaded | {name} loaded: {n} options. | {name} şablonu yüklendi: {n} seçenek. | {name} geladen: {n} Optionen. | {name} cargada: {n} opciones. | {name} を読み込みました（{n}件）。 | 已加载“{name}”：{n} 个选项。 |
| templates.customize | Replace the placeholder names with your own. | Yer tutucu adları kendi adlarınızla değiştirin. | Ersetze die Platzhalter durch eigene Namen. | Sustituye los nombres de ejemplo por los tuyos. | 仮の名前を実際の名前に変えてください。 | 请把占位名称换成你自己的名字。 |
| templates.shareLabel | Share {name} | {name} şablonunu paylaş | {name} teilen | Compartir {name} | {name}を共有 | 分享“{name}” |
| templates.shareFailed | Couldn't copy. Copy this link: {link} | Kopyalanamadı. Bu bağlantıyı kopyalayın: {link} | Kopieren nicht möglich. Kopiere diesen Link: {link} | No se pudo copiar. Copia este enlace: {link} | コピーできませんでした。このリンクをコピーしてください：{link} | 复制失败，请复制此链接：{link} |

## Geçmiş sonuçlar

| key | en | tr | de | es | ja | zh-CN |
| --- | --- | --- | --- | --- | --- | --- |
| history.title | Past results | Geçmiş Sonuçlar | Frühere Ergebnisse | Resultados anteriores | 過去の結果 | 历史结果 |
| history.count | {n} records | {n} kayıt | {n} Einträge | {n} registros | {n}件 | {n} 条记录 |
| history.limit | Up to 50 records are kept. | En fazla 50 kayıt tutulur. | Es werden höchstens 50 Einträge gespeichert. | Se guardan hasta 50 registros. | 最大50件まで保存されます。 | 最多保存 50 条记录。 |
| history.emptyTitle | No results yet | Henüz sonuç yok | Noch keine Ergebnisse | Aún no hay resultados | まだ結果はありません | 还没有结果 |
| history.emptyBody | Results will appear here after you spin the wheel. | Çarkı döndürdüğünüzde sonuçlar burada görünür. | Ergebnisse erscheinen hier, nachdem du das Rad gedreht hast. | Los resultados aparecerán aquí cuando gires la ruleta. | ルーレットを回すと、結果がここに表示されます。 | 转动转盘后，结果会显示在这里。 |
| history.clear | Clear history | Geçmişi temizle | Verlauf löschen | Borrar historial | 履歴を消去 | 清空历史 |
| history.clearTitle | Delete history? | Geçmiş silinsin mi? | Verlauf löschen? | ¿Borrar el historial? | 履歴を削除しますか？ | 要删除历史记录吗？ |
| history.clearConfirm | Yes, delete | Evet, sil | Ja, löschen | Sí, borrar | はい、削除する | 是，删除 |
| history.storageError | History can't be saved in this browser. | Geçmiş bu tarayıcıda kaydedilemiyor. | Der Verlauf kann in diesem Browser nicht gespeichert werden. | No se puede guardar el historial en este navegador. | このブラウザでは履歴を保存できません。 | 无法在此浏览器中保存历史记录。 |

## Bildirimler (toast)

| key | en | tr | de | es | ja | zh-CN |
| --- | --- | --- | --- | --- | --- | --- |
| toast.removed | Option removed from the list. | Seçenek listeden çıkarıldı. | Option aus der Liste entfernt. | Opción quitada de la lista. | 選択肢をリストから外しました。 | 已从列表移除选项。 |
| toast.cleared | List cleared. | Liste silindi. | Liste geleert. | Lista borrada. | リストをクリアしました。 | 列表已清空。 |
| toast.examplesLoaded | Example list loaded. | Örnek liste yüklendi. | Beispielliste geladen. | Lista de ejemplo cargada. | サンプルリストを読み込みました。 | 示例列表已加载。 |
| toast.deleted | Option deleted. | Seçenek silindi. | Option gelöscht. | Opción eliminada. | 選択肢を削除しました。 | 选项已删除。 |

## Uygulama ekleri (kod tarafından kullanılır)

| key | en | tr | de | es | ja | zh-CN |
| --- | --- | --- | --- | --- | --- | --- |
| app.tagline | Pick one, fairly | Adil bir seçim yap | Triff eine faire Wahl | Elige con justicia | 公平に選びましょう | 公平地做出选择 |
| option.added | Option added. | Seçenek eklendi. | Option hinzugefügt. | Opción añadida. | 選択肢を追加しました。 | 已添加选项。 |
| import.hint | Names in the first column are used. A header row is skipped. | İlk sütundaki adlar alınır. Üst satır başlıksa atlanır. | Die Namen in der ersten Spalte werden übernommen. Eine Kopfzeile wird übersprungen. | Se usan los nombres de la primera columna. Si la primera fila es un encabezado, se omite. | 最初の列の名前を使います。先頭行が見出しの場合は飛ばします。 | 使用第一列中的名称。如果首行是标题，则会被跳过。 |
| import.overflow | {n} did not fit (limit {max}). | {n} sığmadı (en fazla {max}). | {n} passten nicht (Maximum {max}). | {n} no cupieron (máximo {max}). | {n}件は入りませんでした（上限{max}件）。 | {n} 个无法容纳（上限 {max} 个）。 |
| import.unsupported | Supported files: .csv, .txt and .xlsx. | Desteklenen dosyalar: .csv, .txt ve .xlsx. | Unterstützte Dateien: .csv, .txt und .xlsx. | Archivos compatibles: .csv, .txt y .xlsx. | 対応ファイル：.csv、.txt、.xlsx | 支持的文件：.csv、.txt 和 .xlsx。 |
| examples.confirm | Replace the current options with the examples? | Mevcut seçenekler örneklerle değiştirilsin mi? | Aktuelle Optionen durch die Beispiele ersetzen? | ¿Reemplazar las opciones actuales por los ejemplos? | 現在の選択肢をサンプルで置き換えますか？ | 要用示例替换当前选项吗？ |
| share.prompt | Copy the link: | Bağlantıyı kopyalayın: | Link kopieren: | Copia el enlace: | リンクをコピーしてください： | 请复制链接： |
| common.closeButton | Close | Kapat | Schließen | Cerrar | 閉じる | 关闭 |
| action.addOption | Add option | Seçenek ekle | Option hinzufügen | Añadir opción | 選択肢を追加 | 添加选项 |

## Ek metinler

| key | en | tr | de | es | ja | zh-CN |
| --- | --- | --- | --- | --- | --- | --- |
| wheel.ready | Ready | Hazır | Bereit | Listo | 準備完了 | 就绪 |
| result.copied | Result copied. | Sonuç kopyalandı. | Ergebnis kopiert. | Resultado copiado. | 結果をコピーしました。 | 结果已复制。 |
| history.clearBody | This can't be undone. | Bu işlem geri alınamaz. | Das lässt sich nicht rückgängig machen. | Esto no se puede deshacer. | この操作は元に戻せません。 | 此操作无法撤销。 |
| history.chance | {n} options · {pct}% | {n} seçenek · %{pct} | {n} Optionen · {pct} % | {n} opciones · {pct} % | {n}件 · {pct}% | {n} 个选项 · {pct}% |
| examples.body | Your current list will be replaced. This can't be undone. | Mevcut liste değiştirilir. Bu işlem geri alınamaz. | Deine aktuelle Liste wird ersetzt. Das lässt sich nicht rückgängig machen. | Tu lista actual se reemplazará. Esto no se puede deshacer. | 現在のリストは置き換えられます。この操作は元に戻せません。 | 当前列表将被替换，此操作无法撤销。 |

## Reklam alanları

| key | en | tr | de | es | ja | zh-CN |
| --- | --- | --- | --- | --- | --- | --- |
| ads.label | Advertisement | Reklam | Werbung | Publicidad | 広告 | 广告 |
| ads.devtoolbox.title | DevToolbox | DevToolbox | DevToolbox | DevToolbox | DevToolbox | DevToolbox |
| ads.devtoolbox.text | Free tools for developers. | Geliştiriciler için ücretsiz araçlar. | Kostenlose Werkzeuge für Entwickler. | Herramientas gratuitas para desarrolladores. | 開発者のための無料ツール。 | 面向开发者的免费工具。 |
| ads.devtoolbox.cta | Open DevToolbox | DevToolbox'ı aç | DevToolbox öffnen | Abrir DevToolbox | DevToolboxを開く | 打开 DevToolbox |
| ads.vento.title | Vento | Vento | Vento | Vento | Vento | Vento |
| ads.vento.text | Another app from the same creator. | Aynı geliştiricinin başka bir uygulaması. | Eine weitere App desselben Entwicklers. | Otra aplicación del mismo creador. | 同じ開発者の別のアプリ。 | 同一开发者的另一款应用。 |
| ads.vento.cta | Open Vento | Vento'yu aç | Vento öffnen | Abrir Vento | Ventoを開く | 打开 Vento |

## Çerez onayı

| key | en | tr | de | es | ja | zh-CN |
| --- | --- | --- | --- | --- | --- | --- |
| consent.title | Cookies for ads | Reklam çerezleri | Cookies für Werbung | Cookies para anuncios | 広告用のCookie | 广告 Cookie |
| consent.body | We use Google AdSense to show ads. Google may set cookies for this. Your answer is saved in this browser; you can change it by clearing this site's data. | Reklam göstermek için Google AdSense kullanıyoruz. Google bunun için çerez yerleştirebilir. Cevabınız bu tarayıcıda saklanır; site verilerini temizleyerek değiştirebilirsiniz. | Für Werbung nutzen wir Google AdSense. Google kann dafür Cookies setzen. Deine Antwort wird in diesem Browser gespeichert; du kannst sie ändern, indem du die Website-Daten löschst. | Para mostrar anuncios usamos Google AdSense. Google puede guardar cookies para ello. Tu respuesta se guarda en este navegador; puedes cambiarla borrando los datos del sitio. | 広告の表示にはGoogle AdSenseを使用します。そのためGoogleがCookieを設定する場合があります。回答はこのブラウザに保存され、サイトのデータを削除すると変更できます。 | 我们使用 Google AdSense 显示广告，Google 可能会为此设置 Cookie。您的选择保存在此浏览器中；清除本站数据即可更改。 |
| consent.accept | Accept | Kabul et | Akzeptieren | Aceptar | 同意する | 同意 |
| consent.decline | Decline | Reddet | Ablehnen | Rechazar | 拒否 | 拒绝 |

## Kura çekme sayfası

| key | en | tr | de | es | ja | zh-CN |
| --- | --- | --- | --- | --- | --- | --- |
| draw.nav | Name draw | Kura Çek | Auslosung | Sorteo | 抽選 | 抽签 |
| draw.title | Name draw | Kura Çekme | Namen auslosen | Sorteo de nombres | 名前の抽選 | 姓名抽签 |
| draw.intro | Paste the names, choose how many winners and reserves you need, and draw. Every entry has the same chance. | Adları yapıştırın, kaç asıl ve yedek kazanan istediğinizi seçin, kurayı çekin. Her katılımın şansı eşittir. | Namen einfügen, Anzahl der Gewinner und Ersatzgewinner wählen und auslosen. Jeder Eintrag hat dieselbe Chance. | Pega los nombres, elige cuántos ganadores y suplentes necesitas y haz el sorteo. Cada entrada tiene la misma probabilidad. | 名前を貼り付け、当選者と補欠の人数を選んで抽選します。どのエントリーも確率は同じです。 | 粘贴名单，选择中签人数和候补人数，然后抽签。每个条目的机会均等。 |
| draw.name | Name of the draw | Kuranın adı | Name der Auslosung | Nombre del sorteo | 抽選の名前 | 抽签名称 |
| draw.namePlaceholder | E.g. New Year giveaway | Ör. Yılbaşı çekilişi | Z. B. Neujahrsverlosung | Ej.: Sorteo de Año Nuevo | 例：新年プレゼント企画 | 例如：新年抽奖 |
| draw.names | Participants | Katılımcılar | Teilnehmende | Participantes | 参加者 | 参与者 |
| draw.namesHint | Write one name per line. | Her satıra bir ad yazın. | Schreib einen Namen pro Zeile. | Escribe un nombre por línea. | 1行に1名ずつ入力してください。 | 每行填写一个名字。 |
| draw.import | Import CSV, TXT or Excel | CSV, TXT veya Excel'den al | CSV, TXT oder Excel importieren | Importar CSV, TXT o Excel | CSV・TXT・Excelを読み込む | 导入 CSV、TXT 或 Excel |
| draw.imported | {n} names added. | {n} ad eklendi. | {n} Namen hinzugefügt. | {n} nombres añadidos. | {n}件の名前を追加しました。 | 已添加 {n} 个名字。 |
| draw.importEmpty | There are no names in the file. | Dosyada ad bulunamadı. | Die Datei enthält keine Namen. | El archivo no contiene nombres. | ファイルに名前がありません。 | 文件中没有名字。 |
| draw.loadSaved | Take the list from My wheels | Listeyi Çarklarım'dan al | Liste aus „Meine Räder“ übernehmen | Tomar la lista de Mis ruletas | マイルーレットからリストを使う | 从我的转盘载入名单 |
| draw.chooseSaved | Choose a wheel | Bir çark seçin | Rad auswählen | Elige una ruleta | ルーレットを選択 | 选择转盘 |
| draw.loaded | {name} loaded. | {name} yüklendi. | {name} geladen. | {name} cargada. | {name} を読み込みました。 | 已载入“{name}”。 |
| draw.removeRepeats | Remove repeated names | Tekrar edenleri sil | Doppelte Namen entfernen | Quitar nombres repetidos | 重複する名前を除く | 去除重复名字 |
| draw.removeRepeatsHint | When this is off, a name has one chance for every line it is on, but it can win only once. | Kapalıyken bir ad, yazıldığı her satır için bir şans alır ama yalnız bir kez kazanabilir. | Ist dies aus, hat ein Name pro Zeile eine Chance, kann aber nur einmal gewinnen. | Si está desactivado, un nombre tiene una oportunidad por cada línea, pero solo puede ganar una vez. | オフの場合、名前は記載された行数分のチャンスを持ちますが、当選は1回のみです。 | 关闭时，名字每出现一行就有一次机会，但只能中签一次。 |
| draw.count | People in the draw: {n} | Kuraya katılan: {n} kişi | Teilnehmende an der Auslosung: {n} | Personas en el sorteo: {n} | 抽選の参加者：{n}名 | 参与抽签：{n} 人 |
| draw.repeatsRemoved | Repeated lines removed: {n} | Silinen tekrar: {n} satır | Entfernte doppelte Zeilen: {n} | Líneas repetidas eliminadas: {n} | 除いた重複行：{n}行 | 已去除重复行：{n} 行 |
| draw.repeatsKept | Extra chances from repeated lines: {n} | Tekrar eden satırlardan gelen ek şans: {n} | Zusätzliche Chancen durch doppelte Zeilen: {n} | Oportunidades extra por líneas repetidas: {n} | 重複行による追加チャンス：{n} | 重复行带来的额外机会：{n} |
| draw.winners | Winners | Asıl kazananlar | Gewinner | Ganadores | 当選者 | 中签者 |
| draw.reserves | Reserves | Yedek kazananlar | Ersatzgewinner | Suplentes | 補欠 | 候补 |
| draw.button | Draw | Kurayı çek | Auslosen | Sortear | 抽選する | 开始抽签 |
| draw.again | Draw again | Yeniden çek | Neu auslosen | Sortear de nuevo | もう一度抽選 | 重新抽签 |
| draw.needNames | Add the names first. | Önce adları ekleyin. | Füge zuerst Namen hinzu. | Primero añade los nombres. | 先に名前を追加してください。 | 请先添加名字。 |
| draw.notEnough | This many winners and reserves needs at least {n} different names. | Bu kadar asıl ve yedek kazanan için en az {n} farklı ad gerekir. | Für so viele Gewinner und Ersatzgewinner sind mindestens {n} verschiedene Namen nötig. | Para tantos ganadores y suplentes hacen falta al menos {n} nombres distintos. | この人数を選ぶには、異なる名前が{n}件以上必要です。 | 选出这么多中签者和候补至少需要 {n} 个不同的名字。 |
| draw.result | Draw result | Kura sonucu | Ergebnis der Auslosung | Resultado del sorteo | 抽選結果 | 抽签结果 |
| draw.resultEmpty | Winners and reserves will appear here. | Asıl ve yedek kazananlar burada görünür. | Gewinner und Ersatzgewinner erscheinen hier. | Los ganadores y suplentes aparecerán aquí. | 当選者と補欠がここに表示されます。 | 中签者和候补将显示在这里。 |
| draw.redrawn | New result drawn. The earlier one can still be put back. | Yeni sonuç çekildi. Önceki sonuç geri alınabilir. | Neu ausgelost. Das vorige Ergebnis lässt sich zurückholen. | Nuevo resultado. Aún puedes recuperar el anterior. | 新しい結果を抽選しました。前の結果に戻すこともできます。 | 已重新抽签，仍可恢复之前的结果。 |
| draw.shareCard | Share the result card | Sonuç kartını paylaş | Ergebniskarte teilen | Compartir la tarjeta | 結果カードを共有 | 分享结果卡片 |
| draw.downloadCard | Download the result card | Sonuç kartını indir | Ergebniskarte herunterladen | Descargar la tarjeta | 結果カードをダウンロード | 下载结果卡片 |
| draw.copyText | Copy as text | Metin olarak kopyala | Als Text kopieren | Copiar como texto | テキストをコピー | 复制为文字 |
| draw.cardAlt | Result card with the names above | Yukarıdaki adların yazdığı sonuç kartı | Ergebniskarte mit den Namen oben | Tarjeta con los nombres de arriba | 上記の名前が載った結果カード | 包含以上名字的结果卡片 |
| draw.cardNote | The card is made in your browser. The names go only where you send the picture. | Kart tarayıcınızda hazırlanır. Adlar yalnız sizin resmi gönderdiğiniz yere gider. | Die Karte entsteht in deinem Browser. Die Namen gehen nur dorthin, wohin du das Bild schickst. | La tarjeta se crea en tu navegador. Los nombres solo llegan a donde envíes la imagen. | カードはブラウザ内で作成されます。名前は画像を送った相手にのみ届きます。 | 卡片在您的浏览器中生成。名字只会随您发送的图片传出。 |
| draw.cardFailed | The card could not be made. You can copy the result as text. | Kart hazırlanamadı. Sonucu metin olarak kopyalayabilirsiniz. | Die Karte konnte nicht erstellt werden. Du kannst das Ergebnis als Text kopieren. | No se pudo crear la tarjeta. Puedes copiar el resultado como texto. | カードを作成できませんでした。結果をテキストでコピーできます。 | 无法生成卡片。您可以将结果复制为文字。 |
| draw.copyFailed | Couldn't copy. Use the result card instead. | Kopyalanamadı. Sonuç kartını kullanabilirsiniz. | Kopieren fehlgeschlagen. Nutze stattdessen die Ergebniskarte. | No se pudo copiar. Usa la tarjeta de resultado. | コピーできませんでした。結果カードをご利用ください。 | 无法复制。请改用结果卡片。 |
| draw.howTitle | How to draw names | Kura nasıl çekilir? | So funktioniert die Auslosung | Cómo hacer el sorteo | 抽選のやり方 | 如何抽签 |
| draw.how1 | Paste the list or import it from a CSV, TXT or Excel file. | Listeyi yapıştırın ya da CSV, TXT veya Excel dosyasından alın. | Füge die Liste ein oder importiere sie aus einer CSV-, TXT- oder Excel-Datei. | Pega la lista o impórtala de un archivo CSV, TXT o Excel. | リストを貼り付けるか、CSV・TXT・Excelファイルから読み込みます。 | 粘贴名单，或从 CSV、TXT 或 Excel 文件导入。 |
| draw.how2 | Choose the number of winners and reserves. | Asıl ve yedek kazanan sayısını seçin. | Wähle die Zahl der Gewinner und Ersatzgewinner. | Elige el número de ganadores y suplentes. | 当選者と補欠の人数を選びます。 | 选择中签人数和候补人数。 |
| draw.how3 | Draw, then share the result card or copy the result as text. | Kurayı çekin, sonra sonuç kartını paylaşın ya da sonucu metin olarak kopyalayın. | Lose aus und teile dann die Ergebniskarte oder kopiere das Ergebnis als Text. | Haz el sorteo y comparte la tarjeta o copia el resultado como texto. | 抽選して、結果カードを共有するか、結果をテキストでコピーします。 | 抽签后，分享结果卡片或将结果复制为文字。 |
| draw.faqTitle | Questions and answers | Sık sorulan sorular | Fragen und Antworten | Preguntas frecuentes | よくある質問 | 常见问题 |
| draw.q1 | Is the draw fair? | Kura adil mi? | Ist die Auslosung fair? | ¿Es justo el sorteo? | 抽選は公平ですか？ | 抽签公平吗？ |
| draw.a1 | Yes. The names are picked with your browser's secure random numbers, and no place in the list has an advantage. | Evet. Adlar, tarayıcınızın güvenli rastgele sayılarıyla seçilir ve listedeki hiçbir sıra avantaj sağlamaz. | Ja. Die Namen werden mit den sicheren Zufallszahlen deines Browsers gezogen, und kein Platz in der Liste ist im Vorteil. | Sí. Los nombres se eligen con los números aleatorios seguros de tu navegador y ningún puesto de la lista tiene ventaja. | はい。ブラウザの安全な乱数で名前を選ぶため、リスト内の位置による有利不利はありません。 | 公平。名字由您浏览器的安全随机数选出，在名单中的位置不会带来任何优势。 |
| draw.q2 | What is a reserve for? | Yedek kazanan ne işe yarar? | Wozu dient ein Ersatzgewinner? | ¿Para qué sirve un suplente? | 補欠は何のためですか？ | 候补有什么用？ |
| draw.a2 | If a winner can't be reached or gives up, the first reserve takes the place. Reserves are drawn in order, after the winners. | Asıl kazananlardan biri ulaşılamaz ya da vazgeçerse yerine ilk yedek geçer. Yedekler, asıl kazananlardan sonra sırayla çekilir. | Ist ein Gewinner nicht erreichbar oder verzichtet, rückt der erste Ersatzgewinner nach. Sie werden nach den Gewinnern der Reihe nach gezogen. | Si no se puede contactar con un ganador o este renuncia, el primer suplente ocupa su lugar. Se sortean en orden, después de los ganadores. | 当選者と連絡が取れない場合や辞退した場合、最初の補欠が繰り上がります。補欠は当選者の後に順番に選ばれます。 | 如果中签者联系不上或放弃，由第一位候补递补。候补在中签者之后按顺序抽出。 |
| draw.q3 | Are the names sent anywhere? | Adlar bir yere gönderiliyor mu? | Werden die Namen irgendwohin gesendet? | ¿Se envían los nombres a algún sitio? | 名前はどこかに送信されますか？ | 名字会被发送到其他地方吗？ |
| draw.a3 | No. The list, the result and the card stay in this browser. The card leaves it only when you share it. | Hayır. Liste, sonuç ve kart bu tarayıcıda kalır. Kart, ancak siz paylaşınca tarayıcıdan çıkar. | Nein. Liste, Ergebnis und Karte bleiben in diesem Browser. Die Karte verlässt ihn nur, wenn du sie teilst. | No. La lista, el resultado y la tarjeta se quedan en este navegador. La tarjeta solo sale cuando la compartes. | いいえ。リスト、結果、カードはこのブラウザ内に残ります。カードは共有したときだけ外部に出ます。 | 不会。名单、结果和卡片都留在此浏览器中。只有在您分享时，卡片才会传出。 |
| draw.q4 | What if someone is on the list twice? | Bir kişi listede iki kez varsa ne olur? | Was, wenn jemand doppelt auf der Liste steht? | ¿Y si alguien está dos veces en la lista? | 同じ人がリストに2回載っている場合は？ | 如果有人在名单中出现两次怎么办？ |
| draw.a4 | Repeated names are removed unless you turn that off. Capital letters make no difference. For two people with the same name, add something that tells them apart. | Siz kapatmadıkça tekrar eden adlar silinir. Büyük ya da küçük harf fark etmez. Aynı adı taşıyan iki kişi varsa onları ayıracak bir bilgi ekleyin. | Doppelte Namen werden entfernt, solange du das nicht ausschaltest. Groß- und Kleinschreibung spielt keine Rolle. Bei zwei Personen mit gleichem Namen ergänze etwas zur Unterscheidung. | Los nombres repetidos se quitan salvo que lo desactives. Las mayúsculas no importan. Si dos personas se llaman igual, añade algo que las distinga. | オフにしない限り、重複する名前は除かれます。大文字と小文字は区別しません。同姓同名の人がいる場合は、区別できる情報を加えてください。 | 除非您关闭此选项，否则重复名字会被去除，不区分大小写。如果两人同名，请添加可以区分的信息。 |
| draw.toWheel | For a quick choice between a few options, spin the wheel | Birkaç seçenek arasında hızlı karar için çarkı çevirin | Für eine schnelle Wahl zwischen wenigen Optionen dreh das Rad | Para elegir rápido entre pocas opciones, gira la ruleta | 少ない選択肢からすぐ決めたいときはルーレットへ | 想在几个选项中快速决定，请使用转盘 |
| draw.fromWheel | Drawing winners from a long list? Use the name draw | Uzun bir listeden kazanan mı seçeceksiniz? Kura çekin | Gewinner aus einer langen Liste? Zur Auslosung | ¿Ganadores de una lista larga? Haz un sorteo | 長いリストから当選者を選ぶなら抽選へ | 要从长名单中选出中签者？请使用抽签 |

## Araç sayfaları

| key | en | tr | de | es | ja | zh-CN |
| --- | --- | --- | --- | --- | --- | --- |
| tools.title | More tools | Diğer araçlar | Weitere Werkzeuge | Más herramientas | その他のツール | 更多工具 |
| tools.toWheel | Make your own wheel | Kendi çarkınızı yapın | Erstelle dein eigenes Rad | Crea tu propia ruleta | 自分のルーレットを作る | 制作自己的转盘 |
| coin.title | Flip a coin | Yazı Tura | Münze werfen | Cara o cruz | コイントス | 抛硬币 |
| coin.intro | Flip a coin and get heads or tails. Both sides have the same chance. | Parayı atın, yazı mı tura mı görün. İki yüzün şansı eşittir. | Wirf eine Münze: Kopf oder Zahl. Beide Seiten haben dieselbe Chance. | Lanza una moneda: cara o cruz. Las dos caras tienen la misma probabilidad. | コインを投げて、表か裏かを決めます。どちらの面も確率は同じです。 | 抛一枚硬币，看是正面还是反面。两面机会均等。 |
| coin.heads | Heads | Tura | Kopf | Cara | 表 | 正面 |
| coin.tails | Tails | Yazı | Zahl | Cruz | 裏 | 反面 |
| coin.flip | Flip the coin | Parayı at | Münze werfen | Lanzar la moneda | コインを投げる | 抛硬币 |
| coin.score | Heads: {h} · Tails: {n} | Tura: {h} · Yazı: {n} | Kopf: {h} · Zahl: {n} | Cara: {h} · Cruz: {n} | 表：{h} · 裏：{n} | 正面：{h} · 反面：{n} |
| coin.reset | Reset the count | Sayacı sıfırla | Zähler zurücksetzen | Reiniciar la cuenta | 回数をリセット | 清零 |
| coin.q1 | Is it really fifty-fifty? | Gerçekten yarı yarıya mı? | Ist es wirklich fünfzig zu fünfzig? | ¿Es realmente cincuenta y cincuenta? | 本当に五分五分ですか？ | 真的是一半一半吗？ |
| coin.a1 | Yes. Every flip uses your browser's secure random numbers, and earlier flips do not change the next one. | Evet. Her atış, tarayıcınızın güvenli rastgele sayılarını kullanır ve önceki atışlar sonrakini değiştirmez. | Ja. Jeder Wurf nutzt die sicheren Zufallszahlen deines Browsers, und frühere Würfe ändern den nächsten nicht. | Sí. Cada lanzamiento usa los números aleatorios seguros de tu navegador, y los anteriores no cambian el siguiente. | はい。毎回ブラウザの安全な乱数を使い、前の結果が次に影響することはありません。 | 是的。每次都使用您浏览器的安全随机数，之前的结果不会影响下一次。 |
| coin.q2 | Which side is heads? | Yazı ve tura hangi yüzdür? | Welche Seite ist Kopf? | ¿Qué lado es la cara? | 表はどちらの面ですか？ | 哪一面是正面？ |
| coin.a2 | Heads is usually the side with a portrait. Tails is the other side. | Tura, portrenin olduğu yüzdür. Yazı, paranın değerinin yazdığı yüzdür. | Kopf ist meist die Seite mit dem Porträt. Zahl ist die Seite mit dem Wert. | La cara suele ser el lado con el retrato. La cruz es el otro lado. | このページでは「表」と「裏」と書かれた面で表します。始める前に、どちらを選ぶか決めてください。 | 本页硬币的两面写着“正面”和“反面”。抛之前先选好一面。 |
| cook.title | What should I cook today? | Bugün Ne Pişirsem? | Was koche ich heute? | ¿Qué cocino hoy? | 今日は何を作る？ | 今天做什么菜？ |
| cook.intro | Spin the wheel for a dinner idea. You can choose a kind of dish first. | Akşama yemek fikri için çarkı çevirin. İsterseniz önce yemek türünü seçin. | Dreh das Rad für eine Essensidee. Du kannst vorher eine Art von Gericht wählen. | Gira la ruleta y obtén una idea para la cena. Puedes elegir antes un tipo de plato. | ルーレットを回して夕食のアイデアを決めましょう。先に料理の種類も選べます。 | 转动转盘，获得晚餐灵感。也可以先选择菜的种类。 |
| cook.kind | Kind of dish | Yemek türü | Art des Gerichts | Tipo de plato | 料理の種類 | 菜的种类 |
| cook.all | All | Hepsi | Alle | Todos | すべて | 全部 |
| cook.soup | Soup | Çorba | Suppe | Sopa | スープ | 汤 |
| cook.meat | Meat and chicken | Et ve tavuk | Fleisch und Hähnchen | Carne y pollo | 肉・鶏肉 | 肉类和鸡肉 |
| cook.vegetable | Vegetables | Sebze | Gemüse | Verduras | 野菜 | 蔬菜 |
| cook.legume | Beans and lentils | Bakliyat | Hülsenfrüchte | Legumbres | 豆料理 | 豆类 |
| cook.grain | Pasta, rice and dough | Makarna, pilav ve hamur işi | Nudeln, Reis und Teig | Pasta, arroz y masa | パスタ・米・粉もの | 面食和米饭 |
| cook.result | Today's dish | Bugünün yemeği | Das Gericht für heute | El plato de hoy | 今日の料理 | 今天的菜 |
| cook.edit | Edit this list in the wheel | Bu listeyi çarkta düzenleyin | Diese Liste im Rad bearbeiten | Editar esta lista en la ruleta | このリストをルーレットで編集 | 在转盘中编辑此清单 |
| cook.q1 | Can I add my own dishes? | Kendi yemeklerimi ekleyebilir miyim? | Kann ich eigene Gerichte hinzufügen? | ¿Puedo añadir mis platos? | 自分の料理を追加できますか？ | 可以添加自己的菜吗？ |
| cook.a1 | Yes. Open the list in the wheel, add or delete dishes, and save it to My wheels in this browser. | Evet. Listeyi çarkta açın, yemek ekleyip silin ve bu tarayıcıda Çarklarım'a kaydedin. | Ja. Öffne die Liste im Rad, füge Gerichte hinzu oder lösche sie und speichere sie in diesem Browser unter „Meine Räder“. | Sí. Abre la lista en la ruleta, añade o elimina platos y guárdala en Mis ruletas en este navegador. | はい。リストをルーレットで開き、料理を追加・削除して、このブラウザのマイルーレットに保存できます。 | 可以。在转盘中打开清单，添加或删除菜品，然后保存到此浏览器的“我的转盘”。 |
| cook.q2 | How is the dish chosen? | Yemek nasıl seçiliyor? | Wie wird das Gericht ausgewählt? | ¿Cómo se elige el plato? | 料理はどのように選ばれますか？ | 菜是怎么选出来的？ |
| cook.a2 | Every dish has a slice of the same size. The slice the wheel stops on is your dish. | Her yemeğin dilimi aynı büyüklüktedir. Çark hangi dilimde durursa o yemek seçilir. | Jedes Gericht hat ein gleich großes Feld. Das Feld, auf dem das Rad stehen bleibt, ist dein Gericht. | Cada plato tiene un sector del mismo tamaño. El sector donde se detiene la ruleta es tu plato. | どの料理も同じ大きさのマスです。ルーレットが止まったマスの料理に決まります。 | 每道菜的扇区大小相同，转盘停在哪个扇区就是哪道菜。 |
| number.title | Random number | Rastgele Sayı | Zufallszahl | Número aleatorio | 乱数ジェネレーター | 随机数 |
| number.intro | Choose a range and how many numbers you need. Every number in the range has the same chance. | Aralığı ve kaç sayı istediğinizi seçin. Aralıktaki her sayının şansı eşittir. | Wähle einen Bereich und wie viele Zahlen du brauchst. Jede Zahl im Bereich hat dieselbe Chance. | Elige un rango y cuántos números necesitas. Cada número del rango tiene la misma probabilidad. | 範囲と必要な個数を選んでください。範囲内のどの数も確率は同じです。 | 选择范围和所需个数。范围内每个数机会均等。 |
| number.min | Smallest | En küçük | Kleinste | Mínimo | 最小 | 最小 |
| number.max | Largest | En büyük | Größte | Máximo | 最大 | 最大 |
| number.count | How many | Kaç sayı | Wie viele | Cuántos | 個数 | 个数 |
| number.unique | No repeats | Aynı sayı tekrar etmesin | Keine Wiederholungen | Sin repeticiones | 重複なし | 不重复 |
| number.pick | Pick a number | Sayı seç | Zahl ziehen | Elegir número | 数を選ぶ | 生成随机数 |
| number.copy | Copy | Kopyala | Kopieren | Copiar | コピー | 复制 |
| number.copyFailed | Couldn't copy. Select the numbers and copy them. | Kopyalanamadı. Sayıları seçip kopyalayabilirsiniz. | Kopieren fehlgeschlagen. Markiere die Zahlen und kopiere sie. | No se pudo copiar. Selecciona los números y cópialos. | コピーできませんでした。数字を選択してコピーしてください。 | 无法复制。请选中数字后复制。 |
| number.badRange | The smallest number can't be larger than the largest. | En küçük sayı, en büyük sayıdan büyük olamaz. | Die kleinste Zahl darf nicht größer als die größte sein. | El mínimo no puede ser mayor que el máximo. | 最小の数は最大の数より大きくできません。 | 最小值不能大于最大值。 |
| number.tooFew | This range has only {n} different numbers. | Bu aralıkta yalnız {n} farklı sayı var. | Dieser Bereich hat nur {n} verschiedene Zahlen. | Este rango solo tiene {n} números distintos. | この範囲には異なる数が{n}個しかありません。 | 此范围内只有 {n} 个不同的数。 |
| number.q1 | Can the smallest and the largest number come up? | En küçük ve en büyük sayı da çıkabilir mi? | Können auch die kleinste und die größte Zahl kommen? | ¿Pueden salir el mínimo y el máximo? | 最小の数と最大の数も出ますか？ | 最小值和最大值也会出现吗？ |
| number.a1 | Yes. Both ends of the range are included. | Evet. Aralığın iki ucu da dahildir. | Ja. Beide Enden des Bereichs gehören dazu. | Sí. Los dos extremos del rango están incluidos. | はい。範囲の両端も含まれます。 | 会。范围的两端都包含在内。 |
| number.q2 | Can I use it for a draw? | Çekiliş için kullanabilir miyim? | Kann ich das für eine Verlosung nutzen? | ¿Sirve para un sorteo? | 抽選に使えますか？ | 可以用来抽奖吗？ |
| number.a2 | Yes, when people have numbers. Turn on “No repeats” to pick several. For a list of names, use the name draw. | Evet, katılımcıların numarası varsa. Birden çok kazanan için “Aynı sayı tekrar etmesin” seçeneğini açın. Ad listesi için Kura Çekme sayfasını kullanın. | Ja, wenn alle eine Nummer haben. Schalte für mehrere Zahlen „Keine Wiederholungen“ ein. Für eine Namensliste nimm die Auslosung. | Sí, si cada persona tiene un número. Activa «Sin repeticiones» para elegir varios. Para una lista de nombres, usa el sorteo de nombres. | はい、参加者に番号がある場合に使えます。複数選ぶときは「重複なし」をオンにしてください。名前のリストには抽選ページをご利用ください。 | 可以，前提是每个人都有编号。选多个数时请打开“不重复”。如果是名单，请使用姓名抽签。 |
| dice.title | Roll dice | Zar At | Würfeln | Lanzar dados | サイコロを振る | 掷骰子 |
| dice.intro | Roll one to six dice and see the total. | Birden altıya kadar zar atın, toplamı görün. | Wirf ein bis sechs Würfel und sieh die Summe. | Lanza de uno a seis dados y mira el total. | 1〜6個のサイコロを振り、合計を確認できます。 | 掷一到六颗骰子，查看总点数。 |
| dice.count | Number of dice | Zar sayısı | Anzahl der Würfel | Número de dados | サイコロの数 | 骰子数量 |
| dice.roll | Roll | Zarları at | Würfeln | Lanzar | 振る | 掷骰子 |
| dice.total | Total: {n} | Toplam: {n} | Summe: {n} | Total: {n} | 合計：{n} | 总点数：{n} |
| dice.q1 | Is every number equally likely? | Her sayının gelme şansı eşit mi? | Ist jede Zahl gleich wahrscheinlich? | ¿Todos los números tienen la misma probabilidad? | どの目も同じ確率で出ますか？ | 每个点数的机会相同吗？ |
| dice.a1 | On one die, yes. Totals are different: with two dice, 7 comes up most often because more pairs add up to it. | Tek zarda evet. Toplamlarda durum farklıdır: iki zarda en sık 7 gelir, çünkü en çok ikili 7 eder. | Bei einem Würfel ja. Bei Summen nicht: Mit zwei Würfeln kommt die 7 am häufigsten, weil die meisten Paare sie ergeben. | En un dado, sí. Con los totales no: con dos dados, el 7 sale más porque más parejas lo suman. | 1個なら同じです。合計は異なり、2個の場合は組み合わせが最も多い7が一番よく出ます。 | 单颗骰子是的。总点数则不同：两颗骰子时 7 最常出现，因为凑成 7 的组合最多。 |
| dice.q2 | Can I use it for board games? | Kutu oyunlarında kullanabilir miyim? | Kann ich das für Brettspiele nutzen? | ¿Sirve para juegos de mesa? | ボードゲームに使えますか？ | 可以用来玩桌游吗？ |
| dice.a2 | Yes. Choose as many dice as the game needs, for example two for backgammon. | Evet. Oyunun istediği kadar zar seçin, örneğin tavla için iki. | Ja. Wähle so viele Würfel, wie das Spiel braucht, zum Beispiel zwei für Backgammon. | Sí. Elige tantos dados como pida el juego, por ejemplo dos para el backgammon. | はい。ゲームに必要な数を選んでください。たとえばバックギャモンなら2個です。 | 可以。按游戏需要选择骰子数量，例如双陆棋用两颗。 |
| yesno.title | Yes or no wheel | Evet Hayır Çarkı | Ja-oder-Nein-Rad | Ruleta de sí o no | はい・いいえルーレット | 是或否转盘 |
| yesno.intro | Ask your question and spin. The wheel answers yes or no. | Sorunuzu sorun, çarkı çevirin. Çark evet ya da hayır der. | Stell deine Frage und dreh. Das Rad antwortet mit Ja oder Nein. | Haz tu pregunta y gira. La ruleta responde sí o no. | 質問を決めて回してください。「はい」か「いいえ」で答えます。 | 提出问题并转动转盘，它会回答是或否。 |
| yesno.question | Your question | Sorunuz | Deine Frage | Tu pregunta | 質問 | 您的问题 |
| yesno.placeholder | E.g. Shall we go out tonight? | Ör. Bu akşam dışarı çıkalım mı? | Z. B. Gehen wir heute Abend aus? | Ej.: ¿Salimos esta noche? | 例：今夜は出かける？ | 例如：今晚出去吗？ |
| yesno.yes | Yes | Evet | Ja | Sí | はい | 是 |
| yesno.no | No | Hayır | Nein | No | いいえ | 否 |
| yesno.maybe | Maybe | Belki | Vielleicht | Quizás | たぶん | 也许 |
| yesno.addMaybe | Add “Maybe” | “Belki” de olsun | „Vielleicht“ hinzufügen | Añadir «Quizás» | 「たぶん」も加える | 加入“也许” |
| yesno.answer | Answer | Cevap | Antwort | Respuesta | 答え | 答案 |
| yesno.q1 | Do yes and no have the same chance? | Evet ile hayırın şansı eşit mi? | Haben Ja und Nein dieselbe Chance? | ¿Sí y no tienen la misma probabilidad? | 「はい」と「いいえ」の確率は同じですか？ | 是和否的机会相同吗？ |
| yesno.a1 | Yes. Each answer has the same number of slices, and all slices are the same size. | Evet. Her cevabın dilim sayısı aynıdır ve bütün dilimler eşit büyüklüktedir. | Ja. Jede Antwort hat gleich viele Felder, und alle Felder sind gleich groß. | Sí. Cada respuesta tiene el mismo número de sectores, y todos son iguales. | はい。どの答えもマスの数が同じで、すべてのマスは同じ大きさです。 | 相同。每个答案的扇区数量一样，所有扇区大小相等。 |
| yesno.q2 | Is my question sent anywhere? | Sorum bir yere gönderiliyor mu? | Wird meine Frage irgendwohin gesendet? | ¿Se envía mi pregunta a algún sitio? | 質問はどこかに送信されますか？ | 我的问题会被发送到其他地方吗？ |
| yesno.a2 | No. It stays on this page and is gone when you close it. | Hayır. Bu sayfada kalır ve sayfayı kapatınca silinir. | Nein. Sie bleibt auf dieser Seite und ist weg, wenn du sie schließt. | No. Se queda en esta página y desaparece al cerrarla. | いいえ。このページ内にのみ残り、閉じると消えます。 | 不会。它只留在本页面，关闭后即消失。 |

## Hazır şablonların kendi sayfaları

| key | en | tr | de | es | ja | zh-CN |
| --- | --- | --- | --- | --- | --- | --- |
| list.result | Picked | Seçilen | Ausgewählt | Elegido | 選ばれたもの | 选中的是 |
| list.options | In this list | Bu listedekiler | In dieser Liste | En esta lista | このリストの内容 | 列表内容 |
| list.q1 | Can I change this list? | Bu listeyi değiştirebilir miyim? | Kann ich diese Liste ändern? | ¿Puedo cambiar esta lista? | このリストは変更できますか？ | 我可以修改这个列表吗？ |
| list.a1 | Yes. Open it in the wheel, add or delete options, and save it to My wheels in this browser. | Evet. Listeyi çarkta açın, seçenek ekleyip silin ve bu tarayıcıda Çarklarım'a kaydedin. | Ja. Öffne sie im Rad, füge Optionen hinzu oder lösche welche und speichere sie in diesem Browser. | Sí. Ábrela en la ruleta, añade o borra opciones y guárdala en este navegador. | はい。ルーレットで開いて項目を追加・削除し、このブラウザに保存できます。 | 可以。在转盘中打开，添加或删除选项，并保存在此浏览器中。 |
| list.q2 | Does everything in the list have the same chance? | Listedekilerin hepsinin şansı eşit mi? | Hat alles in der Liste dieselbe Chance? | ¿Todo lo de la lista tiene la misma probabilidad? | リストの内容はすべて同じ確率ですか？ | 列表中的每一项机会相同吗？ |
| list.a2 | Yes. All slices are the same size, and the slice the wheel stops on is picked. | Evet. Bütün dilimler aynı büyüklüktedir, çark hangi dilimde durursa o seçilir. | Ja. Alle Felder sind gleich groß, und das Feld, auf dem das Rad stehen bleibt, wird gewählt. | Sí. Todos los sectores son iguales y se elige aquel en el que se detiene la ruleta. | はい。すべてのマスは同じ大きさで、止まったマスが選ばれます。 | 相同。所有扇区大小相等，转盘停在哪一格就选哪一项。 |
| movies.title | Movie picker | Film Önerisi | Filmvorschlag | Qué película ver | 映画おすすめ | 电影推荐 |
| movies.intro | Can't decide what to watch? Spin the wheel for a movie tonight. | Ne izlesem diye düşünmeyin: çarkı çevirin, bu akşamın filmini seçin. | Du weißt nicht, was du schauen sollst? Dreh das Rad für den Film heute Abend. | ¿No sabes qué ver? Gira la ruleta y elige la película de esta noche. | 何を見るか迷ったら、ルーレットを回して今夜の映画を決めましょう。 | 不知道看什么？转动转盘，选出今晚的电影。 |
| imdb.title | IMDb Top 250 movies | IMDb Top 250 Filmleri | IMDb-Top-250-Filme | Películas del Top 250 de IMDb | IMDb トップ250映画 | IMDb Top 250 电影 |
| imdb.intro | Spin for one of IMDb's 250 highest-rated movies, or read the whole list. The list is from December 2026. | IMDb'nin en yüksek puanlı 250 filminden birini çarkla seçin ya da listenin tamamına bakın. Liste Aralık 2026 tarihlidir. | Dreh einen der 250 bestbewerteten Filme auf IMDb oder lies die ganze Liste. Stand der Liste: Dezember 2026. | Gira para elegir una de las 250 películas mejor valoradas de IMDb o mira la lista completa. La lista es de diciembre de 2026. | IMDb で評価の高い250作品から1本を選ぶか、リスト全体を見られます。リストは2026年12月のものです。 | 从 IMDb 评分最高的 250 部电影中转出一部，或查看完整列表。列表更新于 2026 年 12 月。 |
| series.title | TV series picker | Dizi Önerisi | Serienvorschlag | Qué serie ver | ドラマおすすめ | 剧集推荐 |
| series.intro | Looking for a new series? Spin the wheel and start the one it stops on. | Yeni bir dizi mi arıyorsunuz? Çarkı çevirin, durduğu diziye başlayın. | Suchst du eine neue Serie? Dreh das Rad und fang mit der an, auf der es stehen bleibt. | ¿Buscas una serie nueva? Gira la ruleta y empieza la que salga. | 新しいドラマをお探しですか？ルーレットを回して、止まった作品を見始めましょう。 | 想找新剧看？转动转盘，停在哪部就看哪部。 |
| eat.title | What should I eat today? | Bugün Ne Yesem? | Was esse ich heute? | ¿Qué como hoy? | 今日は何を食べる？ | 今天吃什么？ |
| eat.intro | Spin the wheel for lunch or dinner when nobody can decide. | Öğle ya da akşam yemeğine karar veremiyorsanız çarkı çevirin. | Wenn sich niemand entscheiden kann: Dreh das Rad für Mittag- oder Abendessen. | Gira la ruleta para la comida o la cena cuando nadie se decide. | 昼食や夕食が決まらないときは、ルーレットを回しましょう。 | 午餐或晚餐拿不定主意时，转动转盘。 |
| truths.title | Truth questions | Doğruluk Soruları | Wahrheitsfragen | Preguntas de verdad | 「真実」の質問 | 真心话问题 |
| truths.intro | Light truth questions about tastes, memories and habits. Spin and answer the one it stops on. | Zevkler, anılar ve alışkanlıklar hakkında hafif doğruluk soruları. Çarkı çevirin, çıkan soruyu cevaplayın. | Leichte Wahrheitsfragen über Vorlieben, Erinnerungen und Gewohnheiten. Dreh und beantworte die Frage. | Preguntas ligeras sobre gustos, recuerdos y costumbres. Gira y responde la que salga. | 好み、思い出、習慣についての気軽な質問です。回して、出た質問に答えましょう。 | 关于喜好、回忆和习惯的轻松问题。转动转盘，回答选中的问题。 |
| truthdare.title | Truth or dare? | Doğruluk mu Cesaret mi? | Wahrheit oder Pflicht? | ¿Verdad o reto? | 真実か挑戦か？ | 真心话还是大冒险？ |
| truthdare.intro | Spin on your turn: the wheel says truth or dare. | Sıranız gelince çevirin: çark doğruluk ya da cesaret der. | Dreh, wenn du an der Reihe bist: Das Rad sagt Wahrheit oder Pflicht. | Gira en tu turno: la ruleta dice verdad o reto. | 自分の番が来たら回しましょう。ルーレットが真実か挑戦かを決めます。 | 轮到你时转动转盘，由它决定真心话还是大冒险。 |
| whoami.title | Who am I? game | Ben Kimim Oyunu | Wer bin ich? | ¿Quién soy? | 私は誰でしょう？ | 我是谁？ |
| whoami.intro | Pick an animal, keep it from the player who guesses, and answer their questions with yes or no. | Çarkla bir hayvan seçin, tahmin edene göstermeyin ve sorularını evet ya da hayır diye cevaplayın. | Wähle ein Tier, zeig es der ratenden Person nicht und beantworte ihre Fragen mit Ja oder Nein. | Elige un animal, no se lo enseñes a quien adivina y responde a sus preguntas con sí o no. | 動物を選び、当てる人には見せずに、質問に「はい」か「いいえ」で答えます。 | 选一种动物，不要让猜的人看到，并用是或否回答对方的问题。 |
| charades.title | Charades | Sessiz Sinema | Scharade | Mímica | ジェスチャーゲーム | 你比我猜 |
| charades.intro | Spin for something to act out without a word. The others guess what it is. | Çarkı çevirin, çıkan hareketi hiç konuşmadan canlandırın. Diğerleri ne olduğunu tahmin etsin. | Dreh und stelle ohne Worte dar, was herauskommt. Die anderen raten. | Gira y representa sin hablar lo que salga. Los demás adivinan. | ルーレットを回し、出た動作を話さずに演じます。ほかの人が当てます。 | 转动转盘，不说话表演选中的动作，让其他人来猜。 |
| country.title | Country wheel | Ülke Çarkı | Länderrad | Ruleta de países | 国ルーレット | 国家转盘 |
| country.intro | Not sure where to travel? Spin the wheel for a country. | Nereye gideceğinize karar veremediniz mi? Çarkı çevirin, bir ülke seçin. | Du weißt nicht, wohin du reisen sollst? Dreh das Rad für ein Land. | ¿No sabes adónde viajar? Gira la ruleta y elige un país. | 旅行先に迷ったら、ルーレットで国を選びましょう。 | 不知道去哪里旅行？转动转盘选一个国家。 |
| sketch.title | Drawing ideas | Çizim Fikirleri | Zeichenideen | Ideas para dibujar | お絵かきのお題 | 绘画灵感 |
| sketch.intro | Spin for something to draw. Draw it without a word and let the others guess. | Çizecek bir şey için çarkı çevirin. İsterseniz sessizce çizin, diğerleri tahmin etsin. | Dreh für etwas zum Zeichnen. Zeichne es ohne Worte und lass die anderen raten. | Gira para saber qué dibujar. Dibújalo sin hablar y que los demás adivinen. | 描くものをルーレットで決めます。話さずに描いて、ほかの人に当ててもらいましょう。 | 转动转盘，决定画什么。不说话画出来，让其他人猜。 |
| rather.title | Would you rather | Ya Bunu Ya Şunu | Was wäre dir lieber | ¿Qué prefieres? | 究極の二択 | 二选一 |
| rather.intro | Spin for a choice between two things, pick one and say why. | Çarkı çevirin, çıkan iki şeyden birini seçin ve nedenini anlatın. | Dreh für eine Wahl zwischen zwei Dingen, entscheide dich und sag, warum. | Gira para elegir entre dos cosas, quédate con una y di por qué. | ルーレットを回し、出た二つのうち一つを選んで理由を話しましょう。 | 转动转盘，从两件事中选一件，并说说理由。 |
| never.title | Never have I ever | Hiç Yapmadım | Ich habe noch nie | Yo nunca | 「一度もない」ゲーム | 我从来没有 |
| never.intro | Each option finishes the sentence “Never have I ever…”. If you have done it, put a finger down. | Her seçenek “Hiç yapmadım” cümlesini tamamlar. Yaptıysanız bir parmağınızı indirin. | Jede Option vervollständigt den Satz „Ich habe noch nie …“. Wer es getan hat, klappt einen Finger ein. | Cada opción completa la frase «Yo nunca…». Si lo has hecho, baja un dedo. | それぞれの項目が「一度も…ない」の文を完成させます。したことがある人は指を1本折ります。 | 每个选项都补全“我从来没有……”这句话。做过的人放下一根手指。 |

## Soru, oyun ve sayaç sayfaları

| key | en | tr | de | es | ja | zh-CN |
| --- | --- | --- | --- | --- | --- | --- |
| love.title | Questions for couples | Sevgiliye Sorulacak Sorular | Fragen für Paare | Preguntas para parejas | 恋人への質問 | 情侣问题 |
| love.intro | Draw a question, answer it both, then draw the next. All 48 questions are also listed below. | Bir soru çekin, ikiniz de cevaplayın, sonra yenisine geçin. 48 sorunun hepsi aşağıda da yazıyor. | Zieht eine Frage, beantwortet sie beide und zieht die nächste. Alle 48 Fragen stehen auch unten. | Sacad una pregunta, respondedla los dos y pasad a la siguiente. Las 48 preguntas también están abajo. | 質問を引いて二人で答え、次の質問へ進みましょう。48問すべてを下でも読めます。 | 抽一个问题，两人都回答，再抽下一个。全部 48 个问题也列在下方。 |
| love.kind | Topic | Konu | Thema | Tema | テーマ | 主题 |
| love.all | All | Hepsi | Alle | Todas | すべて | 全部 |
| love.know | Getting to know each other | Birbirini tanıma | Kennenlernen | Conocerse | お互いを知る | 互相了解 |
| love.daily | Everyday life | Günlük hayat | Alltag | Día a día | 毎日のこと | 日常生活 |
| love.memories | Memories | Anılar | Erinnerungen | Recuerdos | 思い出 | 回忆 |
| love.dreams | Dreams and plans | Hayaller ve planlar | Träume und Pläne | Sueños y planes | 夢と計画 | 梦想与计划 |
| love.next | Draw a question | Soru çek | Frage ziehen | Sacar una pregunta | 質問を引く | 抽一个问题 |
| love.count | {n} of {total} | {n} / {total} | {n} von {total} | {n} de {total} | {n} / {total} | {n} / {total} |
| love.list | All questions | Bütün sorular | Alle Fragen | Todas las preguntas | すべての質問 | 所有问题 |
| love.q1 | Does a question come up twice? | Aynı soru iki kez çıkar mı? | Kommt eine Frage zweimal? | ¿Se repite alguna pregunta? | 同じ質問は2回出ますか？ | 同一个问题会出现两次吗？ |
| love.a1 | Not until you have seen all of them. After that they are mixed again. | Hepsini görene kadar çıkmaz. Sonra sorular yeniden karışır. | Erst wenn ihr alle gesehen habt. Dann werden sie neu gemischt. | No hasta que las hayáis visto todas. Después se mezclan de nuevo. | すべて見終わるまで出ません。そのあと、もう一度混ぜます。 | 看完全部之前不会。之后会重新打乱。 |
| love.q2 | Are our answers saved? | Cevaplarımız kaydediliyor mu? | Werden unsere Antworten gespeichert? | ¿Se guardan nuestras respuestas? | 答えは保存されますか？ | 我们的回答会被保存吗？ |
| love.a2 | No. There is nowhere to type an answer: you tell each other. | Hayır. Sayfada cevap yazılan bir yer yok, birbirinize söylüyorsunuz. | Nein. Es gibt kein Feld für Antworten: Ihr erzählt sie euch. | No. No hay dónde escribir respuestas: os las decís. | いいえ。答えを書く場所はなく、お互いに話すだけです。 | 不会。页面上没有填写回答的地方，你们直接告诉对方。 |
| rps.title | Rock paper scissors | Taş Kağıt Makas | Schere, Stein, Papier | Piedra, papel o tijera | じゃんけん | 石头剪刀布 |
| rps.intro | Play against the computer. Pick one and see who wins the round. | Bilgisayara karşı oynayın. Birini seçin, turu kimin kazandığını görün. | Spiele gegen den Computer. Wähle eins und sieh, wer die Runde gewinnt. | Juega contra el ordenador. Elige una y mira quién gana la ronda. | コンピューターと対戦します。一つ選んで、勝負の結果を見ましょう。 | 与电脑对战。选一个，看看这一局谁赢。 |
| rps.choose | Your move | Seçiminiz | Deine Wahl | Tu jugada | あなたの手 | 你的选择 |
| rps.rock | Rock | Taş | Stein | Piedra | グー | 石头 |
| rps.paper | Paper | Kağıt | Papier | Papel | パー | 布 |
| rps.scissors | Scissors | Makas | Schere | Tijera | チョキ | 剪刀 |
| rps.you | You | Siz | Du | Tú | あなた | 你 |
| rps.computer | Computer | Bilgisayar | Computer | Ordenador | コンピューター | 电脑 |
| rps.win | You win | Kazandınız | Du gewinnst | Ganas | あなたの勝ち | 你赢了 |
| rps.lose | The computer wins | Bilgisayar kazandı | Der Computer gewinnt | Gana el ordenador | コンピューターの勝ち | 电脑赢了 |
| rps.draw | It's a draw | Berabere | Unentschieden | Empate | あいこ | 平局 |
| rps.score | You: {w} · Computer: {l} · Draws: {d} | Siz: {w} · Bilgisayar: {l} · Berabere: {d} | Du: {w} · Computer: {l} · Unentschieden: {d} | Tú: {w} · Ordenador: {l} · Empates: {d} | あなた: {w} · コンピューター: {l} · あいこ: {d} | 你：{w} · 电脑：{l} · 平局：{d} |
| rps.reset | Reset the score | Skoru sıfırla | Punktestand zurücksetzen | Reiniciar el marcador | スコアをリセット | 重置比分 |
| rps.q1 | What beats what? | Hangisi hangisini yener? | Was schlägt was? | ¿Qué gana a qué? | どの手が何に勝ちますか？ | 谁能赢谁？ |
| rps.a1 | Rock beats scissors, scissors beat paper, and paper beats rock. The same choice on both sides is a draw. | Taş makası, makas kağıdı, kağıt taşı yener. İki taraf aynısını seçerse berabere olur. | Stein schlägt Schere, Schere schlägt Papier, Papier schlägt Stein. Bei gleicher Wahl steht es unentschieden. | La piedra gana a la tijera, la tijera al papel y el papel a la piedra. Si ambos eligen lo mismo, hay empate. | グーはチョキに、チョキはパーに、パーはグーに勝ちます。同じ手ならあいこです。 | 石头赢剪刀，剪刀赢布，布赢石头。双方相同则为平局。 |
| rps.q2 | Does the computer look at my move? | Bilgisayar seçimime bakıyor mu? | Schaut der Computer auf meine Wahl? | ¿El ordenador mira mi jugada? | コンピューターは私の手を見ていますか？ | 电脑会看我的选择吗？ |
| rps.a2 | No. It picks at random and does not use your move. All three have the same chance every round. | Hayır. Rastgele seçer, sizin seçiminizi kullanmaz. Her turda üçünün de şansı eşittir. | Nein. Er wählt zufällig und nutzt deine Wahl nicht. In jeder Runde haben alle drei dieselbe Chance. | No. Elige al azar y no usa tu jugada. En cada ronda las tres tienen la misma probabilidad. | いいえ。あなたの手を使わず、無作為に選びます。毎回、三つとも同じ確率です。 | 不会。它随机选择，不使用你的选择。每一局三种的机会都相同。 |
| countdown.title | Countdown timer | Geri Sayım | Countdown | Cuenta atrás | カウントダウンタイマー | 倒计时 |
| countdown.intro | Set the time and start. When it runs out, the page tells you and plays a sound. | Süreyi ayarlayın ve başlatın. Süre dolunca sayfa haber verir ve ses çalar. | Stelle die Zeit ein und starte. Wenn sie abgelaufen ist, meldet es die Seite mit einem Ton. | Pon el tiempo y empieza. Cuando se acabe, la página avisa y suena un sonido. | 時間を設定してスタート。終わると画面と音でお知らせします。 | 设好时间并开始。时间到时，页面会提示并播放声音。 |
| countdown.quick | Quick choices | Hızlı seçim | Schnellauswahl | Opciones rápidas | すぐに選ぶ | 快速选择 |
| countdown.preset | {n} min | {n} dk | {n} Min. | {n} min | {n}分 | {n} 分钟 |
| countdown.hours | Hours | Saat | Stunden | Horas | 時間 | 小时 |
| countdown.minutes | Minutes | Dakika | Minuten | Minutos | 分 | 分钟 |
| countdown.seconds | Seconds | Saniye | Sekunden | Segundos | 秒 | 秒 |
| countdown.left | Time left | Kalan süre | Verbleibende Zeit | Tiempo restante | 残り時間 | 剩余时间 |
| countdown.start | Start | Başlat | Starten | Empezar | スタート | 开始 |
| countdown.pause | Pause | Duraklat | Pause | Pausar | 一時停止 | 暂停 |
| countdown.resume | Continue | Devam et | Weiter | Continuar | 再開 | 继续 |
| countdown.reset | Reset | Sıfırla | Zurücksetzen | Reiniciar | リセット | 重置 |
| countdown.done | Time's up! | Süre doldu! | Die Zeit ist um! | ¡Se acabó el tiempo! | 時間です！ | 时间到！ |
| countdown.zero | Set a time first. | Önce bir süre ayarlayın. | Stelle zuerst eine Zeit ein. | Primero pon un tiempo. | 先に時間を設定してください。 | 请先设置时间。 |
| countdown.q1 | Does it keep counting in another tab? | Başka sekmeye geçince saymaya devam eder mi? | Läuft er in einem anderen Tab weiter? | ¿Sigue contando en otra pestaña? | 別のタブに移っても数え続けますか？ | 切换到其他标签页后还会继续吗？ |
| countdown.a1 | Yes, and the time left is shown in the tab's title. The browser may play the sound a little late while the page is in the background. | Evet, kalan süre sekmenin başlığında da görünür. Sayfa arkadayken tarayıcı sesi biraz geç çalabilir. | Ja, die verbleibende Zeit steht auch im Titel des Tabs. Im Hintergrund kann der Browser den Ton etwas später abspielen. | Sí, y el tiempo restante se ve en el título de la pestaña. En segundo plano, el sonido puede llegar un poco tarde. | はい。残り時間はタブのタイトルにも出ます。背面にある間は、音が少し遅れることがあります。 | 会，剩余时间也显示在标签页标题中。页面在后台时，声音可能会稍晚播放。 |
| countdown.q2 | Does it work when my phone is locked? | Telefon kilitliyken çalışır mı? | Funktioniert er bei gesperrtem Handy? | ¿Funciona con el móvil bloqueado? | スマホをロックしていても動きますか？ | 手机锁屏时能用吗？ |
| countdown.a2 | Don't count on the sound then: phones stop web pages when the screen is off. Keep the page open, or use the phone's own timer. | O zaman sese güvenmeyin: ekran kapanınca telefon web sayfalarını durdurur. Sayfayı açık tutun ya da telefonun kendi sayacını kullanın. | Verlass dich dann nicht auf den Ton: Bei ausgeschaltetem Bildschirm halten Handys Webseiten an. Lass die Seite offen oder nimm den Timer des Handys. | No te fíes del sonido entonces: con la pantalla apagada, el móvil detiene las páginas. Deja la página abierta o usa el temporizador del móvil. | 音には頼らないでください。画面が消えるとウェブページは止まります。ページを開いたままにするか、スマホのタイマーを使ってください。 | 那时请不要依赖声音：屏幕关闭后，手机会暂停网页。请保持页面打开，或使用手机自带的计时器。 |

## Site hakkındaki sayfalar

Her sayfanın altındaki bağlantılar ve sayfa başlıkları. Metinlerin kendisi yalnız Türkçe ve İngilizcedir ve `i18n/info.ts` dosyasındadır; öteki dillerde İngilizce metin gösterilir.

| key | en | tr | de | es | ja | zh-CN |
| --- | --- | --- | --- | --- | --- | --- |
| privacy.title | Privacy | Gizlilik | Datenschutz | Privacidad | プライバシー | 隐私 |
| about.title | About | Hakkında | Über Kurala | Acerca de | Kuralaについて | 关于 |
| contact.title | Contact | İletişim | Kontakt | Contacto | お問い合わせ | 联系我们 |
