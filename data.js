const sections=[
['base','Основы C#','#a994dc',0,0],
['oop','ООП и типы','#b59ce5',780,0],
['collections','Коллекции и LINQ','#e6b16c',1560,0],
['advanced','Продвинутый C#','#e6b16c',2340,0],
['tools','Git и инструменты','#79c8bb',0,950],
['quality','Качество и архитектура','#79c8bb',780,950],
['backend','Backend / ASP.NET Core','#71b9e8',1560,950],
['data','Базы данных','#72cbb3',2340,950],
['devops','Docker и DevOps','#77b6da',3120,950],
['desktop','Desktop и Mobile','#dc96d0',1560,1900],
['game','GameDev','#d4ac75',2340,1900],
['cloud','Cloud и распределённые системы','#95a9e7',3120,1900]
];
const L='https://learn.microsoft.com/ru-ru/';
const C=L+'dotnet/csharp/';
const D=L+'dotnet/';
const playlist='https://www.youtube.com/playlist?list=PLQOaTSbfxUtD6kMmAYc8Fooqya3pjLs1N';
const skills=[];
function add(section,rows){rows.forEach((r,i)=>{const [id,title,version,level,parents,desc,practice,url,course=false]=r;skills.push({id,title,version,level,parents:parents.split(' ').filter(Boolean),desc,practice,url,course,section,i});});}
add('base',[
['start','SDK, IDE и проекты','.NET 10',1,'','SDK компилирует и запускает приложения. Solution объединяет проекты; csproj задаёт зависимости и целевую платформу.','Создай консольный проект через dotnet new console.',D+'core/tools/',true],
['types','Типы и переменные','C# 1',1,'start','int, long, double, decimal, bool, char, string; переменные, литералы и инициализация. var выводит статический тип.','Посчитай стоимость покупки с decimal.',C+'language-reference/builtin-types/',true],
['io','Консоль и преобразования','C# 1',1,'types','ReadLine, WriteLine, Parse, TryParse, Convert; явные и неявные преобразования, checked и unchecked.','Считай число с проверкой ввода.',C+'programming-guide/types/casting-and-type-conversions',true],
['operators','Операторы и логика','C# 1',1,'types','Арифметика, сравнение, &&, ||, !, ++, --, приоритет и короткое замыкание.','Проверь диапазон допустимых значений.',C+'language-reference/operators/',true],
['conditions','if, switch, ?:','C# 1',1,'operators','Условные ветвления, множественный выбор и тернарное выражение.','Напиши калькулятор с switch.',C+'language-reference/statements/selection-statements',true],
['loops','Циклы','C# 1',1,'conditions','for, while, do, foreach, break, continue, вложенные циклы.','Выведи таблицу умножения.',C+'language-reference/statements/iteration-statements',true],
['arrays','Массивы','C# 1',1,'loops','Одномерные, многомерные и зубчатые массивы; индексация, изменение размера.','Найди минимум, сумму и индекс элемента.',C+'language-reference/builtin-types/arrays',true],
['ranges','Индексы и диапазоны','C# 8',2,'arrays','Операторы ^ и .. обращаются к концу последовательности и срезам.','Получи последние три элемента.',C+'tutorials/ranges-indexes',true],
['methods','Методы и перегрузки','C# 1',1,'loops','Параметры, возвращаемые значения, область видимости, перегрузки; params, именованные и необязательные аргументы.','Вынеси операции калькулятора в методы.',C+'programming-guide/classes-and-structs/methods',true],
['refs','ref, out, in','C# 1 / 7.2',2,'methods','Передача по ссылке: ref читает и меняет, out требует присвоения, in ограничивает изменение параметра.','Реализуй TryParse-подобный метод.',C+'language-reference/keywords/method-parameters',true],
['recursion','Рекурсия','C# 1',2,'methods','Метод вызывает себя до достижения базового случая; учитывай глубину стека.','Рекурсивно посчитай сумму цифр.',C+'programming-guide/classes-and-structs/methods',true],
['null','Null и Nullable','C# 2 / 6 / 8',2,'types','Nullable<T>, ?, ??, ??=, ?. ; nullable reference types помогают обнаруживать возможный null.','Обработай отсутствие значения без исключения.',C+'nullable-references',true],
['enum','Перечисления','C# 1',1,'types','enum задаёт набор именованных числовых значений, Flags позволяет комбинировать флаги.','Опиши статусы заказа.',C+'language-reference/builtin-types/enum',true],
['strings','Строки и форматы','C# 6 / 11',1,'types','Строки неизменяемы; интерполяция, форматирование, raw strings и StringBuilder.','Сформируй многострочный JSON.',C+'programming-guide/strings/'],
['exceptions','Исключения','C# 1',1,'methods','try/catch/finally, throw, собственные исключения; обрабатывай ожидаемые ошибки.','Обработай ошибку чтения файла.',C+'fundamentals/exceptions/']
]);
add('oop',[
['classes','Классы и объекты','C# 1',1,'methods','Объект объединяет состояние и поведение; класс определяет его структуру.','Создай класс BankAccount.',C+'fundamentals/types/classes',true],
['memory','Value и reference types','C# 1',2,'types','Значимые типы копируют значение, ссылочные — ссылку. Размещение в памяти зависит от контекста.','Сравни копирование struct и class.',C+'fundamentals/types/',true],
['encapsulation','Инкапсуляция','C# 1',1,'classes','Модификаторы доступа, свойства get/set, защита инвариантов.','Запрети отрицательный баланс.',C+'fundamentals/object-oriented/',true],
['constructors','Конструкторы и this','C# 1 / 3',1,'classes','Инициализация объекта, цепочки конструкторов, this, object initializer.','Добавь обязательное имя клиенту.',C+'programming-guide/classes-and-structs/constructors',true],
['static','static, const, readonly','C# 1',1,'classes','Статические члены принадлежат типу, const вычисляется при компиляции, readonly задаётся при создании.','Создай статический счётчик объектов.',C+'language-reference/keywords/static',true],
['inheritance','Наследование и base','C# 1',1,'encapsulation constructors','Производный класс расширяет базовый; base обращается к его членам, protected разрешает доступ наследникам.','Создай несколько видов транспорта.',C+'fundamentals/object-oriented/inheritance',true],
['polymorphism','Полиморфизм','C# 1',2,'inheritance','virtual, override, abstract и sealed; вызов виртуального метода выбирает реализацию по фактическому типу.','Вычисли площадь разных фигур.',C+'fundamentals/object-oriented/polymorphism',true],
['interfaces','Интерфейсы','C# 1 / 8',2,'polymorphism','Контракты поведения, множественная реализация, явная реализация, default interface methods.','Реализуй INotification двумя способами.',C+'fundamentals/types/interfaces',true],
['extensions','Extension и partial','C# 2 / 3',2,'static','partial распределяет тип по файлам; extension methods расширяют доступный синтаксис без изменения типа.','Добавь метод расширения для string.',C+'programming-guide/classes-and-structs/extension-methods',true],
['struct','struct и boxing','C# 1',2,'memory','Структуры имеют семантику значений; boxing оборачивает значение в object.','Сравни Point struct с классом.',C+'language-reference/builtin-types/struct',true],
['generics','Generics и constraints','C# 2',2,'interfaces','Параметры типа T, ограничения where, переиспользуемые типобезопасные алгоритмы.','Напиши универсальный Stack<T>.',C+'programming-guide/generics/'],
['records','record и init','C# 9 / 10',2,'constructors struct','Record предоставляет семантику равенства по данным, with и init помогают создавать неизменяемые модели.','Создай record для DTO.',C+'language-reference/builtin-types/record'],
['patterns','Pattern matching','C# 7–11',2,'conditions inheritance','is, switch expressions, property, relational, list patterns.','Обработай разные типы сообщений.',C+'fundamentals/functional/pattern-matching'],
['operator','Перегрузка операторов','C# 1 / 14',3,'struct','Определи операции для пользовательских типов, сохраняя ожидаемое поведение.','Реализуй сложение вектора.',C+'language-reference/operators/operator-overloading']
]);
add('collections',[
['enumerable','IEnumerable и IEnumerator','C# 1 / 2',2,'interfaces arrays','Интерфейсы последовательного обхода; foreach получает перечислитель и вызывает MoveNext.','Реализуй собственную последовательность.',D+'api/system.collections.generic.ienumerable-1',true],
['yield','yield return / break','C# 2',2,'enumerable','Итератор возвращает элементы лениво; состояние метода сохраняется между MoveNext. ','Создай бесконечную последовательность и возьми первые 10 элементов.',C+'language-reference/statements/yield',true],
['list','List и Dictionary','C# 2',1,'generics arrays','Динамический массив и хеш-словарь; выбирай коллекцию по операции доступа.','Построй частотный словарь слов.',D+'standard/collections/'],
['sets','HashSet, Queue, Stack','C# 2 / .NET 3.5',2,'list','Множества, очередь FIFO и стек LIFO.','Проверь уникальность и скобочный баланс.',D+'standard/collections/'],
['delegates','Делегаты и Func / Action','C# 1 / .NET 3.5',2,'methods','Типобезопасные ссылки на методы; Func возвращает значение, Action выполняет действие.','Передай функцию сортировки.',C+'programming-guide/delegates/'],
['events','События','C# 1',2,'delegates','event ограничивает вызов делегата владельцем; подписка и отписка.','Реализуй уведомление об изменении заказа.',C+'programming-guide/events/'],
['lambda','Лямбда-выражения','C# 3',2,'delegates','Краткая запись функции, захват внешних переменных и замыкания.','Передай предикат для фильтра.',C+'language-reference/operators/lambda-expressions'],
['linq','LINQ','C# 3',2,'lambda enumerable','Where, Select, OrderBy, GroupBy, Any, All, Aggregate; композиция запросов.','Сгруппируй покупки по категории.',C+'linq/'],
['deferred','Ленивое выполнение','C# 3',3,'linq yield','Запрос часто выполняется только при перечислении; ToList материализует результат.','Проверь повторное перечисление изменяемого списка.',C+'linq/'],
['algorithms','Алгоритмы и Big O','Общий навык',2,'list sets','Оценка времени и памяти; поиск, сортировка, графы, деревья, хеширование.','Реализуй бинарный поиск и оцени сложность.','https://visualgo.net/en'],
['immutable','Immutable collections','.NET',3,'list records','Неизменяемые коллекции удобны для безопасной передачи состояния и снимков.','Сравни ImmutableArray с List.',D+'api/system.collections.immutable']
]);
add('advanced',[
['async','async / await','C# 5',2,'exceptions methods','Task и Task<T>, неблокирующее ожидание операций ввода-вывода.','Параллельно загрузи два URL через Task.WhenAll.',C+'asynchronous-programming/'],
['cancel','CancellationToken и таймауты','.NET 4',2,'async','Кооперативная отмена операций; передавай токен через все уровни.','Отмени HTTP-запрос через таймаут.',D+'standard/threading/cancellation-in-managed-threads'],
['threads','Потоки и синхронизация','.NET',3,'async','Thread, ThreadPool, lock, Interlocked, SemaphoreSlim; гонки и deadlock.','Защити общий счётчик от гонок.',D+'standard/threading/'],
['parallel','Parallel и Channels','.NET / Channels',3,'threads','CPU-параллелизм, producer-consumer, ограничение очередей и конкуренции.','Создай ограниченный канал задач.',D+'core/extensions/channels'],
['astream','IAsyncEnumerable','C# 8',3,'async yield','Асинхронный поток данных, await foreach и отмена перечисления.','Постранично читай данные API.',C+'language-reference/statements/iteration-statements'],
['dispose','IDisposable и using','C# 1 / 8',2,'exceptions interfaces','Детерминированное освобождение ресурсов; using и await using.','Закрой поток через using.',D+'standard/garbage-collection/implementing-dispose'],
['gc','GC и управление памятью','.NET',3,'memory dispose','Поколения сборщика мусора, LOH, аллокации и финализаторы.','Измерь выделения памяти.',D+'standard/garbage-collection/'],
['span','Span, Memory, ref struct','C# 7.2 / .NET',3,'gc arrays','Представления непрерывной памяти без лишних копий; ограничения времени жизни Span.','Разбери строку без Substring.',D+'standard/memory-and-spans/'],
['reflection','Reflection и атрибуты','.NET / C# 1',3,'classes','Метаданные типов, атрибуты и динамический вызов; учитывай AOT.','Прочитай собственный атрибут класса.',D+'fundamentals/reflection/'],
['expressions','Expression trees','C# 3',3,'lambda reflection','Деревья выражений представляют код как данные и используются провайдерами LINQ.','Построй Expression<Func<int,bool>>.',C+'advanced-topics/expression-trees/'],
['modern','Современный C# 12–14','C# 12–14',2,'records patterns extensions','Primary constructors, collection expressions, params collections, extension members, field и новые возможности Span.','Перепиши модель с primary constructor и коллекцией [].',C+'whats-new/csharp-14'],
['files','Файлы, JSON и потоки','.NET',2,'dispose','File, Stream, Path, System.Text.Json; кодировки и асинхронное чтение.','Сохрани список объектов в JSON.',D+'standard/serialization/system-text-json/overview'],
['aot','Native AOT и trimming','.NET 7+',3,'reflection gc','Компиляция в нативный код, уменьшение размера и ограничения динамической загрузки.','Опубликуй небольшой AOT CLI.',D+'core/deploying/native-aot/']
]);
add('tools',[
['git','Git','Актуально',1,'start','Коммиты, ветки, diff, status и история изменений.','Создай репозиторий и три коммита.','https://git-scm.com/book/ru/v2'],
['branches','Git: merge и rebase','Актуально',2,'git','Слияние веток, конфликты, rebase и cherry-pick.','Разреши конфликт слияния.','https://git-scm.com/docs'],
['github','GitHub / pull requests','Актуально',1,'branches','Удалённые репозитории, review, issues, pull request.','Открой PR в свой репозиторий.','https://docs.github.com/'],
['cli','dotnet CLI и NuGet','.NET 10',1,'start','restore, build, run, test, publish; управление пакетами и версиями.','Добавь пакет и опубликуй приложение.',D+'core/tools/'],
['debug','Отладка и диагностика','Актуально',1,'start','Breakpoints, watches, call stack, исключения и логи.','Найди ошибку через debugger.',L+'visualstudio/debugger/'],
['linux','Linux, Shell и сети','Актуально',2,'cli','Файловая система, права, процессы, терминал, DNS, порты и TCP.','Запусти приложение в Linux и проверь порт.','https://ubuntu.com/tutorials/command-line-for-beginners'],
['packages','Управление зависимостями','NuGet',2,'cli','SemVer, lock files, аудит уязвимостей, централизованные версии.','Настрой Directory.Packages.props.',L+'nuget/consume-packages/central-package-management']
]);
add('quality',[
['solid','SOLID и композиция','Общий навык',2,'interfaces','Пять принципов проектирования, композиция, разделение ответственности и зависимости от абстракций.','Раздели сервис на небольшие компоненты.',D+'architecture/'],
['di','Dependency Injection','.NET',2,'solid','Контейнер создаёт зависимости; Transient, Scoped, Singleton и контроль времени жизни.','Зарегистрируй сервис и интерфейс.',D+'core/extensions/dependency-injection'],
['tests','Unit-тесты','xUnit / NUnit',2,'methods','Автоматическая проверка изолированного поведения, Arrange Act Assert, параметризованные тесты.','Покрой калькулятор тестами.',D+'core/testing/'],
['integration','Интеграционные тесты','.NET',3,'tests di','Проверка нескольких компонентов вместе, включая HTTP и реальную БД.','Протестируй endpoint и PostgreSQL.','https://testcontainers.com/'],
['patterns2','Паттерны проектирования','Общий навык',3,'solid','Factory, Strategy, Observer, Adapter, Decorator; применяй по задаче.','Замени сложный switch стратегиями.','https://refactoring.guru/ru/design-patterns'],
['clean','Архитектура и DDD','Общий навык',3,'di patterns2','Границы модулей, доменная модель, слои, use cases, value objects.','Спроектируй модуль заказов.',D+'architecture/'],
['logging','Логи и конфигурация','.NET',2,'cli di','ILogger, structured logging, appsettings, Options и секреты.','Настрой логирование запросов.',D+'core/extensions/logging'],
['perf','Профилирование','Общий навык',3,'gc tests','BenchmarkDotNet, dotnet-counters, трассировки, измерение памяти и задержек.','Сравни две реализации алгоритма.','https://benchmarkdotnet.org/'],
['security','Безопасность приложений','Актуально',2,'exceptions','Валидация, управление секретами, инъекции, права доступа и обновление пакетов.','Устрани секрет из исходного кода.','https://owasp.org/www-project-top-ten/']
]);
add('backend',[
['http','HTTP, REST и JSON','Общий навык',1,'start','Методы HTTP, статусы, заголовки, ресурсы, сериализация и идемпотентность.','Отправь GET и POST через curl.',L+'aspnet/core/fundamentals/'],
['asp','ASP.NET Core','.NET 10',2,'http di async','Хост, middleware, маршрутизация, конфигурация и DI.','Создай Web API.',L+'aspnet/core/'],
['api','Minimal APIs и Controllers','.NET 6+',2,'asp','Endpoint, DTO, binding, validation, OpenAPI и обработка ошибок.','Создай CRUD для задач.',L+'aspnet/core/fundamentals/minimal-apis'],
['auth','Authentication / Authorization','ASP.NET Core',3,'api security','Cookies, JWT, OAuth 2.0, OpenID Connect, политики и роли.','Защити endpoint по роли.',L+'aspnet/core/security/'],
['clients','HttpClient и resilience','.NET',2,'http cancel','IHttpClientFactory, таймауты, retry, circuit breaker, отмена.','Подключи внешний API с таймаутом.',D+'core/resilience/http-resilience'],
['jobs','Фоновые задачи','.NET',2,'asp async','BackgroundService, очередь работ, graceful shutdown.','Создай фоновый обработчик.',L+'aspnet/core/fundamentals/host/hosted-services'],
['signalr','SignalR и WebSocket','ASP.NET Core',3,'api','Двусторонние сообщения, hubs и реальные обновления.','Сделай чат.',L+'aspnet/core/signalr/'],
['grpc','gRPC и Protobuf','.NET',3,'api','Контракт сообщений и RPC, streaming, HTTP/2.','Создай сервис каталога.',L+'aspnet/core/grpc/'],
['blazor','Blazor','.NET',2,'asp','Компоненты Razor, привязка данных, интерактивный UI на C#.','Создай форму списка задач.',L+'aspnet/core/blazor/'],
['webproject','Проект: Web API','Практика',3,'api auth ef integration','Полноценный сервис с БД, авторизацией, тестами и документацией.','Собери API трекера привычек.',L+'aspnet/core/tutorials/']
]);
add('data',[
['sql','SQL и реляционные БД','Общий навык',1,'start','SELECT, JOIN, GROUP BY, INSERT, UPDATE, DELETE и связи таблиц.','Напиши запрос отчёта о заказах.','https://www.postgresql.org/docs/current/tutorial-sql.html'],
['schema','Схема, индексы, транзакции','Общий навык',2,'sql','Нормализация, ограничения, ACID, изоляция, индексы и EXPLAIN.','Измерь запрос до и после индекса.','https://www.postgresql.org/docs/current/'],
['ado','ADO.NET','.NET',2,'sql async','Connection, Command, параметры SQL, DataReader и пул соединений.','Выполни параметризованный запрос.',D+'framework/data/adonet/'],
['ef','Entity Framework Core','.NET 10',2,'linq schema','DbContext, модели, tracking, миграции, LINQ to SQL.','Создай миграцию и CRUD.',L+'ef/core/'],
['efperf','EF Core производительность','EF Core',3,'ef','N+1, projection, AsNoTracking, split queries и конкуренция.','Оптимизируй запрос списка заказов.',L+'ef/core/performance/'],
['dapper','Dapper / SQL mapping','NuGet',2,'ado','Лёгкое отображение SQL-результатов в C#-объекты.','Напиши запрос отчёта через Dapper.','https://github.com/DapperLib/Dapper'],
['redis','Redis и кеширование','Актуально',2,'schema','Кеш, TTL, eviction, cache-aside и инвалидация.','Добавь кеш для дорогого запроса.','https://redis.io/docs/latest/'],
['nosql','NoSQL и документы','Актуально',3,'schema','Документные хранилища, модели доступа, компромиссы согласованности.','Спроектируй документ каталога.','https://www.mongodb.com/docs/']
]);
add('devops',[
['docker','Docker','Актуально',2,'linux cli','Образы, контейнеры, volumes, сети, registry и Dockerfile.','Упакуй .NET приложение в контейнер.','https://docs.docker.com/get-started/'],
['compose','Docker Compose','Актуально',2,'docker sql','Декларативный запуск нескольких сервисов, сети, volumes и healthchecks.','Запусти API и PostgreSQL вместе.','https://docs.docker.com/compose/'],
['cicd','CI/CD и GitHub Actions','Актуально',2,'github tests docker','Автоматическая сборка, тесты, публикация образов и доставка.','Создай pipeline build/test.','https://docs.github.com/actions'],
['deploy','Развёртывание','.NET',2,'compose security','Reverse proxy, TLS, настройки окружения, секреты и health checks.','Разверни API на сервере.',L+'aspnet/core/host-and-deploy/'],
['observability','OpenTelemetry','Актуально',3,'logging deploy','Метрики, трассировки и структурированные логи распределённых приложений.','Добавь trace для HTTP-запросов.','https://opentelemetry.io/docs/languages/dotnet/'],
['k8s','Kubernetes','Актуально',3,'deploy cicd','Pods, Deployments, Services, probes, конфигурация и масштабирование.','Разверни приложение в kind.','https://kubernetes.io/docs/tutorials/'],
['iac','Infrastructure as Code','Актуально',3,'deploy','Декларативная инфраструктура, Terraform, планирование и state.','Опиши тестовую инфраструктуру.','https://developer.hashicorp.com/terraform/docs']
]);
add('desktop',[
['ui','UI, binding и MVVM','Общий навык',2,'events di','Команды, уведомления об изменениях, ViewModel, разделение UI и логики.','Сделай форму с привязкой данных.','https://learn.microsoft.com/dotnet/communitytoolkit/mvvm/'],
['wpf','WPF (Windows)','.NET',2,'ui','XAML, ресурсные словари, шаблоны, layout и dispatcher.','Собери приложение заметок.',D+'desktop/wpf/'],
['avalonia','Avalonia (кроссплатформенно)','Актуально',2,'ui','XAML, стили, binding, платформенные особенности.','Запусти приложение на двух ОС.','https://docs.avaloniaui.net/'],
['maui','.NET MAUI','.NET 10',2,'ui','Общий код для Android, iOS и desktop; навигация и платформенные API.','Создай мобильный список задач.',L+'dotnet/maui/'],
['desktopproject','Проект: desktop','Практика',3,'ui files tests','Приложение с MVVM, настройками, локальным хранилищем и тестами.','Собери трекер обучения.','https://docs.avaloniaui.net/']
]);
add('game',[
['unity','Unity и жизненный цикл','Unity',2,'classes events','Сцены, GameObject, компоненты, MonoBehaviour и Update.','Создай управляемого персонажа.','https://learn.unity.com/'],
['gamephys','Физика и математика','Unity',2,'unity','Векторы, преобразования, коллайдеры, Rigidbody, физические шаги.','Сделай движение и столкновения.','https://docs.unity3d.com/Manual/'],
['gameassets','Ассеты, сцены и UI','Unity',2,'unity','Prefab, ScriptableObject, сцены, анимация и UI.','Создай инвентарь и меню.','https://docs.unity3d.com/Manual/'],
['gameperf','Оптимизация и ECS','Unity',3,'gamephys gc','Профилирование, pooling, draw calls, Job System и ECS по необходимости.','Измерь FPS и аллокации.','https://docs.unity3d.com/Manual/Profiler.html'],
['godot','Godot / C#','Godot .NET',2,'classes','Узлы, сцены, сигналы и .NET-версия движка.','Собери небольшой 2D прототип.','https://docs.godotengine.org/en/stable/tutorials/scripting/c_sharp/'],
['gameproject','Проект: игра','Практика',3,'classes','Маленькая законченная игра с меню, сохранением и сборкой.','Выпусти игровой прототип.','https://learn.unity.com/']
]);
add('cloud',[
['azure','Облачные сервисы','Azure / AWS',2,'deploy','Compute, managed database, storage, identity и конфигурация.','Разверни приложение в облаке.',L+'azure/'],
['queues','Брокеры сообщений','Актуально',3,'jobs','RabbitMQ, Kafka, delivery semantics, retry и dead-letter queue.','Свяжи два сервиса через очередь.','https://www.rabbitmq.com/tutorials'],
['distributed','Распределённые системы','Общий навык',3,'queues redis observability','Согласованность, идемпотентность, outbox, saga, отказоустойчивость.','Устрани повторную обработку сообщения.',D+'architecture/microservices/'],
['aspire','.NET Aspire','Актуально',2,'compose observability','Локальная оркестрация, service discovery и dashboard для распределённых приложений.','Запусти API и зависимости с AppHost.','https://aspire.dev/docs/'],
['cloudproject','Проект: production-ready','Практика',3,'distributed cicd azure','Сервис с очередью, БД, мониторингом, инфраструктурой и автоматической доставкой.','Разверни сервис и проверь восстановление.',D+'architecture/']
]);
const challenges=[
['base','challenge-base','Экзамен: учёт расходов','Создай консольный трекер бюджета без сторонних библиотек.','Требования: меню с добавлением, удалением и поиском расходов; массивы и циклы; методы с перегрузками; категории enum; проверка TryParse, null и исключений; отчёт по категориям и диапазону дат. Проверь ошибочный ввод, пустой список и переполнение.'],
['oop','challenge-oop','Экзамен: библиотека','Спроектируй библиотеку с доменной моделью и несколькими видами читателей.','Книги и читатели через классы и свойства; интерфейсы поиска и выдачи; полиморфизм штрафов; универсальное хранилище; record для истории; защити правила выдачи и возврата; продемонстрируй композицию и тестовые сценарии.'],
['collections','challenge-collections','Экзамен: анализатор заказов','Создай аналитический движок над большим набором заказов.','Читай заказы через yield; индексируй через Dictionary и HashSet; фильтруй делегатами; публикуй события; рассчитывай отчёты LINQ по клиентам и датам; сравни ленивое выполнение и материализацию; оцени Big O.'],
['advanced','challenge-advanced','Экзамен: загрузчик данных','Создай отказоустойчивый параллельный загрузчик JSON.','Используй async/await, CancellationToken, ограничение параллелизма, Channels, IAsyncEnumerable и асинхронное освобождение ресурсов; обработай ошибки и таймауты; измерь память и пропускную способность.'],
['tools','challenge-tools','Экзамен: командная разработка','Подготовь репозиторий для небольшого .NET проекта.','Создай feature-ветки, конфликт и его разрешение, PR, осмысленные коммиты, .gitignore, централизованные NuGet-версии; собери и запусти проект из CLI на Windows и Linux.'],
['quality','challenge-quality','Экзамен: сервис заказов','Переработай существующий код в тестируемый сервис заказов.','Раздели домен, инфраструктуру и сценарии; используй DI, SOLID и подходящие паттерны; добавь unit- и интеграционные тесты, структурированные логи, конфигурацию, проверку ввода и замер производительности.'],
['backend','challenge-backend','Экзамен: API магазина','Создай полноценный Web API интернет-магазина.','CRUD товаров и заказов, DTO, валидация, OpenAPI, авторизация по ролям, PostgreSQL, пагинация, фоновая задача и HTTP-клиент; обработка ошибок и интеграционные тесты.'],
['data','challenge-data','Экзамен: хранилище заказов','Спроектируй и реализуй слой хранения интернет-магазина.','Нормализуй схему, добавь ограничения, миграции EF Core, транзакции, параметризованные запросы, индексы и EXPLAIN; устрани N+1, добавь кеш Redis и проверь инвалидацию.'],
['devops','challenge-devops','Экзамен: доставка в production','Подготовь воспроизводимое развёртывание API.','Multi-stage Dockerfile, Compose с БД и volume, переменные окружения, non-root, healthchecks, CI с тестами и сборкой образа, HTTPS и мониторинг. Попробуй Kubernetes или Terraform дополнительно.'],
['desktop','challenge-desktop','Экзамен: личный планировщик','Собери законченное приложение с интерфейсом на выбранном UI-фреймворке.','MVVM, команды, привязки данных, формы с валидацией, фильтрация, асинхронная загрузка, локальное сохранение, тесты ViewModel и сборка для целевой платформы.'],
['game','challenge-game','Экзамен: мини-игра','Выпусти короткую игру на Unity или Godot.','Движение игрока, столкновения, враги или препятствия, UI и меню, уровень, сохранение результата, повторный запуск; измерь производительность и подготовь исполняемую сборку.'],
['cloud','challenge-cloud','Экзамен: распределённый сервис','Разверни систему из двух независимых сервисов.','Брокер сообщений, идемпотентность, outbox или аналогичная гарантия доставки, устойчивость к ошибкам, трассировки, метрики, CI/CD и управляемое хранилище. Проверь повтор сообщения и восстановление после сбоя.']
];
for(const [section,id,title,desc,practice] of challenges){const topics=skills.filter(s=>s.section===section);skills.push({id,title,version:'Комплексный проект',level:3,parents:topics.map(s=>s.id),desc,practice,url:topics[0].url,course:false,section,i:topics.length,challenge:true});}
sections.push(
 ['terminal','Терминал и системы','#82bfb0'],
 ['apiTools','API и сетевые инструменты','#7abac8'],
 ['diagnostics','Диагностика и профилирование','#b69add'],
 ['workflow','Рабочая среда и автоматизация','#9fbd88']
);
add('terminal',[
 ['terminal-shell','Bash и PowerShell','Актуально',1,'','Команды, переменные окружения, перенаправление вывода, pipelines и запуск скриптов.','Напиши скрипт сборки проекта для PowerShell или Bash.','https://learn.microsoft.com/powershell/scripting/overview'],
 ['terminal-fs','Файлы и права доступа','Актуально',1,'terminal-shell','Пути, glob, права файлов, владельцы, символьные ссылки и архивы.','Найди большие файлы и выставь разрешения для скрипта.','https://ubuntu.com/tutorials/command-line-for-beginners'],
 ['terminal-process','Процессы и службы','Актуально',2,'terminal-shell','PID, сигналы, завершение процессов, systemd и службы Windows.','Найди процесс по порту и настрой его запуск как службу.','https://learn.microsoft.com/windows-server/administration/windows-commands/'],
 ['terminal-ssh','SSH и удалённая работа','Актуально',2,'terminal-shell','Ключи SSH, конфигурация клиента, scp и безопасный доступ к удалённой машине.','Подключись к тестовой машине через SSH-ключ.','https://man.openbsd.org/ssh'],
 ['terminal-network','DNS, порты и TLS','Актуально',2,'terminal-process','DNS, TCP/UDP, порты, сертификаты и проверка соединения через системные утилиты.','Диагностируй недоступность тестового HTTP-сервиса.','https://developer.mozilla.org/ru/docs/Web/HTTP']
]);
add('apiTools',[
 ['api-curl','curl и HTTPie','Актуально',1,'','Командные HTTP-клиенты: заголовки, методы, тела запросов и аутентификация.','Отправь JSON-запрос и выведи статус ответа.','https://curl.se/docs/'],
 ['api-postman','Postman / Bruno','Актуально',1,'api-curl','Коллекции запросов, окружения, переменные, авторизация и скрипты проверки ответа.','Создай коллекцию CRUD-запросов к тестовому API.','https://docs.usebruno.com/'],
 ['api-openapi','OpenAPI и Swagger UI','Актуально',2,'api-postman','Контракт HTTP API, схемы запросов и ответов, интерактивная документация.','Опиши 3 операции API и проверь их в Swagger UI.','https://swagger.io/docs/specification/'],
 ['api-dbclient','DBeaver / pgAdmin','Актуально',1,'','Графические SQL-клиенты, просмотр схем, запуск SQL, планы и экспорт результатов.','Подключись к тестовой PostgreSQL и сделай отчёт.','https://dbeaver.com/docs/dbeaver/'],
 ['api-proxy','Fiddler и Wireshark','Актуально',2,'api-curl','Отладка HTTP-трафика и сетевых пакетов в собственной тестовой среде.','Найди причину ошибочного заголовка или соединения.','https://www.wireshark.org/docs/']
]);
add('diagnostics',[
 ['diag-ide','Debugger: Rider / Visual Studio','Актуально',1,'','Условные точки останова, watches, call stack, исключения и пошаговое выполнение.','Найди ошибку бизнес-логики через условный breakpoint.','https://learn.microsoft.com/visualstudio/debugger/'],
 ['diag-counters','dotnet-counters','.NET',2,'diag-ide','Мониторинг CPU, GC, памяти, ThreadPool и других метрик процесса.','Запиши метрики работающего .NET приложения.',D+'core/diagnostics/dotnet-counters'],
 ['diag-trace','dotnet-trace и PerfView','.NET',2,'diag-counters','Профилирование CPU, событий среды выполнения и задержек.','Найди горячий участок в нагрузочном тесте.',D+'core/diagnostics/dotnet-trace'],
 ['diag-dump','dotnet-dump и gcdump','.NET',3,'diag-counters','Снимки памяти, анализ зависаний, объектов и утечек.','Исследуй тестовую утечку памяти.',D+'core/diagnostics/dotnet-dump'],
 ['diag-benchmark','BenchmarkDotNet','Актуально',2,'diag-ide','Воспроизводимые микробенчмарки, прогрев, статистика и выделения памяти.','Сравни StringBuilder со строковой конкатенацией.','https://benchmarkdotnet.org/'],
 ['diag-load','k6 / нагрузочное тестирование','Актуально',2,'diag-trace','Нагрузочные сценарии, пропускная способность, p95 и пороги ошибок.','Проверь тестовый API под возрастающей нагрузкой.','https://grafana.com/docs/k6/latest/']
]);
add('workflow',[
 ['workflow-ide','Rider / Visual Studio / VS Code','Актуально',1,'','Навигация по коду, рефакторинг, шаблоны, инспекции, горячие клавиши и настройки.','Настрой редактор и выполни безопасный Rename Symbol.','https://www.jetbrains.com/help/rider/'],
 ['workflow-format','EditorConfig и dotnet format','.NET',1,'workflow-ide','Единый стиль проекта, форматирование и правила анализаторов.','Добавь .editorconfig и запусти dotnet format.',D+'core/tools/dotnet-format'],
 ['workflow-analyzers','Roslyn analyzers и Sonar','Актуально',2,'workflow-format','Статический анализ, диагностики, качество и автоматическая проверка кода.','Настрой правило анализатора как ошибку сборки.',D+'fundamentals/code-analysis/overview'],
 ['workflow-secrets','Секреты и аудит зависимостей','Актуально',2,'workflow-ide','User Secrets, переменные окружения, проверка NuGet-пакетов и ротация ключей.','Убери токен из конфигурации и проверь зависимости.',L+'aspnet/core/security/app-secrets'],
 ['workflow-docs','Markdown, Mermaid и ADR','Актуально',1,'','README, диаграммы, документация решений и инструкции запуска.','Напиши README и ADR о выборе базы данных.','https://mermaid.js.org/'],
 ['workflow-ai','AI-инструменты разработчика','Актуально',2,'workflow-ide','Помощь с навигацией, генерацией тестов и review; проверка изменений, секретов и результатов.','Используй помощника для тестов, затем проверь их вручную.','https://docs.github.com/copilot']
]);
const extraChallenges=[
 ['terminal','challenge-terminal','Экзамен: диагностика сервера','Подготовь тестовую Linux-машину для запуска приложения.','Настрой ключ SSH, создай скрипт запуска, выставь права, найди слушающий порт, проверь DNS и TLS, собери диагностические логи.'],
 ['apiTools','challenge-apiTools','Экзамен: проверка API','Подготовь полноценный набор проверок тестового API.','Создай коллекцию запросов, окружения и авторизацию; проверь успешные и ошибочные ответы, опиши контракт OpenAPI, проанализируй сетевой запрос и результаты SQL.'],
 ['diagnostics','challenge-diagnostics','Экзамен: расследование регрессии','Найди узкое место в намеренно замедленном тестовом сервисе.','Собери метрики, трассировки и снимок памяти, измерь нагрузку, воспроизведи проблему микробенчмарком, исправь и сравни показатели.'],
 ['workflow','challenge-workflow','Экзамен: готовый репозиторий','Подготовь репозиторий, удобный для команды.','Настрой IDE, EditorConfig, анализаторы, аудит пакетов и секреты, README и ADR. Проверь сборку и предложи полезный pull request.']
];
for(const [section,id,title,desc,practice] of extraChallenges){const topics=skills.filter(s=>s.section===section);skills.push({id,title,version:'Комплексный проект',level:3,parents:topics.map(s=>s.id),desc,practice,url:topics[0].url,course:false,section,i:topics.length,challenge:true});}
