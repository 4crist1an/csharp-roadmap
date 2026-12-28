/* Each node represents a coherent learning step.
   Solid incoming arrows mean ALL requirements. Dashed arrows mean choose ONE. */
const roadmap=[];
function moduleNode(id,title,section,topics,prerequisites='',kind='study',alternatives=''){
 roadmap.push({id,title,section,topics:topics.split(' '),prerequisites:prerequisites.split(' ').filter(Boolean),kind,alternatives:alternatives.split(' ').filter(Boolean)});
}
moduleNode('m-start',roadmapText('Старт · C# и .NET'),'base','start');
moduleNode('m-values',roadmapText('Синтаксис и типы'),'base','types operators io strings enum null','m-start');
moduleNode('m-control',roadmapText('Условия и циклы'),'base','conditions loops','m-values');
moduleNode('m-methods',roadmapText('Методы и массивы'),'base','arrays ranges methods refs recursion exceptions','m-control');
moduleNode('m-base-ex',roadmapText('Экзамен · основы C#'),'base','challenge-base','m-methods','exercise');
moduleNode('m-objects',roadmapText('Классы и инкапсуляция'),'oop','classes encapsulation constructors static memory struct','m-methods');
moduleNode('m-contracts',roadmapText('ООП: контракты и generics'),'oop','inheritance polymorphism interfaces generics extensions','m-objects');
moduleNode('m-modeling',roadmapText('Моделирование данных'),'oop','records patterns operator','m-contracts');
moduleNode('m-oop-ex',roadmapText('Экзамен · ООП'),'oop','challenge-oop','m-modeling','exercise');
moduleNode('m-delegates',roadmapText('Делегаты, события, лямбды'),'collections','delegates events lambda','m-methods');
moduleNode('m-iterators',roadmapText('Коллекции и итераторы'),'collections','enumerable yield list sets immutable algorithms','m-contracts');
moduleNode('m-linq','LINQ','collections','linq deferred','m-iterators m-delegates');
moduleNode('m-collections-ex',roadmapText('Экзамен · анализ данных'),'collections','challenge-collections','m-linq','exercise');
moduleNode('m-async','Async / await','advanced','async cancel','m-methods');
moduleNode('m-resources',roadmapText('Ресурсы, файлы и JSON'),'advanced','dispose files','m-contracts');
moduleNode('m-runtime',roadmapText('Параллелизм и память'),'advanced','threads parallel astream gc span perf','m-async m-iterators m-resources');
moduleNode('m-modern',roadmapText('Продвинутые возможности C#'),'advanced','reflection expressions modern aot','m-modeling m-delegates');
moduleNode('m-advanced-ex',roadmapText('Экзамен · асинхронный сервис'),'advanced','challenge-advanced','m-runtime m-modern','exercise');
moduleNode('m-solid',roadmapText('SOLID и DI'),'quality','solid di patterns2 clean','m-contracts');
moduleNode('m-unit',roadmapText('Unit-тесты'),'quality','tests','m-methods');
moduleNode('m-tests',roadmapText('Интеграционные тесты'),'quality','integration','m-unit m-solid');
moduleNode('m-production',roadmapText('Качество production-кода'),'quality','logging security','m-solid m-async');
moduleNode('m-quality-ex',roadmapText('Экзамен · качество кода'),'quality','challenge-quality','m-tests m-production','exercise');
moduleNode('m-http','HTTP, REST, JSON','backend','http');
moduleNode('m-asp','ASP.NET Core','backend','asp','m-http m-async m-solid');
moduleNode('m-api',roadmapText('Web API и безопасность'),'backend','api auth clients jobs','m-asp m-production');
moduleNode('m-realtime','SignalR, gRPC, Blazor','backend','signalr grpc blazor','m-api');
moduleNode('m-webproject',roadmapText('Экзамен · API магазина'),'backend','webproject challenge-backend','m-api m-ef m-tests','exercise');
moduleNode('m-sql',roadmapText('SQL и проектирование БД'),'data','sql schema');
moduleNode('m-ef','Entity Framework Core','data','ef efperf','m-sql m-linq');
moduleNode('m-ado',roadmapText('ADO.NET и Dapper'),'data','ado dapper','m-sql m-async');
moduleNode('m-cache',roadmapText('Redis и NoSQL'),'data','redis nosql','m-sql');
moduleNode('m-data-ex',roadmapText('Экзамен · хранение данных'),'data','challenge-data','m-ef m-ado m-cache','exercise');
moduleNode('m-ui',roadmapText('UI и MVVM'),'desktop','ui','m-delegates m-solid');
moduleNode('m-frameworks',roadmapText('Desktop / Mobile: выбери стек'),'desktop','wpf avalonia maui','m-ui','choice');
moduleNode('m-desktop-ex',roadmapText('Экзамен · приложение'),'desktop','desktopproject challenge-desktop','m-frameworks m-resources m-unit','exercise');
moduleNode('m-unity',roadmapText('Unity и геймплей'),'game','unity gamephys gameassets gameperf','m-objects m-delegates');
moduleNode('m-godot','Godot / C#','game','godot','m-objects');
moduleNode('m-game-ex',roadmapText('Экзамен · игра на выбор'),'game','gameproject challenge-game','','exercise','m-unity m-godot');
moduleNode('m-git',roadmapText('Git и GitHub'),'tools','git branches github');
moduleNode('m-cli',roadmapText('.NET CLI и NuGet'),'tools','cli packages debug','m-start');
moduleNode('m-tools-ex',roadmapText('Экзамен · репозиторий'),'tools','challenge-tools','m-git m-cli','exercise');
moduleNode('m-terminal',roadmapText('Терминал и Linux'),'terminal','terminal-shell terminal-fs linux','');
moduleNode('m-system',roadmapText('Системные инструменты'),'terminal','terminal-process terminal-network terminal-ssh','m-terminal');
moduleNode('m-terminal-ex',roadmapText('Экзамен · сервер'),'terminal','challenge-terminal','m-system','exercise');
moduleNode('m-api-tools',roadmapText('Инструменты API'),'apiTools','api-curl api-postman api-openapi api-proxy','m-http');
moduleNode('m-dbclient',roadmapText('SQL-клиенты'),'apiTools','api-dbclient','m-sql');
moduleNode('m-apiTools-ex',roadmapText('Экзамен · проверка API'),'apiTools','challenge-apiTools','m-api-tools m-dbclient','exercise');
moduleNode('m-docker','Docker','devops','docker','m-terminal');
moduleNode('m-compose','Docker Compose','devops','compose','m-docker m-sql');
moduleNode('m-ci','CI/CD','devops','cicd','m-compose m-git m-unit');
moduleNode('m-deploy',roadmapText('Деплой и наблюдаемость'),'devops','deploy observability','m-ci m-production');
moduleNode('m-k8s','Kubernetes / IaC','devops','k8s iac','m-deploy');
moduleNode('m-devops-ex',roadmapText('Экзамен · доставка'),'devops','challenge-devops','m-k8s','exercise');
moduleNode('m-cloud',roadmapText('Облачные и распределённые системы'),'cloud','azure queues distributed aspire','m-deploy m-api m-cache');
moduleNode('m-cloud-ex',roadmapText('Экзамен · Cloud'),'cloud','cloudproject challenge-cloud','m-cloud','exercise');
moduleNode('m-diag',roadmapText('Диагностика .NET'),'diagnostics','diag-ide diag-counters diag-trace diag-dump diag-benchmark diag-load','m-cli');
moduleNode('m-diagnostics-ex',roadmapText('Экзамен · диагностика'),'diagnostics','challenge-diagnostics','m-diag','exercise');
moduleNode('m-workflow',roadmapText('IDE и рабочий процесс'),'workflow','workflow-ide workflow-format workflow-analyzers workflow-secrets workflow-docs workflow-ai','m-cli m-git');
moduleNode('m-workflow-ex',roadmapText('Экзамен · рабочий проект'),'workflow','challenge-workflow','m-workflow','exercise');
const moduleById=Object.fromEntries(roadmap.map(n=>[n.id,n]));
/* Neighborhoods on the same canvas. Coordinates describe thematic
   proximity rather than a global rank; arrows carry the learning order. */
