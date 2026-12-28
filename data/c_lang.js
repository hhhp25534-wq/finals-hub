window.NCU_DATA = window.NCU_DATA || {};
window.NCU_DATA.c_lang = {
  id: "c_lang",
  name: "C语言程序设计",
  shortName: "C语言",
  icon: "C",
  accent: "#38bdf8",
  defaultExamDate: "2027-01-08",
  summary: "攻克运算符优先级、指针进阶、内存布局、宏陷阱与文件 I/O，死磕读程序写结果与编程大题。",
  cheatSheets: [
    {
      id: "c-1",
      title: "运算符优先级、短路求值与位运算",
      tag: "高频易错",
      points: [
        { k: "优先级总口诀", v: "括号成员 > 单目(! ~ ++ -- * & sizeof) > 算术(* / % > + -) > 移位(<< >>) > 关系(< <= > >= > == !=) > 按位(& > ^ > |) > 逻辑(&& > ||) > 条件(?:) > 赋值(= +=) > 逗号(,)", tip: "算术高于移位高于关系；&& 高于 ||；赋值高于逗号！" },
        { k: "短路求值", v: "a && b 若 a 为 0 则不再计算 b；a || b 若 a 为非 0 则不再计算 b", tip: "右侧含 ++/--/赋值/函数调用时极易被跳过而不产生副作用。" },
        { k: "逗号表达式", v: "e1, e2, ..., en 从左到右依次求值，整个表达式值为 en", tip: "c = a + 1, b = 2 等价 (c = a + 1), (b = 2)，别漏看外层括号！" },
        { k: "关系运算结合性", v: "关系运算符从左到右结合，a > b > c 等价 (a > b) > c", tip: "C 语言不支持数学连不等式，区间判断必须写 x >= 1 && x <= 5。" },
        { k: "常用位运算技巧", v: "判奇偶 x & 1；消去最低位 1 用 x &= (x - 1)；异或满足 a ^ a = 0、a ^ 0 = a", tip: "统计二进制中 1 的个数常考 x &= (x - 1) 循环。" },
        { k: "无符号整数提升", v: "int 与 unsigned int 混合运算或比较时，int 会先转换为 unsigned int", tip: "负数转 unsigned int 会变成极大的正数（如 -1 变成 UINT_MAX）。" }
      ],
      code: `// 优先级与短路经典片段
int a = 0, b = 1, c = 2;
int r = a++ && ++b || c++; // (a++ && ++b) || c++ -> a=1, b=1, c=3, r=1

// 消除最低位 1（Brian Kernighan 算法）
int count_ones(unsigned int x) {
    int cnt = 0;
    while (x) { x &= (x - 1); cnt++; }
    return cnt;
}`
    },
    {
      id: "c-2",
      title: "指针核心：指针数组、数组指针与 const",
      tag: "必考",
      points: [
        { k: "指针数组 int *p[4]", v: "[] 优先级高于 *，p 是含 4 个元素的数组，每个元素都是 int * 指针", tip: "先结合 [] 说明本质是数组；64 位下 sizeof(p) = 32。" },
        { k: "数组指针 int (*p)[4]", v: "括号强制先结合 *，p 是单个指针，指向含 4 个 int 的一维数组", tip: "p + 1 偏移 4 * sizeof(int) = 16 字节；64 位下 sizeof(p) = 8。" },
        { k: "指针函数 vs 函数指针", v: "int *f(int) 是返回指针的函数；int (*fp)(int) 是指向函数的指针", tip: "同样遵循“() 优先级高于 *”，右左法则读声明。" },
        { k: "const 修饰指针", v: "const int *p（或 int const *p）值不可经 p 改，指针可改；int *const p 指针不可改，值可改", tip: "口诀：左定值（const 在 * 左），右定向（const 在 * 右）。" },
        { k: "二维数组名运算", v: "对 int a[3][4]：a 为 int(*)[4]，a[0] 为 int*，&a 为 int(*)[3][4]", tip: "&a + 1 直接跳过整个二维数组（48 字节）。" },
        { k: "二级指针 char **pp", v: "存放一级指针变量的地址，常用于操作指针数组 char *s[] 或在函数内修改外部指针", tip: "解引用 *pp 得一级指针，**pp 得最终目标字符。" }
      ],
      code: `int a[3][4] = {{1,2,3,4}, {5,6,7,8}, {9,10,11,12}};
int (*rowPtr)[4] = a;   // 数组指针：rowPtr + 1 跳过一整行(16B)
int *arrOfPtr[3];       // 指针数组：存放 3 个 int* 指针

const int *p1 = &a[0][0]; // *p1 只读，p1 可指向别处
int *const p2 = &a[0][0]; // p2 只读，*p2 可修改`
    },
    {
      id: "c-3",
      title: "字符串与数组传参退化（sizeof vs strlen）",
      tag: "必考",
      points: [
        { k: "sizeof 与 strlen 区别", v: "sizeof 是编译期运算符，返回类型/对象总字节数（含末尾 '\\0'）；strlen 是库函数，返回首个 '\\0' 前的字符数", tip: "strlen 参数须以 '\\0' 结尾，否则越界产生未定义行为。" },
        { k: "数组名不退化的 3 种情况", v: "① sizeof(arr)；② &arr；③ 字符串字面量初始化字符数组 char s[] = \"abc\"", tip: "除此以外绝大多数表达式中数组名都会退化为首元素指针。" },
        { k: "函数形参数组退化", v: "void f(int a[10]) 与 void f(int a[]) 完全等价于 void f(int *a)", tip: "函数内 sizeof(a) 得到指针大小（64 位下为 8），而非数组总字节。" },
        { k: "二维数组传参", v: "形参第一维可省略，第二维不可省略，如 void f(int a[][4], int rows)", tip: "编译器必须知道列数才能计算 a[i][j] 的地址偏移。" },
        { k: "字符数组 vs 字符指针", v: "char s[] = \"abc\" 在栈上拷贝 4 字节（可改）；char *p = \"abc\" 指向只读文字常量区（不可写）", tip: "修改 p[0] = 'x' 会引发段错误崩溃。" },
        { k: "转义字符计字节", v: "\\\\、\\n、\\t、\\101（八进制 1~3 位）、\\x41（十六进制）每个均只占 1 字节", tip: "遇到显式 \"\\0\" 时，strlen 在此停止，sizeof 仍计入隐式末尾 '\\0'。" }
      ],
      code: `char s1[] = "ab\\0cd";          // 6 字节: 'a','b','\\0','c','d','\\0'
// sizeof(s1) == 6, strlen(s1) == 2

char s2[] = {'a', 'b', 'c'};    // 3 字节，无 '\\0'，禁止传给 strlen！
char *p = "abc";                // 64 位下 sizeof(p) == 8, strlen(p) == 3

void f(int a[10]) {
    // 64 位下 sizeof(a) == 8（已退化为 int*）
}`
    },
    {
      id: "c-4",
      title: "结构体内存对齐、联合体与大小端",
      tag: "高频易错",
      points: [
        { k: "成员对齐规则", v: "每个成员相对于结构体首地址的偏移量必须是 min(自身对齐值, #pragma pack) 的整数倍", tip: "常见基本类型对齐值等于自身大小：char 1、short 2、int/float 4、double/指针 8。" },
        { k: "整体对齐规则", v: "结构体总大小必须是其所有成员最大基本对齐值（与 pack 取小）的整数倍", tip: "末尾经常需要补 padding 字节，别只算到最后一个成员！" },
        { k: "嵌套结构体对齐", v: "嵌套结构体成员的对齐值等于该嵌套结构体内最大基本成员的对齐值（而非其总大小）", tip: "例：Inner 含 char+double（size 16, align 8），在外层按 8 字节对齐。" },
        { k: "重排省内存策略", v: "把成员按大小降序或升序排列（如 double → int → short → char），可大幅减少内部空洞", tip: "{char, int, char, double} 占 24B；{double, int, char, char} 仅占 16B。" },
        { k: "union 联合体", v: "所有成员共享同一段起始地址内存，总大小 ≥ 最大成员且须补齐到最大基本对齐值的整数倍", tip: "修改一个成员会覆盖其他成员的字节内容。" },
        { k: "大端与小端", v: "小端（x86/ARM 默认）：低有效字节存低地址；大端（网络字节序）：高有效字节存低地址", tip: "0x12345678 小端内存从低到高依次是 78 56 34 12。" }
      ],
      code: `struct S {
    char a;    // [0], 补 [1..3]
    int b;     // [4..7]
    char c;    // [8], 补 [9..15]
    double d;  // [16..23] -> 总大小 24 字节
};

// 经典联合体检测大小端（返回 1 表示小端）
int is_little_endian(void) {
    union { unsigned int x; unsigned char b; } u;
    u.x = 1;
    return u.b == 1;
}`
    },
    {
      id: "c-5",
      title: "预处理宏展开陷阱与存储类（static/extern）",
      tag: "核心公式",
      points: [
        { k: "宏展开本质", v: "#define 仅做编译前的纯文本替换，不做类型检查、不计算参数表达式的值", tip: "参数与整个宏体都必须用括号包严：#define SQ(x) ((x) * (x))。" },
        { k: "宏副作用陷阱", v: "如 #define MAX(a,b) ((a)>(b)?(a):(b))，调用 MAX(i++, j) 会导致 i++ 被执行两次", tip: "优先用 static inline 函数替代复杂带参宏。" },
        { k: "条件编译与头文件守卫", v: "#ifndef XXX_H / #define XXX_H / ... / #endif 可防止同一头文件被重复包含", tip: "#include \"a.h\" 先查当前目录；#include <a.h> 查系统目录。" },
        { k: "static 修饰局部变量", v: "变量存入静态存储区，仅在首次执行时初始化一次，函数返回后值保留（作用域仍限函数内）", tip: "未显式初始化的 static 变量默认自动初始化为 0。" },
        { k: "static 修饰全局变量/函数", v: "限制其链接属性为内部链接，仅当前 .c 源文件可见，避免多文件重名冲突", tip: "不会改变全局变量的生命周期（本来就是全程存在）。" },
        { k: "extern 声明", v: "声明变量或函数定义在其他文件或下文，本身不分配内存（带初始化式除外）", tip: "多文件共享全局变量：某一个 .c 定义，其余用 extern 声明。" }
      ],
      code: `#define BAD_SQ(x)  x * x
#define GOOD_SQ(x) ((x) * (x))
// BAD_SQ(3 + 1) -> 3 + 1 * 3 + 1 == 7
// 10 / BAD_SQ(2) -> 10 / 2 * 2 == 10

int counter(void) {
    static int n = 0; // 只初始化一次
    return ++n;       // 依次返回 1, 2, 3...
}`
    },
    {
      id: "c-6",
      title: "文件 I/O 与动态内存管理",
      tag: "代码模板",
      points: [
        { k: "malloc / calloc / realloc", v: "malloc 不清零；calloc(n, size) 分配并全部置 0；realloc 用于调整已分配块大小", tip: "分配失败均返回 NULL；realloc 失败时原块不释放，须先用临时指针接收。" },
        { k: "free 与野指针防范", v: "释放后指针不会自动变 NULL，必须手动置 p = NULL；严禁重复 free 或访问已释放内存", tip: "野指针来源：① 未初始化；② free 后未置 NULL；③ 返回局部变量地址。" },
        { k: "内存泄漏", v: "动态申请的堆内存未 free 且丢失指针引用，程序结束前该段内存无法再被复用", tip: "成对编写 malloc 与 free，注意异常分支提前 return 前先释放。" },
        { k: "fopen 打开模式", v: "\"r\" 只读（不存在报错）；\"w\" 只写（存在则清空）；\"a\" 追加；加 'b' 表示二进制模式", tip: "Windows 下文本模式会自动转换 \\n 与 \\r\\n，结构体读写必须用 \"rb\"/\"wb\"。" },
        { k: "fread / fwrite 返回值", v: "fread(buf, size, count, fp) 返回成功读取的“数据项个数”（≤ count），而非总字节数", tip: "仅当 size == 1 时返回值才等于读取字节数。" },
        { k: "feof 使用陷阱", v: "feof(fp) 仅在“尝试读到文件末尾之后”才为真，while (!feof(fp)) 会多处理一次末尾", tip: "正确写法：while (fgets(...) != NULL) 或 while ((ch = fgetc(fp)) != EOF)。" }
      ],
      code: `// 安全动态内存 + 文件读取模板
int *arr = (int *)calloc(10, sizeof(int));
if (arr != NULL) {
    // ... 使用 arr ...
    free(arr);
    arr = NULL; // 防悬垂指针
}

FILE *fp = fopen("data.bin", "rb");
if (fp != NULL) {
    int buf[10];
    size_t n = fread(buf, sizeof(int), 10, fp); // n 为读到的 int 个数
    fclose(fp);
}`
    }
  ],
  questions: [
    {
      id: "cq-1",
      chapter: "运算符与短路求值",
      difficulty: "基础",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `int a = 0, b = 1, c = 2;
int r = a++ && ++b || c++;
printf("%d %d %d %d\\n", a, b, c, r);`,
      options: [
        "A. 1 2 3 1",
        "B. 1 1 3 1",
        "C. 1 1 2 0",
        "D. 0 1 3 1"
      ],
      answer: 1,
      explanation: "逻辑与 && 优先级高于逻辑或 ||，表达式等价于 (a++ && ++b) || c++。首先计算 a++，其值为 0，随后 a 自增为 1；由于 && 左值为 0，触发短路，++b 不执行（b 仍为 1），左侧整体结果为 0。接着计算 0 || c++，左值为 0 必须计算右侧 c++，其值为 2（真），随后 c 自增为 3，整个表达式结果为逻辑真 1。故输出 1 1 3 1。"
    },
    {
      id: "cq-2",
      chapter: "运算符优先级",
      difficulty: "基础",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `int a = 1, b = 2, c;
c = a + 1, b = a + 3, a + b;
printf("%d %d %d\\n", a, b, c);`,
      options: [
        "A. 1 4 5",
        "B. 1 2 5",
        "C. 1 4 2",
        "D. 2 4 5"
      ],
      answer: 2,
      explanation: "赋值运算符 = 的优先级高于逗号运算符 ,！因此该语句等价于 (c = a + 1), (b = a + 3), (a + b)。先执行 c = 1 + 1 = 2（a 未变仍为 1），再执行 b = 1 + 3 = 4，最后的 a + b 计算为 5 但未赋给任何变量而被丢弃。故输出 1 4 2。"
    },
    {
      id: "cq-3",
      chapter: "位运算",
      difficulty: "中等",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `int x = 0x5B;
int cnt = 0;
while (x) {
    x &= x - 1;
    cnt++;
}
printf("%d\\n", cnt);`,
      options: [
        "A. 4",
        "B. 5",
        "C. 6",
        "D. 7"
      ],
      answer: 1,
      explanation: "x &= x - 1 每次会将 x 二进制表示中最低位的 1 清零，因此循环次数等于 x 的二进制中 1 的个数。0x5B 转换为二进制是 0101 1011，其中共有 2 + 3 = 5 个 1（依次变为 0x5A、0x58、0x50、0x40、0x00）。故输出 5。"
    },
    {
      id: "cq-4",
      chapter: "位运算与补码",
      difficulty: "难题",
      stem: "假设在 32 位 int / unsigned int 环境下，运行以下 C 语言程序段的输出是？",
      code: `unsigned int a = 6;
int b = -20;
printf("%s\\n", (a + b > 6) ? "YES" : "NO");`,
      options: [
        "A. YES",
        "B. NO",
        "C. 编译报错",
        "D. 结果恒为 0"
      ],
      answer: 0,
      explanation: "在有符号 int 与无符号 unsigned int 混合运算时，int 类型的 b = -20 会先按补码规则转换为 unsigned int，值为 2³² - 20。因此 a + b = 2³² - 14（远大于 6），条件 a + b > 6 恒成立，输出 YES。易错点：按数学直觉误算 6 + (-20) = -14 ≤ 6。"
    },
    {
      id: "cq-5",
      chapter: "运算符优先级",
      difficulty: "中等",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `int a = 4, b = 3, c = 2;
int x = 1 << 2 + 1;
int y = (a > b > c);
printf("%d %d\\n", x, y);`,
      options: [
        "A. 5 1",
        "B. 5 0",
        "C. 8 0",
        "D. 8 1"
      ],
      answer: 2,
      explanation: "加法 + 优先级高于左移 <<，所以 x = 1 << (2 + 1) = 1 << 3 = 8（易错算成 (1<<2)+1 = 5）。关系运算符 > 左结合，所以 y = (4 > 3) > 2 = 1 > 2 = 0（易错当成数学连不等式 4 > 3 > 2 得 1）。故输出 8 0。"
    },
    {
      id: "cq-6",
      chapter: "指针核心",
      difficulty: "基础",
      stem: "关于声明 int *p[4]; 与 int (*q)[4];，下列说法正确的是？",
      code: "",
      options: [
        "A. p 是数组指针，指向含 4 个 int 的数组；q 是指针数组，含 4 个 int* 指针",
        "B. p 是指针数组，含 4 个 int* 指针；q 是数组指针，指向含 4 个 int 的数组",
        "C. 在 64 位系统（指针 8B、int 4B）下，sizeof(p) == 8，sizeof(q) == 32",
        "D. 两者含义完全等价，只是括号书写习惯不同"
      ],
      answer: 1,
      explanation: "下标运算符 [] 优先级高于解引用 *。因此 int *p[4] 先与 [4] 结合，是含 4 个 int* 元素的指针数组（64 位下占 4×8 = 32B）；int (*q)[4] 用括号强制先与 * 结合，是指向含 4 个 int 的一维数组的指针（64 位下占 8B）。选项 C 恰好把大小写反。"
    },
    {
      id: "cq-7",
      chapter: "指针与 const",
      difficulty: "中等",
      stem: "给定如下声明，下列哪一条语句会导致编译错误？",
      code: `int a = 10, b = 20;
const int *p1 = &a;
int *const p2 = &a;`,
      options: [
        "A. p1 = &b;",
        "B. a = 30;",
        "C. *p2 = 30;",
        "D. *p1 = 30;"
      ],
      answer: 3,
      explanation: "口诀“左定值、右定向”：const int *p1 中 const 在 * 左侧，修饰 *p1，表示不能通过 p1 修改所指向的值（故 *p1 = 30 编译报错），但 p1 本身可改指 &b；int *const p2 中 const 在 * 右侧，修饰 p2 本身，p2 不能再指向别处，但 *p2 可修改；a 本身不是 const，直接赋值 a = 30 合法。"
    },
    {
      id: "cq-8",
      chapter: "指针与二维数组",
      difficulty: "难题",
      stem: "在常见编译器环境下，运行以下 C 语言程序段，输出结果是？",
      code: `int a[3][4] = {
    {1, 2, 3, 4},
    {5, 6, 7, 8},
    {9, 10, 11, 12}
};
int *p = (int *)(&a + 1);
printf("%d %d\\n", *(a[1] + 2), *(p - 2));`,
      options: [
        "A. 6 11",
        "B. 7 12",
        "C. 7 10",
        "D. 7 11"
      ],
      answer: 3,
      explanation: "a[1] 退化为第 1 行首元素地址（指向 5），a[1] + 2 指向 7，故 *(a[1] + 2) = 7。&a 的类型为 int (*)[3][4]（指向整个二维数组），&a + 1 跳过全部 12 个 int，指向数组末尾之后一个位置；强转为 int* 后，p - 1 指向末尾元素 12，p - 2 指向 11。故输出 7 11。"
    },
    {
      id: "cq-9",
      chapter: "二级指针与指针数组",
      difficulty: "难题",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `char *s[] = {"NCU", "SE", "2026", "C"};
char **p[] = {s + 3, s + 2, s + 1, s};
char ***pp = p;
printf("%s ", **++pp);
printf("%s\\n", *--*++pp + 1);`,
      options: [
        "A. 2026 CU",
        "B. 2026 NCU",
        "C. SE CU",
        "D. 2026 E"
      ],
      answer: 0,
      explanation: "初始 pp 指向 p[0]（值为 s+3）。第一句 ++pp 使 pp 指向 p[1]（值为 s+2），**pp 即 *(s+2) = s[2] = \"2026\"。第二句中前缀 ++、-- 与 * 均为右结合：++pp 使 pp 指向 p[2]（存有 s+1），*pp 取到 p[2] 本身，--*pp 将 p[2] 改为 s+0（即 s），再解引用得 s[0] = \"NCU\"，最后 + 1 跳过首字符 'N' 得到 \"CU\"。故输出 2026 CU。"
    },
    {
      id: "cq-10",
      chapter: "数组传参退化",
      difficulty: "基础",
      stem: "在 64 位系统（int 占 4 字节，指针占 8 字节）下，运行以下程序的输出是？",
      code: `void func(int arr[10]) {
    printf("%zu ", sizeof(arr));
}
int main(void) {
    int a[10] = {0};
    printf("%zu ", sizeof(a));
    func(a);
    return 0;
}`,
      options: [
        "A. 40 40",
        "B. 40 8",
        "C. 8 8",
        "D. 10 8"
      ],
      answer: 1,
      explanation: "在 main 中 a 是真实数组，sizeof(a) 不触发退化，结果为 10 × 4 = 40；而在函数形参中 int arr[10] 会自动退化为 int *arr，因此 func 内 sizeof(arr) 计算的是指针大小，在 64 位系统下为 8。故输出 40 8。"
    },
    {
      id: "cq-11",
      chapter: "sizeof 与 strlen",
      difficulty: "中等",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `char s1[] = "ab\\0cd";
char s2[] = {'a', 'b', 'c', '\\0'};
printf("%zu %zu %zu\\n", sizeof(s1), strlen(s1), sizeof(s2));`,
      options: [
        "A. 5 2 4",
        "B. 6 5 3",
        "C. 6 2 4",
        "D. 5 2 3"
      ],
      answer: 2,
      explanation: "s1 在内存中的字符为 'a'、'b'、'\\0'、'c'、'd'、'\\0' 共 6 字节，因此 sizeof(s1) = 6；strlen 遇到首个 '\\0' 立即停止计数，因此 strlen(s1) = 2；s2 含 4 个显式字符元素，sizeof(s2) = 4。故输出 6 2 4。"
    },
    {
      id: "cq-12",
      chapter: "转义字符与字符串长度",
      difficulty: "难题",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `char s[] = "\\\\t\\101\\n\\0";
printf("%zu %zu\\n", strlen(s), sizeof(s));`,
      options: [
        "A. 4 6",
        "B. 4 5",
        "C. 5 6",
        "D. 7 8"
      ],
      answer: 0,
      explanation: "逐个拆解转义字符：\\\\（反斜杠，1B）、t（1B）、\\101（八进制转义字符 'A'，1B）、\\n（换行，1B）、\\0（显式空字符，1B），再加字符串字面量隐式末尾的 '\\0'（1B）。所以数组总长度 sizeof(s) = 6，strlen 遇到第 5 个字节处的 '\\0' 停止，结果为 4。故输出 4 6。"
    },
    {
      id: "cq-13",
      chapter: "数组退化与 &a",
      difficulty: "中等",
      stem: "在 64 位系统（int 占 4 字节，指针占 8 字节）下，运行以下程序段的输出是？",
      code: `int a[5] = {1, 2, 3, 4, 5};
printf("%zu %zu\\n", sizeof(a + 0), sizeof(&a));`,
      options: [
        "A. 20 20",
        "B. 20 8",
        "C. 8 20",
        "D. 8 8"
      ],
      answer: 3,
      explanation: "数组名只有直接作为 sizeof(a) 或 &a 操作数时才不退化。a + 0 参与了加法运算，a 退化为 int*，所以 sizeof(a + 0) 为指针大小 8；&a 虽然不退化，但它表示“指向整个数组的指针”，类型是 int (*)[5]，本质仍是指针，64 位下 sizeof(&a) 同样是 8。故输出 8 8。"
    },
    {
      id: "cq-14",
      chapter: "结构体内存对齐",
      difficulty: "中等",
      stem: "在 64 位常见系统（默认对齐，char 1B、int 4B、double 8B）下，sizeof(struct S) 的值为？",
      code: `struct S {
    char a;
    int b;
    char c;
    double d;
};`,
      options: [
        "A. 14",
        "B. 24",
        "C. 16",
        "D. 20"
      ],
      answer: 1,
      explanation: "逐成员计算偏移：a 占 [0]；b 需 4 字节对齐，补 [1..3]，b 占 [4..7]；c 占 [8]；d 需 8 字节对齐，补 [9..15]，d 占 [16..23]。当前总长 24，且为最大对齐值 8 的整数倍，故 sizeof(struct S) = 24。提示：若重排为 d, b, a, c，可压缩至 16 字节。"
    },
    {
      id: "cq-15",
      chapter: "嵌套结构体对齐",
      difficulty: "难题",
      stem: "在 64 位常见系统（默认对齐，char 1B、short 2B、double 8B）下，sizeof(struct Outer) 的值为？",
      code: `struct Inner {
    char c;
    double d;
};
struct Outer {
    short s;
    struct Inner in;
    char tail;
};`,
      options: [
        "A. 19",
        "B. 24",
        "C. 32",
        "D. 26"
      ],
      answer: 2,
      explanation: "先算 Inner：c 占 [0]，补 [1..7]，d 占 [8..15]，故 Inner 大小为 16、最大基本对齐值为 8。再算 Outer：s 占 [0..1]；in 按 8 字节对齐，补 [2..7]，in 占 [8..23]；tail 占 [24]。Outer 最大对齐值为 max(2, 8, 1) = 8，总长 25 向上取 8 的倍数得 32。"
    },
    {
      id: "cq-16",
      chapter: "联合体与大小端",
      difficulty: "中等",
      stem: "在小端模式（如常见 x86-64 环境，unsigned int 占 4B）下，运行以下程序的输出是？",
      code: `union U {
    unsigned int x;
    unsigned char bytes[4];
};
int main(void) {
    union U u;
    u.x = 0x12345678;
    printf("%02x %02x\\n", u.bytes[0], u.bytes[3]);
    return 0;
}`,
      options: [
        "A. 78 12",
        "B. 12 78",
        "C. 78 56",
        "D. 56 12"
      ],
      answer: 0,
      explanation: "联合体所有成员共享起始地址。小端模式将最低有效字节存放在最低地址处，因此 0x12345678 在内存中的布局依次为 bytes[0]=0x78、bytes[1]=0x56、bytes[2]=0x34、bytes[3]=0x12。故输出 78 12（大端模式才会输出 12 78）。"
    },
    {
      id: "cq-17",
      chapter: "预处理宏展开陷阱",
      difficulty: "中等",
      stem: "运行以下 C 语言程序后，输出结果是？",
      code: `#define SQ(x) x * x
int main(void) {
    int a = 3;
    printf("%d %d\\n", SQ(a + 1), 10 / SQ(2));
    return 0;
}`,
      options: [
        "A. 16 2",
        "B. 16 10",
        "C. 7 2",
        "D. 7 10"
      ],
      answer: 3,
      explanation: "宏只做原样文本替换：SQ(a + 1) 展开为 a + 1 * a + 1 = 3 + 3 + 1 = 7；10 / SQ(2) 展开为 10 / 2 * 2，由于 / 与 * 同级且左结合，等价于 (10 / 2) * 2 = 10。正确写法必须内外都加括号：#define SQ(x) ((x) * (x))。"
    },
    {
      id: "cq-18",
      chapter: "存储类 static 与作用域",
      difficulty: "中等",
      stem: "运行以下 C 语言程序后，输出结果是？",
      code: `int f(int x) {
    static int s = 1;
    int t = 1;
    s += x;
    t += x;
    return s + t;
}
int main(void) {
    int r1 = f(2);
    int r2 = f(3);
    printf("%d %d\\n", r1, r2);
    return 0;
}`,
      options: [
        "A. 6 8",
        "B. 6 12",
        "C. 6 10",
        "D. 4 10"
      ],
      answer: 2,
      explanation: "static 局部变量 s 仅在首次调用时初始化为 1，之后值会跨调用保留；普通局部变量 t 每次调用都重新初始化为 1。第 1 次 f(2)：s = 1+2 = 3，t = 1+2 = 3，返回 6；第 2 次 f(3)：s = 3+3 = 6，t = 1+3 = 4，返回 10。故输出 6 10。"
    },
    {
      id: "cq-19",
      chapter: "动态内存管理",
      difficulty: "基础",
      stem: "关于 C 语言动态内存管理函数与指针安全，下列说法正确的是？",
      code: "",
      options: [
        "A. calloc(n, size) 分配 n × size 字节的内存并自动全部初始化为 0",
        "B. malloc(n) 申请到的内存内容自动初始化为全 0",
        "C. 执行 free(p) 后，指针变量 p 会自动被置为 NULL",
        "D. 函数可以安全地返回其内部普通局部数组的地址供主调函数长期访问"
      ],
      answer: 0,
      explanation: "calloc 会将分配的整块内存清零，A 正确。malloc 不做初始化（残留随机垃圾值），B 错；free(p) 仅归还堆内存，不会修改 p 本身的值，必须手动置 p = NULL 防止野指针，C 错；普通局部数组位于栈区，函数返回后生命周期结束，返回其地址属于悬垂指针/未定义行为，D 错。"
    },
    {
      id: "cq-20",
      chapter: "文件 I/O",
      difficulty: "中等",
      stem: "关于 C 语言标准库文件 I/O 操作，下列说法错误的是？",
      code: "",
      options: [
        "A. 以 \"w\" 模式打开一个已存在的文本文件时，会先清空原有内容",
        "B. fopen 打开文件失败时返回 NULL，后续读写前必须先判空",
        "C. 使用 while (!feof(fp)) 先判再读，往往会导致文件末尾多处理一次",
        "D. fread(buf, size, count, fp) 的返回值一定是本次实际读取的总字节数"
      ],
      answer: 3,
      explanation: "fread(buf, size, count, fp) 的返回值是成功读取的“数据项个数”（每个数据项大小为 size 字节），而不是总字节数；仅当 size == 1 时才与字节数相等。其余 A、B、C 三项均为文件 I/O 的经典正确结论。"
    }
  ],
  essays: [
    {
      id: "ce-1",
      type: "代码与设计",
      chapter: "指针与二维数组传参",
      title: "指针交换 swap 与二维数组传参求最大值",
      prompt: "（1）编写函数 void swap(int *a, int *b) 实现两个整型变量交换，并解释为什么形参不能写成 int a, int b；\n（2）编写函数 int max2d(int (*p)[4], int rows) 求 rows×4 二维整型数组中的最大值，并说明为何形参中第二维列数 [4] 不能省略。",
      keywords: ["值传递 vs 指针传递", "解引用 *a/*b", "数组指针 int (*p)[4]", "行步长 4*sizeof(int)"],
      answer: "1. 指针交换函数：\nvoid swap(int *a, int *b) {\n    int tmp = *a; *a = *b; *b = tmp;\n}\n原因：C 语言严格采用值传递，若写 void swap(int a, int b)，仅交换栈帧内局部副本，不影响实参；传入地址并通过 * 解引用才能修改主调函数内存。\n\n2. 二维数组求最大值：\nint max2d(int (*p)[4], int rows) {\n    int mx = p[0][0];\n    for (int i = 0; i < rows; i++)\n        for (int j = 0; j < 4; j++)\n            if (p[i][j] > mx) mx = p[i][j];\n    return mx;\n}\n原因：二维数组传参退化为指向首行的数组指针 int (*p)[4]，访问 p[i][j] 需计算地址 (char*)p + (i*4 + j)*sizeof(int)，省略列数编译器无法确定跨行步长。",
      tip: "常见失分点：把数组指针 int (*p)[4] 误写成指针数组 int *p[4]；或误用 int **p 接收二维数组（类型不兼容）！"
    },
    {
      id: "ce-2",
      type: "代码与设计",
      chapter: "字符串与指针",
      title: "手写字符串原地逆置与安全拷贝 my_strcpy",
      prompt: "不调用 <string.h> 库函数，使用指针分别实现：\n（1）void reverse_str(char *s)：原地逆置字符串 s；\n（2）char *my_strcpy(char *dst, const char *src)：将 src 拷贝至 dst 并返回 dst。",
      keywords: ["'\\0' 结束符", "双指针左右夹逼", "const char *src", "返回 dst 支持链式调用"],
      answer: "1. 原地逆置：\nvoid reverse_str(char *s) {\n    if (!s) return;\n    char *l = s, *r = s;\n    while (*r != '\\0') r++;\n    if (r == s) return;\n    r--; // 指向最后一个有效字符\n    while (l < r) {\n        char t = *l; *l++ = *r; *r-- = t;\n    }\n}\n\n2. 字符串拷贝：\nchar *my_strcpy(char *dst, const char *src) {\n    char *ret = dst;\n    while ((*dst++ = *src++) != '\\0');\n    return ret;\n}",
      tip: "写 reverse_str 千万记得空串判断（防止 r-- 越界到 s-1）；my_strcpy 必须把末尾 '\\0' 一并拷贝过去！"
    },
    {
      id: "ce-3",
      type: "计算证明",
      chapter: "结构体内存对齐",
      title: "64 位默认对齐 vs #pragma pack(4) 手算 sizeof",
      prompt: "给定结构体：\nstruct S { char a; double b; char c; int d; short e; };\n请分别计算在 64 位系统默认自然对齐与 #pragma pack(4) 条件下，每个成员的起始偏移量（offset）以及 sizeof(struct S)，并给出最优成员重排方案。",
      keywords: ["成员对齐规则", "整体对齐系数", "有效对齐=min(自然对齐,pack)", "按对齐值降序重排"],
      answer: "1. 64 位默认对齐（成员自然对齐：char=1, double=8, int=4, short=2，整体最大对齐=8）：\n- a(1B): off=0 (占 0)，填充 7B (1~7)\n- b(8B): off=8 (占 8~15)\n- c(1B): off=16 (占 16)，填充 3B (17~19)\n- d(4B): off=20 (占 20~23)\n- e(2B): off=24 (占 24~25)，尾部填充 6B (26~31) 使总大小为 8 的倍数\n→ sizeof(struct S) = 32 字节。\n\n2. #pragma pack(4)（double 有效对齐降为 min(8,4)=4，整体对齐=4）：\n- a: off=0，填 3B；b: off=4~11；c: off=12，填 3B；d: off=16~19；e: off=20~21，尾填 2B\n→ sizeof(struct S) = 24 字节。\n\n3. 最优重排（按对齐从大到小：double b; int d; short e; char a; char c;）：\n- b(0~7), d(8~11), e(12~13), a(14), c(15) → 仅占 16 字节（0 填充，省一半内存）！",
      tip: "可以用本网站「🧪 全科实验室 → C语言结构体内存对齐」亲自验证每一字节的 PAD 位置！"
    },
    {
      id: "ce-4",
      type: "代码与设计",
      chapter: "动态内存与单链表",
      title: "单链表尾插建表、按值删除与彻底释放",
      prompt: "定义结点 typedef struct Node { int val; struct Node *next; } Node;，请写出：\n（1）带头结点单链表的尾插法插入函数（O(1) 维护尾指针）；\n（2）安全释放整条链表的函数 free_list(Node *head)，避免访问已释放内存（Use-After-Free）。",
      keywords: ["malloc 判空", "尾指针 tail", "暂存 next 再 free", "防悬空指针置 NULL"],
      answer: "1. 尾插节点：\nNode *append(Node *tail, int x) {\n    Node *p = (Node *)malloc(sizeof(Node));\n    if (!p) return tail;\n    p->val = x; p->next = NULL;\n    tail->next = p;\n    return p; // 返回新尾指针\n}\n\n2. 安全释放链表：\nvoid free_list(Node *head) {\n    Node *cur = head;\n    while (cur != NULL) {\n        Node *nxt = cur->next; // 必须先保存 next！\n        free(cur);\n        cur = nxt;\n    }\n}\n调用后主调函数应将 head = NULL。",
      tip: "大题最常见扣分点：写成 for(p=head; p; p=p->next) free(p) —— free(p) 后再读 p->next 是严重的未定义行为！"
    },
    {
      id: "ce-5",
      type: "代码与设计",
      chapter: "递归与 static 作用域",
      title: "欧几里得最大公约数与 static 局部静态变量追踪",
      prompt: "（1）分别用递归和循环写出求正整数 a, b 最大公约数 gcd(a, b) 的 C 函数，并给出求最小公倍数 lcm(a, b) 的防溢出写法；\n（2）分析 static 局部变量与普通局部变量在存储区域、初始化次数和生命周期上的三大区别。",
      keywords: ["辗转相除法 a % b", "防溢出 a / gcd(a,b) * b", "静态数据区 .data/.bss", "仅首次初始化"],
      answer: "1. gcd 与防溢出 lcm：\nint gcd_rec(int a, int b) { return b == 0 ? a : gcd_rec(b, a % b); }\nint gcd_iter(int a, int b) {\n    while (b != 0) { int r = a % b; a = b; b = r; }\n    return a;\n}\nlong long lcm(long long a, long long b) {\n    return a / gcd_iter(a, b) * b; // 先除后乘防溢出！\n}\n\n2. static 局部变量 vs 普通局部变量：\n① 存储区：static 位于全局/静态数据区，普通变量位于函数栈区；\n② 初始化：static 仅在程序首次执行到定义处初始化一次（未显式初始化默认清零），普通变量每次调用重新创建且未初始化为随机垃圾值；\n③ 生命周期：static 贯穿整个程序运行期（但作用域仍限于函数内部），普通变量随函数返回立刻销毁。",
      tip: "算 lcm 一定要先写 a / gcd(a, b) * b 而不是 a * b / gcd(a, b)，ACM 和期末代码题都极看重防溢出意识！"
    },
    {
      id: "ce-6",
      type: "代码与设计",
      chapter: "结构体排序与文件 I/O",
      title: "学生成绩文件读写与冒泡/选择排序综合大题",
      prompt: "已知文本文件 score.txt 每行存有学生学号、姓名和 3 门课成绩（共 n≤100 人）。请写出核心 C 代码片段：读取全部数据、计算每人平均分、按平均分从高到低排序，并将结果写入 result.txt。",
      keywords: ["fopen 判空", "fscanf 返回值 == 5", "冒泡排序结构体交换", "fclose 关闭文件"],
      answer: "typedef struct { char id[16], name[32]; double s1, s2, s3, avg; } Stu;\n\nFILE *fin = fopen(\"score.txt\", \"r\");\nif (!fin) { perror(\"open score.txt\"); return 1; }\nStu a[100]; int n = 0;\nwhile (n < 100 && fscanf(fin, \"%15s %31s %lf %lf %lf\", a[n].id, a[n].name, &a[n].s1, &a[n].s2, &a[n].s3) == 5) {\n    a[n].avg = (a[n].s1 + a[n].s2 + a[n].s3) / 3.0;\n    n++;\n}\nfclose(fin);\n\nfor (int i = 0; i < n - 1; i++)\n    for (int j = 0; j < n - 1 - i; j++)\n        if (a[j].avg < a[j + 1].avg) {\n            Stu tmp = a[j]; a[j] = a[j + 1]; a[j + 1] = tmp;\n        }\n\nFILE *fout = fopen(\"result.txt\", \"w\");\nif (!fout) return 1;\nfor (int i = 0; i < n; i++)\n    fprintf(fout, \"%s %s %.2f\\n\", a[i].id, a[i].name, a[i].avg);\nfclose(fout);",
      tip: "用 fscanf(...) == 5 控制循环，永远比 while(!feof(fin)) 更稳健，不会多读最后一行！"
    }
  ]
};
