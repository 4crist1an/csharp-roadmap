const sections=[
['base',roadmapText('Основы C#'),'#a994dc',0,0],
['oop',roadmapText('ООП и типы'),'#b59ce5',780,0],
['collections',roadmapText('Коллекции и LINQ'),'#e6b16c',1560,0],
['advanced',roadmapText('Продвинутый C#'),'#e6b16c',2340,0],
['tools',roadmapText('Git и инструменты'),'#79c8bb',0,950],
['quality',roadmapText('Качество и архитектура'),'#79c8bb',780,950],
['backend','Backend / ASP.NET Core','#71b9e8',1560,950],
['data',roadmapText('Базы данных'),'#72cbb3',2340,950],
['devops',roadmapText('Docker и DevOps'),'#77b6da',3120,950],
['desktop',roadmapText('Desktop и Mobile'),'#dc96d0',1560,1900],
['game','GameDev','#d4ac75',2340,1900],
['cloud',roadmapText('Cloud и распределённые системы'),'#95a9e7',3120,1900]
];
const L='https://learn.microsoft.com/'+(roadmapLanguage==='en'?'en-us/':'ru-ru/');
const C=L+'dotnet/csharp/';
const D=L+'dotnet/';
const playlist='https://www.youtube.com/playlist?list=PLQOaTSbfxUtD6kMmAYc8Fooqya3pjLs1N';
const skills=[];
function add(section,rows){rows.forEach((r,i)=>{const [id,title,version,level,parents,desc,practice,url,course=false]=r;skills.push({id,title,version,level,parents:parents.split(' ').filter(Boolean),desc,practice,url,course,section,i});});}
add('base',[
['start',roadmapText('SDK, IDE и проекты'),'.NET 10',1,'',roadmapText('SDK компилирует и запускает приложения. Solution объединяет проекты; csproj задаёт зависимости и целевую платформу.'),roadmapText('Создай консольный проект через dotnet new console.'),D+'core/tools/',true],
['types',roadmapText('Типы и переменные'),'C# 1',1,'start',roadmapText('int, long, double, decimal, bool, char, string; переменные, литералы и инициализация. var выводит статический тип.'),roadmapText('Посчитай стоимость покупки с decimal.'),C+'language-reference/builtin-types/',true],
['io',roadmapText('Консоль и преобразования'),'C# 1',1,'types',roadmapText('ReadLine, WriteLine, Parse, TryParse, Convert; явные и неявные преобразования, checked и unchecked.'),roadmapText('Считай число с проверкой ввода.'),C+'programming-guide/types/casting-and-type-conversions',true],
['operators',roadmapText('Операторы и логика'),'C# 1',1,'types',roadmapText('Арифметика, сравнение, &&, ||, !, ++, --, приоритет и короткое замыкание.'),roadmapText('Проверь диапазон допустимых значений.'),C+'language-reference/operators/',true],
['conditions','if, switch, ?:','C# 1',1,'operators',roadmapText('Условные ветвления, множественный выбор и тернарное выражение.'),roadmapText('Напиши калькулятор с switch.'),C+'language-reference/statements/selection-statements',true],
['loops',roadmapText('Циклы'),'C# 1',1,'conditions',roadmapText('for, while, do, foreach, break, continue, вложенные циклы.'),roadmapText('Выведи таблицу умножения.'),C+'language-reference/statements/iteration-statements',true],
['arrays',roadmapText('Массивы'),'C# 1',1,'loops',roadmapText('Одномерные, многомерные и зубчатые массивы; индексация, изменение размера.'),roadmapText('Найди минимум, сумму и индекс элемента.'),C+'language-reference/builtin-types/arrays',true],
['ranges',roadmapText('Индексы и диапазоны'),'C# 8',2,'arrays',roadmapText('Операторы ^ и .. обращаются к концу последовательности и срезам.'),roadmapText('Получи последние три элемента.'),C+'tutorials/ranges-indexes',true],
['methods',roadmapText('Методы и перегрузки'),'C# 1',1,'loops',roadmapText('Параметры, возвращаемые значения, область видимости, перегрузки; params, именованные и необязательные аргументы.'),roadmapText('Вынеси операции калькулятора в методы.'),C+'programming-guide/classes-and-structs/methods',true],
['refs','ref, out, in','C# 1 / 7.2',2,'methods',roadmapText('Передача по ссылке: ref читает и меняет, out требует присвоения, in ограничивает изменение параметра.'),roadmapText('Реализуй TryParse-подобный метод.'),C+'language-reference/keywords/method-parameters',true],
['recursion',roadmapText('Рекурсия'),'C# 1',2,'methods',roadmapText('Метод вызывает себя до достижения базового случая; учитывай глубину стека.'),roadmapText('Рекурсивно посчитай сумму цифр.'),C+'programming-guide/classes-and-structs/methods',true],
['null',roadmapText('Null и Nullable'),'C# 2 / 6 / 8',2,'types',roadmapText('Nullable<T>, ?, ??, ??=, ?. ; nullable reference types помогают обнаруживать возможный null.'),roadmapText('Обработай отсутствие значения без исключения.'),C+'nullable-references',true],
['enum',roadmapText('Перечисления'),'C# 1',1,'types',roadmapText('enum задаёт набор именованных числовых значений, Flags позволяет комбинировать флаги.'),roadmapText('Опиши статусы заказа.'),C+'language-reference/builtin-types/enum',true],
['strings',roadmapText('Строки и форматы'),'C# 6 / 11',1,'types',roadmapText('Строки неизменяемы; интерполяция, форматирование, raw strings и StringBuilder.'),roadmapText('Сформируй многострочный JSON.'),C+'programming-guide/strings/'],
['exceptions',roadmapText('Исключения'),'C# 1',1,'methods',roadmapText('try/catch/finally, throw, собственные исключения; обрабатывай ожидаемые ошибки.'),roadmapText('Обработай ошибку чтения файла.'),C+'fundamentals/exceptions/']
]);
add('oop',[
['classes',roadmapText('Классы и объекты'),'C# 1',1,'methods',roadmapText('Объект объединяет состояние и поведение; класс определяет его структуру.'),roadmapText('Создай класс BankAccount.'),C+'fundamentals/types/classes',true],
['memory',roadmapText('Value и reference types'),'C# 1',2,'types',roadmapText('Значимые типы копируют значение, ссылочные — ссылку. Размещение в памяти зависит от контекста.'),roadmapText('Сравни копирование struct и class.'),C+'fundamentals/types/',true],
['encapsulation',roadmapText('Инкапсуляция'),'C# 1',1,'classes',roadmapText('Модификаторы доступа, свойства get/set, защита инвариантов.'),roadmapText('Запрети отрицательный баланс.'),C+'fundamentals/object-oriented/',true],
['constructors',roadmapText('Конструкторы и this'),'C# 1 / 3',1,'classes',roadmapText('Инициализация объекта, цепочки конструкторов, this, object initializer.'),roadmapText('Добавь обязательное имя клиенту.'),C+'programming-guide/classes-and-structs/constructors',true],
['static','static, const, readonly','C# 1',1,'classes',roadmapText('Статические члены принадлежат типу, const вычисляется при компиляции, readonly задаётся при создании.'),roadmapText('Создай статический счётчик объектов.'),C+'language-reference/keywords/static',true],
['inheritance',roadmapText('Наследование и base'),'C# 1',1,'encapsulation constructors',roadmapText('Производный класс расширяет базовый; base обращается к его членам, protected разрешает доступ наследникам.'),roadmapText('Создай несколько видов транспорта.'),C+'fundamentals/object-oriented/inheritance',true],
['polymorphism',roadmapText('Полиморфизм'),'C# 1',2,'inheritance',roadmapText('virtual, override, abstract и sealed; вызов виртуального метода выбирает реализацию по фактическому типу.'),roadmapText('Вычисли площадь разных фигур.'),C+'fundamentals/object-oriented/polymorphism',true],
['interfaces',roadmapText('Интерфейсы'),'C# 1 / 8',2,'polymorphism',roadmapText('Контракты поведения, множественная реализация, явная реализация, default interface methods.'),roadmapText('Реализуй INotification двумя способами.'),C+'fundamentals/types/interfaces',true],
['extensions',roadmapText('Extension и partial'),'C# 2 / 3',2,'static',roadmapText('partial распределяет тип по файлам; extension methods расширяют доступный синтаксис без изменения типа.'),roadmapText('Добавь метод расширения для string.'),C+'programming-guide/classes-and-structs/extension-methods',true],
['struct',roadmapText('struct и boxing'),'C# 1',2,'memory',roadmapText('Структуры имеют семантику значений; boxing оборачивает значение в object.'),roadmapText('Сравни Point struct с классом.'),C+'language-reference/builtin-types/struct',true],
['generics',roadmapText('Generics и constraints'),'C# 2',2,'interfaces',roadmapText('Параметры типа T, ограничения where, переиспользуемые типобезопасные алгоритмы.'),roadmapText('Напиши универсальный Stack<T>.'),C+'programming-guide/generics/'],
['records',roadmapText('record и init'),'C# 9 / 10',2,'constructors struct',roadmapText('Record предоставляет семантику равенства по данным, with и init помогают создавать неизменяемые модели.'),roadmapText('Создай record для DTO.'),C+'language-reference/builtin-types/record'],
['patterns','Pattern matching','C# 7–11',2,'conditions inheritance','is, switch expressions, property, relational, list patterns.',roadmapText('Обработай разные типы сообщений.'),C+'fundamentals/functional/pattern-matching'],
['operator',roadmapText('Перегрузка операторов'),'C# 1 / 14',3,'struct',roadmapText('Определи операции для пользовательских типов, сохраняя ожидаемое поведение.'),roadmapText('Реализуй сложение вектора.'),C+'language-reference/operators/operator-overloading']
]);
add('collections',[
['enumerable',roadmapText('IEnumerable и IEnumerator'),'C# 1 / 2',2,'interfaces arrays',roadmapText('Интерфейсы последовательного обхода; foreach получает перечислитель и вызывает MoveNext.'),roadmapText('Реализуй собственную последовательность.'),D+'api/system.collections.generic.ienumerable-1',true],
['yield','yield return / break','C# 2',2,'enumerable',roadmapText('Итератор возвращает элементы лениво; состояние метода сохраняется между MoveNext. '),roadmapText('Создай бесконечную последовательность и возьми первые 10 элементов.'),C+'language-reference/statements/yield',true],
['list',roadmapText('List и Dictionary'),'C# 2',1,'generics arrays',roadmapText('Динамический массив и хеш-словарь; выбирай коллекцию по операции доступа.'),roadmapText('Построй частотный словарь слов.'),D+'standard/collections/'],
['sets','HashSet, Queue, Stack','C# 2 / .NET 3.5',2,'list',roadmapText('Множества, очередь FIFO и стек LIFO.'),roadmapText('Проверь уникальность и скобочный баланс.'),D+'standard/collections/'],
['delegates',roadmapText('Делегаты и Func / Action'),'C# 1 / .NET 3.5',2,'methods',roadmapText('Типобезопасные ссылки на методы; Func возвращает значение, Action выполняет действие.'),roadmapText('Передай функцию сортировки.'),C+'programming-guide/delegates/'],
['events',roadmapText('События'),'C# 1',2,'delegates',roadmapText('event ограничивает вызов делегата владельцем; подписка и отписка.'),roadmapText('Реализуй уведомление об изменении заказа.'),C+'programming-guide/events/'],
['lambda',roadmapText('Лямбда-выражения'),'C# 3',2,'delegates',roadmapText('Краткая запись функции, захват внешних переменных и замыкания.'),roadmapText('Передай предикат для фильтра.'),C+'language-reference/operators/lambda-expressions'],
['linq','LINQ','C# 3',2,'lambda enumerable',roadmapText('Where, Select, OrderBy, GroupBy, Any, All, Aggregate; композиция запросов.'),roadmapText('Сгруппируй покупки по категории.'),C+'linq/'],
['deferred',roadmapText('Ленивое выполнение'),'C# 3',3,'linq yield',roadmapText('Запрос часто выполняется только при перечислении; ToList материализует результат.'),roadmapText('Проверь повторное перечисление изменяемого списка.'),C+'linq/'],
['algorithms',roadmapText('Алгоритмы и Big O'),roadmapText('Общий навык'),2,'list sets',roadmapText('Оценка времени и памяти; поиск, сортировка, графы, деревья, хеширование.'),roadmapText('Реализуй бинарный поиск и оцени сложность.'),'https://visualgo.net/en'],
['immutable','Immutable collections','.NET',3,'list records',roadmapText('Неизменяемые коллекции удобны для безопасной передачи состояния и снимков.'),roadmapText('Сравни ImmutableArray с List.'),D+'api/system.collections.immutable']
]);
add('advanced',[
['async','async / await','C# 5',2,'exceptions methods',roadmapText('Task и Task<T>, неблокирующее ожидание операций ввода-вывода.'),roadmapText('Параллельно загрузи два URL через Task.WhenAll.'),C+'asynchronous-programming/'],
['cancel',roadmapText('CancellationToken и таймауты'),'.NET 4',2,'async',roadmapText('Кооперативная отмена операций; передавай токен через все уровни.'),roadmapText('Отмени HTTP-запрос через таймаут.'),D+'standard/threading/cancellation-in-managed-threads'],
['threads',roadmapText('Потоки и синхронизация'),'.NET',3,'async',roadmapText('Thread, ThreadPool, lock, Interlocked, SemaphoreSlim; гонки и deadlock.'),roadmapText('Защити общий счётчик от гонок.'),D+'standard/threading/'],
['parallel',roadmapText('Parallel и Channels'),'.NET / Channels',3,'threads',roadmapText('CPU-параллелизм, producer-consumer, ограничение очередей и конкуренции.'),roadmapText('Создай ограниченный канал задач.'),D+'core/extensions/channels'],
['astream','IAsyncEnumerable','C# 8',3,'async yield',roadmapText('Асинхронный поток данных, await foreach и отмена перечисления.'),roadmapText('Постранично читай данные API.'),C+'language-reference/statements/iteration-statements'],
['dispose',roadmapText('IDisposable и using'),'C# 1 / 8',2,'exceptions interfaces',roadmapText('Детерминированное освобождение ресурсов; using и await using.'),roadmapText('Закрой поток через using.'),D+'standard/garbage-collection/implementing-dispose'],
['gc',roadmapText('GC и управление памятью'),'.NET',3,'memory dispose',roadmapText('Поколения сборщика мусора, LOH, аллокации и финализаторы.'),roadmapText('Измерь выделения памяти.'),D+'standard/garbage-collection/'],
['span','Span, Memory, ref struct','C# 7.2 / .NET',3,'gc arrays',roadmapText('Представления непрерывной памяти без лишних копий; ограничения времени жизни Span.'),roadmapText('Разбери строку без Substring.'),D+'standard/memory-and-spans/'],
['reflection',roadmapText('Reflection и атрибуты'),'.NET / C# 1',3,'classes',roadmapText('Метаданные типов, атрибуты и динамический вызов; учитывай AOT.'),roadmapText('Прочитай собственный атрибут класса.'),D+'fundamentals/reflection/'],
['expressions','Expression trees','C# 3',3,'lambda reflection',roadmapText('Деревья выражений представляют код как данные и используются провайдерами LINQ.'),roadmapText('Построй Expression<Func<int,bool>>.'),C+'advanced-topics/expression-trees/'],
['modern',roadmapText('Современный C# 12–14'),'C# 12–14',2,'records patterns extensions',roadmapText('Primary constructors, collection expressions, params collections, extension members, field и новые возможности Span.'),roadmapText('Перепиши модель с primary constructor и коллекцией [].'),C+'whats-new/csharp-14'],
['files',roadmapText('Файлы, JSON и потоки'),'.NET',2,'dispose',roadmapText('File, Stream, Path, System.Text.Json; кодировки и асинхронное чтение.'),roadmapText('Сохрани список объектов в JSON.'),D+'standard/serialization/system-text-json/overview'],
['aot',roadmapText('Native AOT и trimming'),'.NET 7+',3,'reflection gc',roadmapText('Компиляция в нативный код, уменьшение размера и ограничения динамической загрузки.'),roadmapText('Опубликуй небольшой AOT CLI.'),D+'core/deploying/native-aot/']
]);
add('tools',[
['git','Git',roadmapText('Актуально'),1,'start',roadmapText('Коммиты, ветки, diff, status и история изменений.'),roadmapText('Создай репозиторий и три коммита.'),'https://git-scm.com/book/ru/v2'],
['branches',roadmapText('Git: merge и rebase'),roadmapText('Актуально'),2,'git',roadmapText('Слияние веток, конфликты, rebase и cherry-pick.'),roadmapText('Разреши конфликт слияния.'),'https://git-scm.com/docs'],
['github','GitHub / pull requests',roadmapText('Актуально'),1,'branches',roadmapText('Удалённые репозитории, review, issues, pull request.'),roadmapText('Открой PR в свой репозиторий.'),'https://docs.github.com/'],
['cli',roadmapText('dotnet CLI и NuGet'),'.NET 10',1,'start',roadmapText('restore, build, run, test, publish; управление пакетами и версиями.'),roadmapText('Добавь пакет и опубликуй приложение.'),D+'core/tools/'],
['debug',roadmapText('Отладка и диагностика'),roadmapText('Актуально'),1,'start',roadmapText('Breakpoints, watches, call stack, исключения и логи.'),roadmapText('Найди ошибку через debugger.'),L+'visualstudio/debugger/'],
['linux',roadmapText('Linux, Shell и сети'),roadmapText('Актуально'),2,'cli',roadmapText('Файловая система, права, процессы, терминал, DNS, порты и TCP.'),roadmapText('Запусти приложение в Linux и проверь порт.'),'https://ubuntu.com/tutorials/command-line-for-beginners'],
['packages',roadmapText('Управление зависимостями'),'NuGet',2,'cli',roadmapText('SemVer, lock files, аудит уязвимостей, централизованные версии.'),roadmapText('Настрой Directory.Packages.props.'),L+'nuget/consume-packages/central-package-management']
]);
add('quality',[
['solid',roadmapText('SOLID и композиция'),roadmapText('Общий навык'),2,'interfaces',roadmapText('Пять принципов проектирования, композиция, разделение ответственности и зависимости от абстракций.'),roadmapText('Раздели сервис на небольшие компоненты.'),D+'architecture/'],
['di','Dependency Injection','.NET',2,'solid',roadmapText('Контейнер создаёт зависимости; Transient, Scoped, Singleton и контроль времени жизни.'),roadmapText('Зарегистрируй сервис и интерфейс.'),D+'core/extensions/dependency-injection'],
['tests',roadmapText('Unit-тесты'),'xUnit / NUnit',2,'methods',roadmapText('Автоматическая проверка изолированного поведения, Arrange Act Assert, параметризованные тесты.'),roadmapText('Покрой калькулятор тестами.'),D+'core/testing/'],
['integration',roadmapText('Интеграционные тесты'),'.NET',3,'tests di',roadmapText('Проверка нескольких компонентов вместе, включая HTTP и реальную БД.'),roadmapText('Протестируй endpoint и PostgreSQL.'),'https://testcontainers.com/'],
['patterns2',roadmapText('Паттерны проектирования'),roadmapText('Общий навык'),3,'solid',roadmapText('Factory, Strategy, Observer, Adapter, Decorator; применяй по задаче.'),roadmapText('Замени сложный switch стратегиями.'),'https://refactoring.guru/ru/design-patterns'],
['clean',roadmapText('Архитектура и DDD'),roadmapText('Общий навык'),3,'di patterns2',roadmapText('Границы модулей, доменная модель, слои, use cases, value objects.'),roadmapText('Спроектируй модуль заказов.'),D+'architecture/'],
['logging',roadmapText('Логи и конфигурация'),'.NET',2,'cli di',roadmapText('ILogger, structured logging, appsettings, Options и секреты.'),roadmapText('Настрой логирование запросов.'),D+'core/extensions/logging'],
['perf',roadmapText('Профилирование'),roadmapText('Общий навык'),3,'gc tests',roadmapText('BenchmarkDotNet, dotnet-counters, трассировки, измерение памяти и задержек.'),roadmapText('Сравни две реализации алгоритма.'),'https://benchmarkdotnet.org/'],
['security',roadmapText('Безопасность приложений'),roadmapText('Актуально'),2,'exceptions',roadmapText('Валидация, управление секретами, инъекции, права доступа и обновление пакетов.'),roadmapText('Устрани секрет из исходного кода.'),'https://owasp.org/www-project-top-ten/']
]);
add('backend',[
['http',roadmapText('HTTP, REST и JSON'),roadmapText('Общий навык'),1,'start',roadmapText('Методы HTTP, статусы, заголовки, ресурсы, сериализация и идемпотентность.'),roadmapText('Отправь GET и POST через curl.'),L+'aspnet/core/fundamentals/'],
['asp','ASP.NET Core','.NET 10',2,'http di async',roadmapText('Хост, middleware, маршрутизация, конфигурация и DI.'),roadmapText('Создай Web API.'),L+'aspnet/core/'],
['api',roadmapText('Minimal APIs и Controllers'),'.NET 6+',2,'asp',roadmapText('Endpoint, DTO, binding, validation, OpenAPI и обработка ошибок.'),roadmapText('Создай CRUD для задач.'),L+'aspnet/core/fundamentals/minimal-apis'],
['auth','Authentication / Authorization','ASP.NET Core',3,'api security',roadmapText('Cookies, JWT, OAuth 2.0, OpenID Connect, политики и роли.'),roadmapText('Защити endpoint по роли.'),L+'aspnet/core/security/'],
['clients',roadmapText('HttpClient и resilience'),'.NET',2,'http cancel',roadmapText('IHttpClientFactory, таймауты, retry, circuit breaker, отмена.'),roadmapText('Подключи внешний API с таймаутом.'),D+'core/resilience/http-resilience'],
['jobs',roadmapText('Фоновые задачи'),'.NET',2,'asp async',roadmapText('BackgroundService, очередь работ, graceful shutdown.'),roadmapText('Создай фоновый обработчик.'),L+'aspnet/core/fundamentals/host/hosted-services'],
['signalr',roadmapText('SignalR и WebSocket'),'ASP.NET Core',3,'api',roadmapText('Двусторонние сообщения, hubs и реальные обновления.'),roadmapText('Сделай чат.'),L+'aspnet/core/signalr/'],
['grpc',roadmapText('gRPC и Protobuf'),'.NET',3,'api',roadmapText('Контракт сообщений и RPC, streaming, HTTP/2.'),roadmapText('Создай сервис каталога.'),L+'aspnet/core/grpc/'],
['blazor','Blazor','.NET',2,'asp',roadmapText('Компоненты Razor, привязка данных, интерактивный UI на C#.'),roadmapText('Создай форму списка задач.'),L+'aspnet/core/blazor/'],
['webproject',roadmapText('Проект: Web API'),roadmapText('Практика'),3,'api auth ef integration',roadmapText('Полноценный сервис с БД, авторизацией, тестами и документацией.'),roadmapText('Собери API трекера привычек.'),L+'aspnet/core/tutorials/']
]);
add('data',[
['sql',roadmapText('SQL и реляционные БД'),roadmapText('Общий навык'),1,'start',roadmapText('SELECT, JOIN, GROUP BY, INSERT, UPDATE, DELETE и связи таблиц.'),roadmapText('Напиши запрос отчёта о заказах.'),'https://www.postgresql.org/docs/current/tutorial-sql.html'],
['schema',roadmapText('Схема, индексы, транзакции'),roadmapText('Общий навык'),2,'sql',roadmapText('Нормализация, ограничения, ACID, изоляция, индексы и EXPLAIN.'),roadmapText('Измерь запрос до и после индекса.'),'https://www.postgresql.org/docs/current/'],
['ado','ADO.NET','.NET',2,'sql async',roadmapText('Connection, Command, параметры SQL, DataReader и пул соединений.'),roadmapText('Выполни параметризованный запрос.'),D+'framework/data/adonet/'],
['ef','Entity Framework Core','.NET 10',2,'linq schema',roadmapText('DbContext, модели, tracking, миграции, LINQ to SQL.'),roadmapText('Создай миграцию и CRUD.'),L+'ef/core/'],
['efperf',roadmapText('EF Core производительность'),'EF Core',3,'ef',roadmapText('N+1, projection, AsNoTracking, split queries и конкуренция.'),roadmapText('Оптимизируй запрос списка заказов.'),L+'ef/core/performance/'],
['dapper','Dapper / SQL mapping','NuGet',2,'ado',roadmapText('Лёгкое отображение SQL-результатов в C#-объекты.'),roadmapText('Напиши запрос отчёта через Dapper.'),'https://github.com/DapperLib/Dapper'],
['redis',roadmapText('Redis и кеширование'),roadmapText('Актуально'),2,'schema',roadmapText('Кеш, TTL, eviction, cache-aside и инвалидация.'),roadmapText('Добавь кеш для дорогого запроса.'),'https://redis.io/docs/latest/'],
['nosql',roadmapText('NoSQL и документы'),roadmapText('Актуально'),3,'schema',roadmapText('Документные хранилища, модели доступа, компромиссы согласованности.'),roadmapText('Спроектируй документ каталога.'),'https://www.mongodb.com/docs/']
]);
add('devops',[
['docker','Docker',roadmapText('Актуально'),2,'linux cli',roadmapText('Образы, контейнеры, volumes, сети, registry и Dockerfile.'),roadmapText('Упакуй .NET приложение в контейнер.'),'https://docs.docker.com/get-started/'],
['compose','Docker Compose',roadmapText('Актуально'),2,'docker sql',roadmapText('Декларативный запуск нескольких сервисов, сети, volumes и healthchecks.'),roadmapText('Запусти API и PostgreSQL вместе.'),'https://docs.docker.com/compose/'],
['cicd',roadmapText('CI/CD и GitHub Actions'),roadmapText('Актуально'),2,'github tests docker',roadmapText('Автоматическая сборка, тесты, публикация образов и доставка.'),roadmapText('Создай pipeline build/test.'),'https://docs.github.com/actions'],
['deploy',roadmapText('Развёртывание'),'.NET',2,'compose security',roadmapText('Reverse proxy, TLS, настройки окружения, секреты и health checks.'),roadmapText('Разверни API на сервере.'),L+'aspnet/core/host-and-deploy/'],
['observability','OpenTelemetry',roadmapText('Актуально'),3,'logging deploy',roadmapText('Метрики, трассировки и структурированные логи распределённых приложений.'),roadmapText('Добавь trace для HTTP-запросов.'),'https://opentelemetry.io/docs/languages/dotnet/'],
['k8s','Kubernetes',roadmapText('Актуально'),3,'deploy cicd',roadmapText('Pods, Deployments, Services, probes, конфигурация и масштабирование.'),roadmapText('Разверни приложение в kind.'),'https://kubernetes.io/docs/tutorials/'],
['iac','Infrastructure as Code',roadmapText('Актуально'),3,'deploy',roadmapText('Декларативная инфраструктура, Terraform, планирование и state.'),roadmapText('Опиши тестовую инфраструктуру.'),'https://developer.hashicorp.com/terraform/docs']
]);
add('desktop',[
['ui',roadmapText('UI, binding и MVVM'),roadmapText('Общий навык'),2,'events di',roadmapText('Команды, уведомления об изменениях, ViewModel, разделение UI и логики.'),roadmapText('Сделай форму с привязкой данных.'),'https://learn.microsoft.com/dotnet/communitytoolkit/mvvm/'],
['wpf','WPF (Windows)','.NET',2,'ui',roadmapText('XAML, ресурсные словари, шаблоны, layout и dispatcher.'),roadmapText('Собери приложение заметок.'),D+'desktop/wpf/'],
['avalonia',roadmapText('Avalonia (кроссплатформенно)'),roadmapText('Актуально'),2,'ui',roadmapText('XAML, стили, binding, платформенные особенности.'),roadmapText('Запусти приложение на двух ОС.'),'https://docs.avaloniaui.net/'],
['maui','.NET MAUI','.NET 10',2,'ui',roadmapText('Общий код для Android, iOS и desktop; навигация и платформенные API.'),roadmapText('Создай мобильный список задач.'),L+'dotnet/maui/'],
['desktopproject',roadmapText('Проект: desktop'),roadmapText('Практика'),3,'ui files tests',roadmapText('Приложение с MVVM, настройками, локальным хранилищем и тестами.'),roadmapText('Собери трекер обучения.'),'https://docs.avaloniaui.net/']
]);
add('game',[
['unity',roadmapText('Unity и жизненный цикл'),'Unity',2,'classes events',roadmapText('Сцены, GameObject, компоненты, MonoBehaviour и Update.'),roadmapText('Создай управляемого персонажа.'),'https://learn.unity.com/'],
['gamephys',roadmapText('Физика и математика'),'Unity',2,'unity',roadmapText('Векторы, преобразования, коллайдеры, Rigidbody, физические шаги.'),roadmapText('Сделай движение и столкновения.'),'https://docs.unity3d.com/Manual/'],
['gameassets',roadmapText('Ассеты, сцены и UI'),'Unity',2,'unity',roadmapText('Prefab, ScriptableObject, сцены, анимация и UI.'),roadmapText('Создай инвентарь и меню.'),'https://docs.unity3d.com/Manual/'],
['gameperf',roadmapText('Оптимизация и ECS'),'Unity',3,'gamephys gc',roadmapText('Профилирование, pooling, draw calls, Job System и ECS по необходимости.'),roadmapText('Измерь FPS и аллокации.'),'https://docs.unity3d.com/Manual/Profiler.html'],
['godot','Godot / C#','Godot .NET',2,'classes',roadmapText('Узлы, сцены, сигналы и .NET-версия движка.'),roadmapText('Собери небольшой 2D прототип.'),'https://docs.godotengine.org/en/stable/tutorials/scripting/c_sharp/'],
['gameproject',roadmapText('Проект: игра'),roadmapText('Практика'),3,'classes',roadmapText('Маленькая законченная игра с меню, сохранением и сборкой.'),roadmapText('Выпусти игровой прототип.'),'https://learn.unity.com/']
]);
add('cloud',[
['azure',roadmapText('Облачные сервисы'),'Azure / AWS',2,'deploy',roadmapText('Compute, managed database, storage, identity и конфигурация.'),roadmapText('Разверни приложение в облаке.'),L+'azure/'],
['queues',roadmapText('Брокеры сообщений'),roadmapText('Актуально'),3,'jobs',roadmapText('RabbitMQ, Kafka, delivery semantics, retry и dead-letter queue.'),roadmapText('Свяжи два сервиса через очередь.'),'https://www.rabbitmq.com/tutorials'],
['distributed',roadmapText('Распределённые системы'),roadmapText('Общий навык'),3,'queues redis observability',roadmapText('Согласованность, идемпотентность, outbox, saga, отказоустойчивость.'),roadmapText('Устрани повторную обработку сообщения.'),D+'architecture/microservices/'],
['aspire','.NET Aspire',roadmapText('Актуально'),2,'compose observability',roadmapText('Локальная оркестрация, service discovery и dashboard для распределённых приложений.'),roadmapText('Запусти API и зависимости с AppHost.'),'https://aspire.dev/docs/'],
['cloudproject',roadmapText('Проект: production-ready'),roadmapText('Практика'),3,'distributed cicd azure',roadmapText('Сервис с очередью, БД, мониторингом, инфраструктурой и автоматической доставкой.'),roadmapText('Разверни сервис и проверь восстановление.'),D+'architecture/']
]);
const challenges=[
['base','challenge-base',roadmapText('Экзамен: учёт расходов'),roadmapText('Создай консольный трекер бюджета без сторонних библиотек.'),roadmapText('Требования: меню с добавлением, удалением и поиском расходов; массивы и циклы; методы с перегрузками; категории enum; проверка TryParse, null и исключений; отчёт по категориям и диапазону дат. Проверь ошибочный ввод, пустой список и переполнение.')],
['oop','challenge-oop',roadmapText('Экзамен: библиотека'),roadmapText('Спроектируй библиотеку с доменной моделью и несколькими видами читателей.'),roadmapText('Книги и читатели через классы и свойства; интерфейсы поиска и выдачи; полиморфизм штрафов; универсальное хранилище; record для истории; защити правила выдачи и возврата; продемонстрируй композицию и тестовые сценарии.')],
['collections','challenge-collections',roadmapText('Экзамен: анализатор заказов'),roadmapText('Создай аналитический движок над большим набором заказов.'),roadmapText('Читай заказы через yield; индексируй через Dictionary и HashSet; фильтруй делегатами; публикуй события; рассчитывай отчёты LINQ по клиентам и датам; сравни ленивое выполнение и материализацию; оцени Big O.')],
['advanced','challenge-advanced',roadmapText('Экзамен: загрузчик данных'),roadmapText('Создай отказоустойчивый параллельный загрузчик JSON.'),roadmapText('Используй async/await, CancellationToken, ограничение параллелизма, Channels, IAsyncEnumerable и асинхронное освобождение ресурсов; обработай ошибки и таймауты; измерь память и пропускную способность.')],
['tools','challenge-tools',roadmapText('Экзамен: командная разработка'),roadmapText('Подготовь репозиторий для небольшого .NET проекта.'),roadmapText('Создай feature-ветки, конфликт и его разрешение, PR, осмысленные коммиты, .gitignore, централизованные NuGet-версии; собери и запусти проект из CLI на Windows и Linux.')],
['quality','challenge-quality',roadmapText('Экзамен: сервис заказов'),roadmapText('Переработай существующий код в тестируемый сервис заказов.'),roadmapText('Раздели домен, инфраструктуру и сценарии; используй DI, SOLID и подходящие паттерны; добавь unit- и интеграционные тесты, структурированные логи, конфигурацию, проверку ввода и замер производительности.')],
['backend','challenge-backend',roadmapText('Экзамен: API магазина'),roadmapText('Создай полноценный Web API интернет-магазина.'),roadmapText('CRUD товаров и заказов, DTO, валидация, OpenAPI, авторизация по ролям, PostgreSQL, пагинация, фоновая задача и HTTP-клиент; обработка ошибок и интеграционные тесты.')],
['data','challenge-data',roadmapText('Экзамен: хранилище заказов'),roadmapText('Спроектируй и реализуй слой хранения интернет-магазина.'),roadmapText('Нормализуй схему, добавь ограничения, миграции EF Core, транзакции, параметризованные запросы, индексы и EXPLAIN; устрани N+1, добавь кеш Redis и проверь инвалидацию.')],
['devops','challenge-devops',roadmapText('Экзамен: доставка в production'),roadmapText('Подготовь воспроизводимое развёртывание API.'),roadmapText('Multi-stage Dockerfile, Compose с БД и volume, переменные окружения, non-root, healthchecks, CI с тестами и сборкой образа, HTTPS и мониторинг. Попробуй Kubernetes или Terraform дополнительно.')],
['desktop','challenge-desktop',roadmapText('Экзамен: личный планировщик'),roadmapText('Собери законченное приложение с интерфейсом на выбранном UI-фреймворке.'),roadmapText('MVVM, команды, привязки данных, формы с валидацией, фильтрация, асинхронная загрузка, локальное сохранение, тесты ViewModel и сборка для целевой платформы.')],
['game','challenge-game',roadmapText('Экзамен: мини-игра'),roadmapText('Выпусти короткую игру на Unity или Godot.'),roadmapText('Движение игрока, столкновения, враги или препятствия, UI и меню, уровень, сохранение результата, повторный запуск; измерь производительность и подготовь исполняемую сборку.')],
['cloud','challenge-cloud',roadmapText('Экзамен: распределённый сервис'),roadmapText('Разверни систему из двух независимых сервисов.'),roadmapText('Брокер сообщений, идемпотентность, outbox или аналогичная гарантия доставки, устойчивость к ошибкам, трассировки, метрики, CI/CD и управляемое хранилище. Проверь повтор сообщения и восстановление после сбоя.')]
];
for(const [section,id,title,desc,practice] of challenges){const topics=skills.filter(s=>s.section===section);skills.push({id,title,version:roadmapText('Комплексный проект'),level:3,parents:topics.map(s=>s.id),desc,practice,url:topics[0].url,course:false,section,i:topics.length,challenge:true});}
sections.push(
 ['terminal',roadmapText('Терминал и системы'),'#82bfb0'],
 ['apiTools',roadmapText('API и сетевые инструменты'),'#7abac8'],
 ['diagnostics',roadmapText('Диагностика и профилирование'),'#b69add'],
 ['workflow',roadmapText('Рабочая среда и автоматизация'),'#9fbd88']
);
add('terminal',[
 ['terminal-shell',roadmapText('Bash и PowerShell'),roadmapText('Актуально'),1,'',roadmapText('Команды, переменные окружения, перенаправление вывода, pipelines и запуск скриптов.'),roadmapText('Напиши скрипт сборки проекта для PowerShell или Bash.'),'https://learn.microsoft.com/powershell/scripting/overview'],
 ['terminal-fs',roadmapText('Файлы и права доступа'),roadmapText('Актуально'),1,'terminal-shell',roadmapText('Пути, glob, права файлов, владельцы, символьные ссылки и архивы.'),roadmapText('Найди большие файлы и выставь разрешения для скрипта.'),'https://ubuntu.com/tutorials/command-line-for-beginners'],
 ['terminal-process',roadmapText('Процессы и службы'),roadmapText('Актуально'),2,'terminal-shell',roadmapText('PID, сигналы, завершение процессов, systemd и службы Windows.'),roadmapText('Найди процесс по порту и настрой его запуск как службу.'),'https://learn.microsoft.com/windows-server/administration/windows-commands/'],
 ['terminal-ssh',roadmapText('SSH и удалённая работа'),roadmapText('Актуально'),2,'terminal-shell',roadmapText('Ключи SSH, конфигурация клиента, scp и безопасный доступ к удалённой машине.'),roadmapText('Подключись к тестовой машине через SSH-ключ.'),'https://man.openbsd.org/ssh'],
 ['terminal-network',roadmapText('DNS, порты и TLS'),roadmapText('Актуально'),2,'terminal-process',roadmapText('DNS, TCP/UDP, порты, сертификаты и проверка соединения через системные утилиты.'),roadmapText('Диагностируй недоступность тестового HTTP-сервиса.'),'https://developer.mozilla.org/ru/docs/Web/HTTP']
]);
add('apiTools',[
 ['api-curl',roadmapText('curl и HTTPie'),roadmapText('Актуально'),1,'',roadmapText('Командные HTTP-клиенты: заголовки, методы, тела запросов и аутентификация.'),roadmapText('Отправь JSON-запрос и выведи статус ответа.'),'https://curl.se/docs/'],
 ['api-postman','Postman / Bruno',roadmapText('Актуально'),1,'api-curl',roadmapText('Коллекции запросов, окружения, переменные, авторизация и скрипты проверки ответа.'),roadmapText('Создай коллекцию CRUD-запросов к тестовому API.'),'https://docs.usebruno.com/'],
 ['api-openapi',roadmapText('OpenAPI и Swagger UI'),roadmapText('Актуально'),2,'api-postman',roadmapText('Контракт HTTP API, схемы запросов и ответов, интерактивная документация.'),roadmapText('Опиши 3 операции API и проверь их в Swagger UI.'),'https://swagger.io/docs/specification/'],
 ['api-dbclient','DBeaver / pgAdmin',roadmapText('Актуально'),1,'',roadmapText('Графические SQL-клиенты, просмотр схем, запуск SQL, планы и экспорт результатов.'),roadmapText('Подключись к тестовой PostgreSQL и сделай отчёт.'),'https://dbeaver.com/docs/dbeaver/'],
 ['api-proxy',roadmapText('Fiddler и Wireshark'),roadmapText('Актуально'),2,'api-curl',roadmapText('Отладка HTTP-трафика и сетевых пакетов в собственной тестовой среде.'),roadmapText('Найди причину ошибочного заголовка или соединения.'),'https://www.wireshark.org/docs/']
]);
add('diagnostics',[
 ['diag-ide','Debugger: Rider / Visual Studio',roadmapText('Актуально'),1,'',roadmapText('Условные точки останова, watches, call stack, исключения и пошаговое выполнение.'),roadmapText('Найди ошибку бизнес-логики через условный breakpoint.'),'https://learn.microsoft.com/visualstudio/debugger/'],
 ['diag-counters','dotnet-counters','.NET',2,'diag-ide',roadmapText('Мониторинг CPU, GC, памяти, ThreadPool и других метрик процесса.'),roadmapText('Запиши метрики работающего .NET приложения.'),D+'core/diagnostics/dotnet-counters'],
 ['diag-trace',roadmapText('dotnet-trace и PerfView'),'.NET',2,'diag-counters',roadmapText('Профилирование CPU, событий среды выполнения и задержек.'),roadmapText('Найди горячий участок в нагрузочном тесте.'),D+'core/diagnostics/dotnet-trace'],
 ['diag-dump',roadmapText('dotnet-dump и gcdump'),'.NET',3,'diag-counters',roadmapText('Снимки памяти, анализ зависаний, объектов и утечек.'),roadmapText('Исследуй тестовую утечку памяти.'),D+'core/diagnostics/dotnet-dump'],
 ['diag-benchmark','BenchmarkDotNet',roadmapText('Актуально'),2,'diag-ide',roadmapText('Воспроизводимые микробенчмарки, прогрев, статистика и выделения памяти.'),roadmapText('Сравни StringBuilder со строковой конкатенацией.'),'https://benchmarkdotnet.org/'],
 ['diag-load',roadmapText('k6 / нагрузочное тестирование'),roadmapText('Актуально'),2,'diag-trace',roadmapText('Нагрузочные сценарии, пропускная способность, p95 и пороги ошибок.'),roadmapText('Проверь тестовый API под возрастающей нагрузкой.'),'https://grafana.com/docs/k6/latest/']
]);
add('workflow',[
 ['workflow-ide','Rider / Visual Studio / VS Code',roadmapText('Актуально'),1,'',roadmapText('Навигация по коду, рефакторинг, шаблоны, инспекции, горячие клавиши и настройки.'),roadmapText('Настрой редактор и выполни безопасный Rename Symbol.'),'https://www.jetbrains.com/help/rider/'],
 ['workflow-format',roadmapText('EditorConfig и dotnet format'),'.NET',1,'workflow-ide',roadmapText('Единый стиль проекта, форматирование и правила анализаторов.'),roadmapText('Добавь .editorconfig и запусти dotnet format.'),D+'core/tools/dotnet-format'],
 ['workflow-analyzers',roadmapText('Roslyn analyzers и Sonar'),roadmapText('Актуально'),2,'workflow-format',roadmapText('Статический анализ, диагностики, качество и автоматическая проверка кода.'),roadmapText('Настрой правило анализатора как ошибку сборки.'),D+'fundamentals/code-analysis/overview'],
 ['workflow-secrets',roadmapText('Секреты и аудит зависимостей'),roadmapText('Актуально'),2,'workflow-ide',roadmapText('User Secrets, переменные окружения, проверка NuGet-пакетов и ротация ключей.'),roadmapText('Убери токен из конфигурации и проверь зависимости.'),L+'aspnet/core/security/app-secrets'],
 ['workflow-docs',roadmapText('Markdown, Mermaid и ADR'),roadmapText('Актуально'),1,'',roadmapText('README, диаграммы, документация решений и инструкции запуска.'),roadmapText('Напиши README и ADR о выборе базы данных.'),'https://mermaid.js.org/'],
 ['workflow-ai',roadmapText('AI-инструменты разработчика'),roadmapText('Актуально'),2,'workflow-ide',roadmapText('Помощь с навигацией, генерацией тестов и review; проверка изменений, секретов и результатов.'),roadmapText('Используй помощника для тестов, затем проверь их вручную.'),'https://docs.github.com/copilot']
]);
const extraChallenges=[
 ['terminal','challenge-terminal',roadmapText('Экзамен: диагностика сервера'),roadmapText('Подготовь тестовую Linux-машину для запуска приложения.'),roadmapText('Настрой ключ SSH, создай скрипт запуска, выставь права, найди слушающий порт, проверь DNS и TLS, собери диагностические логи.')],
 ['apiTools','challenge-apiTools',roadmapText('Экзамен: проверка API'),roadmapText('Подготовь полноценный набор проверок тестового API.'),roadmapText('Создай коллекцию запросов, окружения и авторизацию; проверь успешные и ошибочные ответы, опиши контракт OpenAPI, проанализируй сетевой запрос и результаты SQL.')],
 ['diagnostics','challenge-diagnostics',roadmapText('Экзамен: расследование регрессии'),roadmapText('Найди узкое место в намеренно замедленном тестовом сервисе.'),roadmapText('Собери метрики, трассировки и снимок памяти, измерь нагрузку, воспроизведи проблему микробенчмарком, исправь и сравни показатели.')],
 ['workflow','challenge-workflow',roadmapText('Экзамен: готовый репозиторий'),roadmapText('Подготовь репозиторий, удобный для команды.'),roadmapText('Настрой IDE, EditorConfig, анализаторы, аудит пакетов и секреты, README и ADR. Проверь сборку и предложи полезный pull request.')]
];
for(const [section,id,title,desc,practice] of extraChallenges){const topics=skills.filter(s=>s.section===section);skills.push({id,title,version:roadmapText('Комплексный проект'),level:3,parents:topics.map(s=>s.id),desc,practice,url:topics[0].url,course:false,section,i:topics.length,challenge:true});}
