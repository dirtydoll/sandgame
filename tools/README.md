Для игры эти скрипты не нужны. Основной исходный код в game. Сборка одного файла из корня архива запускается командой python tools/bundle.py с Python 3.

Обработка единственной модели NVIDIA выполняется по желанию в чистой рабочей копии. Понадобятся curl, OpenUSD (usd-core), Python 3 с NumPy, Pillow и SciPy, Blender 4.3.2. Скопируйте tools/files в корень под именем files. Выполните из корня проекта следующие команды.

    python tools/fetch.py
    python tools/extract.py
    blender -b -P tools/convert.py
    python tools/pack.py
    python tools/bundle.py

Загрузчик получает пакет через resolve/main. Для воспроизведения исходной версии замените main на ревизию, указанную в game/ASSETS.md. Скрипт extract.py проверяет контрольные суммы по описи пакета.

Ash уже содержит готовые ресурсы. Для их повторной подготовки из корня проекта создайте каталог refs, загрузите в refs/wooden_barrels_01 ответ https://api.polyhaven.com/files/wooden_barrels_01, затем выполните python tools/fetch_scans.py и python tools/surfaces.py. Требуются curl, Python и Pillow. Для конвертации скелета установите локально npm install --no-save meshoptimizer@0.22.0 и выполните node tools/rig.cjs. Для обычной сборки достаточно python tools/bundle.py.
