/* Each specification contains concrete fixtures and acceptance criteria. */
const examSpecs={};
function exam(id,scenario,setup,requirements,example,acceptance,deliverables,starter='',bonus=''){
 examSpecs[id]={scenario,setup,requirements,example,acceptance,deliverables,starter,bonus};
}
exam('challenge-base',roadmapText('Консольный трекер личного бюджета. Пользователь добавляет расходы, исправляет ошибки и получает отчёт за период.'),
roadmapText('Console App .NET. Храни расходы в массивах, начальная ёмкость 4; при заполнении удваивай её. Категории Food, Transport, Entertainment, Other. Данные в памяти до выхода.'),
[roadmapText('Меню: 1 добавить; 2 список; 3 удалить по ID; 4 отчёт за период; 0 выход. После операции возвращайся к меню.'),
roadmapText('Расход содержит уникальный целый ID, дату yyyy-MM-dd, категорию, сумму decimal > 0 и описание до 80 символов. ID не переиспользуются.'),
roadmapText('Проверяй формат даты, категорию и сумму через TryParse или аналог. Ошибка не меняет массив. Для сумм принят формат с точкой.'),
roadmapText('Отчёт за включительный диапазон дат: общая сумма, суммы по категориям, количество расходов и самый дорогой расход. При равной сумме выбирай меньший ID.'),
roadmapText('Вынеси ввод, поиск, добавление, удаление и расчёты в методы. Используй циклы, switch, enum, массивы и исключения.')],
roadmapText('Добавить 2026-01-10 Food 250.50 Обед → ID 1\nДобавить 2026-01-10 Transport 100.00 Метро → ID 2\nДобавить 2026-01-11 Food 149.50 Кафе → ID 3\nОтчёт 2026-01-10..2026-01-11: всего 500.00; Food 400.00; Transport 100.00; количество 3; максимум ID 1\nУдалить ID 2 → итог 400.00'),
[roadmapText('Неверная дата, сумма -1 и неизвестная категория отклоняются.'),roadmapText('Пятый расход не теряется при расширении массива.'),roadmapText('Удаление отсутствующего ID сообщает об ошибке.'),roadmapText('Пустой отчёт показывает 0.00 и отсутствие максимума.'),roadmapText('Пример даёт точные итоги.')],
roadmapText('Исходный .csproj и код, README с запуском и примером меню.'),'',roadmapText('Сохранение в CSV после изучения файлов.'));
exam('challenge-oop',roadmapText('Библиотека с выдачей и возвратом книг. Читатели имеют разные правила обслуживания.'),
roadmapText('Console App. Каталог: B1 «C# на практике» (2 экземпляра), B2 «Алгоритмы» (1). Читатели U1 обычный, U2 привилегированный. Тестовые даты передаются параметрами.'),
[roadmapText('Создай Book, Reader, Loan и библиотечный сервис. Свойства защищают инварианты: количество экземпляров неотрицательно, идентификаторы уникальны.'),
roadmapText('Обычный читатель может держать 2 книги, срок 14 дней, штраф 20 ₽/день просрочки. Привилегированный — 5 книг, срок 30 дней, штраф 10 ₽/день. Используй полиморфизм или стратегию.'),
roadmapText('Выдача проверяет доступность, лимит и отсутствие активной выдачи той же книги этому читателю. Возврат закрывает выдачу один раз и освобождает экземпляр.'),
roadmapText('Реализуй IStorage<T> или IRepository<T> для каталога и истории, хотя бы в памяти; интерфейсы поиска и уведомлений. Для результата возврата пригодится record.'),
roadmapText('Меню: каталог, поиск по названию, выдача, возврат, активные выдачи читателя, история.')],
roadmapText('U1 берёт B1 2026-02-01 → срок 2026-02-15, доступно B1: 1\nU1 возвращает B1 2026-02-18 → штраф 60 ₽, доступно B1: 2\nПовторный возврат → ошибка\nU2 берёт B2 2026-02-01 → срок 2026-03-03\nПопытка U1 взять B2, пока она у U2 → отказ'),
[roadmapText('Две выдачи одного экземпляра невозможны.'),roadmapText('Лимит читателя проверяется до изменения состояния.'),roadmapText('Штраф без просрочки равен 0, ровно 3 дня дают 60 ₽ для U1.'),roadmapText('Повторный возврат не увеличивает остаток.'),roadmapText('Новая категория читателя добавляется без изменений основного алгоритма.')],
roadmapText('Решение .NET, README с диаграммой типов или описанием связей, демонстрация сценариев.'),'',roadmapText('Добавь unit-тесты и сохраняемую историю.'));
exam('challenge-collections',roadmapText('Анализатор заказов магазина. Пользователь передаёт CSV, приложение строит отчёты по оплатам.'),
roadmapText('Console App; CSV с колонками id,customer,product,qty,price,status. Статусы Paid, Cancelled. Цена decimal. CSV не содержит кавычек и запятых внутри полей.'),
[roadmapText('Парсер читает строки через IEnumerable<Order> и yield return, не загружая файл заранее. Невалидная строка пропускается, её номер фиксируется через событие.'),
roadmapText('Валидация: положительные ID, qty, price; уникальность ID через HashSet; известный статус.'),
roadmapText('Покажи Paid, общую выручку, количество оплаченных заказов, группировку по покупателю и товару, топ покупателя по выручке. При равенстве сортируй по имени ordinal.'),
roadmapText('Создай Func<Order,bool> для фильтра; используй Where, Select, GroupBy, Sum, OrderByDescending и Dictionary для индекса по ID.'),
roadmapText('Покажи разницу ленивого перечисления и ToList: счётчик чтений, результаты повторного перечисления. Объясни сложность поиска через Dictionary и линейного поиска.')],
roadmapText('1,A,MOUSE,2,120.00,Paid\n2,B,CABLE,1,80.00,Paid\n3,A,CABLE,3,80.00,Paid\n4,C,MOUSE,1,120.00,Cancelled\n5,B,MOUSE,1,120.00,Paid\n6,D,CABLE,0,80.00,Paid\n\nPaid: 4; выручка 680.00\nA: 480.00; B: 200.00; топ A\nMOUSE: 360.00; CABLE: 320.00\nСтрока 6 отклонена.'),
[roadmapText('Парсер ленивый: чтение не начинается до перечисления.'),roadmapText('Некорректная и дублирующаяся строка вызывают событие ошибки.'),roadmapText('Cancelled не входит в выручку.'),roadmapText('Суммы и сортировка совпадают с примером.'),roadmapText('Материализованный список не меняется при изменении источника.')],
roadmapText('Код, sample.csv, README с отчётом и оценкой сложности.'),'',roadmapText('Добавь собственный enumerator и immutable snapshot.'));
exam('challenge-advanced',roadmapText('Параллельный загрузчик карточек товаров из имитированного HTTP API с отменой и ограничением нагрузки.'),
roadmapText('Console App и тестовый HttpMessageHandler. Задержки и ошибки задаются локально. Ответ JSON {"id":1,"name":"Item1"}. Ограничение одновременно выполняющихся запросов — 3.'),
[roadmapText('Передавай ID из IEnumerable в bounded Channel ёмкостью 5, три worker читают очередь и выполняют запросы async/await. Результаты выдавай через IAsyncEnumerable.'),
roadmapText('Для запроса таймаут 150 мс, общий CancellationToken от Ctrl+C или внешнего вызова. Передавай токен в ожидания, чтение и запись.'),
roadmapText('При 503 повтори запрос один раз через 30 мс. При 404, некорректном JSON или таймауте сформируй результат ошибки с ID. Повторять 404 нельзя.'),
roadmapText('Освобождай HTTP-ответы и потоки; используй один клиент на все запросы. Worker завершаются после окончания канала, исключения не теряют другие результаты.'),
roadmapText('Измерь максимум одновременных запросов, время, число успешных/ошибочных ответов и выделения памяти для 1000 элементов. Сравни с последовательным вариантом.')],
roadmapText('ID 1: 30 мс, 200 → Success\nID 2: 40 мс, 503 один раз, затем 200 → Success (2 попытки)\nID 3: 300 мс → Timeout\nID 4: 404 → NotFound\nID 5: 20 мс, 200 → Success\nИтого: 3 успеха, 2 ошибки, max concurrency ≤ 3.'),
[roadmapText('Одновременно не выполняется более 3 запросов.'),roadmapText('503 повторяется ровно один раз, 404 — ни разу.'),roadmapText('Внешняя отмена останавливает workers без зависания.'),roadmapText('Все пять ID учтены с правильными итогами.'),roadmapText('Ресурсы освобождены, измерения приложены.')],
roadmapText('Код загрузчика, mock handler, автоматические тесты указанных сценариев, отчёт измерений.'));
exam('challenge-tools',roadmapText('Организация Git-репозитория калькулятора, который можно собрать на другой машине.'),
roadmapText('Локальный Git и .NET SDK; создай Calculator.sln с Console App и xUnit-проектом. Первое поведение — сложение двух целых чисел. Удалённый репозиторий необязателен.'),
[roadmapText('Инициализируй Git; добавь .gitignore для bin/obj, README, осмысленный первый коммит. Не коммить локальные настройки IDE и сборки.'),
roadmapText('Ветка feature/multiply добавляет умножение и тест; feature/help меняет ту же строку текста помощи. Создай конфликт, разреши так, чтобы обе функции сохранились.'),
roadmapText('Используй git status, diff, log, branch, merge или rebase. Покажи найденный конфликт и итоговый граф коммитов.'),
roadmapText('Настрой NuGet-версии централизованно в Directory.Packages.props. Выполни dotnet restore, build, test, publish. README содержит команды из чистого клона.'),
roadmapText('Подготовь draft PR в локальном документе: цель, изменения, тестирование, итог разрешения конфликта.')],
roadmapText('add 2 3 → 5; multiply 4 5 → 20; help → перечисляет обе команды\ngit log --oneline --graph --all показывает две feature-ветки и итоговое объединение.'),
[roadmapText('Чистый клон восстанавливается и собирается.'),roadmapText('Все тесты проходят.'),roadmapText('История содержит отдельные изменения обеих веток.'),roadmapText('В Git отсутствуют bin/obj и секреты.'),roadmapText('README позволяет воспроизвести результат.')],
roadmapText('Репозиторий, git log, README, текст PR и результаты тестов.'));
exam('challenge-quality',roadmapText('Рефакторинг legacy-сервиса магазина. Он принимает заказ, обновляет остаток, сохраняет историю и отправляет уведомление. Получи тестируемый сервис с тем же корректным поведением и явными ошибками.'),
roadmapText('Создай Console App и xUnit-проект. Скопируй LegacyOrderService ниже. MOUSE: цена 1200, остаток 5; CABLE: цена 300, остаток 8. Хранение — in-memory и JSON-файл в папке из конфигурации.'),
[roadmapText('PlaceOrder(customer, sku, quantity, vip) возвращает объект с ID, итоговой суммой и остатком. ID — положительный уникальный целый. Итог округляется до 2 знаков AwayFromZero. VIP получает скидку 10%. SKU сравнивается без учёта регистра.'),
roadmapText('Проверяй непустой customer, существующий SKU, quantity > 0 и остаток ≥ quantity. При отказе возвращай доменную ошибку; остаток, история и уведомления не меняются.'),
roadmapText('Выдели модели заказа и товара, расчёт цены, репозиторий, уведомитель и сценарий оформления. Внешние зависимости передаются через интерфейсы в конструктор; собери их через DI.'),
roadmapText('Успешный заказ изменяет остаток и записывается один раз. После сохранения вызови уведомитель один раз. Если он падает, заказ остаётся сохранён, ошибка логируется; повторное оформление автоматически не выполняется.'),
roadmapText('Реализуй in-memory репозиторий и JSON-адаптер с загрузкой при старте. Используй ILogger или собственный интерфейс логов, конфигурацию пути, structured fields для orderId/sku. Не выводи данные покупателя в ошибках.'),
roadmapText('Добавь unit-тесты расчёта цены, правил остатка и валидации; интеграционный тест JSON в отдельном временном каталоге — новый экземпляр должен прочитать заказ и остаток.')],
roadmapText('PlaceOrder("alice", "MOUSE", 2, true) → ID 1, total 2160.00, остаток 3\nPlaceOrder("bob", "CABLE", 1, false) → ID 2, total 300.00, остаток 7\nPlaceOrder("alice", "MOUSE", 4, false) → InsufficientStock; остаток 3, заказов 2\nPlaceOrder("", "CABLE", 1, false) → InvalidCustomer\nPlaceOrder("bob", "UNKNOWN", 1, false) → UnknownSku\nПосле перезапуска: 2 заказа, MOUSE=3, CABLE=7.'),
[roadmapText('Обычная цена и VIP-скидка соответствуют примерам.'),roadmapText('Количество 0, -1, неизвестный SKU и пустой покупатель не создают заказ.'),roadmapText('При нехватке товара состояние хранилища не меняется.'),roadmapText('Уведомитель вызван один раз для каждого успешного заказа и ни разу для отказов.'),roadmapText('При сбое уведомления заказ остаётся сохранён.'),roadmapText('JSON-репозиторий сохраняет результат после перезапуска; тест использует временный каталог.'),roadmapText('dotnet build и dotnet test проходят из чистого проекта, зависимости подменяются без изменения сценария.')],
roadmapText('Решение с Domain/Application/Infrastructure (папки или проекты), исходный legacy-файл, тесты, README с объяснением архитектуры.'),
`public sealed class LegacyOrderService
{
    private readonly Dictionary<string, (decimal Price, int Stock)> _items = new()
    {
        ["MOUSE"] = (1200m, 5),
        ["CABLE"] = (300m, 8)
    };
    public List<string> Orders { get; } = new();

    public decimal PlaceOrder(string customer, string sku,
                              int quantity, bool vip)
    {
        var item = _items[sku];
        var total = item.Price * quantity;
        if (vip) total *= 0.9m;
        _items[sku] = (item.Price, item.Stock - quantity);
        Orders.Add($"\{customer}|\{sku}|\{quantity}|\{total}");
        Console.WriteLine($"MAIL {customer}: заказ принят");
        return total;
    }
}`.replaceAll('\\{','{'),
roadmapText('Добавь BenchmarkDotNet для расчёта и поиска; сравни результаты, не оптимизируй без замеров.'));
exam('challenge-backend',roadmapText('REST API магазина с авторизацией, каталогом и оформлением заказа.'),
roadmapText('ASP.NET Core Web API, EF Core и PostgreSQL. Seed: MOUSE 1200.00/5 шт, CABLE 300.00/8 шт. Локальные тестовые пользователи buyer и admin; пароли в user-secrets или окружении. JWT и роли Buyer/Admin.'),
[roadmapText('GET /api/products?page=1&pageSize=10 возвращает DTO и total; GET /api/products/{id} — DTO либо 404. PageSize от 1 до 100, иначе 400.'),
roadmapText('Admin: POST /api/products, PUT и DELETE /api/products/{id}. SKU уникален, цена > 0, stock ≥ 0; дубликат 409.'),
roadmapText('POST /api/login выдаёт JWT для корректных тестовых данных; без токена защищённый endpoint 401, покупатель на admin endpoint 403.'),
roadmapText('POST /api/orders принимает productId и quantity, использует личность из JWT. В транзакции проверяет остаток, создаёт заказ и уменьшает склад; при нехватке 409. GET /api/orders/me отдаёт только заказы владельца.'),
roadmapText('Возвращай единый ProblemDetails для ошибок, добавь OpenAPI/Swagger, логи без секретов, CancellationToken. Реализуй BackgroundService для отметки выполненных задач и HTTP-клиент к локальному mock endpoint с таймаутом.'),
roadmapText('Интеграционные тесты через WebApplicationFactory и тестовую БД: каталог, авторизация, дубликат, заказ, недостаточный остаток.')],
roadmapText('GET /api/products → 200, total: 2\nPOST /api/orders {"productId":1,"quantity":2} с JWT → 201 {"id":1,"total":2400.00,"quantity":2}\nGET /api/products/1 → stock: 3\nPOST /api/orders {"productId":1,"quantity":4} → 409, stock: 3\nPOST /api/products от Buyer → 403'),
[roadmapText('API описан OpenAPI и запускается по README.'),roadmapText('Невалидные DTO возвращают 400, неизвестный ID — 404.'),roadmapText('Права 401/403 проверены тестами.'),roadmapText('Конкурентные заказы не создают отрицательный остаток.'),roadmapText('Заказы привязаны к аутентифицированному пользователю.'),roadmapText('Миграции и тесты воспроизводимы, секретов в Git нет.')],
roadmapText('API, миграции, тесты, README и коллекция HTTP-запросов или OpenAPI.'),'',roadmapText('Добавь idempotency key и кеш списка товаров.'));
exam('challenge-data',roadmapText('Хранилище заказов интернет-магазина на PostgreSQL с отчётом, индексами и кешем.'),
roadmapText('Таблицы customers, products, orders, order_items. Customers: 1 Alice, 2 Bob. Products: 1 MOUSE 1200/5, 2 CABLE 300/8. Заказ 1 Alice с 2 MOUSE и 1 CABLE; заказ 2 Bob с 2 CABLE.'),
[roadmapText('Схема: PK/FK, уникальный SKU, price decimal(12,2)>0, stock≥0, quantity>0. В order_items сохраняй цену на момент покупки.'),
roadmapText('Создай EF Core DbContext и миграции; добавление заказа и уменьшение остатка — одна транзакция с защитой от конкурентной продажи.'),
roadmapText('Запрос параметризованного SQL/ADO.NET/Dapper: выручка по клиентам и остатки. Используй JOIN, GROUP BY, ORDER BY с явным tie-break.'),
roadmapText('Реализуй EF Core отчёт с projection и AsNoTracking, проверь число запросов и устрани N+1. Создай индекс на orders(customer_id, created_at), сравни EXPLAIN ANALYZE на 10 000 заказах.'),
roadmapText('Кеш Redis для GET-продукта с TTL 60 секунд: cache-aside, инвалидация ключа при изменении цены или остатка. Документируй стратегию при недоступности кеша.')],
roadmapText('Alice: 2×1200 + 300 = 2700.00\nBob: 2×300 = 600.00\nВыручка всего: 3300.00\nОстатки: MOUSE 3, CABLE 5\nЗаказ 4 MOUSE → отказ и неизменные данные.\nПосле изменения цены MOUSE на 1300 старый заказ остаётся 2700.00.'),
[roadmapText('Миграция создаёт правильные ограничения.'),roadmapText('Транзакция не оставляет частично созданный заказ.'),roadmapText('SQL и EF дают идентичные итоги.'),roadmapText('Историческая цена сохраняется после изменения каталога.'),roadmapText('Есть план запроса и замер до/после индекса.'),roadmapText('Кеш инвалидируется при обновлении.')],
roadmapText('Миграции, seed, SQL-отчёт, реализация репозитория, тесты транзакций и EXPLAIN-отчёт.'));
exam('challenge-devops',roadmapText('Локальная production-подобная доставка .NET API и PostgreSQL в контейнерах.'),
roadmapText('Используй свой API или создай GET /health и GET/POST /items с PostgreSQL. Docker Engine + Compose; сервер в Интернете не требуется. Репозиторий с .NET тестами.'),
[roadmapText('Multi-stage Dockerfile: отдельный build/publish и runtime образ .NET, процесс non-root, .dockerignore. HTTP внутри контейнера через порт 8080.'),
roadmapText('compose.yaml поднимает app и PostgreSQL, именованный volume для БД, сеть без публикации порта БД наружу. Пароль — окружение или .env, .env.example без секрета.'),
roadmapText('Healthcheck приложения и БД; app обрабатывает недоступность БД при старте. README: docker compose up --build, logs, остановка без удаления volume.'),
roadmapText('CI: restore → build → test → docker build. Ошибка теста проваливает pipeline. Публикация образа в registry необязательна.'),
roadmapText('Добавь локальный reverse proxy с HTTP/TLS (self-signed для теста), логи/метрики, настройки через окружение. Подготовь Kubernetes manifest Deployment/Service/Probe или Terraform-конфигурацию, выбери один.')],
roadmapText('docker compose up --build\nGET http://localhost:8080/health → 200\nPOST /items {"name":"Test"} → 201\nПерезапуск app и db без удаления volume → GET /items возвращает Test\nПри остановленной db readiness неуспешен.'),
[roadmapText('Контейнер приложения запускается от non-root.'),roadmapText('Данные переживают перезапуск.'),roadmapText('Секреты отсутствуют в Dockerfile и Git.'),roadmapText('Healthcheck меняет статус при отказе БД.'),roadmapText('CI запускает тесты перед сборкой образа.'),roadmapText('Есть инструкция восстановления.')],
roadmapText('Dockerfile, compose.yaml, CI workflow, .env.example, README, локальный manifest или IaC, логи проверки.'));
exam('challenge-desktop',roadmapText('Личный планировщик задач. Выбери WPF, Avalonia или .NET MAUI в зависимости от платформы.'),
roadmapText('MVVM и локальное JSON-хранилище. Начальные задачи: «Выучить LINQ» (2026-03-01, высокая); «Git PR» (2026-03-02, средняя); «Почитать» (без даты, низкая).'),
[roadmapText('Основной экран: список, поиск по заголовку, фильтры Все/Активные/Выполненные, сортировка по сроку и приоритету, счётчик активных.'),
roadmapText('Форма добавления/редактирования: заголовок 1–80 символов; описание до 500, срок необязателен, приоритет Low/Normal/High. ID уникален.'),
roadmapText('Команды добавления, изменения, переключения статуса и удаления. Удаление подтверждается; после операции список обновляется через binding.'),
roadmapText('ViewModel не содержит доступа к файлам или UI-элементам; ITaskRepository, команды и уведомления свойств. Загрузка/сохранение асинхронно.'),
roadmapText('Сохраняй данные в JSON после изменений; ошибку загрузки/сохранения отображай, исходный файл при ошибке не перезаписывай.'),
roadmapText('Тесты ViewModel: валидация, фильтр, сортировка, изменение статуса, репозиторий-подделка.')],
roadmapText('Начало: 3 активные задачи\nОтметить «Git PR» → активных 2, фильтр Выполненные показывает одну задачу\nДобавить пустой заголовок → ошибка\nЗакрыть и открыть приложение → статус Git PR сохранён.'),
[roadmapText('Все операции работают через UI.'),roadmapText('Данные и статусы переживают перезапуск.'),roadmapText('Пустая форма не создаёт запись.'),roadmapText('Фильтры и сортировка дают ожидаемый порядок.'),roadmapText('Тесты ViewModel проходят и сборка запускается на целевой платформе.')],
roadmapText('Проект выбранного UI-фреймворка, тесты, инструкция запуска, скриншоты главного экрана и формы.'));
exam('challenge-game',roadmapText('2D-игра «Сбор кристаллов». Выбери Unity или Godot .NET; графика может быть простой.'),
roadmapText('Сцена 20×12 условных единиц. Игрок, стены, 5 кристаллов, два движущихся препятствия и выход. Управление WASD/стрелки.'),
[roadmapText('Игрок движется с постоянной скоростью 5 ед/с, диагональная скорость нормализована. Стены ограничивают движение.'),
roadmapText('За кристалл начисляется 1 очко, повторный сбор невозможен. Выход активируется после всех 5. Игрок начинает с 3 жизнями.'),
roadmapText('Столкновение с препятствием уменьшает здоровье на 1, затем 1 секунда неуязвимости. При 0 жизней — поражение; при входе в активный выход — победа.'),
roadmapText('UI: кристаллы 0/5, жизни, кнопки Start/Restart/Exit (Exit на поддерживаемой платформе), панель победы/поражения. Restart сбрасывает сцену.'),
roadmapText('Сохраняй лучший результат: минимальное время победы в секундах. Сохраняй в локальный файл или настройки движка.'),
roadmapText('Раздели движение, сбор, здоровье, состояние игры и UI на компоненты. Измерь FPS и аллокации, устрани хотя бы одну найденную лишнюю операцию.')],
roadmapText('Start → жизни 3, кристаллы 0/5\nСобрать 5 → выход открыт\nДва столкновения за 0.5 сек → жизни 2 (не 1)\nВойти в выход за 42.0 сек → победа, рекорд 42.0\nRestart → жизни 3, кристаллы 0/5, рекорд сохранён.'),
[roadmapText('Поражение при 0 жизней, победа после 5 кристаллов.'),roadmapText('Неуязвимость предотвращает двойное списание.'),roadmapText('Перезапуск очищает игру, но сохраняет рекорд.'),roadmapText('Сборка запускается без редактора.'),roadmapText('Есть короткий отчёт профилирования.')],
roadmapText('Исходный проект, исполняемая сборка для своей платформы, README с управлением и скриншот.'));
exam('challenge-cloud',roadmapText('Два сервиса магазина: Orders принимает заказ, Notifications обрабатывает события о создании заказа.'),
roadmapText('Локально через Docker Compose: два .NET сервиса, PostgreSQL и RabbitMQ. У сервисов своё хранилище/схема; локальный Aspire и OpenTelemetry по возможности. Облачный аккаунт необязателен.'),
[roadmapText('Orders: POST /orders {"customerId":"alice","amount":100}, GET /orders/{id}. ID генерируется сервером. В одной транзакции сохраняются заказ и outbox-событие OrderCreated с eventId.'),
roadmapText('Фоновый publisher отправляет неотправленные outbox-события в RabbitMQ и помечает после подтверждения. Допускай повторную доставку при сбое.'),
roadmapText('Notifications: consumer сохраняет обработанный eventId и создаёт одну запись уведомления на заказ, ACK после успешной записи. Дубликат возвращает ACK без новой записи.'),
roadmapText('При временном сбое consumer повторяет обработку с ограничением попыток (3), затем dead-letter queue. Тестовый флаг позволяет симулировать ошибку.'),
roadmapText('Логи содержат correlationId/orderId/eventId, экспортируй traces и метрики числа обработанных/ошибочных событий. Healthchecks и конфигурация через окружение.'),
roadmapText('CI собирает и тестирует оба сервиса. Опиши возможный облачный deployment (managed PostgreSQL, брокер, контейнеры), локальная демонстрация обязательна.')],
roadmapText('POST /orders {"customerId":"alice","amount":100} → 201, id=1\nOutbox → OrderCreated eventId=E1\nNotifications → 1 запись для orderId=1\nПовторная публикация E1 → всё ещё 1 уведомление\nОстановить consumer, создать заказ 2, запустить consumer → уведомление для заказа 2 появляется.'),
[roadmapText('Заказ и outbox сохраняются атомарно.'),roadmapText('Дубликат события не создаёт повторное уведомление.'),roadmapText('После восстановления consumer обрабатывает накопленные события.'),roadmapText('После 3 постоянных ошибок событие попадает в DLQ.'),roadmapText('Trace/correlationId связывает отправку и приём.'),roadmapText('Compose и тесты воспроизводимы.')],
roadmapText('Два сервиса, миграции, Compose, тесты идемпотентности и восстановления, README со схемой обмена.'));
exam('challenge-terminal',roadmapText('Подготовка тестовой Linux-машины для запуска HTTP-приложения и диагностики неисправностей.'),
roadmapText('Используй WSL, локальную VM или собственный тестовый сервер. Создай простой HTTP-server на порту 8080, например Python http.server или свой .NET API. Работай с тестовыми файлами.'),
[roadmapText('Создай каталог app, отдельный start.sh, лог-файл и корректные права на запуск. Скрипт проверяет наличие команды и аргумент порта.'),
roadmapText('Настрой доступ к тестовой среде через SSH-ключ при наличии SSH-сервера; проверь ssh localhost или тестовую VM. Не передавай приватный ключ.'),
roadmapText('Найди PID и порт запущенного процесса через ps/ss/lsof, проверь запрос curl и штатно останови процесс. Запусти повторно.'),
roadmapText('Проверь DNS через dig/nslookup, TCP-доступность порта и TLS-сертификат HTTPS endpoint. Объясни разницу ошибок DNS, connection refused и timeout.'),
roadmapText('Скрипт диагностики: текущее время, uptime, свободное место, слушающие порты, проверка HTTP и последние строки лога. Код завершения 0 для работающего HTTP, 1 для сбоя.')],
roadmapText('./start.sh 8080 → сервер запущен\ncurl http://localhost:8080 → HTTP 200\n./diagnose.sh → port=8080, http=200, exit=0\nОстановить сервер → port=closed, http=failed, exit=1.'),
[roadmapText('Скрипты запускаются без ручной правки путей.'),roadmapText('Права и ключи настроены корректно.'),roadmapText('Процесс идентифицирован и остановлен по PID.'),roadmapText('Диагностика различает рабочий и остановленный сервис.'),roadmapText('Логи и README не содержат приватных ключей.')],
roadmapText('Скрипты, README с командами, вывод диагностики до/после остановки.'));
exam('challenge-apiTools',roadmapText('Воспроизводимый тестовый набор для простого API задач.'),
roadmapText('Возьми собственный API или локальный mock. Контракт: GET /tasks, POST /tasks {"title":"..."}, GET /tasks/{id}, PATCH /tasks/{id} {"done":true}, DELETE /tasks/{id}. Записи требуют Bearer test-token. GET разрешён. Начальный список: ID 1 «Start».'),
[roadmapText('Создай коллекцию curl и Postman/Bruno с baseUrl и token как переменными окружения. Храни тестовый token в локальном окружении.'),
roadmapText('Опиши OpenAPI: Task и CreateTask, обязательный title 1–80 символов, статусы 200/201/204/400/401/404 и security scheme.'),
roadmapText('Позитивная цепочка: создать задачу, получить ID, прочитать, отметить done, удалить, убедиться в 404. Используй taskId из ответа.'),
roadmapText('Негативные проверки: без токена 401, пустой title 400, неизвестный ID 404. В тестовом mock настроены соответствующие ответы.'),
roadmapText('Через HTTP-прокси/DevTools/Wireshark на своём тестовом трафике покажи заголовки запроса и статус. Через SQL-клиент на тестовой БД проверь строку задачи до и после удаления или используй seeded таблицу.')],
roadmapText('POST /tasks {"title":"Learn C#"} с токеном → 201 {"id":2,"title":"Learn C#","done":false}\nPATCH /tasks/2 {"done":true} → 200, done=true\nDELETE /tasks/2 → 204\nGET /tasks/2 → 404\nPOST /tasks {"title":""} → 400\nPOST /tasks без токена → 401.'),
[roadmapText('Коллекция работает последовательно из чистого состояния.'),roadmapText('Все шесть ожидаемых статусов проверены.'),roadmapText('OpenAPI соответствует реально наблюдаемым ответам.'),roadmapText('Есть пример сетевого заголовка/статуса и SQL-результат.'),roadmapText('Инструкция позволяет повторить проверку.')],
roadmapText('Коллекция JSON/Bruno, curl-скрипт, openapi.yaml, тестовые данные и README.'));
exam('challenge-diagnostics',roadmapText('Расследование преднамеренно медленного .NET сервиса и сравнение до/после.'),
roadmapText('Console App или Minimal API с GET /slow. Исходная реализация из 10000 строк в цикле делает result += line + "\n"; дополнительный режим удерживает byte[1000000] в статическом List<byte[]> при каждом запросе.'),
[roadmapText('Повторяемая нагрузка: 20 виртуальных клиентов, 30 секунд, один endpoint. Запиши запросы, ошибки, median и p95 задержки.'),
roadmapText('Запусти dotnet-counters, запиши CPU, GC heap size, allocation rate, ThreadPool; собери dotnet-trace и найди горячую функцию.'),
roadmapText('В режиме утечки отправь 10 запросов, сними gcdump/dump, выясни, что удерживает массивы. Удали ненужные статические ссылки или используй ограниченное хранилище.'),
roadmapText('Создай BenchmarkDotNet-бенчмарк конкатенации и StringBuilder при одинаковом входе. Укажи среднее время и выделенную память; результат строк совпадает.'),
roadmapText('Исправь горячий участок и утечку, повтори нагрузку с теми же параметрами. Приложи сравнение и объясни измерениями исправление.')],
roadmapText('До: /slow возвращает 10000 одинаковых строк, p95=X, allocations=Y\nПосле: содержимое ответа совпадает; p95 и allocations записаны повторно.\nВ режиме утечки: 10 запросов удерживают около 10 МБ массивов до исправления; после — рост не продолжается линейно.'),
[roadmapText('Нагрузка воспроизводима, одинаковые условия до/после.'),roadmapText('Trace указывает на реальный горячий метод.'),roadmapText('Снимок памяти показывает удержание массивов, а не только высокий RSS.'),roadmapText('Бенчмарк сравнивает одинаковое поведение.'),roadmapText('Результат не ломается, улучшение подтверждено измерениями.')],
roadmapText('Код до/после, нагрузочный сценарий, counters/trace/dump-отчёт, benchmark и README.'));
exam('challenge-workflow',roadmapText('Подготовка маленького .NET репозитория с единым стилем и документацией для команды.'),
roadmapText('Приложение ToDo с Add(title) и Complete(id), отдельный xUnit-проект. Изначально добавь неудачное имя метода и разный стиль отступов; тестовый placeholder API_KEY=demo-only.'),
[roadmapText('Настрой IDE, выполни Rename Symbol с сохранением вызовов. Добавь .editorconfig с 4 пробелами и newline LF.'),
roadmapText('Настрой dotnet format и анализатор в csproj/editorconfig, который выявляет оговорённую ошибку, например предупреждение nullable. Исправь нарушение и проверь формат.'),
roadmapText('Конфигурация через User Secrets/переменные окружения, .gitignore, пример конфигурации без значения. Выполни проверку NuGet зависимостей на уязвимости; зафиксируй вывод.'),
roadmapText('README: назначение, SDK, команды restore/build/test/run, пример, инструкция конфигурации. ADR: почему выбрано локальное хранение, какие альтернативы рассматривались.'),
roadmapText('Mermaid-диаграмма Console/UI → ApplicationService → Repository. Подготовь draft PR с изменениями и тестами; при использовании AI проверь его результат вручную.')],
roadmapText('Add("Learn Git") → ID 1, Done=false\nComplete(1) → Done=true\nAdd("") → validation error\ndotnet format --verify-no-changes → exit 0\ndotnet test → все тесты проходят.'),
[roadmapText('Чистый клон собирается и тестируется по README.'),roadmapText('Формат и анализаторы проверяются командой.'),roadmapText('Секретов и локальных настроек нет в Git.'),roadmapText('ADR объясняет решение и компромисс.'),roadmapText('PR содержит проверяемые изменения и результаты тестов.')],
roadmapText('Репозиторий, .editorconfig, README, ADR, диаграмма и текст PR.'));
exam('webproject',roadmapText('Первый Web API трекера задач. Подготовительный проект перед экзаменом магазина.'),
roadmapText('ASP.NET Core, EF Core, SQLite или PostgreSQL. TaskItem: Id, Title, Done, OwnerId.'),
[roadmapText('GET /tasks/me, POST /tasks, PATCH /tasks/{id}, DELETE /tasks/{id}; title 1–80 символов.'),roadmapText('JWT или тестовая аутентификация с двумя пользователями; чужая задача недоступна (404 или 403 — выбери и задокументируй один вариант).'),roadmapText('Добавь миграцию, OpenAPI, DTO, пагинацию и интеграционные тесты.')],
'POST {"title":"LINQ"} → 201, id=1, done=false\nPATCH /tasks/1 {"done":true} → 200\nGET /tasks/me → [{"id":1,"title":"LINQ","done":true}]',
[roadmapText('Все четыре операции воспроизводимы.'),roadmapText('Невалидный title → 400.'),roadmapText('Данные двух пользователей изолированы.'),roadmapText('Тесты и OpenAPI готовы.')],roadmapText('Исходный API, миграция, тесты и README.'));
exam('desktopproject',roadmapText('Первое desktop-приложение заметок с MVVM.'),
roadmapText('Выбери WPF/Avalonia/MAUI. Note: Id, Title, Content. Локальное JSON-хранилище.'),
[roadmapText('Список заметок, поиск по title, форма добавления/изменения, удаление с подтверждением.'),roadmapText('Title 1–80, content до 1000 символов; VM использует INotesRepository.'),roadmapText('Асинхронное чтение/сохранение, отображение ошибок, тесты VM.')],
roadmapText('Добавить «C#» / «Повторить yield» → появилась запись\nПоиск C# по title находит запись\nПерезапуск → заметка сохранена.'),
[roadmapText('CRUD работает через UI.'),roadmapText('Пустое название отклоняется.'),roadmapText('Сохранение после перезапуска.'),roadmapText('Тест VM и сборка работают.')],roadmapText('Проект, README, тесты и скриншот.'));
exam('gameproject',roadmapText('Прототип 2D-игры на выбранном движке.'),
roadmapText('Unity или Godot .NET. Одна сцена, игрок и 3 предмета для сбора.'),
[roadmapText('Управление стрелками/WASD и столкновения со стенами.'),roadmapText('Каждый предмет собирается один раз, UI показывает 0/3..3/3.'),roadmapText('После 3 предметов показывается победа; Restart очищает уровень.')],
roadmapText('Start → 0/3\nСобрать 3 предмета → Victory\nRestart → 0/3, предметы восстановлены.'),
[roadmapText('Управление и столкновения работают.'),roadmapText('Предмет нельзя посчитать дважды.'),roadmapText('Победа и перезапуск воспроизводимы.'),roadmapText('Сборка запускается на целевой платформе.')],roadmapText('Исходный проект, скриншоты, README.'));
exam('cloudproject',roadmapText('Подготовительный production-проект: сервис заказов и фоновый потребитель событий.'),
roadmapText('Два .NET проекта, RabbitMQ, PostgreSQL, Compose. Используй тестовые ID и сообщения.'),
[roadmapText('API POST /orders сохраняет заказ и отправляет событие с eventId через outbox.'),roadmapText('Consumer создаёт запись обработки и пропускает повторное событие.'),roadmapText('CI build/test для обоих проектов, healthchecks и структурированные логи.')],
roadmapText('POST /orders {"amount":100} → id=1\nСообщение E1 → обработано\nПовтор E1 → записей обработки остаётся 1.'),
[roadmapText('Два проекта запускаются одной командой.'),roadmapText('Повтор события безопасен.'),roadmapText('Ошибка теста останавливает CI.'),roadmapText('README описывает поток данных.')],roadmapText('Решение, Compose, CI, тесты и схема обмена.'));

