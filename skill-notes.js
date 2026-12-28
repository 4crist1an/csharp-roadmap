/* Short original explanations, examples, and self-checks for each non-project skill.
   Snippets are illustrative; surrounding types/usings may be omitted. */
const skillNotes={};
function note(id,focus,example,question,answer){
 skillNotes[id]={focus:focus.split('|'),example,question,answer};
}
note('start',roadmapText('SDK содержит компилятор, CLI и средства сборки. Runtime запускает готовые приложения.|Проект .csproj задаёт TargetFramework и зависимости. Solution объединяет проекты.|Main или top-level statements задают точку входа.'),
'dotnet new console -n Hello\ncd Hello\ndotnet run\n// Program.cs: Console.WriteLine("Hello");',
roadmapText('Когда нужен SDK, а когда достаточно runtime?'),roadmapText('SDK нужен для разработки и сборки. Для запуска совместимых готовых приложений достаточно runtime.'));
note('types',roadmapText('int/long для целых, double для приближённых вычислений, decimal для денежных сумм.|bool хранит true/false, char один UTF-16 code unit, string последовательность.|var определяет статический тип при компиляции; тип переменной дальше не меняется.'),
'decimal price = 19.99m;\nint count = 3;\nvar total = price * count;\nConsole.WriteLine(total); // 59.97',
roadmapText('Почему 0.1m подходит для денег лучше 0.1?'),roadmapText('m создаёт decimal, точно представляющий многие десятичные дроби. double использует двоичное приближение.'));
note('io',roadmapText('ReadLine может вернуть null. WriteLine выводит строку с переносом.|Parse бросает исключение на неверном вводе; TryParse возвращает bool.|Каст из double в int отбрасывает дробную часть; checked выявляет целочисленное переполнение.'),
roadmapText('var raw = Console.ReadLine();\nif (int.TryParse(raw, out int age))\n    Console.WriteLine(age + 1);\nelse Console.WriteLine("Неверный ввод");'),
roadmapText('Что произойдёт при вводе abc?'),roadmapText('TryParse вернёт false, переменная age получит значение 0. Исключения из-за формата не будет.'));
note('operators',roadmapText('Умножение и деление выполняются раньше сложения; скобки меняют порядок.|&& и || могут пропускать правый операнд. & и | над bool вычисляют оба.|При int/int результат целый. Префиксный ++ возвращает новое значение, постфиксный — старое.'),
'int x = 5;\nConsole.WriteLine(x++); // 5\nConsole.WriteLine(++x); // 7\nConsole.WriteLine(7 / 2); // 3',
roadmapText('Почему условие x != 0 && 10 / x > 2 безопасно при x=0?'),roadmapText('Левая часть false, поэтому правая часть не вычисляется.'));
note('conditions',roadmapText('if проверяет bool и может иметь else if/else.|switch выбирает подходящую ветку; switch expression возвращает значение.|?: полезен для простого выбора значения.'),
'int score = 75;\nstring grade = score switch\n{ >= 90 => "A", >= 70 => "B", _ => "C" };\n// B',
roadmapText('Как выбрать ветку для любого значения?'),roadmapText('Использовать default в switch statement или _ в switch expression.'));
note('loops',roadmapText('for удобен при известном индексе, foreach — для последовательности.|while проверяет условие до тела, do/while после тела.|break завершает ближайший цикл, continue переходит к следующей итерации.'),
'int sum = 0;\nfor (int i = 1; i <= 5; i++)\n{ if (i % 2 == 0) sum += i; }\n// sum = 6',
roadmapText('Сколько раз выполнится do/while при ложном условии с самого начала?'),roadmapText('Один раз.'));
note('arrays',roadmapText('Массив имеет фиксированную длину и индексы 0..Length-1.|int[,] — прямоугольный массив, int[][] — массив массивов разной длины.|Array.Resize может создать новый массив и скопировать значения.'),
'int[] nums = [3, 5, 2];\nint min = nums[0];\nforeach (int n in nums)\n    if (n < min) min = n;\n// min = 2',
roadmapText('Что происходит при обращении nums[3]?'),roadmapText('Для массива длиной 3 это IndexOutOfRangeException.'));
note('ranges',roadmapText('^1 означает последний элемент, ^0 — позицию после конца.|Диапазон start..end включает start, исключает end.|Срез массива создаёт новый массив; Span позволяет работать с представлением памяти.'),
'int[] a = [10, 20, 30, 40];\nint last = a[^1]; // 40\nint[] middle = a[1..3]; // [20, 30]',
roadmapText('Что вернёт a[..^1]?'),roadmapText('Все элементы до последнего, не включая его: 10, 20, 30.'));
note('methods',roadmapText('Методы имеют сигнатуру, параметры, результат и область видимости.|Перегрузки различаются параметрами; возвращаемого типа недостаточно.|Необязательные аргументы задают default, именованные повышают ясность, params собирает аргументы.'),
'static decimal Total(decimal price, int qty = 1) => price * qty;\nConsole.WriteLine(Total(12.5m, qty: 2)); // 25.0',
roadmapText('Можно ли перегрузить метод только изменив int результата на string?'),roadmapText('Нет, параметры должны различаться.'));
note('refs',roadmapText('Обычный параметр получает копию значения или ссылки.|ref позволяет читать и менять переменную вызывающего кода; out требует присвоения.|in ограничивает присваивание параметру, но не делает весь объект неизменяемым.'),
'static void Increment(ref int x) => x++;\nint a = 1; Increment(ref a); // a = 2\nint.TryParse("42", out int n); // n = 42',
roadmapText('Чем out отличается от ref при вызове?'),roadmapText('ref-переменная должна быть заранее инициализирована; out можно передать без начального значения.'));
note('recursion',roadmapText('Рекурсия должна иметь базовый случай и приближаться к нему.|Каждый вызов создаёт стековый кадр; глубокая рекурсия может переполнить стек.|Цикл часто проще для линейной обработки.'),
'static int Factorial(int n) => n <= 1 ? 1 : n * Factorial(n - 1);\nConsole.WriteLine(Factorial(4)); // 24',
roadmapText('Что произойдёт, если рекурсивный вызов не приближает n к базе?'),roadmapText('Рекурсия не завершится нормально, вероятно StackOverflowException.'));
note('null',roadmapText('int? означает Nullable<int>; string? аннотирует возможный null.|?. прекращает доступ по цепочке при null; ?? выбирает запасное значение.|??= присваивает только при null; nullable-анализ помогает на этапе компиляции.'),
'string? name = null;\nint length = name?.Length ?? 0; // 0\nname ??= "Guest";',
roadmapText('Защищает ли string без ? от null во время исполнения?'),roadmapText('Нет, это статическая проверка с предупреждениями, а не гарантия runtime.'));
note('enum',roadmapText('enum даёт именованные числовые варианты. Методы принимают тип перечисления.|Значение может быть и неименованным, поэтому проверяй внешние данные.|Flags позволяет комбинировать независимые степени двойки.'),
'enum OrderStatus { New, Paid, Shipped }\nOrderStatus status = OrderStatus.Paid;\nConsole.WriteLine(status); // Paid',
roadmapText('Почему не стоит хранить статус заказа произвольной строкой?'),roadmapText('Перечисление ограничивает обычный выбор вариантов и предотвращает опечатки типов.'));
note('strings',roadmapText('string неизменяем: Replace/Trim создают результат.|Интерполяция $ и форматы управляют выводом; raw strings удобны для JSON.|StringBuilder уменьшает аллокации при множественных добавлениях.'),
roadmapText('decimal price = 12.5m;\nConsole.WriteLine($"Цена: {price:F2}");\nvar sb = new System.Text.StringBuilder();\nsb.Append("Hello").Append(" C#");'),
roadmapText('Изменит ли s.Trim() исходную строку s?'),roadmapText('Нет, нужно использовать возвращаемое значение.'));
note('exceptions',roadmapText('try/catch обрабатывает исключения ожидаемых типов, finally выполняет очистку.|throw; сохраняет исходный стек при повторном бросании.|Не скрывай неожиданные ошибки пустым catch и не используй исключения для обычной проверки ввода.'),
roadmapText('try { var text = File.ReadAllText("data.txt"); }\ncatch (FileNotFoundException)\n{ Console.WriteLine("Файл отсутствует"); }'),
roadmapText('Для чего finally, если есть catch?'),roadmapText('Он выполняется и при нормальном завершении, и при исключении, позволяя выполнить очистку.'));
note('classes',roadmapText('Класс задаёт тип, объект — конкретный экземпляр.|Поля и свойства хранят состояние; методы реализуют поведение.|new создаёт экземпляр, разные экземпляры имеют собственное состояние.'),
'class Counter { public int Value { get; private set; } public void Increment() => Value++; }\n// var c = new Counter(); c.Increment(); // 1',
roadmapText('Будут ли два объекта Counter автоматически иметь один Value?'),roadmapText('Нет, свойство экземпляра хранится отдельно.'));
note('memory',roadmapText('Присваивание value type копирует значение; у reference type копируется ссылка.|class — ссылочный тип, struct — значимый; string ссылочный и неизменяемый.|Нельзя просто утверждать, что все value types размещены на стеке: поля объекта, boxing и оптимизации меняют размещение.'),
'int a = 1; int b = a; b++; // a=1\nvar x = new List<int>(); var y = x;\ny.Add(5); // x.Count=1',
roadmapText('Почему изменение y видно через x?'),roadmapText('Обе переменные содержат ссылки на один List.'));
note('encapsulation',roadmapText('public задаёт внешний контракт, private скрывает детали, protected доступен наследникам.|Состояние изменяется через методы и проверяемые свойства.|Инвариант — условие, которое объект всегда сохраняет.'),
'class Account\n{\n public decimal Balance { get; private set; }\n public void Deposit(decimal amount)\n { if (amount <= 0) throw new ArgumentOutOfRangeException(); Balance += amount; }\n}',
roadmapText('Почему public set может нарушить инкапсуляцию баланса?'),roadmapText('Внешний код может присвоить отрицательное значение, обойдя бизнес-правила.'));
note('constructors',roadmapText('Конструктор инициализирует объект, не имеет возвращаемого типа.|this(...) вызывает другой конструктор, base(...) — конструктор базового типа.|Object initializer задаёт доступные свойства после конструктора.'),
'class User { public string Name { get; }\n public User(string name) { Name = name; }\n public User() : this("Guest") { } }',
roadmapText('Что происходит первым: initializer или конструктор?'),roadmapText('Сначала выполняется конструктор, затем присваивания initializer.'));
note('static',roadmapText('static принадлежит типу, а не объекту; статический конструктор выполняется при инициализации типа.|const — compile-time константа, readonly присваивается в объявлении или конструкторе.|Общее изменяемое static состояние требует осторожности при многопоточности и тестах.'),
'class Settings { public const int Limit = 10; public readonly string Name; public Settings(string name) => Name = name; }',
roadmapText('Можно ли вычислить const через DateTime.Now?'),roadmapText('Нет, значение должно быть вычислимо во время компиляции.'));
note('inheritance',roadmapText('Наследование выражает отношение is-a, производный класс получает доступные члены базового.|base позволяет обращаться к реализации и конструктору базового.|Композиция полезна, когда объект имеет другой объект, а не является им.'),
'class Animal { public string Name { get; } public Animal(string name) => Name = name; }\nclass Dog : Animal { public Dog(string name) : base(name) { } }',
roadmapText('Может ли класс C# наследовать непосредственно два класса?'),roadmapText('Нет. Он может реализовать несколько интерфейсов.'));
note('polymorphism',roadmapText('virtual разрешает переопределение, override изменяет реализацию, abstract требует её.|Вызов virtual через базовую ссылку выбирает фактический тип объекта.|new скрывает член, но не заменяет механизм virtual dispatch.'),
'abstract class Shape { public abstract double Area(); }\nclass Square(double side) : Shape { public override double Area() => side * side; }\n// Shape s = new Square(3); s.Area() == 9',
roadmapText('Почему Shape s = new Square(3) вызывает Area Square?'),roadmapText('Метод виртуальный/абстрактный, поэтому реализация выбирается по runtime типу.'));
note('interfaces',roadmapText('Интерфейс определяет контракт; класс может реализовать несколько интерфейсов.|Явная реализация доступна через ссылку интерфейса.|Интерфейсы удобны для DI и подмен в тестах.'),
'interface INotifier { void Send(string text); }\nclass ConsoleNotifier : INotifier { public void Send(string text) => Console.WriteLine(text); }',
roadmapText('Можно ли new INotifier()?'),roadmapText('Нет. Создаётся экземпляр реализации, который присваивается интерфейсной переменной.'));
note('extensions',roadmapText('Extension method объявляется статическим и первым параметром this T.|Метод разрешается на этапе компиляции; настоящий метод экземпляра имеет приоритет.|partial разделяет объявление типа на несколько файлов одного проекта.'),
'static class TextExtensions { public static bool IsBlank(this string? s) => string.IsNullOrWhiteSpace(s); }\n// "  ".IsBlank() == true',
roadmapText('Может ли extension method напрямую читать private поле типа?'),roadmapText('Нет, правила доступа сохраняются.'));
note('struct',roadmapText('struct имеет семантику значений, копирование может быть дорогим для больших структур.|readonly struct защищает состояние от изменения.|boxing преобразует value type в object или интерфейс, обычно создавая объект.'),
'readonly record struct Point(int X, int Y);\nPoint p = new(1,2);\nobject boxed = p; // boxing',
roadmapText('Что произойдёт при изменении копии mutable struct?'),roadmapText('Оригинальная структура обычно не меняется, если не используется ссылка ref.'));
note('generics',roadmapText('Параметр T сохраняет типобезопасность и уменьшает boxing.|where T : class/struct/new()/Interface задаёт ограничения.|Generic-интерфейсы могут поддерживать ковариантность out и контравариантность in для ссылочных типов.'),
'static T First<T>(T[] items) => items[0];\nint x = First(new[] { 1, 2 }); // 1',
roadmapText('Почему List<int> лучше List<object> для целых?'),roadmapText('Типы проверяются компилятором и не нужны преобразования object/boxing каждого int.'));
note('records',roadmapText('record class предоставляет равенство по данным, record struct — значимый вариант.|with создаёт копию с изменёнными свойствами; вложенные ссылки могут оставаться общими.|init позволяет присваивать значение при инициализации.'),
'record User(string Name, int Age);\nvar a = new User("Ann", 20);\nvar b = a with { Age = 21 };',
roadmapText('Будут ли два record User("Ann",20) равны оператором ==?'),roadmapText('Да, при стандартной реализации равенства по значениям.'));
note('patterns',roadmapText('is проверяет форму/тип и может привязать переменную.|switch expression использует property, relational, list patterns.|Ветки проверяются по порядку, _ служит fallback.'),
'static string Label(object x) => x switch\n{ int n and > 0 => "positive", string { Length: 0 } => "empty", _ => "other" };',
roadmapText('Что вернёт Label(5)?'),roadmapText('positive, потому что объект int и больше нуля.'));
note('operator',roadmapText('Пользовательские операторы объявляются с operator и должны иметь предсказуемую семантику.|Для равенства важно согласовать ==, !=, Equals и GetHashCode.|Перегрузкой нельзя изменить приоритет существующего оператора.'),
'readonly record struct Vector(int X, int Y)\n{ public static Vector operator +(Vector a, Vector b) => new(a.X+b.X,a.Y+b.Y); }',
roadmapText('Чему равна сумма Vector(1,2)+Vector(3,4)?'),'Vector(4,6).');
note('enumerable',roadmapText('IEnumerable<T> описывает перечислимую последовательность; GetEnumerator возвращает IEnumerator<T>.|MoveNext перемещает курсор, Current читает текущий элемент, Dispose освобождает перечислитель.|foreach обычно сам управляет перечислителем.'),
'IEnumerable<int> values = new[] { 1, 2 };\nusing var e = values.GetEnumerator();\nwhile (e.MoveNext()) Console.WriteLine(e.Current);',
roadmapText('Можно ли читать Current до первого MoveNext?'),roadmapText('Нет, перечислитель ещё не установлен на элемент.'));
note('yield',roadmapText('yield return приостанавливает итератор до следующего MoveNext, сохраняя локальное состояние.|yield break завершает последовательность.|Код выполняется при перечислении, а не при создании IEnumerable.'),
'static IEnumerable<int> Count()\n{ for (int i=1; i<=3; i++) yield return i; }\nConsole.WriteLine(string.Join(",", Count())); // 1,2,3',
roadmapText('Когда выполнится тело Count, если вызвать Count(), но не перечислять?'),roadmapText('Не выполнится до начала перечисления.'));
note('list',roadmapText('List<T> — динамический массив, доступ по индексу O(1); вставка в середину O(n).|Dictionary<TKey,TValue> использует хеширование, типичный поиск по ключу O(1).|TryGetValue безопаснее проверки через индексатор отсутствующего ключа.'),
'var counts = new Dictionary<string,int>();\ncounts["cat"] = 2;\nif (counts.TryGetValue("cat", out int n))\n    Console.WriteLine(n); // 2',
roadmapText('Что выбрать для счётчика слов по слову-ключу?'),'Dictionary<string,int>.');
note('sets',roadmapText('HashSet<T> хранит уникальные элементы и быстрый поиск.|Queue<T> работает FIFO: первый вошёл — первый вышел.|Stack<T> работает LIFO: последний вошёл — первый вышел.'),
'var q = new Queue<int>(); q.Enqueue(1); q.Enqueue(2);\nConsole.WriteLine(q.Dequeue()); // 1\nvar unique = new HashSet<int> { 1,1,2 }; // Count=2',
roadmapText('Какая коллекция подходит для проверки парных скобок?'),roadmapText('Stack<char>, потому что последняя открывающая скобка закрывается первой.'));
note('delegates',roadmapText('Делегат содержит ссылку на метод с совместимой сигнатурой.|Func<...,TResult> возвращает результат; Action<...> ничего не возвращает.|Multicast delegate может вызывать несколько подписчиков.'),
'Func<int,int,int> add = (a,b) => a+b;\nAction<int> print = Console.WriteLine;\nprint(add(2,3)); // 5',
roadmapText('Что означает последний тип в Func<int,string,bool>?'),roadmapText('Тип результата bool; параметры int и string.'));
note('events',roadmapText('event публикует событие, внешние объекты могут подписаться через += и отписаться через -=.|Вызов события доступен его объявляющему типу.|Долгоживущий publisher может удерживать подписчика, если не отписаться.'),
'class Timer { public event Action? Tick; public void Raise() => Tick?.Invoke(); }\n// t.Tick += () => Console.WriteLine("tick");',
roadmapText('Почему вызывается Tick?.Invoke(), а не просто Tick()?'),roadmapText('Событие может не иметь подписчиков и быть null.'));
note('lambda',roadmapText('Лямбда — краткая запись анонимной функции, выражение или блок.|Лямбды могут захватывать локальные переменные, образуя замыкание.|В LINQ лямбда часто задаёт фильтр, проекцию или ключ сортировки.'),
'int limit = 3;\nFunc<int,bool> test = n => n > limit;\nlimit = 10;\nConsole.WriteLine(test(5)); // false',
roadmapText('Захватывает ли лямбда снимок значения limit?'),roadmapText('Обычно захватывается сама переменная, поэтому виден последующий результат присваивания.'));
note('linq',roadmapText('Where фильтрует, Select преобразует, OrderBy сортирует, GroupBy группирует.|Any/All проверяют условия, Sum/Count агрегируют.|LINQ to Objects работает с IEnumerable, провайдеры IQueryable могут переводить запрос в SQL.'),
'int[] nums = [1,2,3,4,5];\nvar result = nums.Where(n => n%2==0).Select(n => n*n).ToArray();\n// [4,16]',
roadmapText('Чем Where отличается от Select?'),roadmapText('Where выбирает элементы, Select преобразует каждый элемент в новое значение.'));
note('deferred',roadmapText('Большинство операторов LINQ возвращают ленивый IEnumerable.|ToList/ToArray немедленно перечисляют и материализуют текущий результат.|Повторное перечисление может быть дорогим и увидеть изменённый источник.'),
'var nums = new List<int>{1,2};\nvar query = nums.Where(n=>n>1);\nnums.Add(3);\nConsole.WriteLine(string.Join(",",query)); // 2,3',
roadmapText('Как зафиксировать результат до добавления 3?'),roadmapText('Вызвать ToList или ToArray до изменения исходной коллекции.'));
note('algorithms',roadmapText('Big O описывает рост времени или памяти относительно входа.|Линейный поиск O(n), бинарный O(log n) требует сортированного массива.|Hash table обычно O(1) поиска, сортировка сравнением обычно O(n log n).'),
'int[] sorted = [2,4,6,8,10];\nint index = Array.BinarySearch(sorted, 8); // 3',
roadmapText('Почему бинарный поиск нельзя применить к произвольному несортированному массиву?'),roadmapText('Сравнение с серединой не позволит правильно отбросить половину.'));
note('immutable',roadmapText('Immutable collections возвращают новую коллекцию при операции изменения.|Существующие ссылки сохраняют старую версию; структурное разделение уменьшает копирование.|ImmutableArray и ImmutableList подходят для снимков и безопасной передачи состояния.'),
'var old = System.Collections.Immutable.ImmutableArray.Create(1,2);\nvar newer = old.Add(3);\n// old.Length=2, newer.Length=3',
roadmapText('Изменит ли old.Add(3) старый массив?'),roadmapText('Нет, возвращается новое значение.'));
note('async',roadmapText('Task представляет результат или завершение операции, await неблокирующе ожидает его.|Async I/O не равен созданию нового потока; Task.Run полезен для CPU-bound работы по необходимости.|async void обычно нужен только для обработчиков событий.'),
'using var client = new HttpClient();\nstring body = await client.GetStringAsync("https://example.com");\nConsole.WriteLine(body.Length);',
roadmapText('Чем await отличается от Task.Result?'),roadmapText('await позволяет продолжать работу без блокирования текущего потока, Result блокирует до получения результата.'));
note('cancel',roadmapText('CancellationToken передаётся по цепочке вызовов; операция должна кооперативно проверять отмену.|CancellationTokenSource.CancelAfter задаёт отмену по таймеру.|OperationCanceledException сообщает об отмене, она не обязана означать неисправность.'),
'using var cts = new CancellationTokenSource(TimeSpan.FromSeconds(1));\ntry { await Task.Delay(5000, cts.Token); }\ncatch (OperationCanceledException) { Console.WriteLine("Cancelled"); }',
roadmapText('Убивает ли Cancel поток принудительно?'),roadmapText('Нет, он сигнализирует операции, которая сама реагирует на токен.'));
note('threads',roadmapText('ThreadPool переиспользует потоки; Task обычно удобнее прямого Thread.|lock обеспечивает взаимное исключение, Interlocked атомарные операции.|SemaphoreSlim ограничивает параллельный доступ; неправильный порядок блокировок может вызвать deadlock.'),
'int counter = 0;\nParallel.For(0, 1000, _ => Interlocked.Increment(ref counter));\n// counter=1000',
roadmapText('Почему counter++ небезопасен при нескольких потоках?'),roadmapText('Операция включает чтение, вычисление и запись, которые могут пересекаться.'));
note('parallel',roadmapText('Parallel.For/ForEach используют несколько потоков для CPU-bound работы.|Channel<T> связывает producer и consumer, bounded channel создаёт backpressure.|Ограничивай степень параллелизма и завершай writer.'),
'var channel = System.Threading.Channels.Channel.CreateBounded<int>(3);\nawait channel.Writer.WriteAsync(42);\nchannel.Writer.Complete();\nawait foreach (var n in channel.Reader.ReadAllAsync()) Console.WriteLine(n);',
roadmapText('Что происходит, если bounded channel заполнен и выбран режим Wait?'),roadmapText('WriteAsync ждёт освобождения места или отмены.'));
note('astream',roadmapText('IAsyncEnumerable<T> выдаёт элементы асинхронно по мере готовности.|await foreach асинхронно ждёт каждый MoveNextAsync.|EnumeratorCancellation связывает токен с итератором.'),
'static async IAsyncEnumerable<int> Stream()\n{ for(int i=0;i<3;i++){ await Task.Delay(10); yield return i; } }\n// await foreach (int i in Stream()) Console.WriteLine(i);',
roadmapText('Нужно ли ждать завершения всего потока, чтобы получить первый элемент?'),roadmapText('Нет, элементы потребляются по мере готовности.'));
note('dispose',roadmapText('IDisposable освобождает внешний ресурс детерминированно, не заменяя GC.|using преобразуется в try/finally с Dispose.|IAsyncDisposable и await using применяются к асинхронной очистке.'),
roadmapText('using var reader = File.OpenText("data.txt");\nstring? first = reader.ReadLine();\n// reader.Dispose() при выходе из области'),
roadmapText('Зачем using, если существует GC?'),roadmapText('GC управляет памятью, а using своевременно освобождает файлы, сокеты и подобные ресурсы.'));
note('gc',roadmapText('GC определяет достижимые живые объекты и освобождает недостижимые.|Поколения 0/1/2, большие объекты LOH и частота аллокаций влияют на паузы.|Статические ссылки и подписки могут удерживать объекты; финализатор не заменяет Dispose.'),
'long before = GC.GetAllocatedBytesForCurrentThread();\nvar data = new byte[1024];\nlong allocated = GC.GetAllocatedBytesForCurrentThread() - before;',
roadmapText('Когда объект может стать доступным для GC?'),roadmapText('После того как он перестаёт быть достижимым от корней сборщика.'));
note('span',roadmapText('Span<T> — представление непрерывного участка памяти, срез без копирования.|ReadOnlySpan<T> запрещает изменение через представление.|Span — ref struct с ограничениями времени жизни; Memory<T> можно хранить и использовать при async.'),
'int[] data = [1,2,3,4];\nSpan<int> slice = data.AsSpan(1,2);\nslice[0] = 9; // data = [1,9,3,4]',
roadmapText('Создаёт ли AsSpan новую копию массива?'),roadmapText('Нет, представление указывает на тот же участок памяти.'));
note('reflection',roadmapText('Type хранит метаданные типа, GetProperties/GetMethods позволяют исследовать их.|Атрибуты прикрепляют метаданные, которые можно читать через reflection.|Reflection часто дороже прямого вызова, требует внимания к trimming/AOT.'),
'var type = typeof(string);\nConsole.WriteLine(type.GetProperty("Length")?.PropertyType); // System.Int32',
roadmapText('Когда полезнее обычный типизированный вызов вместо reflection?'),roadmapText('Когда тип и член известны заранее: он проще, быстрее и проверяется компилятором.'));
note('expressions',roadmapText('Expression<TDelegate> представляет структуру выражения, а не только исполняемую функцию.|Compile превращает дерево в делегат; LINQ провайдер может анализировать структуру.|Не любой C# statement можно преобразовать в expression tree.'),
'System.Linq.Expressions.Expression<Func<int,bool>> expr = x => x > 10;\nConsole.WriteLine(expr.Body.NodeType); // GreaterThan\nvar f = expr.Compile();',
roadmapText('Почему EF Core принимает Expression<Func<T,bool>>, а не всегда Func?'),roadmapText('Дерево можно анализировать и переводить в запрос SQL.'));
note('modern',roadmapText('C# 12: primary constructors и collection expressions; C# 13: params collections.|C# 14: extension members, field keyword и новые преобразования Span.|Проверяй версию языка и SDK проекта, особенно в Unity и старых .NET.'),
'class Product(string name) { public string Name { get; } = name; }\nint[] numbers = [1,2,3]; // C# 12+',
roadmapText('Как проверить, какой SDK и версия установлены?'),roadmapText('dotnet --info, затем проверь TargetFramework и при необходимости LangVersion в csproj.'));
note('files',roadmapText('File/Directory работают с файлами и папками, Path помогает строить корректные пути.|Stream читает/записывает данные по частям, IDisposable закрывает ресурс.|System.Text.Json сериализует объекты; обработай ошибки чтения и некорректный JSON.'),
'var json = System.Text.Json.JsonSerializer.Serialize(new[]{1,2});\nawait File.WriteAllTextAsync("data.json",json);\nvar nums = System.Text.Json.JsonSerializer.Deserialize<int[]>(await File.ReadAllTextAsync("data.json"));',
roadmapText('Почему для большого файла предпочтительно читать поток?'),roadmapText('Можно обработать части без загрузки всего содержимого в память.'));
note('aot',roadmapText('Native AOT компилирует приложение заранее в нативный исполняемый файл.|Trimming удаляет неиспользуемый код, может конфликтовать с динамическим доступом через reflection.|Проверяй предупреждения публикации и реальные размеры/старт, совместимость библиотек.'),
roadmapText('dotnet publish -c Release -r win-x64 -p:PublishAot=true\n// Требуется нативный toolchain выбранной платформы.'),
roadmapText('Почему библиотека с динамической генерацией кода может не работать в AOT?'),roadmapText('В Native AOT нет обычной JIT-компиляции для произвольного генерируемого кода.'));
note('git',roadmapText('Рабочее дерево содержит изменения, staging — будущий коммит, история — снимки проекта.|git status показывает состояние, git diff отличия, git add добавляет в индекс.|Коммит должен быть осмысленным; .gitignore исключает артефакты и локальные файлы.'),
'git init\ngit add README.md\ngit commit -m "Add README"\ngit status',
roadmapText('Войдёт ли изменённый, но не staged файл в обычный git commit?'),roadmapText('Нет, в коммит попадёт содержимое индекса.'));
note('branches',roadmapText('Ветка — перемещаемая ссылка на коммит. merge объединяет истории, rebase переносит коммиты.|Конфликт требует отредактировать содержимое и отметить решение.|Rebase меняет идентификаторы коммитов: не делай его для общей истории без согласования.'),
roadmapText('git switch -c feature/search\n# изменить файлы и commit\ngit switch main\ngit merge feature/search'),
roadmapText('Чем merge отличается от rebase?'),roadmapText('Merge объединяет истории, rebase переписывает коммиты ветки поверх новой основы.'));
note('github',roadmapText('origin обычно указывает на удалённый репозиторий; fetch получает ссылки, pull объединяет изменения.|Pull request показывает diff и позволяет проводить review, CI и комментарии.|Issues описывают задачу; PR связывает решение с задачей.'),
roadmapText('git push -u origin feature/search\n# создать PR feature/search → main'),
roadmapText('Что должно быть в хорошем PR?'),roadmapText('Цель, краткий перечень изменений, способ проверки и известные ограничения.'));
note('cli',roadmapText('dotnet new создаёт проект, restore получает пакеты, build компилирует, test запускает тесты.|run запускает проект, publish готовит артефакт для развёртывания.|NuGet использует версии пакетов и зависимости; проверяй используемый SDK.'),
'dotnet new console -n Demo\ndotnet build Demo\ndotnet run --project Demo\ndotnet publish Demo -c Release',
roadmapText('Чем build отличается от publish?'),roadmapText('Build компилирует для разработки, publish формирует готовый набор файлов для запуска/доставки.'));
note('debug',roadmapText('Breakpoint останавливает выполнение, Step Into входит в метод, Step Over выполняет строку без входа.|Locals/Watch показывают значения, Call Stack показывает цепочку вызовов.|Условная точка помогает поймать только проблемный случай.'),
roadmapText('// Поставь breakpoint внутри цикла и условие i == 5\nfor(int i=0;i<10;i++) Console.WriteLine(i*i);'),
roadmapText('Что проверить при NullReferenceException?'),roadmapText('Строку бросания, значения локальных переменных, стек и условия, при которых ссылка стала null.'));
note('linux',roadmapText('Пути, права, окружение, процессы и сигналы определяют запуск приложений.|TCP порт связан с слушающим сокетом; DNS преобразует имя в адрес.|Проверяй доступность последовательно: процесс, порт, соединение, HTTP.'),
'pwd\nls -la\nps aux\nss -ltn\ncurl -I http://localhost:8080',
roadmapText('Если curl получает connection refused, что проверять первым?'),roadmapText('Запущен ли процесс и слушает ли он указанный адрес/порт.'));
note('packages',roadmapText('SemVer: major для несовместимых, minor для совместимых возможностей, patch для исправлений.|Directory.Packages.props централизует версии; lock file фиксирует зависимости.|Аудит обнаруживает известные уязвимости, обновления подтверждай тестами.'),
roadmapText('<ItemGroup>\n  <PackageVersion Include="Dapper" Version="2.1.66" />\n</ItemGroup>\n<!-- Пример версии, перед использованием проверь совместимость. -->'),
roadmapText('Зачем фиксировать версии зависимостей?'),roadmapText('Чтобы сборки были воспроизводимыми и обновления происходили контролируемо.'));
note('solid',roadmapText('SRP: одна ответственность; OCP: расширение через абстракции; LSP: совместимость подтипов.|ISP: небольшие интерфейсы; DIP: зависимости от контрактов.|Композиция позволяет заменить поведение без глубокого наследования.'),
'interface IDiscount { decimal Apply(decimal price); }\nclass OrderService(IDiscount discount) { public decimal Total(decimal p) => discount.Apply(p); }',
roadmapText('Какие принципы облегчают замену скидки в тестах?'),roadmapText('DIP и композиция: сервис зависит от IDiscount, а реализация подменяется.'));
note('di',roadmapText('DI передаёт объекту зависимости снаружи; контейнер решает граф создания объектов.|Transient создаётся при каждом resolution, Scoped живёт в scope, Singleton на контейнер.|Singleton не должен напрямую удерживать Scoped-зависимость.'),
roadmapText('builder.Services.AddScoped<IOrderService, OrderService>();\n// Endpoint получает IOrderService через параметр или конструктор.'),
roadmapText('Что подходит сервису, который использует DbContext одного HTTP-запроса?'),roadmapText('Обычно Scoped lifetime.'));
note('tests',roadmapText('Unit-тест проверяет небольшую логику; Arrange/Act/Assert описывают подготовку, действие, проверку.|Параметризованные тесты покрывают варианты входа; проверяй границы и ошибки.|Подделки зависимостей помогают изолировать поведение; не тестируй внутренние детали реализации без необходимости.'),
'[Fact]\npublic void Total_IsCorrect()\n{ var result = 12m * 2; Assert.Equal(24m, result); }',
roadmapText('Почему недостаточно тестировать только счастливый путь?'),roadmapText('Ошибки часто появляются на границах и при неверных данных.'));
note('integration',roadmapText('Интеграционный тест проверяет совместную работу нескольких компонентов, например API и БД.|Используй изолированное тестовое окружение с воспроизводимыми данными.|Testcontainers запускает реальные тестовые сервисы, WebApplicationFactory — тестовый ASP.NET хост.'),
roadmapText('// Arrange: создать тестовую БД и HTTP client\n// Act: POST /orders\n// Assert: 201 и заказ существует в той же БД'),
roadmapText('Чем это отличается от unit-теста расчёта скидки?'),roadmapText('Проверяется взаимодействие компонентов, включая хранение, обработку HTTP и конфигурацию.'));
note('patterns2',roadmapText('Factory скрывает создание объектов; Strategy позволяет менять алгоритм; Adapter преобразует интерфейс.|Observer связывает publisher и подписчиков; Decorator добавляет поведение вокруг сервиса.|Выбирай паттерн по конкретной проблеме и не создавай лишнюю абстракцию.'),
roadmapText('interface IPayment { void Pay(decimal amount); }\n// CardPayment и CashPayment — две стратегии, вызывающий код зависит от IPayment.'),
roadmapText('Как добавить кеш, не меняя основной сервис чтения?'),roadmapText('Decorator может обернуть сервис и проверять кеш перед вызовом.'));
note('clean',roadmapText('Domain хранит бизнес-правила, Application сценарии использования, Infrastructure реализации доступа к данным.|Зависимости направлены к стабильным контрактам, домен не зависит от HTTP и EF Core.|DDD: Aggregate — граница согласованности, Value Object определяется значениями.'),
roadmapText('// Application: PlaceOrder -> IOrderRepository\n// Infrastructure: EfOrderRepository : IOrderRepository\n// Domain: Order.AddItem контролирует правила'),
roadmapText('Где проверить правило «количество заказа > 0»?'),roadmapText('В доменной модели/сценарии, чтобы правило действовало независимо от способа вызова.'));
note('logging',roadmapText('ILogger поддерживает уровни и structured message templates.|IConfiguration загружает appsettings и окружение; Options связывает настройки с типом.|Не логируй секреты, токены и полный персональный контекст.'),
roadmapText('logger.LogInformation("Order {OrderId} created", orderId);\n// OrderId отдельное структурированное поле.'),
roadmapText('Почему лучше шаблон с {OrderId}, чем интерполяция для логов?'),roadmapText('Структурированное поле можно фильтровать и анализировать отдельно от текста.'));
note('perf',roadmapText('Профилирование выявляет горячие места, benchmark проверяет конкретную гипотезу.|Сравни одинаковые условия, прогрев, память, среднее и распределение задержек.|Оптимизация должна сохранять результат и быть подтверждена измерениями.'),
roadmapText('[Benchmark]\npublic int SumArray() => _data.Sum();\n// Сравни с ручным циклом и оцени allocation.'),
roadmapText('Можно ли делать вывод о производительности по одному Stopwatch запуску?'),roadmapText('Нежелательно: прогрев, JIT, GC и шум среды искажают результат.'));
note('security',roadmapText('Валидация входа, параметризация SQL, авторизация на сервере и обновления зависимостей — основы.|Секреты хранятся вне Git, токены ограничены по сроку и правам.|Не доверяй данным клиента о роли или владельце объекта; проверяй каждый доступ.'),
roadmapText('// Параметр запроса: WHERE email = @email\n// @email задаётся отдельно через параметр API БД.'),
roadmapText('Почему конкатенация строки SQL с введённым email опасна?'),roadmapText('Ввод может изменить синтаксис запроса, создавая SQL-инъекцию.'));
note('http',roadmapText('HTTP request включает метод, URL, заголовки и необязательное тело; response — статус и тело.|GET читает, POST обычно создаёт/выполняет, PUT заменяет, PATCH меняет часть, DELETE удаляет.|2xx успех, 4xx ошибка клиента, 5xx ошибка сервера; REST использует ресурсы и понятные контракты.'),
'GET /api/products/1\nAccept: application/json\n\nHTTP/1.1 200 OK\n{"id":1,"name":"Mouse"}',
roadmapText('Какой статус логичен для отсутствующего ресурса?'),'404 Not Found.');
note('asp',roadmapText('Хост запускает приложение; DI контейнер управляет зависимостями.|Middleware выполняются в порядке регистрации; маршрутизация выбирает endpoint.|Конфигурация и логирование встроены в общий host.'),
'var builder = WebApplication.CreateBuilder(args);\nvar app = builder.Build();\napp.MapGet("/health", () => Results.Ok("ok"));\napp.Run();',
roadmapText('Почему порядок middleware важен?'),roadmapText('Каждый компонент может обработать запрос, передать его дальше или завершить pipeline.'));
note('api',roadmapText('Minimal API и Controllers связывают маршруты с обработчиками, параметры привязываются из запроса.|DTO отделяет API-контракт от сущностей БД; проверяй вход и статусы.|OpenAPI описывает контракт; ProblemDetails стандартизует ошибки.'),
'app.MapGet("/products/{id:int}", (int id) =>\n    id == 1 ? Results.Ok(new { id, name="Mouse" }) : Results.NotFound());',
roadmapText('Почему нельзя без проверки возвращать сущность EF целиком?'),roadmapText('API может случайно раскрыть поля и оказаться зависимым от внутренней схемы.'));
note('auth',roadmapText('Authentication определяет личность, Authorization проверяет права доступа.|JWT обычно подписан, не обязательно зашифрован; проверяй подпись, срок, issuer/audience.|OAuth/OIDC — протоколы делегирования и идентификации; роли и policies определяют доступ.'),
roadmapText('app.MapGet("/admin", () => "ok").RequireAuthorization("AdminOnly");\n// Policy проверяет требуемую роль или claim.'),
roadmapText('Чем отличаются HTTP 401 и 403?'),roadmapText('401 означает отсутствие действительной аутентификации, 403 — личность известна, но прав недостаточно.'));
note('clients',roadmapText('HttpClient переиспользует соединения; IHttpClientFactory управляет созданием обработчиков.|Настраивай timeout, CancellationToken и обработку статусов.|Retry используй для временных сбоев, учитывай идемпотентность и ограничивай попытки.'),
'using var response = await client.GetAsync("/health", cancellationToken);\nresponse.EnsureSuccessStatusCode();',
roadmapText('Стоит ли бездумно повторять POST заказа после таймаута?'),roadmapText('Нет, сервер мог уже создать заказ. Нужен контракт идемпотентности.'));
note('jobs',roadmapText('BackgroundService выполняет долгоживущую задачу с stoppingToken.|Обрабатывай исключения отдельных задач и корректно завершайся при остановке.|Для очереди работ нужны ограничение ёмкости, retry и устойчивое состояние при необходимости.'),
'protected override async Task ExecuteAsync(CancellationToken stoppingToken)\n{ while(!stoppingToken.IsCancellationRequested)\n  { await ProcessAsync(stoppingToken); await Task.Delay(1000, stoppingToken); } }',
roadmapText('Что произойдёт при игнорировании stoppingToken?'),roadmapText('Служба может долго не завершаться или зависнуть при остановке приложения.'));
note('signalr',roadmapText('SignalR Hub организует двусторонний обмен, соединения могут разрываться и восстанавливаться.|Группы позволяют отправлять сообщения определённым клиентам.|Проверяй авторизацию, повторные соединения и масштабирование нескольких серверов.'),
'class ChatHub : Microsoft.AspNetCore.SignalR.Hub\n{ public Task Send(string text) => Clients.All.SendAsync("Message", text); }',
roadmapText('Подходит ли SignalR для обычного разового получения каталога?'),roadmapText('REST GET проще; SignalR полезен для push-событий и интерактивных обновлений.'));
note('grpc',roadmapText('gRPC использует типизированный контракт .proto и Protobuf; обычно работает поверх HTTP/2.|Методы могут быть unary или streaming.|Клиент и сервер генерируют код из общего контракта, изменение номеров полей требует осторожности.'),
'syntax = "proto3";\nservice Catalog { rpc Get (ProductRequest) returns (ProductReply); }\nmessage ProductRequest { int32 id = 1; }\nmessage ProductReply { string name = 1; }',
roadmapText('Чем gRPC отличается от REST JSON?'),roadmapText('Типизированный бинарный контракт и RPC/streaming, обычно эффективные для межсервисного обмена.'));
note('blazor',roadmapText('Razor-компоненты объединяют разметку и C#-логику; параметры передаются сверху вниз.|@bind связывает значение, @onclick обрабатывает события, StateHasChanged обновляет отображение.|Модели интерактивности Server/WebAssembly отличаются местом исполнения и соединением.'),
'<button @onclick="Increment">Count: @count</button>\n@code { private int count; void Increment() => count++; }',
roadmapText('Где выполняется C# при Interactive Server?'),roadmapText('На сервере, браузер получает интерактивные обновления через соединение.'));
note('sql',roadmapText('SELECT и WHERE выбирают строки, JOIN связывает таблицы.|GROUP BY объединяет группы, агрегаты считают значения, HAVING фильтрует группы.|INSERT/UPDATE/DELETE изменяют данные; всегда проверяй условие UPDATE/DELETE.'),
'SELECT customer_id, SUM(total) AS revenue\nFROM orders\nGROUP BY customer_id\nORDER BY revenue DESC;',
roadmapText('Чем WHERE отличается от HAVING?'),roadmapText('WHERE фильтрует строки до группировки, HAVING — сформированные группы.'));
note('schema',roadmapText('PK уникально идентифицирует строку, FK связывает таблицы, CHECK/UNIQUE защищают правила.|Нормализация уменьшает дублирование; индекс ускоряет чтение ценой места и записи.|ACID и уровни изоляции обеспечивают свойства транзакций; EXPLAIN показывает план.'),
'CREATE INDEX ix_orders_customer ON orders(customer_id);\nEXPLAIN SELECT * FROM orders WHERE customer_id = 1;',
roadmapText('Почему транзакция нужна при покупке с уменьшением остатка?'),roadmapText('Заказ и уменьшение остатка должны подтвердиться вместе или вместе отмениться.'));
note('ado',roadmapText('Connection управляет подключением, Command выполняет SQL, DataReader читает строки.|Используй параметры SQL для значений и using/await using для ресурсов.|Pooling переиспользует физические соединения, своевременный Dispose возвращает их в пул.'),
'await using var cmd = conn.CreateCommand();\ncmd.CommandText = "SELECT name FROM products WHERE id = @id";\nvar p = cmd.CreateParameter(); p.ParameterName = "id"; p.Value = 1; cmd.Parameters.Add(p);\nvar name = await cmd.ExecuteScalarAsync();',
roadmapText('Почему нужно возвращать Connection в пул даже при исключении?'),roadmapText('Иначе пул может исчерпаться, а ресурсы остаться занятыми.'));
note('ef',roadmapText('DbContext — единица работы и tracking; DbSet представляет сущности.|Миграции изменяют схему; LINQ провайдер переводит запросы в SQL.|SaveChanges сохраняет изменения, AsNoTracking подходит чтению без редактирования.'),
'var products = await db.Products.AsNoTracking()\n    .Where(p => p.Price > 100).Select(p => new { p.Id,p.Name }).ToListAsync();',
roadmapText('Чем IQueryable отличается от уже загруженного List?'),roadmapText('IQueryable образует запрос, который может быть переведён и выполнен БД позднее.'));
note('efperf',roadmapText('N+1 возникает, когда для каждой строки выполняется дополнительный запрос.|Projection выбирает нужные столбцы, AsNoTracking уменьшает overhead чтения.|Проверяй SQL, количество запросов, индексы и split queries при подходящих сценариях.'),
roadmapText('var dto = await db.Orders.Select(o => new { o.Id, Count=o.Items.Count() }).ToListAsync();\n// Вместо отдельного запроса Items для каждого Order.'),
roadmapText('Как узнать, сколько запросов реально выполнил EF?'),roadmapText('Включить логирование SQL или диагностический interceptor и проверить сценарий.'));
note('dapper',roadmapText('Dapper расширяет DbConnection методами Query/Execute, маппит колонки в объекты.|SQL пишется вручную, параметры передаются отдельно.|Нет автоматического tracking и миграций, транзакции задаются явно.'),
'var rows = await conn.QueryAsync<Product>(\n    "SELECT id, name FROM products WHERE price > @min", new { min=100 });',
roadmapText('Как отличается Dapper от EF Core?'),roadmapText('Dapper тонко отображает SQL-результаты; EF Core предоставляет ORM, tracking и LINQ-провайдер.'));
note('redis',roadmapText('Redis хранит структуры данных по ключам, TTL ограничивает срок хранения.|Cache-aside сначала читает кеш, при промахе БД, затем пишет кеш.|Инвалидация и стратегия отказа кеша важны при изменении исходных данных.'),
'SET product:1 "{\"name\":\"Mouse\"}" EX 60\nGET product:1\nDEL product:1',
roadmapText('Почему после изменения товара нужен DEL ключа?'),roadmapText('Иначе до окончания TTL может возвращаться устаревший результат.'));
note('nosql',roadmapText('Документные БД часто хранят агрегат целиком; модель зависит от запросов приложения.|Денормализация ускоряет отдельные чтения, но усложняет согласованные обновления.|Учитывай индексы, ограничения и гарантии согласованности конкретной БД.'),
roadmapText('{"_id":1,"customer":"Alice","items":[{"sku":"MOUSE","qty":2}]}\n// Документ заказа с вложенными позициями.'),
roadmapText('Когда вложить позиции заказа в документ, а когда вынести отдельно?'),roadmapText('Вложение удобно, если позиции обычно читаются и обновляются вместе с заказом; иначе оцени объём и модель доступа.'));
note('docker',roadmapText('Image — шаблон с файловой системой, container — запущенный экземпляр.|Dockerfile описывает сборку; multi-stage отделяет SDK от runtime.|Volumes сохраняют данные, сети связывают контейнеры, ports публикуют доступ наружу.'),
'docker build -t my-api .\ndocker run --rm -p 8080:8080 my-api',
roadmapText('Почему данные в writable layer контейнера ненадёжны для БД?'),roadmapText('При удалении контейнера слой исчезает; для постоянных данных нужен volume или внешнее хранилище.'));
note('compose',roadmapText('Compose задаёт services, networks, volumes и окружение в YAML.|Сервисы общей сети обращаются друг к другу по имени, например db.|depends_on и healthchecks помогают с последовательностью, приложение должно переживать недоступность зависимости.'),
roadmapText('services:\n  app:\n    build: .\n    ports: ["8080:8080"]\n  db:\n    image: postgres:17\n    env_file: .env\n# Для реального запуска добавь volume.'),
roadmapText('Как приложение из контейнера обращается к PostgreSQL в другом сервисе?'),roadmapText('Использует имя сервиса db и внутренний порт 5432, а не localhost.'));
note('cicd',roadmapText('CI автоматически проверяет изменения: restore, build, test, анализ.|CD автоматически готовит или доставляет артефакт с контролируемой версией.|Храни secrets в CI, не в workflow; pipeline должен остановиться при ошибке тестов.'),
roadmapText('steps:\n  - uses: actions/checkout@v4\n  - run: dotnet restore\n  - run: dotnet test --no-restore\n# SDK задаётся отдельным setup-шагом.'),
roadmapText('Почему тесты должны быть до публикации образа?'),roadmapText('Чтобы не доставлять заведомо неисправную сборку.'));
note('deploy',roadmapText('Публикация .NET формирует исполняемые артефакты, reverse proxy принимает внешний HTTP/TLS.|Настройки и секреты задаются по окружению, healthcheck проверяет готовность.|Graceful shutdown, версия образа, миграции и откат входят в процесс доставки.'),
roadmapText('dotnet publish -c Release -o publish\n# Reverse proxy → app:8080\n# GET /health проверяет готовность.'),
roadmapText('Что должна показывать readiness probe при недоступной обязательной БД?'),roadmapText('Неуспешный статус, если приложение не может обслуживать запросы.'));
note('observability',roadmapText('Логи описывают события; метрики — числовые показатели; traces — путь запроса через сервисы.|OpenTelemetry задаёт общий стандарт сбора и экспорта.|TraceId связывает обработку одного запроса, метрики должны иметь ограниченную cardinality.'),
'using var activity = activitySource.StartActivity("place-order");\nactivity?.SetTag("order.id", orderId);',
roadmapText('Чем trace отличается от обычного журнала ошибок?'),roadmapText('Trace связывает этапы запроса и их длительность, включая вызовы других сервисов.'));
note('k8s',roadmapText('Pod запускает контейнеры, Deployment управляет репликами, Service даёт стабильный адрес.|Readiness/Liveness probes проверяют готовность/работоспособность.|Secrets и ConfigMaps передают конфигурацию; ресурсы и rolling update управляют нагрузкой и обновлением.'),
'kubectl get pods\nkubectl logs deployment/api\nkubectl rollout status deployment/api',
roadmapText('Почему нельзя сохранять важные данные только в файловой системе Pod?'),roadmapText('Pod может быть пересоздан; нужен PersistentVolume или внешняя БД.'));
note('iac',roadmapText('Infrastructure as Code описывает желаемые ресурсы декларативно.|Terraform plan показывает изменения, apply применяет их, state связывает конфигурацию с ресурсами.|Храни state защищённо; plan проверяй перед применением, особенно удаление ресурсов.'),
'terraform init\nterraform validate\nterraform plan',
roadmapText('Чем plan отличается от apply?'),roadmapText('Plan рассчитывает предполагаемые изменения, apply выполняет их.'));
note('ui',roadmapText('MVVM разделяет View и ViewModel, Model содержит данные/правила.|Binding читает свойства и обновляет UI через уведомления, ICommand связывает действия.|Не блокируй UI-поток; dispatcher нужен для обновления интерфейса с фонового потока.'),
roadmapText('// ViewModel: public ObservableCollection<TaskItem> Items { get; } = new();\n// View привязывает ItemsSource к Items и кнопку к AddCommand.'),
roadmapText('Зачем ViewModel не должна напрямую создавать окно?'),roadmapText('Её можно тестировать и переиспользовать отдельно от интерфейса.'));
note('wpf',roadmapText('WPF работает на Windows, использует XAML, dependency properties, binding и routed events.|Grid/StackPanel управляют layout, ресурсы и templates задают стиль.|Dispatcher отвечает за UI-поток, MVVM разделяет интерфейс и логику.'),
'<StackPanel>\n  <TextBox Text="{Binding Name, UpdateSourceTrigger=PropertyChanged}"/>\n  <Button Content="Save" Command="{Binding SaveCommand}"/>\n</StackPanel>',
roadmapText('Что делает UpdateSourceTrigger=PropertyChanged?'),roadmapText('Обновляет свойство источника при каждом изменении текста.'));
note('avalonia',roadmapText('Avalonia предоставляет XAML UI для нескольких ОС, стили и binding.|ViewModel может реализовать INotifyPropertyChanged или использовать MVVM Toolkit.|Проверяй платформенные особенности окон, файлов, диалогов и упаковки.'),
roadmapText('<TextBlock Text="{Binding Greeting}"/>\n<Button Command="{Binding SaveCommand}" Content="Сохранить"/>'),
roadmapText('Можно ли собрать одну UI-логику для Windows и Linux?'),roadmapText('Да, при использовании кроссплатформенных API и подходящей упаковке для каждой ОС.'));
note('maui',roadmapText('.NET MAUI объединяет XAML/C# UI и общие приложения Android/iOS/Windows/macOS.|Shell помогает с навигацией, DI регистрирует сервисы; платформенные API могут требовать разрешений.|Lifecycle и ресурсы различаются на устройствах; тестируй на целевой платформе.'),
'<VerticalStackLayout>\n  <Entry Text="{Binding Name}"/>\n  <Button Text="Save" Command="{Binding SaveCommand}"/>\n</VerticalStackLayout>',
roadmapText('Почему разрешения на камеру надо обрабатывать отдельно?'),roadmapText('ОС контролирует доступ, а пользователь может отказать; приложение должно учитывать это.'));
note('unity',roadmapText('Unity использует GameObject, компоненты и сцены; MonoBehaviour задаёт жизненный цикл.|Awake/Start инициализируют, Update выполняется каждый кадр, FixedUpdate для физики.|Данные удобно задавать через SerializeField, поведение разделять на компоненты.'),
'// Unity C#\nvoid Update() { transform.position += Vector3.right * speed * Time.deltaTime; }',
roadmapText('Зачем умножать движение в Update на Time.deltaTime?'),roadmapText('Чтобы скорость измерялась в единицах за секунду, а не за кадр.'));
note('gamephys',roadmapText('Вектор задаёт направление и величину; normalized имеет длину 1.|Rigidbody/Collider решают физическое движение и столкновения, trigger сообщает о пересечении.|Физический шаг отличается от частоты рендера; учитывай ускорение и время.'),
roadmapText('Vector2 input = new(horizontal, vertical);\nVector2 velocity = input.normalized * speed;\n// Диагональ не быстрее прямого направления.'),
roadmapText('Почему без нормализации диагональное движение быстрее?'),roadmapText('Вектор (1,1) имеет длину √2, а не 1.'));
note('gameassets',roadmapText('Prefab — переиспользуемый шаблон GameObject; ScriptableObject удобен для конфигурационных данных.|Scenes организуют уровни, Animator управляет состояниями анимации.|UI отражает игровое состояние через события и не должен хранить бизнес-логику игрока.'),
'[CreateAssetMenu] class ItemData : ScriptableObject\n{ public string displayName; public int price; }',
roadmapText('Когда использовать ScriptableObject вместо экземпляра компонента?'),roadmapText('Для общих конфигурационных данных, которые могут использовать несколько объектов.'));
note('gameperf',roadmapText('Profiler показывает CPU/GPU, память, GC и узкие места кадра.|Object pooling уменьшает создание/уничтожение и аллокации.|Job System/ECS подходят массовой обработке данных, если измерения показывают необходимость.'),
roadmapText('// Вместо Instantiate/Destroy при каждом выстреле:\n// взять пулю из пула, активировать, затем вернуть обратно.'),
roadmapText('Почему FPS сам по себе недостаточен для поиска причины?'),roadmapText('Он показывает результат, но не объясняет какой участок CPU/GPU или GC занимает время.'));
note('godot',roadmapText('Godot использует дерево Scene/Node; сигналы связывают компоненты.|_Ready инициализирует, _Process обновляется по кадрам, _PhysicsProcess по физическому шагу.|Для C# нужна .NET-версия движка и совместимый SDK.'),
'public partial class Player : Godot.Node2D\n{ public override void _Process(double delta) => Position += new Godot.Vector2(100*(float)delta,0); }',
roadmapText('Чем Node отличается от Scene?'),roadmapText('Node — элемент дерева, Scene — сохранённая композиция узлов, которую можно инстанцировать.'));
note('azure',roadmapText('Облачные платформы дают compute, storage, managed БД, очередь и identity.|Выбирай сервис по нагрузке, стоимости, требованиям сети и поддержке.|Используй managed identity/роли, окружение и мониторинг, а не жёстко прописанные секреты.'),
roadmapText('// API → managed container/compute\n// PostgreSQL → managed database\n// Secrets → secret manager\n// Метрики → monitoring.'),
roadmapText('Что даёт managed database по сравнению с собственной VM?'),roadmapText('Поставщик берёт часть обслуживания, резервирования и обновлений; настройки и ответственность за данные остаются.'));
note('queues',roadmapText('Брокер разделяет отправителя и потребителя, очередь асинхронно хранит сообщение.|ACK подтверждает обработку, retry повторяет, DLQ хранит неисправимые сообщения.|At-least-once допускает дубликаты; consumer должен быть идемпотентен.'),
roadmapText('OrderCreated { eventId:"E1", orderId:42 }\n// Consumer сохраняет E1 вместе с результатом, ACK после commit.'),
roadmapText('Почему нельзя делать ACK сразу после получения?'),roadmapText('При сбое до записи результата сообщение будет потеряно для обработки.'));
note('distributed',roadmapText('Отдельные сервисы имеют независимые отказы и сетевые задержки.|Outbox связывает транзакцию данных и событие, Saga координирует шаги с компенсациями.|Идемпотентность, timeout, retry и трассировки необходимы для устойчивости.'),
roadmapText('// Транзакция: INSERT Order + INSERT Outbox\n// Publisher → Broker\n// Consumer: обработать eventId только один раз.'),
roadmapText('Почему обычная транзакция одной базы не делает атомарным вызов другого сервиса?'),roadmapText('Удалённый сервис имеет отдельное состояние и свои транзакционные границы.'));
note('aspire',roadmapText('Aspire описывает локальное приложение и зависимости через AppHost, связывает конфигурацию и service discovery.|Dashboard помогает смотреть логи, traces и метрики.|Это оркестрация разработки; production-развёртывание зависит от целевой инфраструктуры.'),
roadmapText('// AppHost (с подключённым интеграционным пакетом):\nvar builder = DistributedApplication.CreateBuilder(args);\n// AddProject, AddPostgres, WithReference\nbuilder.Build().Run();'),
roadmapText('Для чего WithReference между сервисом и БД?'),roadmapText('Передать информацию о зависимости/подключении в конфигурацию потребителя.'));
note('terminal-shell',roadmapText('Bash и PowerShell различаются синтаксисом, но обе оболочки запускают программы, работают с переменными и выводом.|Pipeline передаёт поток/объекты дальше; перенаправление > записывает вывод в файл.|Проверяй код завершения программы в скриптах.'),
'# Bash\ndotnet test > test.log; echo $?\n# PowerShell\ndotnet test > test.log; $LASTEXITCODE',
roadmapText('Почему код завершения важен для CI?'),roadmapText('Ненулевой код сообщает, что шаг завершился с ошибкой.'));
note('terminal-fs',roadmapText('Абсолютный путь начинается с корня, относительный зависит от текущей папки.|Права Unix r/w/x разделены для владельца, группы и остальных.|Символьная ссылка указывает на другой путь, архив объединяет файлы.'),
'ls -la\nchmod u+x start.sh\nfind . -name "*.log"\ntar -czf logs.tar.gz logs/',
roadmapText('Что меняет chmod u+x?'),roadmapText('Добавляет право исполнения владельцу файла.'));
note('terminal-process',roadmapText('Процесс имеет PID, владеет ресурсами и может принимать сигналы.|Штатная остановка обычно SIGTERM; SIGKILL принудительный и не даёт выполнить cleanup.|Службы могут автоматически запускаться и перезапускаться по конфигурации.'),
roadmapText('ps aux\nss -ltnp\nkill -TERM <PID>\n# systemctl status my-app при наличии службы'),
roadmapText('Как определить программу, слушающую порт 8080?'),roadmapText('Через ss -ltnp или lsof -i :8080 с нужными правами.'));
note('terminal-ssh',roadmapText('SSH аутентифицирует и шифрует удалённый сеанс; ключевая пара содержит приватную и публичную части.|Публичный ключ устанавливается на сервер, приватный остаётся у клиента.|Проверка host key защищает от подмены сервера.'),
'ssh-keygen -t ed25519\nssh user@host\nscp report.txt user@host:~/',
roadmapText('Какой ключ можно переносить на сервер для авторизации?'),roadmapText('Публичный .pub, приватный остаётся у владельца.'));
note('terminal-network',roadmapText('DNS разрешает имя, TCP устанавливает соединение, TLS защищает обмен после соединения.|Порт должен слушаться, firewall и маршруты должны пропускать трафик.|DNS failure, refused и timeout имеют разные причины.'),
'nslookup example.com\ncurl -v https://example.com\n# Linux: ss -ltn',
roadmapText('Если DNS работает, но TCP не подключается, что дальше?'),roadmapText('Проверить порт, маршруты, firewall, слушающий сервис и адрес.'));
note('api-curl',roadmapText('curl отправляет HTTP-запросы из терминала: -X метод, -H заголовок, -d тело.|-i показывает заголовки ответа, -v диагностику. HTTPie даёт удобный синтаксис.|Не записывай реальные токены в историю или общий репозиторий.'),
'curl -i -X POST http://localhost:8080/tasks -H "Content-Type: application/json" -d "{\"title\":\"Study\"}"',
roadmapText('Как увидеть статус HTTP и заголовки ответа?'),roadmapText('Использовать curl -i или вывести status code через -w.'));
note('api-postman',roadmapText('Коллекция группирует запросы, окружение хранит baseUrl и переменные.|Переменные ответа можно использовать в следующем запросе.|Добавляй assertions на статусы и содержимое, не сохраняй реальные токены в коллекцию.'),
'// Postman test\npm.test("created", () => pm.response.to.have.status(201));\npm.environment.set("taskId", pm.response.json().id);',
roadmapText('Почему переменная baseUrl удобнее жёсткого URL каждого запроса?'),roadmapText('Менять окружение можно одной настройкой.'));
note('api-openapi',roadmapText('OpenAPI описывает paths, operations, параметры, schemas, responses и security.|Swagger UI использует контракт для интерактивного тестирования.|Контракт должен соответствовать реальному поведению API.'),
'paths:\n  /health:\n    get:\n      responses:\n        "200":\n          description: Healthy',
roadmapText('Нужно ли описывать ошибки, например 400 и 404?'),roadmapText('Да, клиент должен понимать возможные ответы.'));
note('api-dbclient',roadmapText('SQL-клиент подключается к БД, показывает таблицы, схему, индексы и выполняет запросы.|Включай транзакции для экспериментов, проверяй схему и окружение.|EXPLAIN помогает диагностировать SQL, экспорт результатов удобен для отчёта.'),
'BEGIN;\nSELECT * FROM products LIMIT 5;\nROLLBACK;',
roadmapText('Зачем убедиться, что подключён к тестовой БД?'),roadmapText('Чтобы случайно не изменить production-данные при эксперименте.'));
note('api-proxy',roadmapText('HTTP-прокси изучает запросы и ответы, Wireshark анализирует пакеты сети.|HTTPS шифрует содержимое; анализ расшифрованного трафика требует разрешённой тестовой настройки.|Фильтруй собственный трафик по хосту, порту и времени.'),
roadmapText('// Wireshark display filter для локальной HTTP-проверки:\ntcp.port == 8080'),
roadmapText('Почему Wireshark обычно не показывает JSON в HTTPS?'),roadmapText('Содержимое шифруется TLS.'));
note('diag-ide',roadmapText('Условные breakpoints останавливают только интересный случай, watches вычисляют выражения.|Exception breakpoints останавливают в месте бросания, call stack показывает путь.|Async stack и parallel stacks помогают в асинхронном коде и потоках.'),
roadmapText('// Условная точка останова: orderId == 42\n// Watch: order.Total, order.Items.Count'),
roadmapText('Что полезнее для редкого ошибки только на одном ID?'),roadmapText('Условный breakpoint или логирование с фильтром ID.'));
note('diag-counters',roadmapText('dotnet-counters читает runtime-метрики процесса: CPU, GC heap, allocation rate, ThreadPool.|Метрики помогают выбрать направление дальнейшей диагностики.|Сравни метрики при одинаковой нагрузке, ориентируйся на динамику.'),
'dotnet-counters ps\ndotnet-counters monitor --process-id <PID> --counters System.Runtime',
roadmapText('Если heap растёт, обязательно ли это утечка?'),roadmapText('Нет. Смотри поведение после GC, удерживаемые объекты и характер нагрузки.'));
note('diag-trace',roadmapText('dotnet-trace записывает события и CPU-профиль процесса.|PerfView или совместимый анализатор позволяет найти горячие stacks и события GC.|Профилируй конкретный воспроизводимый сценарий и ограничивай длительность.'),
'dotnet-trace collect --process-id <PID> --duration 00:00:20',
roadmapText('Как найти дорогой вызов?'),roadmapText('Открой трассу, оцени суммарное время по стеку/методу и повтори при контролируемой нагрузке.'));
note('diag-dump',roadmapText('dotnet-dump фиксирует состояние процесса; gcdump показывает объекты управляемой памяти.|dumpheap перечисляет объекты, gcroot ищет причины удержания.|Дампы могут содержать конфиденциальные данные, анализируй их локально.'),
roadmapText('dotnet-dump collect --process-id <PID>\ndotnet-dump analyze <dump-file>\n# внутри analyze: dumpheap -stat'),
roadmapText('Почему объект может жить после GC, хотя кажется ненужным?'),roadmapText('На него ещё существует достижимая ссылка, например в статическом списке или подписке.'));
note('diag-benchmark',roadmapText('BenchmarkDotNet запускает прогрев и измерения в отдельном управляемом процессе.|MemoryDiagnoser показывает выделения, Params позволяет сравнивать размеры входа.|Тестируемые методы должны решать одинаковую задачу.'),
'[MemoryDiagnoser]\npublic class Bench { [Benchmark] public string Join() => string.Concat("a", "b"); }',
roadmapText('Зачем прогревать benchmark?'),roadmapText('Чтобы влияние JIT и первого запуска меньше искажало устойчивые измерения.'));
note('diag-load',roadmapText('Нагрузочный сценарий задаёт виртуальных пользователей, длительность и операции.|Оцени throughput, p95/p99 задержек, error rate и насыщение ресурсов.|Порог позволяет CI выявить регрессию; используй собственную тестовую среду.'),
'// k6 JavaScript\nimport http from "k6/http";\nexport const options = { vus: 10, duration: "30s" };\nexport default function(){ http.get("http://localhost:8080/health"); }',
roadmapText('Что означает p95=200 мс?'),roadmapText('95% измеренных запросов завершились за 200 мс или быстрее.'));
note('workflow-ide',roadmapText('Навигация по символам, Find Usages, Rename и Extract Method облегчают рефакторинг.|Проверяй изменения diff и тестами; автоформат сохраняет стиль.|Настрой инспекции, отладчик и полезные горячие клавиши для своей среды.'),
roadmapText('// Rider/Visual Studio: Rename символа OrderTotal → TotalPrice\n// Проверь Find Usages и dotnet test.'),
roadmapText('Почему Rename Symbol безопаснее обычной текстовой замены?'),roadmapText('IDE учитывает ссылки на символ и типы, уменьшая случайные изменения.'));
note('workflow-format',roadmapText('EditorConfig задаёт общие отступы, окончания строк и правила форматирования.|dotnet format может проверять и приводить код к правилам.|Форматирование лучше применять контролируемо, не маскируя изменениями логики.'),
'root = true\n[*.cs]\nindent_style = space\nindent_size = 4\nend_of_line = lf\n# dotnet format --verify-no-changes',
roadmapText('Зачем форматирование в CI?'),roadmapText('Чтобы стиль оставался единым независимо от настроек IDE участников.'));
note('workflow-analyzers',roadmapText('Roslyn анализирует синтаксис и семантику кода на этапе сборки.|У правил есть идентификаторы и severity: suggestion, warning, error.|Sonar и аналогичные инструменты дополняют анализ, но результаты требуют проверки.'),
'# .editorconfig\n[*.cs]\ndotnet_diagnostic.CS8602.severity = error',
roadmapText('Что делать с ложным срабатыванием?'),roadmapText('Понять правило, исправить реальную проблему или локально обосновать исключение.'));
note('workflow-secrets',roadmapText('User Secrets хранит настройки разработки вне проекта; переменные окружения удобны для деплоя.|Не сохраняй токены и пароли в коммитах; модель доступа должна быть минимальной.|Проверь устаревшие/уязвимые NuGet зависимости и ротируй раскрытые секреты.'),
'dotnet user-secrets init\ndotnet user-secrets set "Api:Token" "<test-token>"\ndotnet list package --vulnerable',
roadmapText('Удаление секрета из последнего Git-коммита достаточно?'),roadmapText('Нет, он мог остаться в истории; скомпрометированный секрет следует отозвать/ротировать.'));
note('workflow-docs',roadmapText('README объясняет запуск, тесты, настройки и ограничения проекта.|ADR фиксирует контекст, решение, альтернативы и последствия.|Mermaid диаграммы описывают связи компонентов и последовательности.'),
'flowchart LR\n    UI --> Service\n    Service --> Repository',
roadmapText('Что полезнее написать в ADR, чем просто название технологии?'),roadmapText('Почему выбрана технология, какие компромиссы и альтернативы учтены.'));
note('workflow-ai',roadmapText('AI полезен для поиска по кодовой базе, черновиков тестов, объяснения и review.|Факты, API-версии и изменения сверяй с документацией, компиляцией и тестами.|Не передавай секреты; анализируй diff и сохраняй ответственность за решение.'),
roadmapText('Запрос: "Предложи unit-тесты PlaceOrder для quantity=0, stock=1/2 и VIP-скидки. Объясни, какие ошибки они выявляют."\n// Затем запусти тесты и проверь assertions.'),
roadmapText('Можно ли считать AI-сгенерированный код правильным без проверки?'),roadmapText('Нет, нужен review, сборка, тесты и понимание поведения.'));