const positions={
 'm-start':[-3,0],'m-values':[-2,0],'m-control':[-1,0],'m-methods':[0,0],'m-base-ex':[-1,1],
 'm-objects':[0,-1],'m-contracts':[0,-2],'m-modeling':[-1,-2],'m-oop-ex':[-1,-3],
 'm-delegates':[1,-1],'m-iterators':[1,-2],'m-linq':[2,-2],'m-collections-ex':[3,-2],
 'm-async':[0,2],'m-resources':[0,3],'m-runtime':[1,3],'m-modern':[1,4],'m-advanced-ex':[2,4],
 'm-unit':[1,0],'m-solid':[2,0],'m-tests':[2,1],'m-production':[3,1],'m-quality-ex':[2.5,2],
 'm-http':[3,-1],'m-asp':[3,0],'m-api':[4,0],'m-realtime':[5,-1],'m-webproject':[5,0],
 'm-sql':[-6,1],'m-ef':[-5,1],'m-ado':[-5,2],'m-cache':[-5,0],'m-data-ex':[-4,1],
 'm-ui':[3,-3],'m-frameworks':[4,-3],'m-desktop-ex':[5,-3],
 'm-unity':[-2,-3],'m-godot':[-2,-1],'m-game-ex':[-3,-2],
 'm-cloud':[5,2.5],'m-cloud-ex':[6,2.5],
 'm-git':[-5,6],'m-cli':[-5,7],'m-tools-ex':[-4,6.5],
 'm-terminal':[-2,6],'m-system':[-1,6],'m-terminal-ex':[0,6],
 'm-docker':[-2,7],'m-compose':[-1,7],'m-ci':[0,7],'m-deploy':[1,7],'m-k8s':[2,7],'m-devops-ex':[3,7],
 'm-diag':[-5,8],'m-diagnostics-ex':[-4,8],
 'm-workflow':[-2,8],'m-workflow-ex':[-1,8],
 'm-api-tools':[5,6],'m-dbclient':[5,7],'m-apiTools-ex':[6,6.5]
};
/* Short links between closely related areas remain visible on the main map.
   Other dependencies are still required and are shown in the node's details. */
const mainBridges=new Set([
 'm-methods>m-objects','m-methods>m-delegates','m-methods>m-async','m-methods>m-unit',
 'm-contracts>m-iterators','m-contracts>m-solid','m-delegates>m-ui','m-objects>m-godot','m-objects>m-unity',
 'm-solid>m-asp','m-async>m-runtime','m-resources>m-runtime','m-delegates>m-linq',
 'm-terminal>m-docker','m-git>m-workflow','m-cli>m-diag','m-cli>m-workflow'
]);
