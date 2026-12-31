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
    },
    {
      id: "c-7",
      title: "控制流、自增自减、逗号表达式与 switch 穿透陷阱",
      tag: "高频易错",
      points: [
        { k: "switch 穿透与类型限制", v: "switch 表达式只能为整型、字符型或枚举型（不可为浮点或字符串）；case 缺少 break 会顺序穿透执行后续所有分支", tip: "即使 default 写在最前面，未匹配任何 case 时也会从 default 向下继续穿透直到遇到 break！" },
        { k: "continue 在 for 与 while 中的差异", v: "for 循环中 continue 会先执行步进表达式再判条件；while 循环中 continue 直接跳回循环条件判断", tip: "在 while 循环里若把 i++ 写在 continue 之后，一旦触发 continue 就会陷入死循环！" },
        { k: "do-while 与 break 作用范围", v: "do-while 先执行循环体再判断条件，至少执行一次（末尾分号不可漏）；break 仅跳出最内层循环或 switch", tip: "多层循环要一次跳出全部层级，需借助标志变量、函数 return 或受控 goto。" },
        { k: "短路求值与 sizeof 不求值", v: "&& 左为假或 || 左为真时右侧表达式不执行；sizeof(a++) 仅在编译期确定类型字节数，不会执行 a++", tip: "读程序写结果题中，遇到 &&、||、?: 和 sizeof 务必先检查副作用是否真正发生。" },
        { k: "逗号表达式与三目右结合", v: "逗号表达式 (e1, e2, ..., en) 从左到右求值并取 en；条件运算符 ?: 为右结合，a ? b : c ? d : e 等价 a ? b : (c ? d : e)", tip: "逗号优先级最低（低于赋值 =），写赋值语句时务必看清是否有外层括号。" },
        { k: "int 与 unsigned 隐式转换坑", v: "有符号 int 与 unsigned int 混合运算或比较时，int 会先转为 unsigned int；-1 < 1u 结果为 0（假）", tip: "C99 起整数除法向零截断（-7 / 3 == -2），取模结果符号与被除数一致（-7 % 3 == -1）。" }
      ],
      code: `// switch 穿透与 while-continue 经典对照
int k = 5, s = 0;
switch (k) {
    default: s += 1;  // 未匹配任何 case，进入 default
    case 1:  s += 2;  // 穿透执行
    case 2:  s += 4; break; // 穿透执行并跳出 -> s == 7
}

// 无符号比较陷阱（32 位下 -1 转为 4294967295u）
int a = -1;
unsigned int b = 1u;
int cmp = (a < b); // 结果为 0（假）！`
    },
    {
      id: "c-8",
      title: "函数调用栈帧、递归思想与函数指针 / 回调",
      tag: "必考",
      points: [
        { k: "值传递与栈帧生命周期", v: "C 语言参数严格按值传递；想在函数内修改实参须传指针，想修改外部指针变量本身须传二级指针", tip: "函数返回后其栈帧自动销毁，绝不能返回普通局部数组或局部变量的地址。" },
        { k: "递归两大核心要素", v: "① 明确的终止基准条件（Base Case）；② 每次调用必须让问题规模严格向基准条件收敛", tip: "缺少基准条件或递归深度过大（如数万层）会耗尽栈空间，引发栈溢出（Stack Overflow）。" },
        { k: "尾递归与迭代优化", v: "递归调用是函数体最后一步且返回值不再参与其他运算时称为尾递归，可直接改写为 while 循环将额外栈空间降至 O(1)", tip: "斐波那契朴素递归为 O(2^n) 存在大量重复计算，期末编码题宜改用迭代 O(n)。" },
        { k: "函数指针声明与调用", v: "int (*fp)(int, int) 声明指向“返回 int、收两 int”函数的指针；fp = add 与 fp = &add 等价，fp(3,4) 与 (*fp)(3,4) 等价", tip: "别写成 int *fp(int, int)——没有括号时它是一个返回 int* 的函数声明！" },
        { k: "typedef 简化函数指针", v: "typedef int (*CmpFn)(int, int); 后可直接写 CmpFn ops[2] = {add, mul};，清晰定义回调形参或转移表", tip: "复杂声明用 typedef 分步拆解，考试与工程中都更不容易出错。" },
        { k: "qsort 比较器回调函数", v: "int cmp(const void *a, const void *b) 需先强转为具体类型指针再解引用；返回负/0/正分别代表 a<b / a==b / a>b", tip: "整数比较避免直接写 return *pa - *pb（大数相减可能溢出），推荐 return (*pa > *pb) - (*pa < *pb)。" }
      ],
      code: `#include <stdlib.h>

typedef int (*BinOp)(int, int);
int add(int a, int b) { return a + b; }

// qsort 升序比较器（防减法溢出标准写法）
int cmp_int_asc(const void *a, const void *b) {
    int x = *(const int *)a;
    int y = *(const int *)b;
    return (x > y) - (x < y);
}

int apply(int x, int y, BinOp op) { return op(x, y); }`
    },
    {
      id: "c-9",
      title: "字符串标准库与内存操作安全实战",
      tag: "代码模板",
      points: [
        { k: "strlen / strcpy / strncpy", v: "strcpy 拷贝至首个 '\\0' 且不检查目标容量；strncpy(dst, src, n) 最多拷 n 字节，若 src 长度 ≥ n 则不会自动补 '\\0'", tip: "使用 strncpy 后务必手动封口：dst[n - 1] = '\\0'，防止后续打印或 strlen 越界。" },
        { k: "strcmp 与 strncmp 语义", v: "按无符号字符编码逐字节比较：相等返回 0，前者大返回正数，前者小返回负数；禁止用 s1 == s2 判字符串内容相等", tip: "只检查返回值 <0、==0、>0，不要假设一定严格返回 -1 或 +1。" },
        { k: "strcat 与 strstr", v: "strcat 从 dst 的 '\\0' 位置覆盖追加 src；strstr(s, sub) 返回子串 sub 在 s 中首次出现的指针，未找到返回 NULL", tip: "strcat 前需确保 dst 剩余容量 ≥ strlen(src) + 1，防止缓冲区溢出。" },
        { k: "memcpy / memmove / memset", v: "memcpy 禁止源与目标内存重叠；memmove 允许内存重叠且保证拷贝正确；memset 按“字节”填充指定值", tip: "切忌用 memset(arr, 1, sizeof(arr)) 把 int 数组设为 1（实际每个 int 变成 0x01010101）！" },
        { k: "fgets 安全读入整行", v: "fgets(buf, sizeof(buf), stdin) 可读取含空格的一整行并防止溢出，但会把回车符 '\\n' 一并存入 buf", tip: "标准去换行写法：buf[strcspn(buf, \"\\n\")] = '\\0';，空串也安全不越界。" },
        { k: "scanf 缓冲区换行符清理", v: "scanf(\"%d\", &n) 读取数字后把 '\\n' 留在 stdin，紧接着调用 scanf(\"%c\", &ch) 或 fgets 会立即读走该 '\\n'", tip: "读单字符可写 scanf(\" %c\", &ch)（前导空格跳过空白）；或用 while((c=getchar())!='\\n' && c!=EOF); 清空当前行。" }
      ],
      code: `#include <stdio.h>
#include <string.h>

char line[128];
if (fgets(line, sizeof(line), stdin) != NULL) {
    line[strcspn(line, "\\n")] = '\\0'; // 安全剥离末尾换行符
}

// 内存重叠区间搬移：必须用 memmove 而非 memcpy
char buf[16] = "abcdef";
memmove(buf + 2, buf, 4); // buf 变为 "ababcd"`
    },
    {
      id: "c-10",
      title: "枚举、位域、typedef vs #define、多文件链接与经典算法",
      tag: "核心公式",
      points: [
        { k: "enum 枚举与默认递增", v: "枚举首项默认值为 0，后续未显式赋值的成员依次在前一项基础上加 1；枚举常量本质为整型常量", tip: "允许多个枚举成员拥有相同整数值，也允许中途重新指定较小或负数的值。" },
        { k: "结构体位域（Bit-Field）", v: "如 unsigned int a : 3; 仅占 3 个二进制位，赋值超出范围时按低位截断（10 → 10 & 7 = 2）", tip: "位域不能取地址（&f.a 非法），内存位序与跨字节排布依赖编译器实现。" },
        { k: "typedef vs #define 区别", v: "typedef 是编译期类型别名（受作用域限制）；#define 是预处理文本替换（末尾不加分号）", tip: "经典陷阱：typedef int* P; P a, b; 两者皆 int*；而 #define P int*; P c, d; 中 d 是普通 int！" },
        { k: "多文件编译与链接属性", v: "全局变量/函数默认外部链接；加 static 后改为内部链接（仅本 .c 可见）；跨文件共享用 extern 声明且头文件加 #ifndef 守卫", tip: "切忌在 .h 头文件中直接定义非 static 全局变量，否则被多个 .c 包含时链接报重定义错误！" },
        { k: "二分查找与防溢出中点", v: "二分查找要求数组有序，时间复杂度 O(log n)；中点应写 mid = l + (r - l) / 2，避免 l + r 整型溢出", tip: "闭区间 [l, r] 写法循环条件用 while (l <= r)，更新用 l = mid + 1 与 r = mid - 1。" },
        { k: "经典排序复杂度与稳定性", v: "冒泡/插入/选择 O(n²)；归并/堆排 O(n log n)；快排平均 O(n log n) 最坏 O(n²)；稳定排序：冒泡、插入、归并", tip: "不稳定排序口诀“快选希堆”（快速、选择、希尔、堆排序），选择题常直接考察。" }
      ],
      code: `// typedef vs #define 指针声明对比
typedef int* PINT_T;
#define PINT_M int*
PINT_T p1, p2; // p1 和 p2 都是 int*
PINT_M p3, p4; // 展开为 int* p3, p4; -> p4 是普通 int！

// 头文件防重复包含守卫（math_util.h）
#ifndef MATH_UTIL_H
#define MATH_UTIL_H
extern int g_count;      // 声明（不分配内存）
int bin_search(const int a[], int n, int target);
#endif`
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
    },
    {
      id: "cq-21",
      chapter: "标识符与关键字",
      difficulty: "基础",
      stem: "在标准 C 语言中，下列全部属于合法用户标识符的一组是？",
      code: "",
      options: [
        "A. _sum、auto_1、2nd_val",
        "B. int、max_n、data$1",
        "C. _0、Int、sum_2026",
        "D. for、a-b、_flag"
      ],
      answer: 2,
      explanation: "C 语言标识符只能由字母、数字和下划线组成，且不能以数字开头、不能与关键字重名。A 中 2nd_val 以数字开头非法；B 中 int 是关键字且标准 C 不允许 $；D 中 for 是关键字且减号 - 非法；C 中 _0、Int（C 区分大小写，Int 不是关键字 int）、sum_2026 全部合法。"
    },
    {
      id: "cq-22",
      chapter: "整型溢出与无符号比较",
      difficulty: "中等",
      stem: "在 32 位 int / unsigned int 环境下，运行以下 C 语言程序段的输出是？",
      code: `int a = -1;
unsigned int b = 1u;
printf("%d %d\\n", a < b, a > b);`,
      options: [
        "A. 1 0",
        "B. 0 1",
        "C. 0 0",
        "D. 1 1"
      ],
      answer: 1,
      explanation: "当有符号 int 与无符号 unsigned int 比较时，按通常算术转换规则，int 类型的 a = -1 会先转换为 unsigned int，其补码对应无符号值 4294967295u（即 UINT_MAX），显然大于 1u。因此 a < b 为假（0），a > b 为真（1），输出 0 1。"
    },
    {
      id: "cq-23",
      chapter: "switch 穿透陷阱",
      difficulty: "基础",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `int x = 2, y = 0;
switch (x) {
    case 1: y += 1;
    case 2: y += 2;
    case 3: y += 3; break;
    default: y += 10;
}
printf("%d\\n", y);`,
      options: [
        "A. 5",
        "B. 2",
        "C. 15",
        "D. 6"
      ],
      answer: 0,
      explanation: "x == 2 命中 case 2，执行 y += 2（y 变为 2）。由于 case 2 末尾缺少 break，控制流直接穿透进入 case 3，执行 y += 3（y 变为 5），随后遇到 break 跳出 switch，不执行 default。故输出 5。"
    },
    {
      id: "cq-24",
      chapter: "switch 与 default 穿透",
      difficulty: "中等",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `int k = 5, s = 0;
switch (k) {
    default: s += 1;
    case 1: s += 2;
    case 2: s += 4; break;
    case 3: s += 8;
}
printf("%d\\n", s);`,
      options: [
        "A. 1",
        "B. 3",
        "C. 15",
        "D. 7"
      ],
      answer: 3,
      explanation: "default 可以放在 switch 的任意位置。k = 5 与所有 case 标签都不匹配，因此跳转到 default 执行 s += 1（s=1）；因无 break，继续向下穿透执行 case 1（s=3）与 case 2（s=7），遇 break 跳出。故输出 7。"
    },
    {
      id: "cq-25",
      chapter: "循环控制与 continue/break",
      difficulty: "基础",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `int i = 0, s = 0;
while (i < 5) {
    i++;
    if (i == 3) continue;
    if (i == 5) break;
    s += i;
}
printf("%d %d\\n", i, s);`,
      options: [
        "A. 4 7",
        "B. 5 10",
        "C. 5 7",
        "D. 5 12"
      ],
      answer: 2,
      explanation: "逐轮追踪：i=1 时 s=1；i=2 时 s=3；i=3 时触发 continue 跳过累加；i=4 时 s=3+4=7；i=5 时触发 break 立即终止循环（不再累加 5）。循环结束时 i=5、s=7，故输出 5 7。"
    },
    {
      id: "cq-26",
      chapter: "do-while 循环执行次数",
      difficulty: "中等",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `int x = 1, cnt = 0;
do {
    x *= 2;
    cnt++;
} while (x < 10);
printf("%d %d\\n", x, cnt);`,
      options: [
        "A. 8 3",
        "B. 16 4",
        "C. 16 3",
        "D. 32 5"
      ],
      answer: 1,
      explanation: "do-while 先执行循环体再检查条件：第 1 次 x=2, cnt=1（2<10 成立）；第 2 次 x=4, cnt=2（4<10 成立）；第 3 次 x=8, cnt=3（8<10 成立）；第 4 次 x=16, cnt=4（16<10 为假，退出）。故输出 16 4。"
    },
    {
      id: "cq-27",
      chapter: "for 与 while 的 continue 差异",
      difficulty: "中等",
      stem: "比较以下两段循环代码，关于它们的运行情况，说法正确的是？",
      code: `// 代码段 1
for (int i = 0; i < 5; i++) {
    if (i == 2) continue;
}
// 代码段 2
int j = 0;
while (j < 5) {
    if (j == 2) continue;
    j++;
}`,
      options: [
        "A. 代码段 1 正常结束，代码段 2 在 j == 2 时陷入死循环",
        "B. 两段代码均正常结束，且循环体执行次数完全相同",
        "C. 两段代码都会在循环变量等于 2 时陷入死循环",
        "D. 代码段 1 陷入死循环，代码段 2 正常结束"
      ],
      answer: 0,
      explanation: "for 循环中执行 continue 后仍会执行步进表达式 i++，所以 i 会从 2 变为 3 并正常结束；而 while 循环中 continue 直接跳回条件判断 j < 5，跳过了循环体末尾的 j++，导致 j 永远停留在 2，形成死循环。"
    },
    {
      id: "cq-28",
      chapter: "三目运算符与逗号表达式",
      difficulty: "中等",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `int a = 1, b = 2, c = 3;
int x = a > b ? a : b > c ? b : c;
int y = (a += 2, b += a, a + b);
printf("%d %d\\n", x, y);`,
      options: [
        "A. 2 8",
        "B. 3 5",
        "C. 2 5",
        "D. 3 8"
      ],
      answer: 3,
      explanation: "三目运算符 ?: 具有右结合性，故 x 等价于 a > b ? a : (b > c ? b : c)。因 1>2 为假、2>3 为假，得 x = c = 3。逗号表达式加了外层括号，按从左到右依次求值：a 变为 3，b 变为 2+3=5，最右表达式 a + b 为 8 并赋给 y。故输出 3 8。"
    },
    {
      id: "cq-29",
      chapter: "整除截断与取模符号",
      difficulty: "基础",
      stem: "在 C99 及以上标准中，运行以下程序段的输出结果是？",
      code: `printf("%d %d %d\\n", -7 / 3, -7 % 3, 7 % -3);`,
      options: [
        "A. -3 2 -2",
        "B. -2 -1 1",
        "C. -2 1 -1",
        "D. -2 -1 -1"
      ],
      answer: 1,
      explanation: "C99/C11 规定整数除法采用向零截断，故 -7 / 3 = -2；取模运算满足 (a / b) * b + (a % b) == a，余数符号始终与被除数（左操作数）一致，因此 -7 % 3 = -1，7 % -3 = 1。故输出 -2 -1 1。"
    },
    {
      id: "cq-30",
      chapter: "sizeof 编译期特性",
      difficulty: "中等",
      stem: "在 int 占 4 字节的系统中，运行以下 C 语言程序段的输出是？",
      code: `int a = 5;
size_t sz = sizeof(a++);
printf("%zu %d\\n", sz, a);`,
      options: [
        "A. 4 5",
        "B. 4 6",
        "C. 8 5",
        "D. 8 6"
      ],
      answer: 0,
      explanation: "对于非变长数组（VLA）表达式，sizeof 在编译期仅根据操作数的类型计算字节数，完全不会对操作数求值。因此 sizeof(a++) 得到 sizeof(int) = 4，且自增副作用 a++ 根本不会执行，a 仍保持为 5。故输出 4 5。"
    },
    {
      id: "cq-31",
      chapter: "函数递归输出跟踪",
      difficulty: "中等",
      stem: "运行以下 C 语言程序后，输出结果是？",
      code: `void print_bin(int n) {
    if (n > 1) print_bin(n / 2);
    printf("%d", n % 2);
}
int main(void) {
    print_bin(13);
    return 0;
}`,
      options: [
        "A. 1011",
        "B. 1110",
        "C. 1101",
        "D. 1100"
      ],
      answer: 2,
      explanation: "递归调用在 printf 之前，属于“先递进再回溯打印”：依次压栈 n=13 → 6 → 3 → 1。到达基准 n=1 时先打印 1%2=1，随后逐层回溯依次打印 3%2=1、6%2=0、13%2=1，即正序输出 13 的二进制表示 1101。"
    },
    {
      id: "cq-32",
      chapter: "函数递归返回值跟踪",
      difficulty: "难题",
      stem: "运行以下 C 语言程序后，输出结果是？",
      code: `int fun(int n) {
    if (n <= 1) return 1;
    return n + fun(n - 2);
}
int main(void) {
    printf("%d\\n", fun(6));
    return 0;
}`,
      options: [
        "A. 12",
        "B. 15",
        "C. 11",
        "D. 13"
      ],
      answer: 3,
      explanation: "逐层展开递归：fun(6) = 6 + fun(4) = 6 + 4 + fun(2) = 6 + 4 + 2 + fun(0)。当 n = 0 时满足 n <= 1，返回基准值 1（注意不是返回 0！）。最终结果为 6 + 4 + 2 + 1 = 13。"
    },
    {
      id: "cq-33",
      chapter: "值传递 vs 地址传递",
      difficulty: "基础",
      stem: "运行以下 C 语言程序后，输出结果是？",
      code: `void f1(int x, int *y) {
    x += 10;
    *y += 10;
}
int main(void) {
    int a = 3, b = 4;
    f1(a, &b);
    printf("%d %d\\n", a, b);
    return 0;
}`,
      options: [
        "A. 3 14",
        "B. 13 14",
        "C. 13 4",
        "D. 3 4"
      ],
      answer: 0,
      explanation: "实参 a 按值传递给形参 x，修改 x 仅影响函数内副本，main 中的 a 仍为 3；实参 &b 将变量 b 的地址传给指针 y，通过解引用 *y += 10 直接改写了主调函数中的 b，使其变为 14。故输出 3 14。"
    },
    {
      id: "cq-34",
      chapter: "指针形参值传递陷阱",
      difficulty: "难题",
      stem: "运行以下 C 语言程序后，输出结果是？",
      code: `void swap_ptr(int *p, int *q) {
    int *t = p; p = q; q = t;
}
int main(void) {
    int a = 10, b = 20;
    int *pa = &a, *pb = &b;
    swap_ptr(pa, pb);
    printf("%d %d\\n", *pa, *pb);
    return 0;
}`,
      options: [
        "A. 20 10",
        "B. 10 20",
        "C. 10 10",
        "D. 运行期段错误崩溃"
      ],
      answer: 1,
      explanation: "C 语言中指针变量作为实参时同样是值传递：swap_ptr 仅交换了形参副本 p 与 q 的指向，既没有修改 *p/*q 所指整数的值，也没有改变主调函数中 pa、pb 的指向（想交换外部指针本身需传二级指针 int **）。因此 *pa 仍为 10，*pb 仍为 20。"
    },
    {
      id: "cq-35",
      chapter: "函数指针语法",
      difficulty: "中等",
      stem: "要声明一个指针 fp，使其指向返回值为 int、接受两个 int 形参的函数，下列声明完全正确的是？",
      code: "",
      options: [
        "A. int *fp(int, int);",
        "B. int (*fp)[int, int];",
        "C. int (*fp)(int, int);",
        "D. int *(fp)(int, int);"
      ],
      answer: 2,
      explanation: "函数调用符 () 优先级高于 *，必须使用括号将 *fp 括起来表示 fp 首先是一个指针，再与参数列表 (int, int) 结合，最终返回 int，即 int (*fp)(int, int)。A 和 D 均声明了返回值为 int* 的函数；B 语法非法。"
    },
    {
      id: "cq-36",
      chapter: "函数指针与回调",
      difficulty: "难题",
      stem: "运行以下 C 语言程序后，输出结果是？",
      code: `int add(int a, int b) { return a + b; }
int mul(int a, int b) { return a * b; }
int calc(int x, int y, int (*op)(int, int)) {
    return op(x, y);
}
int main(void) {
    printf("%d %d\\n", calc(3, 4, add), calc(3, 4, mul));
    return 0;
}`,
      options: [
        "A. 7 12",
        "B. 12 7",
        "C. 7 7",
        "D. 编译报错，调用处必须写成 (*op)(x, y)"
      ],
      answer: 0,
      explanation: "函数名作为实参会自动退化为函数指针，且通过函数指针调用函数时 op(x, y) 与 (*op)(x, y) 在标准 C 中完全等价。因此 calc(3, 4, add) 返回 7，calc(3, 4, mul) 返回 12，输出 7 12。"
    },
    {
      id: "cq-37",
      chapter: "字符串常量不可修改",
      difficulty: "基础",
      stem: "下列关于字符数组与字符串字面量的代码片段中，存在未定义行为（运行期极易触发段错误崩溃）的是？",
      code: "",
      options: [
        "A. char s[] = \"hello\"; s[0] = 'H';",
        "B. const char *p = \"hello\"; printf(\"%c\", p[0]);",
        "C. char s[10]; strcpy(s, \"hello\");",
        "D. char *p = \"hello\"; p[0] = 'H';"
      ],
      answer: 3,
      explanation: "字符串字面量 \"hello\" 通常存放在只读文字常量区（.rodata）。D 中指针 p 直接指向该只读区，执行 p[0] = 'H' 试图修改只读内存，属于未定义行为且运行期通常会触发段错误（Segmentation Fault）。A 和 C 修改的是栈上可写数组，B 仅只读访问，均安全合法。"
    },
    {
      id: "cq-38",
      chapter: "字符串比较 strcmp",
      difficulty: "中等",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `char a[] = "apple";
char b[] = "apple";
int r1 = (a == b);
int r2 = (strcmp(a, b) == 0);
printf("%d %d\\n", r1, r2);`,
      options: [
        "A. 1 1",
        "B. 0 1",
        "C. 0 0",
        "D. 1 0"
      ],
      answer: 1,
      explanation: "a 和 b 是栈上两个相互独立的字符数组，表达式 a == b 比较的是两数组首元素的内存地址而非内容，地址必然不同，故 r1 = 0；strcmp(a, b) 逐字符比较内容，相等时返回 0，因此 strcmp(a, b) == 0 为真（r2 = 1）。故输出 0 1。"
    },
    {
      id: "cq-39",
      chapter: "标准库 strcat 与 strcpy",
      difficulty: "中等",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `char s[20] = "C";
strcat(s, "2026");
strcpy(s + 1, "++");
printf("%s %zu\\n", s, strlen(s));`,
      options: [
        "A. C++26 5",
        "B. C++026 6",
        "C. C++ 3",
        "D. ++ 2"
      ],
      answer: 2,
      explanation: "strcat(s, \"2026\") 后 s 为 \"C2026\"。接着 strcpy(s + 1, \"++\") 从下标 1 处写入 '+'、'+' 和结束符 '\\0'，原下标 3 处的 '2' 被 '\\0' 覆盖！因此 s 截断为 \"C++\"，strlen(s) 为 3。故输出 C++ 3。"
    },
    {
      id: "cq-40",
      chapter: "内存拷贝 memmove vs memcpy",
      difficulty: "中等",
      stem: "当需要将同一数组内重叠的字节区间向高地址搬移（例如将 buf[0..4] 复制到 buf[2..6]）时，下列标准库函数中唯一保证行为安全且定义良好的是？",
      code: "",
      options: [
        "A. memmove(buf + 2, buf, 5);",
        "B. memcpy(buf + 2, buf, 5);",
        "C. strcpy(buf + 2, buf);",
        "D. strcat(buf + 2, buf);"
      ],
      answer: 0,
      explanation: "C 标准明确规定：memcpy、strcpy、strcat 的源区间与目标区间若存在内存重叠，均属于未定义行为（从前往后拷贝会提前覆盖尚未读取的数据）；只有 memmove 专门处理了重叠情形（当目标在高地址时从后往前拷贝），保证结果严格正确。"
    },
    {
      id: "cq-41",
      chapter: "typedef vs #define 差异",
      difficulty: "难题",
      stem: "给定以下定义，关于变量 a、b、c、d 的类型，说法完全正确的是？",
      code: `typedef int* PINT_T;
#define PINT_M int*

PINT_T a, b;
PINT_M c, d;`,
      options: [
        "A. a、b、c、d 全都是 int* 指针类型",
        "B. a、b、c 都是 int* 指针类型，而 d 是普通 int 类型",
        "C. a、c 是 int* 指针类型，b、d 是普通 int 类型",
        "D. typedef 声明指针别名会触发编译错误，只有 #define 合法"
      ],
      answer: 1,
      explanation: "typedef 定义的是完整类型别名，因此 PINT_T a, b; 中 a 和 b 均为 int*；而 #define 仅做纯文本替换，PINT_M c, d; 展开后为 int* c, d;，在 C 语法中 * 只绑定紧随其后的标识符 c，故 c 为 int* 而 d 为普通 int！"
    },
    {
      id: "cq-42",
      chapter: "枚举类型与递增规则",
      difficulty: "基础",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `enum Color { RED, GREEN = 5, BLUE, YELLOW = 2, BLACK };
printf("%d %d %d\\n", RED, BLUE, BLACK);`,
      options: [
        "A. 1 6 3",
        "B. 0 2 3",
        "C. 0 6 7",
        "D. 0 6 3"
      ],
      answer: 3,
      explanation: "枚举首项默认值为 0（RED = 0）；GREEN 显式赋值为 5，紧随其后的 BLUE 自动加 1 为 6；YELLOW 显式赋值为 2，紧随其后的 BLACK 自动加 1 为 3。故输出 0 6 3。"
    },
    {
      id: "cq-43",
      chapter: "结构体位域",
      difficulty: "难题",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `struct Flags {
    unsigned int a : 3;
    unsigned int b : 2;
};
struct Flags f = {0};
f.a = 10;
f.b = 5;
printf("%u %u\\n", f.a, f.b);`,
      options: [
        "A. 10 5",
        "B. 7 3",
        "C. 2 1",
        "D. 2 3"
      ],
      answer: 2,
      explanation: "无符号位域赋值超过其位宽时按模 2^w 截断（保留低 w 位）。a 宽 3 位（范围 0~7）：10 的二进制为 1010，截断低 3 位得 010 即 2；b 宽 2 位（范围 0~3）：5 的二进制为 101，截断低 2 位得 01 即 1。故输出 2 1。"
    },
    {
      id: "cq-44",
      chapter: "多文件编译链接",
      difficulty: "中等",
      stem: "在多文件 C 语言工程（包含 a.c 与 b.c）中，关于全局变量与函数的 static / extern 链接属性，下列说法正确的是？",
      code: "",
      options: [
        "A. 在 a.c 中定义 static int g = 1;，则 b.c 即使写 extern int g; 也无法链接访问到它",
        "B. 在头文件中直接写 int g = 0; 并被 a.c 和 b.c 同时 #include，链接时不会产生重定义错误",
        "C. static 修饰全局变量会将其生命周期缩短为仅在某个函数执行期间有效",
        "D. extern int g; 语句一定会强制在当前目标文件中新分配一块 4 字节的内存空间"
      ],
      answer: 0,
      explanation: "static 修饰全局变量或函数会将其链接属性改为内部链接，仅在定义它的翻译单元（a.c）内可见，外部文件即使写 extern 也无法链接，A 正确。B 会导致多目标文件重定义符号链接报错；C 错在全局变量生命周期始终贯穿整个程序运行期；D 错在无初始化式的 extern 声明不分配内存。"
    },
    {
      id: "cq-45",
      chapter: "动态内存 realloc 陷阱",
      difficulty: "中等",
      stem: "使用 realloc 为已分配的堆内存指针 p 扩容时，下列哪种写法最安全且能避免扩容失败时的内存泄漏？",
      code: "",
      options: [
        "A. p = (int *)realloc(p, new_size);",
        "B. int *tmp = (int *)realloc(p, new_size); if (tmp != NULL) p = tmp;",
        "C. free(p); p = (int *)realloc(p, new_size);",
        "D. realloc(p, new_size);（无需接收返回值，总是在原址扩容）"
      ],
      answer: 1,
      explanation: "realloc 失败时会返回 NULL，但原来的内存块并不会被自动释放！若写成 A（直接覆盖 p），一旦扩容失败 p 变为 NULL，原内存地址永久丢失导致内存泄漏；B 先用临时指针 tmp 接收，非空再更新 p，失败时仍保有原 p 可继续处理或释放。C 访问已释放指针属未定义行为；D 错误，realloc 可能异地搬迁返回新地址。"
    },
    {
      id: "cq-46",
      chapter: "文件定位 fseek 与 ftell",
      difficulty: "中等",
      stem: "已以二进制只读模式 \"rb\" 成功打开一个非空文件 fp，执行以下两行代码后，len 表示的含义是？",
      code: `fseek(fp, 0, SEEK_END);
long len = ftell(fp);`,
      options: [
        "A. 文件的总行数",
        "B. 文件末尾字符的 ASCII 码值",
        "C. 当前文件缓冲区的剩余字节数",
        "D. 该文件的总字节数（同时文件位置指示器已移至文件末尾）"
      ],
      answer: 3,
      explanation: "fseek(fp, 0, SEEK_END) 将文件位置指示器移动到距文件末尾偏移 0 字节处，随后 ftell(fp) 返回当前位置距文件开头的字节偏移量，在二进制模式下恰好等于文件的总字节数。注意之后若要从头读取，需调用 rewind(fp) 或 fseek(fp, 0, SEEK_SET)。"
    },
    {
      id: "cq-47",
      chapter: "二进制文件读写与 rewind",
      difficulty: "中等",
      stem: "以 \"wb+\" 模式成功打开文件 fp 后，运行以下程序段的输出结果是？",
      code: `int out[3] = {10, 20, 30}, in[3] = {0};
fwrite(out, sizeof(int), 3, fp);
rewind(fp);
size_t n = fread(in, sizeof(int), 2, fp);
printf("%zu %d %d\\n", n, in[1], in[2]);`,
      options: [
        "A. 8 20 0",
        "B. 2 20 30",
        "C. 2 20 0",
        "D. 3 20 30"
      ],
      answer: 2,
      explanation: "fwrite 写入 3 个 int（10、20、30）后位置指示器在末尾；rewind(fp) 将其重置回文件开头；随后 fread 仅读取 2 个 int，故返回值 n = 2（数据项个数，而非 8 字节），并填充 in[0]=10、in[1]=20，而 in[2] 未被覆盖仍保持初始化值 0。故输出 2 20 0。"
    },
    {
      id: "cq-48",
      chapter: "指针算术与元素偏移",
      difficulty: "基础",
      stem: "在 64 位系统（int 占 4 字节）下，运行以下 C 语言程序段的输出结果是？",
      code: `int a[6] = {10, 20, 30, 40, 50, 60};
int *p1 = &a[1];
int *p2 = &a[5];
printf("%td %d\\n", p2 - p1, *(p2 - 2));`,
      options: [
        "A. 4 40",
        "B. 16 40",
        "C. 4 30",
        "D. 16 50"
      ],
      answer: 0,
      explanation: "指向同一数组元素的两个同类型指针相减，结果是两元素之间的“下标元素个数差”而非字节差，故 p2 - p1 = 5 - 1 = 4（不是 16）；p2 - 2 向前退 2 个 int 元素指向 a[3]，即 40。故输出 4 40。"
    },
    {
      id: "cq-49",
      chapter: "scanf 缓冲区换行符陷阱",
      difficulty: "难题",
      stem: "某同学写了如下交互代码，在键盘输入 100 后按下回车，再打算输入字母 'A'，结果程序直接跳过字符输入并打印出换行，根本原因是？",
      code: `int n;
char ch;
scanf("%d", &n);
scanf("%c", &ch);
printf("n=%d, ch=[%c]\\n", n, ch);`,
      options: [
        "A. %c 格式符无法读取字母，只能读取数字字符",
        "B. scanf(\"%d\", &n) 执行完毕后会自动关闭标准输入流 stdin",
        "C. 变量 ch 未初始化导致编译器优化掉了第二次 scanf 调用",
        "D. scanf(\"%d\", &n) 将回车符 '\\n' 留在了输入缓冲区，%c 不会跳过空白字符，直接把 '\\n' 读给了 ch"
      ],
      answer: 3,
      explanation: "scanf(\"%d\", &n) 遇到非数字字符（此处为回车 '\\n'）就停止解析，并将 '\\n' 保留在 stdin 缓冲区中。与 %d/%s 不同，%c 格式符不会自动忽略前导空白符，导致第二次 scanf 直接读走残留的 '\\n'。修正方法：改为 scanf(\" %c\", &ch)（%c 前加一个空格跳过任意空白）。"
    },
    {
      id: "cq-50",
      chapter: "带参宏副作用求值",
      difficulty: "难题",
      stem: "运行以下 C 语言程序后，输出结果是？",
      code: `#define MAX(a, b) ((a) > (b) ? (a) : (b))
int main(void) {
    int x = 3, y = 5;
    int z = MAX(x++, ++y);
    printf("%d %d %d\\n", x, y, z);
    return 0;
}`,
      options: [
        "A. 4 6 6",
        "B. 4 7 7",
        "C. 5 6 6",
        "D. 3 7 7"
      ],
      answer: 1,
      explanation: "宏展开后为 ((x++) > (++y) ? (x++) : (++y))。先算条件：x++ 取 3（随后 x 变为 4），++y 先自增使 y 变为 6 再取 6；条件 3 > 6 为假。条件运算符 ? 处存在序列点，接着仅计算冒号右侧分支 (++y)，y 再次自增为 7 并赋给 z。最终 x=4, y=7, z=7，输出 4 7 7。"
    },
    {
      id: "cq-51",
      chapter: "字符常量与字符串常量",
      difficulty: "基础",
      stem: "在采用 ASCII 编码的系统中，运行以下 C 语言程序段后的输出结果是？",
      code: `printf("%d %d %zu\\n", '0' == 0, '0' == 48, sizeof("0"));`,
      options: [
        "A. 1 0 1",
        "B. 0 1 1",
        "C. 0 1 2",
        "D. 1 1 2"
      ],
      answer: 2,
      explanation: "字符常量 '0' 的 ASCII 码值为 48（而非整数 0），因此 '0' == 0 为 0，'0' == 48 为 1；字符串字面量 \"0\" 在内存中由 '0' 与末尾隐藏的结束符 '\\0' 组成，共占 2 字节，故 sizeof(\"0\") 为 2。输出 0 1 2。"
    },
    {
      id: "cq-52",
      chapter: "进制前缀与整型常量",
      difficulty: "基础",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `int a = 077, b = 0x10;
printf("%d %d\\n", a, b);`,
      options: [
        "A. 63 16",
        "B. 77 16",
        "C. 63 10",
        "D. 77 10"
      ],
      answer: 0,
      explanation: "C 语言中以 0 开头的整型字面量表示八进制，以 0x/0X 开头表示十六进制。因此 077 是八进制数，转为十进制为 7×8 + 7 = 63（并非 77）；0x10 是十六进制数，转为十进制为 1×16 + 0 = 16。故输出 63 16。"
    },
    {
      id: "cq-53",
      chapter: "浮点数精度与比较",
      difficulty: "中等",
      stem: "在 C 语言中，已知 double a = 0.1 + 0.2, b = 0.3;，要判断两个浮点数在工程精度 1e-6 内是否相等，下列写法最规范可靠的是？",
      code: "",
      options: [
        "A. if (a == b)",
        "B. if ((int)a == (int)b)",
        "C. if (a - b < 1e-6)",
        "D. if (fabs(a - b) < 1e-6)"
      ],
      answer: 3,
      explanation: "十进制小数 0.1、0.2 在 IEEE 754 二进制浮点表示中存在舍入误差，直接用 a == b 往往得到假；C 项未取绝对值，当 a < b 时差值为负恒满足 < 1e-6 导致误判；B 项强制截断会丢失小数部分；正确做法是用 <math.h> 中的 fabs(a - b) < 1e-6 判断两数之差的绝对值小于误差阈值。"
    },
    {
      id: "cq-54",
      chapter: "数据类型范围与模运算回绕",
      difficulty: "中等",
      stem: "在 char 占 8 位的系统中，运行以下 C 语言程序段后的输出结果是？",
      code: `unsigned char u = 250;
u += 10;
printf("%u\\n", u);`,
      options: [
        "A. 260",
        "B. 4",
        "C. 255",
        "D. 0"
      ],
      answer: 1,
      explanation: "8 位 unsigned char 的表示范围为 0 ~ 255（共 256 个值）。C 标准明确规定无符号整型算术超出上限时按模 2^n 回绕，因此 (250 + 10) mod 256 = 260 - 256 = 4。补充：8 位 signed char 的补码表示范围为 -128 ~ 127。"
    },
    {
      id: "cq-55",
      chapter: "字符算术与 ASCII 编码",
      difficulty: "基础",
      stem: "在采用 ASCII 编码的系统中，运行以下 C 语言程序段后的输出结果是？",
      code: `char c = 'D';
c = (char)(c - 'A' + 'a');
printf("%c %d\\n", c, '9' - '0');`,
      options: [
        "A. d 57",
        "B. D 9",
        "C. d 9",
        "D. e 9"
      ],
      answer: 2,
      explanation: "ASCII 编码中大写字母 'A'~'Z'、小写字母 'a'~'z' 及数字字符 '0'~'9' 均连续排列。c - 'A' + 'a' 将大写字母 'D' 转为对应小写字母 'd'；'9' - '0' 计算数字字符对应的整数值 57 - 48 = 9。故输出 d 9。"
    },
    {
      id: "cq-56",
      chapter: "常量默认类型与 sizeof",
      difficulty: "中等",
      stem: "在 int 占 4 字节、float 占 4 字节、double 占 8 字节的标准 C 环境中，运行以下程序段的输出是？",
      code: `printf("%zu %zu %zu\\n", sizeof('a'), sizeof(3.14), sizeof(3.14f));`,
      options: [
        "A. 4 8 4",
        "B. 1 8 4",
        "C. 1 4 4",
        "D. 4 4 4"
      ],
      answer: 0,
      explanation: "C 语言高频易错点：字符常量 'a' 在标准 C 中的类型是 int 而非 char（与 C++ 不同），因此 sizeof('a') == sizeof(int) == 4；不带后缀的小数字面量 3.14 默认为 double（8 字节），带 f 后缀的 3.14f 为 float（4 字节）。故输出 4 8 4。"
    },
    {
      id: "cq-57",
      chapter: "赋值表达式值与结合性",
      difficulty: "基础",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `int a = 1, b = 2, c = 3;
int r = (a = b += c);
printf("%d %d %d %d\\n", a, b, c, r);`,
      options: [
        "A. 2 5 3 2",
        "B. 5 5 3 5",
        "C. 5 2 3 5",
        "D. 3 5 3 3"
      ],
      answer: 1,
      explanation: "赋值与复合赋值运算符（=、+=）具有右结合性，且整个赋值表达式的值等于左操作数被赋之后的新值。先算 b += c 得 b = 5（表达式值为 5）；再算 a = 5 得 a = 5（表达式值为 5）；最后 r = 5，c 保持为 3。故输出 5 5 3 5。"
    },
    {
      id: "cq-58",
      chapter: "隐式类型转换与整除",
      difficulty: "基础",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `int a = 5, b = 2;
double x = a / b;
double y = (double)a / b;
printf("%.1f %.1f\\n", x, y);`,
      options: [
        "A. 2.5 2.5",
        "B. 2.0 2.0",
        "C. 2.5 2.0",
        "D. 2.0 2.5"
      ],
      answer: 3,
      explanation: "计算 a / b 时两操作数均为 int，先执行整数除法得 2，赋给 double 变量 x 时才隐式转换为 2.0；而 (double)a / b 中强制转换优先级高于 /，先将 a 转为 double 5.0，b 随之隐式提升为 2.0，浮点除法得 2.5。故输出 2.0 2.5。"
    },
    {
      id: "cq-59",
      chapter: "位运算符优先级陷阱",
      difficulty: "难题",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `int x = 6;
int r1 = x & 1 == 0;
int r2 = (x & 1) == 0;
printf("%d %d\\n", r1, r2);`,
      options: [
        "A. 1 1",
        "B. 1 0",
        "C. 0 1",
        "D. 0 0"
      ],
      answer: 2,
      explanation: "极高频优先级大坑：相等运算符 == 的优先级高于按位与 &！因此 r1 = x & 1 == 0 实际等价于 x & (1 == 0) = 6 & 0 = 0；而加上括号的 r2 = (6 & 1) == 0 为 0 == 0，结果为 1。写位运算判奇偶务必加括号！故输出 0 1。"
    },
    {
      id: "cq-60",
      chapter: "位运算判断 2 的幂",
      difficulty: "中等",
      stem: "要判断一个有符号整型变量 n 是否为 2 的正整数次幂（如 1、2、4、8、16...），下列 C 语言逻辑表达式完全正确的是？",
      code: "",
      options: [
        "A. (n & (n - 1)) == 0",
        "B. n > 0 && (n & (n - 1)) == 0",
        "C. n > 0 && n & (n - 1) == 0",
        "D. n > 0 && (n | (n - 1)) == 0"
      ],
      answer: 1,
      explanation: "2 的幂在二进制中恰有且仅有 1 个 1，因此 n & (n - 1) 会消去唯一的 1 得到 0。A 项漏掉了 n > 0（当 n == 0 时 0 & -1 == 0 会误判为真，且负数也可能出错）；C 项因 == 优先级高于 &，等价于 n & ((n - 1) == 0)，逻辑错误；D 项按位或错误。故 B 正确。"
    },
    {
      id: "cq-61",
      chapter: "按位取反与补码",
      difficulty: "中等",
      stem: "在采用二进制补码表示的系统中，运行以下 C 语言程序段后的输出结果是？",
      code: `int a = 0, b = 5;
printf("%d %d\\n", ~a, ~b);`,
      options: [
        "A. -1 -6",
        "B. 1 -5",
        "C. -1 -5",
        "D. 0 -6"
      ],
      answer: 0,
      explanation: "按位取反 ~ 将整数的每一个二进制位翻转（0 变 1、1 变 0）。在补码体系中满足恒等式 ~x == -(x + 1)：0 按位取反得到全 1（即补码 -1），5 按位取反得到 -(5 + 1) = -6。故输出 -1 -6。"
    },
    {
      id: "cq-62",
      chapter: "整型提升规则",
      difficulty: "难题",
      stem: "在 char 占 1 字节、int 占 4 字节的系统中，运行以下 C 语言程序段后的输出结果是？",
      code: `char a = 100, b = 100;
printf("%d %zu\\n", a + b, sizeof(a + b));`,
      options: [
        "A. -56 1",
        "B. -56 4",
        "C. 200 1",
        "D. 200 4"
      ],
      answer: 3,
      explanation: "C 语言整型提升（Integer Promotion）规则规定：比 int 短的整型（char、short）参与算术运算前，都会先自动提升为 int 类型！因此 a + b 实际按 int 计算 100 + 100 = 200，不会在 8 位 char 上发生溢出，且表达式 a + b 的类型为 int，sizeof(a + b) == 4。故输出 200 4。"
    },
    {
      id: "cq-63",
      chapter: "异或运算性质应用",
      difficulty: "中等",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `int a[] = {4, 7, 2, 7, 4, 9, 2};
int ans = 0;
for (int i = 0; i < 7; i++) ans ^= a[i];
printf("%d\\n", ans);`,
      options: [
        "A. 0",
        "B. 9",
        "C. 7",
        "D. 35"
      ],
      answer: 1,
      explanation: "按位异或 ^ 满足交换律、结合律，且 x ^ x = 0、x ^ 0 = x。数组中 4、7、2 均成对出现，两两异或全部抵消为 0，最终只剩下唯一出现一次的 9 与 0 异或得 9。故输出 9。"
    },
    {
      id: "cq-64",
      chapter: "悬空 else 配对规则",
      difficulty: "中等",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `int a = 0, b = 1, x = 10;
if (a == 1)
    if (b == 1) x = 20;
else
    x = 30;
printf("%d\\n", x);`,
      options: [
        "A. 20",
        "B. 30",
        "C. 10",
        "D. 编译报错，else 必须与外层 if 对齐"
      ],
      answer: 2,
      explanation: "C 语言不依靠代码缩进决定作用域，悬空 else 总是与上方“最近且尚未配对的 if”配对。因此这里的 else 配对的是内层 if (b == 1)，而非外层 if (a == 1)。由于 a == 1 为假，整个内层 if-else 都不执行，x 保持初始值 10。故输出 10。"
    },
    {
      id: "cq-65",
      chapter: "for 空语句分号陷阱",
      difficulty: "基础",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `int i, sum = 0;
for (i = 1; i <= 5; i++);
{
    sum += i;
}
printf("%d %d\\n", i, sum);`,
      options: [
        "A. 6 6",
        "B. 6 15",
        "C. 5 15",
        "D. 5 5"
      ],
      answer: 0,
      explanation: "for 语句末尾多写了一个分号 ;，导致循环体是一个空语句。for 循环空转 5 次后结束，此时 i 变为 6；随后的代码块 { sum += i; } 只是普通复合语句，仅执行一次，将 6 累加到 sum 中。故输出 6 6。"
    },
    {
      id: "cq-66",
      chapter: "循环终止条件与死循环",
      difficulty: "中等",
      stem: "下列四个循环代码片段中，一定会陷入死循环的是？",
      code: "",
      options: [
        "A. for (int i = 5; i >= 0; i--) { }",
        "B. int i = 5; while (i--) { }",
        "C. int i = 0; do { i += 2; } while (i < 10);",
        "D. for (unsigned int i = 5; i >= 0; i--) { }"
      ],
      answer: 3,
      explanation: "无符号整型 unsigned int 永远大于等于 0！当 i == 0 执行 i-- 时，会下溢回绕为 UINT_MAX（极大的正数），条件 i >= 0 恒为真，必然形成死循环。A、B、C 均可正常终止。"
    },
    {
      id: "cq-67",
      chapter: "嵌套循环 break 作用范围",
      difficulty: "基础",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `int cnt = 0;
for (int i = 0; i < 3; i++) {
    for (int j = 0; j < 4; j++) {
        if (j == 2) break;
        cnt++;
    }
}
printf("%d\\n", cnt);`,
      options: [
        "A. 2",
        "B. 6",
        "C. 9",
        "D. 12"
      ],
      answer: 1,
      explanation: "break 语句每次只能跳出包含它的“最内层”循环（或 switch），不会终止外层循环。外层 i 共执行 3 轮（0、1、2），每轮内层 j 在 0 和 1 时各执行一次 cnt++，到 j == 2 时跳出内层循环，故总共累加 3 × 2 = 6 次。输出 6。"
    },
    {
      id: "cq-68",
      chapter: "goto 语句限制",
      difficulty: "基础",
      stem: "关于 C 语言中 goto 语句的使用规则，下列说法正确的是？",
      code: "",
      options: [
        "A. goto 可以从被调函数直接跳转到主调函数中的任意标签位置",
        "B. goto 标签名必须使用全大写字母且只能在函数末尾定义",
        "C. goto 只能在同一个函数内部跳转，工程中常用于统一清理资源或跳出深层嵌套循环",
        "D. C11 标准已经彻底废除并移除了 goto 关键字"
      ],
      answer: 2,
      explanation: "C 标准规定 goto 标签具有函数作用域，只能在同一个函数内跳转（跨函数非局部跳转需使用 setjmp/longjmp），且不能跳过变长数组（VLA）的定义。A、B、D 均错误，C 正确。"
    },
    {
      id: "cq-69",
      chapter: "局部数组不完全初始化",
      difficulty: "基础",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `int a[5] = {1, 2};
printf("%d %d %d\\n", a[0], a[2], a[4]);`,
      options: [
        "A. 1 0 0",
        "B. 1 2 2",
        "C. 1 0 随机垃圾值",
        "D. 编译报错，初始化元素个数必须等于 5"
      ],
      answer: 0,
      explanation: "只要局部数组提供了初始化列表（哪怕只写了部分元素，如 {1, 2} 或 {0}），C 标准保证所有未显式赋值的剩余元素一律自动初始化为 0（而非垃圾值）。因此 a[0]=1、a[1]=2、a[2]=a[3]=a[4]=0，输出 1 0 0。"
    },
    {
      id: "cq-70",
      chapter: "变长数组 VLA 规则",
      difficulty: "中等",
      stem: "关于 C99 引入的变长数组（VLA，如 int n = 5; int a[n];），下列说法正确的是？",
      code: "",
      options: [
        "A. 可以用 int a[n] = {0}; 的语法对变长数组进行初始化",
        "B. 变长数组不能使用初始化列表初始化，也不能具有静态存储期（如全局变量或 static 局部数组）",
        "C. 变长数组一旦定义，在运行期仍可以通过修改变量 n 来动态改变数组长度",
        "D. 对变长数组执行 sizeof(a) 会在编译期直接得出常量结果"
      ],
      answer: 1,
      explanation: "C99/C11 规定 VLA 只能是自动存储期的局部变量（不能用 static 修饰或作为全局数组），且不能在定义时使用 = {...} 初始化列表，B 正确。VLA 定义后长度固定，后续改 n 不影响数组大小（C 错）；sizeof(a) 需在运行期动态计算（D 错）。"
    },
    {
      id: "cq-71",
      chapter: "字符数组无结束符陷阱",
      difficulty: "中等",
      stem: "给定声明 char s1[] = {'a', 'b', 'c'}; 与 char s2[] = \"abc\";，下列说法错误的是？",
      code: "",
      options: [
        "A. sizeof(s1) 的值为 3，sizeof(s2) 的值为 4",
        "B. s2 末尾自动包含空字符 '\\0'，可以安全传给 strlen 或 printf(\"%s\")",
        "C. s1[0] 与 s2[0] 的值完全相等，且两者均位于可写内存区",
        "D. 调用 strlen(s1) 一定能稳定返回 3，不会产生越界风险"
      ],
      answer: 3,
      explanation: "s1 用字符列表初始化且未手动添加 '\\0'，仅占 3 字节。strlen(s1) 会一直向后扫描内存直到偶遇字节 0 才停止，属于越界读取/未定义行为，返回值不确定甚至可能崩溃！故 D 说法错误。"
    },
    {
      id: "cq-72",
      chapter: "二维数组行主序地址计算",
      difficulty: "中等",
      stem: "已知二维数组 int a[4][5];（int 占 4 字节），若首元素 &a[0][0] 的内存地址为 0x1000，则按 C 语言行主序存储，&a[2][3] 的地址是？",
      code: "",
      options: [
        "A. 0x1028",
        "B. 0x1030",
        "C. 0x1034",
        "D. 0x1038"
      ],
      answer: 2,
      explanation: "C 语言二维数组按行主序连续存储，a[i][j] 相对于首元素的下标偏移量为 i × 列数 + j。此处列数为 5，故偏移元素数为 2×5 + 3 = 13 个 int，字节偏移为 13 × 4 = 52 字节 = 0x34。因此 &a[2][3] = 0x1000 + 0x34 = 0x1034。"
    },
    {
      id: "cq-73",
      chapter: "二维数组初始化规则",
      difficulty: "基础",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `int a[][3] = {{1}, {2, 3}, {4}};
printf("%zu %d %d\\n", sizeof(a) / sizeof(a[0]), a[0][2], a[1][1]);`,
      options: [
        "A. 3 0 3",
        "B. 3 1 3",
        "C. 9 0 3",
        "D. 3 0 2"
      ],
      answer: 0,
      explanation: "二维数组初始化时可以省略第一维（行数），由初始化列表的分组数自动推导为 3 行，故 sizeof(a) / sizeof(a[0]) = 3。每行未显式给出的元素自动补 0，故第 0 行为 {1, 0, 0}（a[0][2] = 0），第 1 行为 {2, 3, 0}（a[1][1] = 3）。输出 3 0 3。"
    },
    {
      id: "cq-74",
      chapter: "C99 指定初始化器",
      difficulty: "中等",
      stem: "在 C99/C11 标准下，运行以下 C 语言程序段后的输出结果是？",
      code: `int a[] = {[2] = 10, [4] = 20};
printf("%zu %d %d\\n", sizeof(a) / sizeof(a[0]), a[0], a[2]);`,
      options: [
        "A. 2 10 20",
        "B. 5 0 10",
        "C. 4 0 10",
        "D. 5 10 20"
      ],
      answer: 1,
      explanation: "C99 指定初始化器允许按任意下标赋值，省略长度时数组长度由最大指定下标 + 1 决定：最大下标为 4，故数组含 5 个元素（下标 0~4），其余未指定元素自动补 0。因此数组为 {0, 0, 10, 0, 20}，输出 5 0 10。"
    },
    {
      id: "cq-75",
      chapter: "函数实参求值顺序与未定义行为",
      difficulty: "难题",
      stem: "关于语句 int i = 1; printf(\"%d %d\\n\", i++, ++i);，依据 ISO C 标准下列说法正确的是？",
      code: "",
      options: [
        "A. 严格按从左到右求值，所有编译器必定输出 1 3",
        "B. 严格按从右到左压栈求值，所有编译器必定输出 2 2",
        "C. C 语言规定编译期直接报错禁止在同一条 printf 中多次出现 i",
        "D. C 标准未规定函数实参求值顺序，且无序多次修改同一变量属于未定义行为（UB），严禁这样编写代码"
      ],
      answer: 3,
      explanation: "函数调用实参之间的逗号不是逗号运算符，C 标准既未规定实参的求值顺序，也不在实参求值之间提供序列点。在无序列点约束下对同一变量 i 多次修改并读取属于典型的未定义行为（Undefined Behavior），不同编译器或优化级别可能输出完全不同的结果。"
    },
    {
      id: "cq-76",
      chapter: "变量作用域与默认初始化",
      difficulty: "基础",
      stem: "关于 C 语言中未显式初始化的各类变量的默认初值，下列说法完全正确的是？",
      code: "",
      options: [
        "A. 全局变量、static 局部变量与普通局部变量全部默认初始化为 0",
        "B. 只有全局变量默认初始化为 0，static 局部变量的值是不确定的垃圾值",
        "C. 全局变量与 static 局部变量默认初始化为 0，而普通自动局部变量（auto）的值是不确定的垃圾值",
        "D. 三类未初始化变量的初始值全部由操作系统随机分配，不能依赖默认值"
      ],
      answer: 2,
      explanation: "具有静态存储期的对象（全局变量、文件作用域 static 变量、函数内 static 局部变量）均存放于 .bss 段，程序启动前由运行时环境自动清零；而函数内普通局部变量分配在栈帧上，未初始化时保留栈内存原有残留数据（不确定值），读取属未定义行为。"
    },
    {
      id: "cq-77",
      chapter: "块作用域与变量遮蔽",
      difficulty: "基础",
      stem: "运行以下 C 语言程序后，输出结果是？",
      code: `int x = 1;
int main(void) {
    int x = 2;
    {
        int x = 3;
        printf("%d ", x);
    }
    printf("%d\\n", x);
    return 0;
}`,
      options: [
        "A. 3 2",
        "B. 3 3",
        "C. 3 1",
        "D. 编译报错，同一程序中不允许同名变量"
      ],
      answer: 0,
      explanation: "C 语言支持块级作用域与名称遮蔽（Shadowing）：内层花括号中声明的局部 x = 3 仅在该块内遮蔽外层的 x = 2，第一次输出 3；离开内层花括号后内层 x 销毁，恢复访问 main 作用域中的 x = 2，第二次输出 2。故输出 3 2。"
    },
    {
      id: "cq-78",
      chapter: "递归栈帧与局部变量独立性",
      difficulty: "中等",
      stem: "运行以下 C 语言程序后，输出结果是？",
      code: `void f(int n) {
    int local = n * 10;
    if (n > 1) f(n - 1);
    printf("%d ", local);
}
int main(void) {
    f(3);
    return 0;
}`,
      options: [
        "A. 30 20 10 ",
        "B. 10 20 30 ",
        "C. 10 10 10 ",
        "D. 30 30 30 "
      ],
      answer: 1,
      explanation: "每次递归调用都会在调用栈上开辟独立的新栈帧，各自拥有独立的局部变量 local。调用栈自顶向下依次为 f(3)[local=30] → f(2)[local=20] → f(1)[local=10]。由于 printf 在递归调用之后，按回溯出栈顺序依次打印 10 20 30。"
    },
    {
      id: "cq-79",
      chapter: "inline 内联函数与宏",
      difficulty: "中等",
      stem: "在 C99/C11 中，与带参宏 #define 相比，关于 inline 内联函数的下列说法错误的是？",
      code: "",
      options: [
        "A. inline 函数在编译期会对实参与返回值进行严格的类型检查",
        "B. inline 函数不会因实参包含自增表达式（如 i++）而产生宏展开的重复求值副作用",
        "C. inline 只是给编译器的优化建议，编译器有权根据函数体复杂度决定不展开",
        "D. 只要在函数前加上 inline，编译器就强制 100% 在所有调用点原地展开，绝不生成函数调用指令"
      ],
      answer: 3,
      explanation: "inline 关键字仅向编译器提供内联建议，是否真正展开由编译器优化策略决定（例如递归函数、过长函数或关闭优化 -O0 时通常不会内联）。A、B、C 均为 inline 相较于宏的核心优势与准确描述，故 D 说法错误。"
    },
    {
      id: "cq-80",
      chapter: "数组传参与实参修改",
      difficulty: "基础",
      stem: "运行以下 C 语言程序后，输出结果是？",
      code: `void modify(int a[], int n) {
    a[0] += 5;
    a[n - 1] *= 2;
}
int main(void) {
    int arr[3] = {1, 2, 3};
    modify(arr, 3);
    printf("%d %d %d\\n", arr[0], arr[1], arr[2]);
    return 0;
}`,
      options: [
        "A. 1 2 3",
        "B. 6 2 3",
        "C. 6 2 6",
        "D. 5 2 6"
      ],
      answer: 2,
      explanation: "数组名作为实参传递给函数时会自动退化为首元素指针 int *，因此形参 a 与主调函数中的 arr 指向同一块内存区域。函数内修改 a[0]（1+5=6）与 a[2]（3×2=6）会直接改写原数组元素。故输出 6 2 6。"
    },
    {
      id: "cq-81",
      chapter: "指针加减步长与字节偏移",
      difficulty: "中等",
      stem: "在常见编译器环境下，运行以下 C 语言程序段后的输出结果是？",
      code: `int a[4] = {10, 20, 30, 40};
char *cp = (char *)a;
int *ip = (int *)(cp + 2 * sizeof(int));
printf("%d\\n", *ip);`,
      options: [
        "A. 20",
        "B. 30",
        "C. 40",
        "D. 10"
      ],
      answer: 1,
      explanation: "指针加减整数 k 的实际地址偏移量为 k × sizeof(指向类型)。char * 的步长为 1 字节，因此 cp + 2 * sizeof(int) 恰好向后移动了 2 个 int 的字节数，准确指向 a[2]（值为 30），强转回 int * 后解引用得 30。"
    },
    {
      id: "cq-82",
      chapter: "void* 通用指针规则",
      difficulty: "中等",
      stem: "在标准 ISO C（严格遵循 C11，不依赖 GNU 扩展）中，已知 int x = 10; void *vp = &x;，下列操作合法的是？",
      code: "",
      options: [
        "A. int *p = vp; printf(\"%d\", *p);",
        "B. printf(\"%d\", *vp);",
        "C. vp = vp + 1;",
        "D. sizeof(*vp) == 1;"
      ],
      answer: 0,
      explanation: "标准 C 中 void* 是通用数据指针，可隐式与任意数据对象指针互转（如 int *p = vp;，A 合法）。但 void 是不完整类型，没有确定大小，因此标准 C 严禁直接解引用 *vp、严禁对 void* 做指针算术 vp + 1（GNU C 扩展才按 1 字节算），也不能求 sizeof(*vp)。"
    },
    {
      id: "cq-83",
      chapter: "返回 static 变量指针",
      difficulty: "难题",
      stem: "运行以下 C 语言程序后，输出结果是？",
      code: `int *get_val(int x) {
    static int v = 0;
    v += x;
    return &v;
}
int main(void) {
    int *p1 = get_val(5);
    int *p2 = get_val(3);
    printf("%d %d %d\\n", *p1, *p2, p1 == p2);
    return 0;
}`,
      options: [
        "A. 5 8 0",
        "B. 5 3 0",
        "C. 5 8 1",
        "D. 8 8 1"
      ],
      answer: 3,
      explanation: "static 局部变量 v 位于静态存储区，函数返回后依然存活，故返回 &v 不会形成悬垂指针；但关键陷阱在于：每次调用返回的都是“同一个变量 v 的地址”！第二次调用 get_val(3) 将 v 从 5 改为 8 后，p1 与 p2 指向同一块内存，故 *p1 与 *p2 均为 8，且 p1 == p2 为 1。输出 8 8 1。"
    },
    {
      id: "cq-84",
      chapter: "命令行参数 argv 与指针数组",
      difficulty: "基础",
      stem: "某 C 程序主函数为 int main(int argc, char *argv[])，在命令行执行 ./app -o out.txt 100 时，下列各项取值完全正确的是？",
      code: "",
      options: [
        "A. argc == 3，argv[0] 指向 \"-o\"，argv[3] 为 NULL",
        "B. argc == 4，argv[0] 指向 \"./app\"，argv[2] 指向 \"-o\"",
        "C. argc == 4，argv[0] 指向 \"./app\"，argv[2] 指向 \"out.txt\"，argv[4] 为 NULL",
        "D. argc == 5，argv[1] 指向 \"./app\"，argv[4] 指向 \"100\""
      ],
      answer: 2,
      explanation: "argc 包含程序名本身，共有 4 个参数：argv[0]=\"./app\"、argv[1]=\"-o\"、argv[2]=\"out.txt\"、argv[3]=\"100\"，且 C 标准保证指针数组末尾元素 argv[argc]（即 argv[4]）必定为 NULL 哨兵指针。故 C 完全正确。"
    },
    {
      id: "cq-85",
      chapter: "指针自增与解引用优先级",
      difficulty: "难题",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `int a[] = {10, 20, 30, 40};
int *p = a;
int x = *p++;
int y = (*p)++;
int z = *++p;
printf("%d %d %d %d\\n", x, y, z, a[1]);`,
      options: [
        "A. 10 21 30 21",
        "B. 10 20 30 21",
        "C. 20 20 30 21",
        "D. 10 20 21 21"
      ],
      answer: 1,
      explanation: "后缀 ++ 优先级高于 *，前缀 ++ 与 * 同级且右结合：① x = *p++ 先取 *p（a[0]=10）赋给 x，再使 p 移向 a[1]；② y = (*p)++ 取 a[1]=20 赋给 y，随后将 a[1] 自增为 21（p 仍指 a[1]）；③ z = *++p 先将 p 移向 a[2]，再取 *p（30）赋给 z。最终输出 10 20 30 21。"
    },
    {
      id: "cq-86",
      chapter: "双重 const 指针限定",
      difficulty: "中等",
      stem: "已知 int a = 1, b = 2; const int *const p = &a;，下列说法正确的是？",
      code: "",
      options: [
        "A. 既不能通过 *p = 10 修改 a 的值，也不能通过 p = &b 修改 p 的指向，但可直接写 a = 10",
        "B. 不能通过 *p = 10 修改值，也不能直接写 a = 10，但可以写 p = &b",
        "C. 可以写 *p = 10，但不能写 p = &b",
        "D. 语法错误，一个指针声明中最多只能出现一个 const 关键字"
      ],
      answer: 0,
      explanation: "const int *const p 中，* 左侧的 const 禁止通过 *p 修改所指对象，* 右侧的 const 禁止修改指针 p 本身的指向；但由于原变量 a 本身并未被声明为 const，直接赋值 a = 10 依然完全合法。故 A 正确。"
    },
    {
      id: "cq-87",
      chapter: "结构体成员访问与自增优先级",
      difficulty: "难题",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `struct P { int x; int y; };
struct P arr[2] = {{1, 10}, {5, 20}};
struct P *p = arr;
int a = ++p->x;
int b = (++p)->x;
printf("%d %d %d\\n", a, b, arr[0].x);`,
      options: [
        "A. 5 5 1",
        "B. 2 2 2",
        "C. 6 5 1",
        "D. 2 5 2"
      ],
      answer: 3,
      explanation: "箭头运算符 -> 优先级高于前缀自增 ++！因此 ++p->x 等价于 ++(p->x)，将 arr[0].x 从 1 自增为 2 并赋给 a，此时指针 p 并未移动；而 (++p)->x 用括号强制先将 p 移动至指向 arr[1]，再读取 arr[1].x 得 b = 5。故输出 2 5 2。"
    },
    {
      id: "cq-88",
      chapter: "结构体整体赋值与比较",
      difficulty: "基础",
      stem: "已知同一结构体类型的两个变量 struct Point { int x; double y; } p1 = {1, 2.5}, p2;，下列说法正确的是？",
      code: "",
      options: [
        "A. C 语言禁止结构体变量之间直接执行 p2 = p1;，必须逐成员拷贝",
        "B. 可以直接使用 p1 == p2 判断两个结构体变量的所有成员是否相等",
        "C. 执行 p2 = p1; 完全合法（按值拷贝全部成员），但不能直接写 p1 == p2，也不可靠地用 memcmp 比较含填充字节的结构体",
        "D. 只有当结构体内部不含数组成员时才允许整体赋值 p2 = p1;"
      ],
      answer: 2,
      explanation: "标准 C 支持同类型结构体直接整体赋值（即使内含定长数组也会一并按值拷贝），但不支持直接使用 == / != 比较结构体；且因内存对齐填充字节（padding）中可能残留未初始化垃圾数据，直接 memcmp 亦不可靠，应逐成员比较。故 C 正确。"
    },
    {
      id: "cq-89",
      chapter: "C99 柔性数组成员",
      difficulty: "中等",
      stem: "在 int 占 4 字节的 C99/C11 环境下，下列结构体的 sizeof(struct Buf) 值为？",
      code: `struct Buf {
    int len;
    int data[];
};`,
      options: [
        "A. 8",
        "B. 4",
        "C. 12",
        "D. 编译报错，结构体成员数组必须指定长度"
      ],
      answer: 1,
      explanation: "C99 支持结构体末尾定义不指定长度的柔性数组成员（Flexible Array Member，要求其前面至少有一个其他命名成员）。柔性数组本身不占用结构体静态大小，sizeof(struct Buf) 仅计入前面的 len（4 字节），使用时常以 malloc(sizeof(struct Buf) + n * sizeof(int)) 一次连续分配。故输出 4。"
    },
    {
      id: "cq-90",
      chapter: "联合体内存对齐",
      difficulty: "中等",
      stem: "在 64 位常见系统（默认对齐，char 1B、int 4B）下，sizeof(union U) 的值为？",
      code: `union U {
    char s[9];
    int x;
};`,
      options: [
        "A. 12",
        "B. 9",
        "C. 16",
        "D. 13"
      ],
      answer: 0,
      explanation: "联合体所有成员共享起始地址，总大小必须满足：① 不少于最大成员大小（s[9] 占 9 字节）；② 必须是其所有成员最大基本对齐值的整数倍（char 对齐 1，int 对齐 4，最大对齐值为 4）。9 向上取 4 的整数倍得 12。故输出 12。"
    },
    {
      id: "cq-91",
      chapter: "位域操作限制",
      difficulty: "基础",
      stem: "已知结构体位域定义 struct Bits { unsigned int a : 3; unsigned int b : 5; } s = {2, 7};，下列操作中会导致编译错误的是？",
      code: "",
      options: [
        "A. unsigned int v = s.a + s.b;",
        "B. s.a = 5;",
        "C. printf(\"%zu\\n\", sizeof(s));",
        "D. unsigned int *p = &s.a;"
      ],
      answer: 3,
      explanation: "内存最小可寻址单位是字节（byte），而位域成员可能从字节内部某个比特位开始，不具备独立字节地址。因此 C 标准严格禁止对位域成员使用取地址运算符 &（&s.a 非法），也不允许对其求 sizeof(s.a)；但对整个结构体求 sizeof(s) 是合法的。"
    },
    {
      id: "cq-92",
      chapter: "动态内存管理细节",
      difficulty: "中等",
      stem: "关于 C 标准库动态内存函数 malloc 与 free 的边界行为，下列说法正确的是？",
      code: "",
      options: [
        "A. 对 NULL 指针执行 free(NULL) 会立刻引发段错误崩溃",
        "B. 对同一块已释放的堆内存再次执行 free(p) 属于安全幂等操作，不会产生副作用",
        "C. 执行 free(NULL) 是标准保证的安全空操作；而重复 free 同一非空指针属于未定义行为（Double Free），malloc(0) 的返回值由实现定义（NULL 或不可解引用但可 free 的指针）",
        "D. 若函数内 malloc 了堆内存却忘记 free，该函数一返回操作系统就会自动回收该块堆内存"
      ],
      answer: 2,
      explanation: "C 标准明确规定 free(NULL) 什么也不做且绝对安全；对非空指针重复 free（Double Free）会破坏堆管理元数据，属严重未定义行为；堆内存不会随函数返回自动释放（只有整个进程退出才由 OS 回收），忘记 free 会导致内存泄漏。故 C 正确。"
    },
    {
      id: "cq-93",
      chapter: "memset 按字节填充陷阱",
      difficulty: "难题",
      stem: "在 int 占 4 字节的系统下，运行以下 C 语言程序段后的输出结果是？",
      code: `int a[2];
memset(a, 1, sizeof(a));
printf("0x%08x\\n", (unsigned int)a[0]);`,
      options: [
        "A. 0x00000001",
        "B. 0x01010101",
        "C. 0x11111111",
        "D. 0x00000008"
      ],
      answer: 1,
      explanation: "memset 是按“单字节”逐字节填充内存的！memset(a, 1, sizeof(a)) 会将 a[0] 的全部 4 个字节都填成 0x01，因此 a[0] 的实际值为 0x01010101（十进制 16843009），绝不是 1！补充：仅当填充值为 0（全 0x00→0）或 -1（全 0xFF→补码 -1）时才可用 memset 整体初始化 int 数组。"
    },
    {
      id: "cq-94",
      chapter: "fgets 保留换行符特性",
      difficulty: "中等",
      stem: "若某文本文件仅包含一行内容 \"abc\\n\"，使用 fgets(buf, 10, fp) 成功读入后，strlen(buf) 与判断 (buf[3] == '\\n') 的结果分别是？",
      code: "",
      options: [
        "A. 4 和 1",
        "B. 3 和 0",
        "C. 4 和 0",
        "D. 5 和 1"
      ],
      answer: 0,
      explanation: "与已废弃的 gets 不同，fgets 遇到换行符 '\\n' 时会将其一并存入缓冲区 buf，再在之后追加结束符 '\\0'。因此 buf 中的字符依次为 'a'、'b'、'c'、'\\n'、'\\0'，strlen(buf) 为 4，且 buf[3] == '\\n' 为真（1）。实战中常配合 buf[strcspn(buf, \"\\n\")] = '\\0'; 剥离换行符。"
    },
    {
      id: "cq-95",
      chapter: "sprintf 与 sscanf 字符串格式化",
      difficulty: "中等",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `char buf[32];
int a = 0, b = 0;
sprintf(buf, "%d-%d", 2026, 12);
int n = sscanf(buf, "%d-%d", &a, &b);
printf("%d %d %zu\\n", n, a + b, strlen(buf));`,
      options: [
        "A. 7 2038 7",
        "B. 2 2038 8",
        "C. 1 2026 7",
        "D. 2 2038 7"
      ],
      answer: 3,
      explanation: "sprintf 将格式化结果写入内存字符串 buf，得到 \"2026-12\"（共 7 个可见字符，strlen(buf) == 7）；随后 sscanf 从 buf 按格式解析出两个整数 a=2026、b=12，并返回成功匹配的输入项个数 n=2，a+b=2038。故输出 2 2038 7。"
    },
    {
      id: "cq-96",
      chapter: "EOF 与 getchar 返回值类型",
      difficulty: "中等",
      stem: "在经典循环 while ((ch = getchar()) != EOF) 中，变量 ch 必须声明为 int 而不能声明为 char，最根本的原因是？",
      code: "",
      options: [
        "A. getchar() 函数不支持读取英文字母，只能读取 4 字节整数",
        "B. char 类型无法参与 != 关系比较运算",
        "C. EOF 宏定义为 int 型的负值（通常为 -1）；若 ch 为 unsigned char 则永远不等于 EOF 导致死循环，若为 signed char 则会把正常字节 0xFF 误判为 EOF",
        "D. 标准库规定 char 变量只能存放 ASCII 码 0 ~ 127，无法接收任何扩展字符"
      ],
      answer: 2,
      explanation: "getchar() / fgetc() 需要能够区分全部 256 个合法字节值（0x00 ~ 0xFF）与额外的流结束标志 EOF（int 型 -1），共 257 种可能状态，1 字节 char 仅有 256 种状态绝无可能区分！因此返回值及接收变量 ch 都必须为 int。"
    },
    {
      id: "cq-97",
      chapter: "宏操作符 # 与 ##",
      difficulty: "难题",
      stem: "运行以下 C 语言程序后，输出结果是？",
      code: `#define STR(x) #x
#define CAT(a, b) a##b
int main(void) {
    int val1 = 42;
    printf("%s %d\\n", STR(1 + 2), CAT(val, 1));
    return 0;
}`,
      options: [
        "A. 1 + 2 42",
        "B. 3 42",
        "C. 1+2 val1",
        "D. 编译报错，CAT(val, 1) 不能拼接变量名"
      ],
      answer: 0,
      explanation: "预处理阶段单井号 # 将宏实参直接字符串化为字面量（不求值），故 STR(1 + 2) 展开为 \"1 + 2\"；双井号 ## 将左右两个记号（token）拼接为一个新标识符，故 CAT(val, 1) 拼接为变量名 val1，其值为 42。故输出 1 + 2 42。"
    },
    {
      id: "cq-98",
      chapter: "条件编译指令",
      difficulty: "中等",
      stem: "在未通过编译参数定义宏 DEBUG 的情况下，运行以下 C 语言程序后的输出结果是？",
      code: `#define VER 2
int main(void) {
    int x = 0;
#if VER == 1
    x = 10;
#elif VER == 2
    x = 20;
#else
    x = 30;
#endif
#ifndef DEBUG
    x += 5;
#endif
    printf("%d\\n", x);
    return 0;
}`,
      options: [
        "A. 20",
        "B. 25",
        "C. 35",
        "D. 15"
      ],
      answer: 1,
      explanation: "预处理阶段求值：VER == 2 成立，保留分支 x = 20;；接着 #ifndef DEBUG 表示“如果未定义宏 DEBUG”，条件成立，保留 x += 5;。最终编译执行 x = 20; x += 5;，输出 25。"
    },
    {
      id: "cq-99",
      chapter: "头文件包含机制",
      difficulty: "基础",
      stem: "关于 C 语言预处理指令 #include <stdio.h> 与 #include \"my_util.h\" 的区别，下列说法正确的是？",
      code: "",
      options: [
        "A. 两者查找路径完全相同，只是习惯上用尖括号表示系统库",
        "B. 双引号 \"\" 只能包含当前目录下的头文件，绝对不会去系统标准目录查找",
        "C. 尖括号 <> 直接在系统/编译器标准头文件目录查找；双引号 \"\" 优先在当前源文件目录（或用户指定目录）查找，若未找到再去系统目录查找",
        "D. #include 会在链接阶段把头文件编译为独立的目标文件 .o 再合并"
      ],
      answer: 2,
      explanation: "#include 是在预处理阶段直接将目标头文件内容文本展开到当前位置（D 错）；<> 直接搜索系统头文件目录，\"\" 优先搜索当前/用户目录，找不到时回退搜索系统目录（A、B 错，C 正确）。"
    },
    {
      id: "cq-100",
      chapter: "编译构建四阶段",
      difficulty: "基础",
      stem: "使用 GCC 等工具链将 C 源文件 main.c 构建为最终可执行程序，完整的四个标准阶段顺序及对应典型职责正确的是？",
      code: "",
      options: [
        "A. 编译 → 预处理 → 汇编 → 链接（宏展开在编译阶段完成）",
        "B. 预处理 → 汇编 → 编译 → 链接（生成 .o 目标文件在编译阶段完成）",
        "C. 预处理 → 编译 → 链接 → 汇编（最终由汇编器输出可执行文件）",
        "D. 预处理(.i) → 编译(.s) → 汇编(.o) → 链接(可执行文件)；其中宏展开与去注释在预处理阶段，跨文件未定义符号报错在链接阶段"
      ],
      answer: 3,
      explanation: "C 程序构建的四大经典阶段严格按顺序为：① 预处理（-E，生成 .i：处理 #include/#define/条件编译、去注释）；② 编译（-S，生成 .s：词法/语法/语义检查并生成汇编代码）；③ 汇编（-c，生成 .o/.obj 可重定位目标文件）；④ 链接（合并目标文件与库、解析外部符号，生成可执行文件）。故 D 正确。"
    },
    {
      id: "cq-101",
      chapter: "运算符与位运算",
      difficulty: "中等",
      stem: "运行以下 C 语言程序后，输出结果是？",
      code: `int cnt = 0;
int inc(void) { return ++cnt; }
int main(void) {
    int r1 = (1 || inc());
    int r2 = (0 && inc());
    int r3 = (1 && inc());
    printf("%d %d %d %d\\n", r1, r2, r3, cnt);
    return 0;
}`,
      options: [
        "A. 1 0 1 1",
        "B. 1 0 1 3",
        "C. 1 0 1 2",
        "D. 1 1 1 1"
      ],
      answer: 0,
      explanation: "逻辑运算符 || 和 && 均采用短路求值：1 || inc() 左侧已为真，直接得 1，跳过 inc()；0 && inc() 左侧已为假，直接得 0，跳过 inc()；仅 1 && inc() 需要计算右侧，调用一次 inc() 使 cnt 变为 1 并返回真 1。故输出 1 0 1 1。"
    },
    {
      id: "cq-102",
      chapter: "运算符与位运算",
      difficulty: "基础",
      stem: "在 C 语言中，判断整型变量 x 是否落在闭区间 [10, 20] 内，且判断 y 是否满足 1 < y < 5，下列说法正确的是？",
      code: `int x = 25, y = 10;
int a = (10 <= x <= 20);
int b = (x >= 10 && x <= 20);
printf("%d %d\\n", a, b);`,
      options: [
        "A. 输出 0 0，因为 25 不在 [10, 20] 内",
        "B. 输出 1 0，因为 10 <= x <= 20 等价于 (10 <= x) <= 20，即 1 <= 20 为真",
        "C. 编译报错，C 语言语法禁止连续使用两个 <=",
        "D. 输出 1 1"
      ],
      answer: 1,
      explanation: "C 语言关系运算符从左向右结合，不支持数学连不等式。10 <= 25 结果为 1，再计算 1 <= 20 结果为 1（恒为真）；正确区间判断必须用逻辑与写成 x >= 10 && x <= 20（结果为 0）。故输出 1 0。"
    },
    {
      id: "cq-103",
      chapter: "运算符与位运算",
      difficulty: "中等",
      stem: "在 int 占 4 字节、double 占 8 字节的系统中，运行以下 C 语言程序段后的输出结果是？",
      code: `int x = 3;
double y = 2.5;
size_t s = sizeof(x = 100) + sizeof(x + y);
printf("%zu %d\\n", s, x);`,
      options: [
        "A. 8 100",
        "B. 12 100",
        "C. 12 3",
        "D. 8 3"
      ],
      answer: 2,
      explanation: "sizeof 对非变长数组操作数在编译期仅推导类型，绝不对表达式求值！sizeof(x = 100) 的类型为 int（4 字节），且赋值 x = 100 不会执行（x 仍为 3）；x + y 触发算术提升为 double（8 字节）。两者相加 s = 4 + 8 = 12，输出 12 3。"
    },
    {
      id: "cq-104",
      chapter: "运算符与位运算",
      difficulty: "中等",
      stem: "对无符号整数 unsigned int x = 0x15u; 依次将第 3 位（从 0 开始计数）置 1、第 2 位清 0、第 0 位翻转，运行以下程序段的输出是？",
      code: `unsigned int x = 0x15u; // 二进制 0001 0101
x |= (1u << 3);
x &= ~(1u << 2);
x ^= (1u << 0);
printf("0x%X\\n", x);`,
      options: [
        "A. 0x1D",
        "B. 0x19",
        "C. 0x14",
        "D. 0x18"
      ],
      answer: 3,
      explanation: "0x15 二进制为 0001 0101。① x |= (1u << 3) 将 bit3 置 1 得 0001 1101（0x1D）；② x &= ~(1u << 2) 将 bit2 清 0 得 0001 1001（0x19）；③ x ^= (1u << 0) 将 bit0 翻转得 0001 1000（0x18）。故输出 0x18。"
    },
    {
      id: "cq-105",
      chapter: "运算符与位运算",
      difficulty: "基础",
      stem: "在 32 位 unsigned int 环境下，运行以下 C 语言程序段后的输出结果是？",
      code: `unsigned int u = 18u;
printf("%u %u\\n", u << 2, u >> 1);`,
      options: [
        "A. 36 9",
        "B. 72 9",
        "C. 72 8",
        "D. 36 8"
      ],
      answer: 1,
      explanation: "无符号数在未溢出时左移 k 位等价于乘以 2^k，逻辑右移 k 位（高位补 0）等价于整除 2^k。18u << 2 = 18 × 4 = 72，18u >> 1 = 18 / 2 = 9。故输出 72 9。"
    },
    {
      id: "cq-106",
      chapter: "运算符与位运算",
      difficulty: "难题",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `int a = 3, b = 5;
int r = a + b << 1 & 12;
printf("%d\\n", r);`,
      options: [
        "A. 0",
        "B. 8",
        "C. 12",
        "D. 16"
      ],
      answer: 0,
      explanation: "优先级从高到低：算术加法 + > 移位 << > 按位与 &。因此等价于 ((a + b) << 1) & 12 = (8 << 1) & 12 = 16 & 12。16 的二进制为 10000，12 的二进制为 01100，按位与结果为 0。故输出 0。"
    },
    {
      id: "cq-107",
      chapter: "运算符与位运算",
      difficulty: "基础",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `int x = 5;
printf("%d %d %d\\n", !x, !!x, ~x);`,
      options: [
        "A. 0 5 -6",
        "B. -6 1 0",
        "C. 0 1 -6",
        "D. 0 1 -5"
      ],
      answer: 2,
      explanation: "逻辑非 ! 将任意非零值转为 0、将 0 转为 1，故 !5 = 0，!!5 = 1（常用于把整数规范化为 0/1 布尔值）；按位取反 ~ 在补码下满足 ~x = -(x + 1)，故 ~5 = -6。输出 0 1 -6。"
    },
    {
      id: "cq-108",
      chapter: "运算符与位运算",
      difficulty: "中等",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `int a = 2, b = 0, c = 5;
int r = a ? b ? 10 : 20 : c;
printf("%d\\n", r);`,
      options: [
        "A. 10",
        "B. 5",
        "C. 0",
        "D. 20"
      ],
      answer: 3,
      explanation: "三目条件运算符 ?: 为右结合，等价于 a ? (b ? 10 : 20) : c。外层条件 a = 2 为真，进入中间分支 (b ? 10 : 20)；因 b = 0 为假，取 20。故输出 20。"
    },
    {
      id: "cq-109",
      chapter: "运算符与位运算",
      difficulty: "基础",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `int s = 0;
for (int i = 1, j = 10; i < j; i += 2, j -= 3) {
    s += i + j;
}
printf("%d\\n", s);`,
      options: [
        "A. 21",
        "B. 11",
        "C. 30",
        "D. 19"
      ],
      answer: 0,
      explanation: "追踪每轮循环：第 1 轮 i=1, j=10（1<10），s = 0 + 11 = 11；步进后 i=3, j=7（3<7），s = 11 + 10 = 21；步进后 i=5, j=4（5<4 为假），循环结束。故输出 21。"
    },
    {
      id: "cq-110",
      chapter: "运算符与位运算",
      difficulty: "难题",
      stem: "某同学写了异或交换函数 void xor_swap(int *a, int *b) { *a ^= *b; *b ^= *a; *a ^= *b; }，若在数组中调用 xor_swap(&arr[i], &arr[i])（即 a 与 b 指向同一变量，初值为 7），执行后 arr[i] 的值是？",
      code: `int x = 7;
int *a = &x, *b = &x;
*a ^= *b;
*b ^= *a;
*a ^= *b;
printf("%d\\n", x);`,
      options: [
        "A. 7",
        "B. -7",
        "C. 0",
        "D. 14"
      ],
      answer: 2,
      explanation: "当 a == b（指向同一内存地址）时，第一步 *a ^= *b 实际执行 x ^= x，直接把 x 清零为 0！后续两步仍是 0 ^ 0 = 0，原数据永久丢失。因此异或交换前必须先判断 if (a != b)，工程中更推荐直接用临时变量交换。"
    },
    {
      id: "cq-111",
      chapter: "控制流与循环陷阱",
      difficulty: "基础",
      stem: "关于 C 语言 switch 语句的语法规则，下列说法正确的是？",
      code: "",
      options: [
        "A. switch 后的控制表达式可以是 double 浮点型或字符串 char *",
        "B. switch 控制表达式必须是整型（含 char、枚举等），且每个 case 标签必须是互不相同的整型常量表达式",
        "C. 每个 switch 语句中必须包含 default 分支，否则编译报错",
        "D. 可以在 case 标签中写非常量变量，例如 case x:"
      ],
      answer: 1,
      explanation: "ISO C 规定 switch 的控制表达式必须是整数类型（char、short、int、long、enum 等），不能为浮点或指针/字符串；case 后必须是编译期常量表达式且不得重复；default 分支是可选的。故 B 正确。"
    },
    {
      id: "cq-112",
      chapter: "控制流与循环陷阱",
      difficulty: "中等",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `int sum = 0;
for (int i = 1; i <= 4; i++) {
    switch (i) {
        case 1:
        case 3: sum += i; break;
        case 2: sum += 10;
        default: sum += 1;
    }
}
printf("%d\\n", sum);`,
      options: [
        "A. 14",
        "B. 15",
        "C. 17",
        "D. 16"
      ],
      answer: 3,
      explanation: "逐轮追踪：i=1 命中 case 1 穿透至 case 3 执行 sum+=1（sum=1）后 break；i=2 命中 case 2 执行 sum+=10（sum=11），无 break 穿透至 default 执行 sum+=1（sum=12）；i=3 命中 case 3 执行 sum+=3（sum=15）后 break；i=4 命中 default 执行 sum+=1（sum=16）。故输出 16。"
    },
    {
      id: "cq-113",
      chapter: "控制流与循环陷阱",
      difficulty: "基础",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `int a = 0, b = 0;
while (a > 0) a++;
do { b++; } while (b < 0);
printf("%d %d\\n", a, b);`,
      options: [
        "A. 0 1",
        "B. 1 1",
        "C. 0 0",
        "D. 1 0"
      ],
      answer: 0,
      explanation: "while 是先判条件再执行，a > 0 首次即为假，循环体执行 0 次（a=0）；do-while 是先执行循环体再判条件，至少执行 1 次，执行 b++ 后 b=1，再判 1 < 0 为假退出。故输出 0 1。"
    },
    {
      id: "cq-114",
      chapter: "控制流与循环陷阱",
      difficulty: "中等",
      stem: "关于语句 for (;;) { ... }，下列说法正确的是？",
      code: "",
      options: [
        "A. 语法错误，for 循环括号内三个表达式至少要写一个",
        "B. 条件表达式省略时默认为 0（假），循环一次也不执行",
        "C. 条件表达式省略时恒视为真（非 0），等价于 while (1)，需在循环体内通过 break/return 等跳出",
        "D. 仅在 C++ 中合法，在 C99/C11 中非法"
      ],
      answer: 2,
      explanation: "C 标准规定 for (expr1; expr2; expr3) 的三个表达式均可省略，但两个分号不可省略；当中间的条件表达式 expr2 被省略时，被视为非零常量（恒真），形成无限循环，等价于 while (1)。故 C 正确。"
    },
    {
      id: "cq-115",
      chapter: "控制流与循环陷阱",
      difficulty: "中等",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `int i = 0, s = 0;
do {
    i++;
    if (i % 2 == 0) continue;
    s += i;
} while (i < 5);
printf("%d %d\\n", i, s);`,
      options: [
        "A. 4 4",
        "B. 5 4",
        "C. 5 15",
        "D. 5 9"
      ],
      answer: 3,
      explanation: "do-while 中的 continue 会直接跳转到末尾的 while (i < 5) 条件判断处。逐轮：i=1（奇，s=1）；i=2（偶，continue，判 2<5）；i=3（奇，s=4）；i=4（偶，continue，判 4<5）；i=5（奇，s=9，判 5<5 为假退出）。故输出 5 9。"
    },
    {
      id: "cq-116",
      chapter: "控制流与循环陷阱",
      difficulty: "中等",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `int found = 0, cnt = 0;
for (int i = 1; i <= 3 && !found; i++) {
    for (int j = 1; j <= 3; j++) {
        cnt++;
        if (i * j == 4) { found = 1; break; }
    }
}
printf("%d\\n", cnt);`,
      options: [
        "A. 4",
        "B. 5",
        "C. 6",
        "D. 9"
      ],
      answer: 1,
      explanation: "i=1 时，j=1,2,3 乘积为 1,2,3（均不为 4），cnt 增至 3；i=2 时，j=1（乘积 2，cnt=4），j=2（乘积 4，cnt=5，置 found=1 并 break 跳出内层）；回到外层判条件 !found 为假，终止外层循环。故输出 5。"
    },
    {
      id: "cq-117",
      chapter: "控制流与循环陷阱",
      difficulty: "基础",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `int a = 5, b = 0;
if (a = 0) {
    b = 1;
} else if (a = 3) {
    b = 2;
}
printf("%d %d\\n", a, b);`,
      options: [
        "A. 3 2",
        "B. 0 1",
        "C. 5 0",
        "D. 0 2"
      ],
      answer: 0,
      explanation: "if 条件中误将判等 == 写成了赋值 =！首先 a = 0 将 a 改为 0，表达式值为 0（假），不进 if 分支；接着计算 else if (a = 3)，将 a 改为 3，表达式值为 3（真），执行 b = 2。最终输出 3 2。"
    },
    {
      id: "cq-118",
      chapter: "控制流与循环陷阱",
      difficulty: "中等",
      stem: "在编写循环累加 0.1 十次的代码时，若写成 for (double x = 0.0; x != 1.0; x += 0.1)，最容易引发的严重问题是？",
      code: "",
      options: [
        "A. C 语言语法禁止 for 循环变量为 double 类型",
        "B. 循环恰好执行 9 次后提前终止",
        "C. 由于 0.1 在二进制浮点中无法精确表示，累加 10 次后 x 可能略偏离 1.0，导致 x != 1.0 恒成立而陷入死循环",
        "D. 每次执行 x += 0.1 都会自动向零截断为整数 0"
      ],
      answer: 2,
      explanation: "IEEE 754 二进制浮点数无法精确表示 0.1（循环小数），连续累加 10 次的结果通常为 0.9999999999999999 或 1.0000000000000001，永远不严格等于 1.0，用 != 做终止条件极易造成死循环。应改用整数计数器循环（如 for (int i = 0; i < 10; i++)）。"
    },
    {
      id: "cq-119",
      chapter: "控制流与循环陷阱",
      difficulty: "中等",
      stem: "运行以下包含 goto 的 C 语言程序段后，输出结果是？",
      code: `int x = 0;
for (int i = 0; i < 3; i++) {
    for (int j = 0; j < 3; j++) {
        x++;
        if (i == 1 && j == 1) goto done;
    }
}
x += 100;
done:
printf("%d\\n", x);`,
      options: [
        "A. 4",
        "B. 5",
        "C. 105",
        "D. 9"
      ],
      answer: 1,
      explanation: "i=0 时内层执行 3 次（x=3）；i=1, j=0 时 x=4；i=1, j=1 时 x=5，随后触发 goto done 直接跳出全部两层循环并跳过 x += 100。故输出 5。"
    },
    {
      id: "cq-120",
      chapter: "控制流与循环陷阱",
      difficulty: "中等",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `int n = 1234, rev = 0;
while (n > 0) {
    rev = rev * 10 + n % 10;
    n /= 10;
}
printf("%d %d\\n", n, rev);`,
      options: [
        "A. 1 4321",
        "B. 0 1234",
        "C. 0 432",
        "D. 0 4321"
      ],
      answer: 3,
      explanation: "该循环通过取末位 n % 10 与整除 n /= 10 实现十进制整数反转：rev 依次变为 4 → 43 → 432 → 4321，同时 n 依次变为 123 → 12 → 1 → 0 退出循环。故输出 0 4321。"
    },
    {
      id: "cq-121",
      chapter: "数组与字符串",
      difficulty: "基础",
      stem: "若在 main 中定义了二维数组 int mat[3][4];，下列函数形参声明中不能合法接收 mat 作为实参的是？",
      code: "",
      options: [
        "A. void f(int a[3][4], int rows);",
        "B. void f(int a[][4], int rows);",
        "C. void f(int a[][], int rows, int cols);",
        "D. void f(int (*a)[4], int rows);"
      ],
      answer: 2,
      explanation: "二维数组传参时退化为指向首行的数组指针 int (*)[4]，第一维行数可省略，但第二维列数 [4] 绝不可省略（编译器必须知道列宽才能计算 a[i][j] 的偏移）。因此 int a[][] 编译报错，C 非法。"
    },
    {
      id: "cq-122",
      chapter: "数组与字符串",
      difficulty: "中等",
      stem: "运行以下 C 语言程序后，输出结果是？",
      code: `int sum_diag(int a[][3], int n) {
    int s = 0;
    for (int i = 0; i < n; i++) s += a[i][i];
    return s;
}
int main(void) {
    int m[3][3] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
    printf("%d\\n", sum_diag(m, 3));
    return 0;
}`,
      options: [
        "A. 15",
        "B. 12",
        "C. 18",
        "D. 45"
      ],
      answer: 0,
      explanation: "函数 sum_diag 累加 3×3 矩阵主对角线元素 a[0][0] + a[1][1] + a[2][2] = 1 + 5 + 9 = 15。故输出 15。"
    },
    {
      id: "cq-123",
      chapter: "数组与字符串",
      difficulty: "中等",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `char s[] = "\\x41\\012\\t\\"";
printf("%zu %zu %d\\n", strlen(s), sizeof(s), s[0]);`,
      options: [
        "A. 4 4 65",
        "B. 4 5 65",
        "C. 5 6 65",
        "D. 9 10 65"
      ],
      answer: 1,
      explanation: "逐个解析转义字符：\\x41（十六进制 0x41，即 'A'，ASCII 65，1B）、\\012（八进制 012，即换行符 '\\n'，1B）、\\t（制表符，1B）、\\\"（双引号字符，1B），共 4 个有效字符，外加末尾隐式 '\\0' 共 5 字节。故 strlen=4, sizeof=5, s[0]=65，输出 4 5 65。"
    },
    {
      id: "cq-124",
      chapter: "数组与字符串",
      difficulty: "中等",
      stem: "关于标准库函数 strncpy(dst, src, n) 的安全使用，下列说法完全正确的是？",
      code: "",
      options: [
        "A. 无论 src 多长，strncpy 始终会自动在 dst[n - 1] 处补写 '\\0'",
        "B. strncpy 会在发现 src 长度超过 n 时直接返回 NULL 并中止拷贝",
        "C. 若 src 长度小于 n，strncpy 拷贝完 '\\0' 后不会触碰剩余字节",
        "D. 若 src 的长度 ≥ n，strncpy 不会向 dst 写入 '\\0'，必须在调用后手动执行 dst[n - 1] = '\\0' 封口"
      ],
      answer: 3,
      explanation: "strncpy 经典陷阱：当 strlen(src) >= n 时，strncpy 恰好拷贝前 n 个非空字符且绝不追加 '\\0'，直接打印或调用 strlen 会越界！因此必须手动设置 dst[n - 1] = '\\0'。另外当 strlen(src) < n 时，strncpy 会把剩余位置全部用 '\\0' 填满。故 D 正确。"
    },
    {
      id: "cq-125",
      chapter: "数组与字符串",
      difficulty: "中等",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `char dst[6] = "XXXXX";
strncpy(dst, "hi", 5);
printf("%s %d %d\\n", dst, dst[4] == '\\0', dst[5] == '\\0');`,
      options: [
        "A. hi 1 1",
        "B. hi 0 1",
        "C. hiXXX 0 1",
        "D. hi 1 0"
      ],
      answer: 0,
      explanation: "strncpy(dst, \"hi\", 5) 拷贝 'h'、'i' 后，因源串长度 2 < 5，会继续将 dst[2]、dst[3]、dst[4] 全部填充为 '\\0'；而原数组初始化 \"XXXXX\" 时 dst[5] 本就是 '\\0'。故输出 hi 1 1。"
    },
    {
      id: "cq-126",
      chapter: "数组与字符串",
      difficulty: "中等",
      stem: "关于 strcmp(s1, s2) 与 strncmp(s1, s2, n) 的返回值语义，下列说法正确的是？",
      code: "",
      options: [
        "A. 当 s1 小于 s2 时，C 标准强制规定 strcmp 必须精确返回 -1",
        "B. 判断两字符串内容是否相等应写 if (strcmp(s1, s2))",
        "C. C 标准仅规定相等返回 0、前者大返回正数、前者小返回负数，不可假设非零值必为 ±1；strncmp 仅比较前 n 个字符",
        "D. strcmp 按字符串长度比较大小，长度长的字符串一定大于长度短的字符串"
      ],
      answer: 2,
      explanation: "strcmp 按无符号字符编码逐字节字典序比较（D 错），相等时返回 0（故判相等应写 strcmp(s1, s2) == 0，B 错），不等时只保证返回正数或负数而不保证一定是 +1/-1（A 错）。故 C 正确。"
    },
    {
      id: "cq-127",
      chapter: "数组与字符串",
      difficulty: "基础",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `const char *s = "hello_c_world";
const char *p = strstr(s, "c_");
const char *q = strstr(s, "java");
printf("%td %d\\n", p - s, q == NULL);`,
      options: [
        "A. 5 1",
        "B. 6 0",
        "C. 7 1",
        "D. 6 1"
      ],
      answer: 3,
      explanation: "strstr(s, sub) 返回子串在主串中首次出现的起始地址，未找到则返回 NULL。\"hello_c_world\" 中 'c' 位于下标 6，故 p - s == 6；\"java\" 不存在，故 q == NULL 为真（1）。输出 6 1。"
    },
    {
      id: "cq-128",
      chapter: "数组与字符串",
      difficulty: "中等",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `char s[20] = "ab";
strncat(s, "123456", 3);
char *p = strchr(s, '2');
printf("%s %td\\n", s, p - s);`,
      options: [
        "A. ab123 2",
        "B. ab123 3",
        "C. ab12 3",
        "D. ab123456 3"
      ],
      answer: 1,
      explanation: "strncat(s, \"123456\", 3) 最多从源串追加 3 个字符并始终自动补 '\\0'，s 变为 \"ab123\"。strchr(s, '2') 返回字符 '2' 首次出现的位置（下标 3），故 p - s == 3。输出 ab123 3。"
    },
    {
      id: "cq-129",
      chapter: "数组与字符串",
      difficulty: "中等",
      stem: "使用 fgets(buf, sizeof(buf), stdin) 读入一行文本后，欲安全去除末尾可能存在的换行符 '\\n'（即使读入空行或被截断不含 '\\n' 也不越界），最规范的写法是？",
      code: "",
      options: [
        "A. buf[strlen(buf) - 1] = '\\0';",
        "B. buf[sizeof(buf) - 1] = '\\0';",
        "C. buf[strcspn(buf, \"\\n\")] = '\\0';",
        "D. strcpy(buf, buf + 1);"
      ],
      answer: 2,
      explanation: "strcspn(buf, \"\\n\") 返回 buf 中首个 '\\n' 的下标，若不存在 '\\n' 则返回字符串末尾 '\\0' 的下标，因此 buf[strcspn(buf, \"\\n\")] = '\\0' 在空串、含换行、截断无换行三种情况下都 100% 安全！A 在空串时下标为 -1 越界，且无换行时会误删最后一个有效字符。"
    },
    {
      id: "cq-130",
      chapter: "数组与字符串",
      difficulty: "基础",
      stem: "在执行 scanf(\"%d\", &n); 读取一个整数后，紧接着需要读取下一行含空格的完整字符串，下列哪项处理能正确清掉 stdin 缓冲区残留的本行换行符？",
      code: "",
      options: [
        "A. int c; while ((c = getchar()) != '\\n' && c != EOF);",
        "B. 直接紧接着写 fgets(line, sizeof(line), stdin); 无需清理",
        "C. 调用 fflush(stdin);（ISO C 标准保证其可移植）",
        "D. 调用 rewind(stdin); 即可跳过本行剩余字符"
      ],
      answer: 0,
      explanation: "使用循环 while ((c = getchar()) != '\\n' && c != EOF); 可逐字符吞掉当前行残留内容直至换行符，完全符合 ISO C 标准且跨平台可移植。B 会让 fgets 直接读到空行 \"\\n\"；C 中 fflush(stdin) 在标准 C 中属未定义行为（仅部分编译器扩展支持）。故 A 正确。"
    },
    {
      id: "cq-131",
      chapter: "函数与递归/作用域",
      difficulty: "基础",
      stem: "关于 C 语言递归函数的设计原则，下列说法错误的是？",
      code: "",
      options: [
        "A. 必须包含明确的终止基准条件（Base Case），否则会无限递归",
        "B. 每次递归调用必须使问题规模严格向基准条件收敛",
        "C. 每次递归调用都会在调用栈上分配新的栈帧，递归过深可能引发栈溢出（Stack Overflow）",
        "D. C 语言编译器保证能将任意递归函数自动优化为 O(1) 栈空间，因此无需关心递归深度"
      ],
      answer: 3,
      explanation: "C 标准并不强制要求编译器做尾调用优化，更不可能将一般非尾递归自动优化为 O(1) 栈空间；递归深度过大（如数万层）极易耗尽默认栈空间导致栈溢出崩溃。A、B、C 均正确，故 D 错误。"
    },
    {
      id: "cq-132",
      chapter: "函数与递归/作用域",
      difficulty: "中等",
      stem: "下列四个递归函数中，属于“尾递归”（Tail Recursion，递归调用是返回前的最后一步且返回值不再参与运算）的是？",
      code: `int f1(int n) { return n <= 1 ? 1 : n * f1(n - 1); }
int f2(int n, int acc) { return n <= 1 ? acc : f2(n - 1, acc * n); }
int f3(int n) { return n <= 1 ? n : f3(n - 1) + f3(n - 2); }
void f4(int n) { if (n > 0) { f4(n - 1); printf("%d ", n); } }`,
      options: [
        "A. f1",
        "B. f2",
        "C. f3",
        "D. f4"
      ],
      answer: 1,
      explanation: "尾递归要求递归调用位于函数返回前的最后一步，且返回结果直接作为当前函数的返回值不再进行任何额外运算。f1 返回前还要乘以 n；f3 有两次递归调用且需要相加；f4 在递归返回后还要执行 printf；唯有 f2 通过累加器 acc 直接返回 f2(n - 1, acc * n)，属于标准尾递归，可直接改写为 O(1) 空间的 while 循环。"
    },
    {
      id: "cq-133",
      chapter: "函数与递归/作用域",
      difficulty: "中等",
      stem: "计算第 n 项斐波那契数 F(n) = F(n-1) + F(n-2) 时，朴素递归实现与迭代（或记忆化递归）实现的时间复杂度对比正确的是？",
      code: "",
      options: [
        "A. 朴素递归 O(n)，迭代 O(n)",
        "B. 朴素递归 O(n²)，迭代 O(log n)",
        "C. 朴素递归是指数级 O(2^n)（存在大量重复子问题），迭代与记忆化递归均为 O(n)",
        "D. 朴素递归与迭代的时间复杂度相同，只是迭代少用了函数调用指令"
      ],
      answer: 2,
      explanation: "朴素斐波那契递归每层分裂为两个子调用且反复重复计算相同子问题，时间复杂度为指数级 O(2^n)（更精确为 O(φ^n)）；采用自底向上迭代仅需 O(n) 时间与 O(1) 空间，记忆化递归则为 O(n) 时间与 O(n) 空间。故 C 正确。"
    },
    {
      id: "cq-134",
      chapter: "函数与递归/作用域",
      difficulty: "基础",
      stem: "在一个多文件 C 项目中，若希望工具函数 helper() 只能在当前源文件 util.c 内部被调用，不向其他 .c 文件暴露符号以防重名冲突，最恰当的写法是？",
      code: "",
      options: [
        "A. 在 util.c 中用 static 修饰该函数：static int helper(int x) { ... }",
        "B. 在 util.c 中用 extern 修饰该函数：extern int helper(int x) { ... }",
        "C. 在 util.c 中用 auto 修饰该函数：auto int helper(int x) { ... }",
        "D. 在 util.c 中用 register 修饰该函数：register int helper(int x) { ... }"
      ],
      answer: 0,
      explanation: "static 修饰文件作用域的函数或全局变量时，会将其链接属性设为内部链接（internal linkage），使其仅在当前翻译单元（.c 文件）内可见，避免多文件链接时发生命名冲突。故 A 正确。"
    },
    {
      id: "cq-135",
      chapter: "函数与递归/作用域",
      difficulty: "中等",
      stem: "关于 C 语言中的 extern 关键字，下列说法错误的是？",
      code: "",
      options: [
        "A. 在 b.c 中写 extern int g_val; 用于声明定义在 a.c 中的全局变量 g_val，不分配新内存",
        "B. 函数声明默认带有外部链接属性，写 int add(int, int); 与 extern int add(int, int); 等价",
        "C. 同一全局变量可以在多个 .c 文件中多次 extern 声明，但整个程序只能有一处定义",
        "D. 在文件作用域写 extern int g_val = 10; 仍只是纯声明，绝对不会分配内存"
      ],
      answer: 3,
      explanation: "在文件作用域中，一旦给 extern 变量附带了初始化式（extern int g_val = 10;），它就会退化为带外部链接的“定义”并分配存储空间！如果在多个 .c 文件中都这样写，链接时会报重定义错误。故 D 说法错误。"
    },
    {
      id: "cq-136",
      chapter: "函数与递归/作用域",
      difficulty: "中等",
      stem: "运行以下 C 语言程序后，输出结果是？",
      code: `int gcd(int a, int b) {
    return b == 0 ? a : gcd(b, a % b);
}
int main(void) {
    printf("%d %d\\n", gcd(48, 18), gcd(15, 25));
    return 0;
}`,
      options: [
        "A. 6 1",
        "B. 6 5",
        "C. 12 5",
        "D. 3 5"
      ],
      answer: 1,
      explanation: "辗转相除法：gcd(48, 18) → gcd(18, 12) → gcd(12, 6) → gcd(6, 0) = 6；gcd(15, 25) → gcd(25, 15) → gcd(15, 10) → gcd(10, 5) → gcd(5, 0) = 5。故输出 6 5。"
    },
    {
      id: "cq-137",
      chapter: "函数与递归/作用域",
      difficulty: "难题",
      stem: "运行以下 C 语言程序后，输出结果是？",
      code: `int acc(int n) {
    static int calls = 0;
    calls++;
    if (n <= 1) return calls;
    return n + acc(n - 1);
}
int main(void) {
    printf("%d\\n", acc(4));
    return 0;
}`,
      options: [
        "A. 13",
        "B. 10",
        "C. 14",
        "D. 9"
      ],
      answer: 0,
      explanation: "calls 为 static 局部变量，跨递归调用共享并累计调用次数：acc(4)[calls=1] → acc(3)[calls=2] → acc(2)[calls=3] → acc(1)[calls=4，触发基准返回 4]。逐层回溯累加：4 + 3 + 2 + 4 = 13。故输出 13。"
    },
    {
      id: "cq-138",
      chapter: "函数与递归/作用域",
      difficulty: "中等",
      stem: "对比声明 int *f(int x); 与 int (*g)(int x);，下列说法完全正确的是？",
      code: "",
      options: [
        "A. f 是函数指针，g 是返回指针的函数（指针函数）",
        "B. f 和 g 都是函数指针，只是括号风格不同",
        "C. f 是指针函数（返回类型为 int* 的函数），g 是函数指针（指向“收 1 个 int、返回 int”函数的指针）",
        "D. f 和 g 都是返回 int* 的函数声明"
      ],
      answer: 2,
      explanation: "遵循“() 优先级高于 *”与右左法则：int *f(int x) 中 f 先与 (int x) 结合说明 f 是函数，返回值为 int*（指针函数）；int (*g)(int x) 用括号强制先与 * 结合说明 g 是指针，指向形如 int fn(int) 的函数（函数指针）。故 C 正确。"
    },
    {
      id: "cq-139",
      chapter: "函数与递归/作用域",
      difficulty: "基础",
      stem: "在 C99/C11 标准下，运行以下 C 语言程序后的输出结果是？",
      code: `int i = 100;
for (int i = 0; i < 3; i++) {
    // 空循环体
}
printf("%d\\n", i);`,
      options: [
        "A. 3",
        "B. 2",
        "C. 103",
        "D. 100"
      ],
      answer: 3,
      explanation: "C99 起允许在 for 初始化子句中声明循环变量 int i = 0，该变量的作用域严格限定在 for 语句内部并遮蔽外部的 i = 100。循环结束后内部 i 销毁，printf 访问的是外部的 i，仍为 100。故输出 100。"
    },
    {
      id: "cq-140",
      chapter: "函数与递归/作用域",
      difficulty: "基础",
      stem: "在 C99/C11 标准中，关于函数声明（函数原型）的作用，下列说法正确的是？",
      code: "",
      options: [
        "A. 函数定义写在 main 之后时，无需前置声明，编译器会自动向上搜索定义",
        "B. 函数原型告知编译器函数的返回类型与形参类型列表，便于编译期做参数个数与类型检查及隐式类型转换",
        "C. 函数原型中必须写出每个形参的变量名，否则编译报错",
        "D. 在 C 语言中，函数声明 int foo(); 与 int foo(void); 的语义完全相同，都表示严禁传参"
      ],
      answer: 1,
      explanation: "函数原型（如 double add(double, double);）可省略形参名（C 错），其核心作用是在调用点之前告知编译器返回值与参数类型以便静态检查（B 对）。注意 C99/C11 中 int foo(); 表示参数列表未指定，而 int foo(void); 才严格表示无参数（D 错）。"
    },
    {
      id: "cq-141",
      chapter: "指针与多级指针/函数指针",
      difficulty: "中等",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `int a[3][4] = {
    {1, 2, 3, 4},
    {5, 6, 7, 8},
    {9, 10, 11, 12}
};
int (*p)[4] = a;
p += 2;
printf("%d %d\\n", (*p)[1], *(*(p - 1) + 3));`,
      options: [
        "A. 10 8",
        "B. 10 7",
        "C. 6 8",
        "D. 9 8"
      ],
      answer: 0,
      explanation: "p 是指向含 4 个 int 数组的数组指针，p += 2 跳过两整行（8 个 int），指向第 2 行 {9, 10, 11, 12}，故 (*p)[1] == 10；p - 1 指向第 1 行 {5, 6, 7, 8}，*(p - 1) + 3 指向该行第 3 列元素 8。故输出 10 8。"
    },
    {
      id: "cq-142",
      chapter: "指针与多级指针/函数指针",
      difficulty: "难题",
      stem: "已知二维数组 int a[3][4];（int 占 4 字节），若首元素地址为 0x1000，则表达式 a + 1、a[0] + 1 与 &a + 1 的地址值依次是？",
      code: "",
      options: [
        "A. 0x1004、0x1004、0x1010",
        "B. 0x1010、0x1004、0x1010",
        "C. 0x1010、0x1004、0x1030",
        "D. 0x1004、0x1010、0x1030"
      ],
      answer: 2,
      explanation: "a 退化为 int (*)[4]（步长 4×4 = 16 = 0x10B），故 a + 1 = 0x1010；a[0] 退化为 int *（步长 4B），故 a[0] + 1 = 0x1004；&a 类型为 int (*)[3][4]（步长 3×4×4 = 48 = 0x30B），故 &a + 1 = 0x1030。选 C。"
    },
    {
      id: "cq-143",
      chapter: "指针与多级指针/函数指针",
      difficulty: "中等",
      stem: "若希望在被调函数 alloc_buf 内动态申请堆内存并让主调函数中的指针变量 ptr 指向该块新内存，运行以下程序后的输出结果是？",
      code: `void alloc_val(int **pp, int v) {
    *pp = (int *)malloc(sizeof(int));
    if (*pp) **pp = v;
}
int main(void) {
    int *p = NULL;
    alloc_val(&p, 99);
    printf("%d %d\\n", p != NULL, *p);
    free(p);
    return 0;
}`,
      options: [
        "A. 0 0",
        "B. 编译报错，不能对指针取地址",
        "C. 1 0",
        "D. 1 99"
      ],
      answer: 3,
      explanation: "由于 C 语言按值传参，想修改主调函数中的一级指针 p 本身，必须传入 p 的地址 &p 并用二级指针 int **pp 接收。函数内通过 *pp = malloc(...) 直接修改外部 p，再通过 **pp = 99 写入值 99。故输出 1 99。"
    },
    {
      id: "cq-144",
      chapter: "指针与多级指针/函数指针",
      difficulty: "中等",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `char *words[] = {"alpha", "beta", "gamma"};
char **pp = words;
printf("%c %s\\n", *(*pp + 2), *(pp + 2) + 1);`,
      options: [
        "A. p gamma",
        "B. p amma",
        "C. a amma",
        "D. l amma"
      ],
      answer: 1,
      explanation: "pp 指向 words[0]（\"alpha\"），*pp 为指向 'a' 的指针，*pp + 2 指向 'p'，故 *(*pp + 2) == 'p'；pp + 2 指向 words[2]（\"gamma\"），*(pp + 2) + 1 跳过首字符 'g'，指向 \"amma\"。故输出 p amma。"
    },
    {
      id: "cq-145",
      chapter: "指针与多级指针/函数指针",
      difficulty: "中等",
      stem: "若使用 typedef 为函数指针定义别名 BinOp，使 BinOp ops[2] = {add, sub}; 合法，正确的 typedef 写法是？",
      code: `int add(int a, int b) { return a + b; }
int sub(int a, int b) { return a - b; }`,
      options: [
        "A. typedef int *BinOp(int, int);",
        "B. typedef int (*)(int, int) BinOp;",
        "C. typedef int (*BinOp)(int, int);",
        "D. typedef int BinOp(*)(int, int);"
      ],
      answer: 2,
      explanation: "C 语言 typedef 语法规则：先写出普通变量声明 int (*BinOp)(int, int);，再在最前面加上 typedef，此时 BinOp 即成为该类型的别名。随后 BinOp ops[2] 等价于 int (*ops[2])(int, int)。故 C 正确。"
    },
    {
      id: "cq-146",
      chapter: "指针与多级指针/函数指针",
      difficulty: "中等",
      stem: "运行以下使用函数指针转移表的 C 语言程序后，输出结果是？",
      code: `typedef int (*Op)(int, int);
int add(int a, int b) { return a + b; }
int sub(int a, int b) { return a - b; }
int mul(int a, int b) { return a * b; }
int main(void) {
    Op table[3] = {add, sub, mul};
    int r = table[2](table[0](2, 3), table[1](10, 4));
    printf("%d\\n", r);
    return 0;
}`,
      options: [
        "A. 30",
        "B. 24",
        "C. 11",
        "D. 42"
      ],
      answer: 0,
      explanation: "table[0](2, 3) 调用 add(2, 3) 得 5；table[1](10, 4) 调用 sub(10, 4) 得 6；最后 table[2](5, 6) 调用 mul(5, 6) 得 30。故输出 30。"
    },
    {
      id: "cq-147",
      chapter: "指针与多级指针/函数指针",
      difficulty: "中等",
      stem: "为标准库 qsort 编写整型数组升序比较函数 int cmp(const void *a, const void *b) 时，下列实现最规范且能避免极端整数相减溢出的是？",
      code: "",
      options: [
        "A. return *(int *)a - *(int *)b;",
        "B. int x = *(const int *)a, y = *(const int *)b; return (x > y) - (x < y);",
        "C. return (a > b) - (a < b);",
        "D. return *(const int *)a < *(const int *)b;"
      ],
      answer: 1,
      explanation: "A 项当 *a = INT_MAX、*b = -1 时减法会发生有符号整型溢出导致排序错乱；C 项比较的是指针地址而非所指整数；D 项在相等和大于时都返回 0 违反三值比较约定；B 项保留 const 限定并用 (x > y) - (x < y) 精确返回 1 / 0 / -1，彻底杜绝溢出。"
    },
    {
      id: "cq-148",
      chapter: "指针与多级指针/函数指针",
      difficulty: "难题",
      stem: "运行以下调用 qsort 对整型数组排序的 C 语言程序后，输出结果是？",
      code: `int cmp_desc(const void *a, const void *b) {
    int x = *(const int *)a;
    int y = *(const int *)b;
    return (y > x) - (y < x);
}
int main(void) {
    int a[4] = {3, 1, 4, 2};
    qsort(a, 4, sizeof(a[0]), cmp_desc);
    printf("%d %d %d %d\\n", a[0], a[1], a[2], a[3]);
    return 0;
}`,
      options: [
        "A. 1 2 3 4",
        "B. 4 3 1 2",
        "C. 3 4 2 1",
        "D. 4 3 2 1"
      ],
      answer: 3,
      explanation: "qsort 约定比较器返回负数时第一参数排在前，返回正数时第二参数排在前。当 y > x 时 (y > x) - (y < x) 返回 +1，把较大的 y 排到前面，从而实现严格降序排列。故输出 4 3 2 1。"
    },
    {
      id: "cq-149",
      chapter: "指针与多级指针/函数指针",
      difficulty: "基础",
      stem: "在 C 语言中，给定 int a[5] = {10, 20, 30, 40, 50}; int *p = a + 1;，运行以下程序段的输出是？",
      code: `printf("%d %d %d\\n", p[2], 2[p], p[-1]);`,
      options: [
        "A. 40 40 10",
        "B. 30 30 10",
        "C. 编译报错，2[p] 和 p[-1] 均非法",
        "D. 40 30 20"
      ],
      answer: 0,
      explanation: "C 标准定义下标运算 E1[E2] 严格等价于 *((E1) + (E2))。p 指向 a[1]（20），故 p[2] == *(p + 2) == a[3] == 40；2[p] == *(2 + p) == 40；p[-1] == *(p - 1) == a[0] == 10（只要不越出数组边界，负下标完全合法）。输出 40 40 10。"
    },
    {
      id: "cq-150",
      chapter: "指针与多级指针/函数指针",
      difficulty: "难题",
      stem: "关于 ISO C 标准中 void * 指针与函数指针的转换规则，下列说法正确的是？",
      code: "",
      options: [
        "A. 任何函数指针都可以像数据指针一样，在标准 ISO C 中无条件隐式转换为 void *",
        "B. 任意两个不同类型的函数指针之间绝对不能做显式强制类型转换",
        "C. ISO C 仅保证 void * 与数据对象指针互转安全；函数指针与 void * 互转不是标准保证的可移植行为（仅 POSIX 等平台作为扩展支持）",
        "D. 函数指针在所有架构上都必须占 4 字节，与数据指针大小无关"
      ],
      answer: 2,
      explanation: "ISO C 标准只保证 void * 能够无损存放任意“对象指针”（数据指针），并未规定函数指针与 void * 可以互相转换（部分哈佛架构平台代码地址与数据地址宽度不同）；不同类型函数指针之间可以显式强转并在转回原类型后调用。故 C 正确。"
    },
    {
      id: "cq-151",
      chapter: "结构体/联合体/枚举/内存对齐",
      difficulty: "中等",
      stem: "在 64 位常见系统（char 1B、int 4B、double 8B）下，使用 #pragma pack(2) 时，sizeof(struct P) 的值为？",
      code: `#pragma pack(2)
struct P {
    char a;
    int b;
    double c;
    char d;
};
#pragma pack()`,
      options: [
        "A. 24",
        "B. 16",
        "C. 14",
        "D. 18"
      ],
      answer: 1,
      explanation: "每个成员的有效对齐值 = min(自然对齐, pack)。pack=2 时：a 占 [0]；b 有效对齐 min(4,2)=2，补 [1]，占 [2..5]；c 有效对齐 min(8,2)=2，占 [6..13]；d 占 [14]。整体对齐为 min(8,2)=2，总长 15 向上取 2 的倍数得 16。故输出 16。"
    },
    {
      id: "cq-152",
      chapter: "结构体/联合体/枚举/内存对齐",
      difficulty: "难题",
      stem: "在 64 位常见系统（默认对齐，char 1B、short 2B、int 4B）下，sizeof(struct B) 的值为？",
      code: `struct A {
    char x;
    int y;
};
struct B {
    char c;
    struct A a;
    short s;
};`,
      options: [
        "A. 11",
        "B. 12",
        "C. 20",
        "D. 16"
      ],
      answer: 3,
      explanation: "先算 struct A：x 占 [0]，补 [1..3]，y 占 [4..7]，故 size=8，最大基本对齐值=4。再算 struct B：c 占 [0]；a 按 4 字节对齐，补 [1..3]，占 [4..11]；s 占 [12..13]。B 的最大对齐值为 4，总长 14 向上取 4 的倍数得 16。故输出 16。"
    },
    {
      id: "cq-153",
      chapter: "结构体/联合体/枚举/内存对齐",
      difficulty: "中等",
      stem: "在 64 位默认对齐（char 1B、int 4B、double 8B）下，将结构体 struct S1 { char a; double b; char c; int d; }; 重排成员顺序为 struct S2 { double b; int d; char a; char c; };，sizeof(S1) 与 sizeof(S2) 分别是？",
      code: "",
      options: [
        "A. 24 和 16",
        "B. 24 和 24",
        "C. 32 和 16",
        "D. 16 和 16"
      ],
      answer: 0,
      explanation: "S1：a[0]+填7B+b[8..15]+c[16]+填3B+d[20..23] → 24 字节；S2 按对齐值降序重排：b[0..7]+d[8..11]+a[12]+c[13]+尾填2B → 16 字节！通过重排直接节省 1/3 内存。"
    },
    {
      id: "cq-154",
      chapter: "结构体/联合体/枚举/内存对齐",
      difficulty: "中等",
      stem: "在 64 位默认对齐（char 1B、short 2B、int 4B、double 8B）下，结构体 struct Raw { char a; double b; char c; int d; short e; }; 经最优成员重排后，最小可能占用的字节数是？",
      code: "",
      options: [
        "A. 32",
        "B. 24",
        "C. 16",
        "D. 18"
      ],
      answer: 2,
      explanation: "原结构体 Raw 占 32 字节（a[0]+7B+b[8..15]+c[16]+3B+d[20..23]+e[24..25]+6B）。按成员对齐值从大到小重排为 { double b; int d; short e; char a; char c; }：8 + 4 + 2 + 1 + 1 = 16 字节，零内部填充且恰为 8 的倍数！故最小为 16。"
    },
    {
      id: "cq-155",
      chapter: "结构体/联合体/枚举/内存对齐",
      difficulty: "中等",
      stem: "在小端模式（short 占 2B、unsigned char 占 1B）下，运行以下 C 语言程序段后的输出结果是？",
      code: `union Data {
    unsigned short s;
    unsigned char b[2];
};
union Data u;
u.s = 0x0102;
u.b[0] = 0x0A;
printf("0x%04X\\n", u.s);`,
      options: [
        "A. 0x0A02",
        "B. 0x010A",
        "C. 0x0A01",
        "D. 0x020A"
      ],
      answer: 1,
      explanation: "小端模式下低字节存低地址：u.s = 0x0102 写入后，b[0] = 0x02（低字节）、b[1] = 0x01（高字节）。随后 u.b[0] = 0x0A 覆盖了低字节，内存变为 b[0]=0x0A、b[1]=0x01，读回 u.s 即为 0x010A。故输出 0x010A。"
    },
    {
      id: "cq-156",
      chapter: "结构体/联合体/枚举/内存对齐",
      difficulty: "基础",
      stem: "某台大端模式（Big-Endian）机器上，将 32 位无符号整数 0x1A2B3C4D 存入起始地址为 0x2000 的内存单元，则地址 0x2000 ~ 0x2003 依次存放的字节值是？",
      code: "",
      options: [
        "A. 4D 3C 2B 1A",
        "B. 2B 1A 4D 3C",
        "C. 3C 4D 1A 2B",
        "D. 1A 2B 3C 4D"
      ],
      answer: 3,
      explanation: "大端模式（网络字节序）将最高有效字节（MSB，0x1A）存放在最低内存地址（0x2000），依次向高地址存放 1A、2B、3C、4D；小端模式则相反（4D 3C 2B 1A）。故 D 正确。"
    },
    {
      id: "cq-157",
      chapter: "结构体/联合体/枚举/内存对齐",
      difficulty: "基础",
      stem: "运行以下 C 语言程序段后，输出结果是？",
      code: `enum Status { ERR = -2, WARN, OK = 0, DONE };
printf("%d %d %d\\n", WARN, OK, DONE);`,
      options: [
        "A. -1 0 0",
        "B. 0 0 1",
        "C. -1 0 1",
        "D. 编译报错，枚举值不能为负数"
      ],
      answer: 2,
      explanation: "C 语言枚举常量允许显式赋负值，也允许不同枚举常量取相同值；未显式赋值的成员在前一项基础上加 1。ERR=-2，则 WARN=-1；OK=0，则 DONE=1。故输出 -1 0 1。"
    },
    {
      id: "cq-158",
      chapter: "结构体/联合体/枚举/内存对齐",
      difficulty: "基础",
      stem: "定义链表结点结构体时，为什么成员指针必须写成 struct Node *next; 而不能直接写成 struct Node next;？",
      code: `struct Node {
    int val;
    struct Node *next; // 若改为 struct Node next; 会编译失败
};`,
      options: [
        "A. 若直接包含自身值成员，结构体大小将无限递归无法确定；而指针大小在编译期固定（如 64 位下 8B），允许指向不完整类型",
        "B. C 语言语法禁止结构体内部包含任何其他结构体类型成员",
        "C. struct Node next; 只能在栈上分配，无法用 malloc 分配",
        "D. 指针访问成员比直接访问成员更快，编译器因此强制要求使用指针"
      ],
      answer: 0,
      explanation: "结构体定义尚未结束时 struct Node 属于不完整类型（incomplete type），若直接包含 struct Node next; 会导致无限嵌套、体积无穷大；而指向不完整类型的指针大小是确定的，因此自引用结构体必须使用指针成员。故 A 正确。"
    },
    {
      id: "cq-159",
      chapter: "结构体/联合体/枚举/内存对齐",
      difficulty: "基础",
      stem: "在 C99/C11 标准下，运行以下 C 语言程序段后的输出结果是？",
      code: `struct Pt { int x; int y; int z; };
struct Pt p = { .z = 9, .x = 4 };
printf("%d %d %d\\n", p.x, p.y, p.z);`,
      options: [
        "A. 9 0 4",
        "B. 4 0 9",
        "C. 4 垃圾值 9",
        "D. 编译报错，必须按成员声明顺序初始化"
      ],
      answer: 1,
      explanation: "C99 指定初始化器允许按成员名乱序初始化结构体，且所有未显式指定的成员一律自动初始化为 0。因此 p.x=4、p.y=0、p.z=9，输出 4 0 9。"
    },
    {
      id: "cq-160",
      chapter: "结构体/联合体/枚举/内存对齐",
      difficulty: "难题",
      stem: "运行以下包含无符号位域的 C 语言程序段后，输出结果是？",
      code: `struct Reg {
    unsigned int low : 4;
    unsigned int high : 4;
};
struct Reg r = {0};
r.low = 15;
r.low += 2;
r.high = 7;
printf("%u %u\\n", r.low, r.high);`,
      options: [
        "A. 17 7",
        "B. 15 7",
        "C. 0 7",
        "D. 1 7"
      ],
      answer: 3,
      explanation: "4 位无符号位域能表示的范围为 0 ~ 15（模 16）。r.low = 15 再加 2 得 17，按低 4 位截断 17 & 0xF = 1，且不会溢出污染相邻位域 r.high（仍为 7）。故输出 1 7。"
    },
    {
      id: "cq-161",
      chapter: "动态内存管理与链表",
      difficulty: "中等",
      stem: "要安全释放无头结点单链表 head 的全部节点，下列哪段代码完全正确且不存在释放后使用（Use-After-Free）缺陷？",
      code: "",
      options: [
        "A. for (Node *p = head; p != NULL; p = p->next) free(p);",
        "B. while (head != NULL) { free(head); head = head->next; }",
        "C. while (head != NULL) { Node *nxt = head->next; free(head); head = nxt; }",
        "D. free(head); head = NULL;"
      ],
      answer: 2,
      explanation: "A 与 B 都在 free(p) / free(head) 之后再去读取已释放节点内存中的 next 指针，属于严重的 Use-After-Free 未定义行为！D 仅释放了首节点，其余节点全部内存泄漏；唯有 C 先暂存 nxt = head->next 再释放当前节点，完全安全。"
    },
    {
      id: "cq-162",
      chapter: "动态内存管理与链表",
      difficulty: "基础",
      stem: "下列代码片段中，一定会造成堆内存泄漏（Memory Leak）的是？",
      code: `int f(int flag) {
    int *p = (int *)malloc(100 * sizeof(int));
    if (!p) return -1;
    if (flag == 0) return 0; // 注意此处！
    free(p);
    return 1;
}`,
      options: [
        "A. 当 flag == 0 时提前 return，未释放已申请的堆内存 p，导致内存泄漏",
        "B. 当 flag == 1 时会造成内存泄漏",
        "C. 函数返回时栈帧销毁会自动释放 p 指向的堆内存，不存在泄漏",
        "D. 仅当 malloc 返回 NULL 时会造成内存泄漏"
      ],
      answer: 0,
      explanation: "当 flag == 0 时函数直接 return 0，跳过了后面的 free(p)，且局部变量 p 随栈帧销毁导致该块堆内存地址永久丢失，形成典型的异常分支内存泄漏。正确做法是在提前 return 前先执行 free(p)。故 A 正确。"
    },
    {
      id: "cq-163",
      chapter: "动态内存管理与链表",
      difficulty: "中等",
      stem: "对初始为空的单链表依次用“头插法”插入整数 10、20、30，再从表头向表尾遍历打印，输出结果是？",
      code: `Node *head = NULL;
int vals[3] = {10, 20, 30};
for (int i = 0; i < 3; i++) {
    Node *p = (Node *)malloc(sizeof(Node));
    p->val = vals[i];
    p->next = head;
    head = p;
}
for (Node *cur = head; cur; cur = cur->next) printf("%d ", cur->val);`,
      options: [
        "A. 10 20 30 ",
        "B. 30 20 10 ",
        "C. 10 30 20 ",
        "D. 30 10 20 "
      ],
      answer: 1,
      explanation: "头插法每次都将新节点挂在链表最前端（p->next = head; head = p;），因此链表逻辑顺序与插入顺序恰好相反：插入 10 → [10]，插入 20 → [20,10]，插入 30 → [30,20,10]。故输出 30 20 10 。"
    },
    {
      id: "cq-164",
      chapter: "动态内存管理与链表",
      difficulty: "中等",
      stem: "使用三指针迭代法原地反转无头结点单链表时，循环体内的四条核心语句的正确执行顺序是？",
      code: `Node *prev = NULL, *cur = head;
while (cur != NULL) {
    // ① cur->next = prev;
    // ② Node *nxt = cur->next;
    // ③ cur = nxt;
    // ④ prev = cur;
}`,
      options: [
        "A. ① → ② → ③ → ④",
        "B. ② → ④ → ① → ③",
        "C. ① → ④ → ② → ③",
        "D. ② → ① → ④ → ③"
      ],
      answer: 3,
      explanation: "反转指针方向前必须先保存后继节点：② 先记下 nxt = cur->next 防止断链；① 再翻转 cur->next = prev；④ 再让 prev 前移到 cur；③ 最后让 cur 前移到 nxt。循环结束时 prev 即为新表头。故顺序为 ② → ① → ④ → ③。"
    },
    {
      id: "cq-165",
      chapter: "动态内存管理与链表",
      difficulty: "中等",
      stem: "用快慢指针一趟遍历找单链表中间节点时，循环条件写成 while (fast != NULL && fast->next != NULL)，若把两个子条件颠倒为 while (fast->next != NULL && fast != NULL)，会有什么后果？",
      code: "",
      options: [
        "A. 当链表为空或节点数为偶数（fast 最终走到 NULL）时，会先解引用 NULL->next 引发段错误崩溃",
        "B. 逻辑完全等价，没有任何区别",
        "C. 只会导致多循环一次，不会崩溃",
        "D. 编译期会直接报错禁止该写法"
      ],
      answer: 0,
      explanation: "&& 从左向右求值并短路。必须先判断 fast != NULL 保证指针非空，才能安全访问 fast->next；一旦写反，当 fast == NULL 时会直接解引用空指针触发段错误（Segmentation Fault）。故 A 正确。"
    },
    {
      id: "cq-166",
      chapter: "动态内存管理与链表",
      difficulty: "中等",
      stem: "动态分配一个 rows×cols 的二维整型数组（采用 int **m 逐行 malloc），使用完毕后正确的释放顺序是？",
      code: `int **m = (int **)malloc(rows * sizeof(int *));
for (int i = 0; i < rows; i++) {
    m[i] = (int *)malloc(cols * sizeof(int));
}`,
      options: [
        "A. 只需调用一次 free(m); 即可自动释放所有行",
        "B. 先 free(m); 再循环 free(m[i]);",
        "C. 先循环释放每一行 free(m[i]);（i 从 0 到 rows-1），最后再释放行指针数组 free(m); 并置 m = NULL",
        "D. 用 realloc(m, 0) 即可自动递归释放全部二维内存"
      ],
      answer: 2,
      explanation: "动态内存释放必须遵循与分配相反的由内向外顺序：先释放各行数据块 m[i]，再释放存放行指针的外层数组 m；若先 free(m) 再访问 m[i] 属于 Use-After-Free，若只 free(m) 则全部 rows 块行内存泄漏。故 C 正确。"
    },
    {
      id: "cq-167",
      chapter: "动态内存管理与链表",
      difficulty: "基础",
      stem: "关于 malloc(n * sizeof(int)) 与 calloc(n, sizeof(int)) 的对比，下列说法正确的是？",
      code: "",
      options: [
        "A. malloc 会把申请的内存全部置 0，calloc 不会清零",
        "B. calloc 会将分配的内存全部清零，且两参数形式通常会在内部检查 n * size 乘法是否溢出",
        "C. calloc 申请的内存不需要调用 free 释放",
        "D. calloc 只能用于分配结构体数组，不能用于基本类型数组"
      ],
      answer: 1,
      explanation: "calloc(count, size) 除将分配的整块内存初始化为全 0 外，还接受元素个数与单元素大小两个参数，标准库实现会在内部检测乘法溢出以防分配过小缓冲区；其返回的堆内存同样必须用 free 释放。故 B 正确。"
    },
    {
      id: "cq-168",
      chapter: "动态内存管理与链表",
      difficulty: "基础",
      stem: "下列四种指针使用情形中，不会产生野指针或悬垂指针（Dangling Pointer）的是？",
      code: "",
      options: [
        "A. 局部指针变量声明 int *p; 未初始化就直接执行 *p = 10;",
        "B. 执行 free(p); 后未将 p 置为 NULL，随后继续访问 *p",
        "C. 函数内部定义普通局部数组 char buf[32]; 并 return buf;",
        "D. 在堆上通过 malloc 申请内存并返回其指针，主调函数判空使用后执行 free(p); p = NULL;"
      ],
      answer: 3,
      explanation: "野指针/悬垂指针的三大典型来源正是 A（未初始化）、B（free 后未置空继续访问）、C（返回已销毁栈帧中的局部变量地址）。D 在堆上分配并在使用完毕后释放且置 NULL，完全安全。"
    },
    {
      id: "cq-169",
      chapter: "动态内存管理与链表",
      difficulty: "中等",
      stem: "运行以下调用 memmove 的 C 语言程序段后，输出结果是？",
      code: `char buf[16] = "abcdef";
memmove(buf + 2, buf, 4);
printf("%s\\n", buf);`,
      options: [
        "A. abcdab",
        "B. ababab",
        "C. ababcd",
        "D. cdefef"
      ],
      answer: 2,
      explanation: "memmove 支持源区间与目标区间重叠。源区间 buf[0..3] 为 \"abcd\"，搬移到目标区间 buf[2..5] 覆盖原 \"cdef\"，且 buf[6] 仍为 '\\0'。因此 buf[0..5] 变为 'a','b','a','b','c','d'，即 \"ababcd\"。故输出 ababcd。"
    },
    {
      id: "cq-170",
      chapter: "动态内存管理与链表",
      difficulty: "基础",
      stem: "若要动态分配堆内存完整复制一个以 '\\0' 结尾的字符串 const char *src，以下哪种申请字节数的写法才是正确的？",
      code: "",
      options: [
        "A. char *dst = (char *)malloc(strlen(src) + 1); if (dst) strcpy(dst, src);",
        "B. char *dst = (char *)malloc(strlen(src)); if (dst) strcpy(dst, src);",
        "C. char *dst = (char *)malloc(sizeof(src)); if (dst) strcpy(dst, src);",
        "D. char *dst = (char *)malloc(strlen(src) - 1); if (dst) strcpy(dst, src);"
      ],
      answer: 0,
      explanation: "strlen(src) 不包含末尾的空字符 '\\0'，而 strcpy 会把 '\\0' 一并写入目标内存。若只分配 strlen(src) 字节（B 项），写入 '\\0' 时会发生经典的 Off-by-one 堆缓冲区溢出；C 项 sizeof(src) 只是指针大小（8 字节）。必须分配 strlen(src) + 1 字节。故 A 正确。"
    },
    {
      id: "cq-171",
      chapter: "文件 I/O",
      difficulty: "基础",
      stem: "关于 fopen 打开模式的对比，下列说法完全正确的是？",
      code: "",
      options: [
        "A. 以 \"r\" 模式打开不存在的文件时，会自动创建一个新的空文件",
        "B. 以 \"a\" 模式打开已存在的文件时，会先清空原有全部内容再写入",
        "C. 以 \"r+\" 模式打开不存在的文件时，会自动创建该文件",
        "D. 以 \"a\" 模式打开文件时，若文件不存在则创建新文件，若已存在则保留原内容并将写入数据追加到文件末尾"
      ],
      answer: 3,
      explanation: "\"r\" 与 \"r+\" 均要求文件必须已存在，否则返回 NULL（A、C 错）；\"w\"/\"w+\" 会截断清空已有文件；\"a\"/\"a+\"（追加模式）在文件不存在时自动创建，存在时保留原内容且所有写操作总追加在末尾（B 错，D 对）。"
    },
    {
      id: "cq-172",
      chapter: "文件 I/O",
      difficulty: "中等",
      stem: "在 Windows 环境下读写包含结构体或整型数组原始字节的数据文件时，fopen 必须加上 'b'（如 \"rb\" / \"wb\"）的最主要原因是？",
      code: "",
      options: [
        "A. 不加 'b' 时 fread 和 fwrite 函数会直接编译报错",
        "B. 文本模式下标准库会自动在 '\\n' 与 \"\\r\\n\" 之间做换行符转换（且可能把 0x1A 视为文件尾），会破坏二进制数据的原始字节与长度",
        "C. 加上 'b' 后文件读写速度一定恰好提升 8 倍",
        "D. 文本模式只能读写 ASCII 字母，绝对不能写入任何数字字符"
      ],
      answer: 1,
      explanation: "在 Windows 等系统中，文本模式会将写入的 0x0A（'\\n'）转换为 0x0D 0x0A（\"\\r\\n\"），读取时再反向转换，还会将 0x1A（Ctrl+Z）误判为 EOF。二进制结构体里完全可能出现 0x0A 或 0x1A 字节，因此必须用二进制模式 \"rb\"/\"wb\" 保证按原始字节精确读写。故 B 正确。"
    },
    {
      id: "cq-173",
      chapter: "文件 I/O",
      difficulty: "中等",
      stem: "要逐行读取文本文件 fp 中的所有内容并统计行数，下列循环控制写法最规范且不会在末尾多计数一次的是？",
      code: "",
      options: [
        "A. while (fgets(buf, sizeof(buf), fp) != NULL) { lines++; }",
        "B. while (!feof(fp)) { fgets(buf, sizeof(buf), fp); lines++; }",
        "C. do { fgets(buf, sizeof(buf), fp); lines++; } while (!feof(fp));",
        "D. while (ftell(fp) != EOF) { fgets(buf, sizeof(buf), fp); lines++; }"
      ],
      answer: 0,
      explanation: "feof(fp) 仅在一次读操作“尝试越过文件末尾并失败之后”才被置位！因此 B、C 先判 !feof(fp) 再读，会在读完最后一行后多进入一次循环导致 lines 多算 1 次并重复处理旧 buf；正确做法是直接判断读函数本身的返回值（fgets != NULL / fscanf == k / fgetc != EOF）。故 A 正确。"
    },
    {
      id: "cq-174",
      chapter: "文件 I/O",
      difficulty: "基础",
      stem: "关于 fseek(fp, offset, origin) 的第三个参数 origin 的三个标准宏常量，下列含义对应完全正确的是？",
      code: "",
      options: [
        "A. SEEK_SET 表示文件末尾，SEEK_CUR 表示文件开头，SEEK_END 表示当前位置",
        "B. SEEK_SET 表示当前位置，SEEK_CUR 表示文件开头，SEEK_END 表示文件末尾",
        "C. SEEK_SET 表示文件开头，SEEK_CUR 表示当前位置，SEEK_END 表示文件末尾",
        "D. 三个常量分别固定代表向前移动 1、2、4 字节"
      ],
      answer: 2,
      explanation: "标准库 <stdio.h> 定义了三个定位基准：SEEK_SET（文件开头，通常为 0）、SEEK_CUR（当前文件位置指示器，通常为 1）、SEEK_END（文件末尾，通常为 2）。故 C 正确。"
    },
    {
      id: "cq-175",
      chapter: "文件 I/O",
      difficulty: "基础",
      stem: "文本文件 data.txt 中仅有内容 \"10 20\"，打开文件 fp 后执行 int a = 0, b = 0, c = 0; int ret = fscanf(fp, \"%d %d %d\", &a, &b, &c);，则 ret 的值是？",
      code: "",
      options: [
        "A. 3",
        "B. 5",
        "C. EOF (-1)",
        "D. 2"
      ],
      answer: 3,
      explanation: "fscanf 的返回值是“成功匹配并赋值的输入项个数”（若在匹配任何项之前就遇到文件末尾或输入错误才返回 EOF）。文件中只有两个整数 10 和 20，成功赋值给 a 和 b，读取 c 时到达文件尾，因此 ret == 2。故 D 正确。"
    },
    {
      id: "cq-176",
      chapter: "文件 I/O",
      difficulty: "基础",
      stem: "使用 fgetc(fin) 与 fputc(ch, fout) 逐字节拷贝任意二进制文件（包含 0x00 和 0xFF 字节）时，下列核心循环写法正确的是？",
      code: "",
      options: [
        "A. char ch; while ((ch = fgetc(fin)) != EOF) fputc(ch, fout);",
        "B. int ch; while ((ch = fgetc(fin)) != EOF) fputc(ch, fout);",
        "C. char ch; while ((ch = fgetc(fin)) != '\\0') fputc(ch, fout);",
        "D. int ch; while (!feof(fin)) fputc(fgetc(fin), fout);"
      ],
      answer: 1,
      explanation: "fgetc 返回 int（0~255 或 EOF=-1），必须用 int ch 接收以免把正常字节 0xFF 误判为 EOF（A 错）；二进制文件含 0x00 字节不能用 '\\0' 终止（C 错）；while (!feof(fin)) 会把最后的 EOF 写入文件导致多出一个 0xFF 字节（D 错）。故 B 正确。"
    },
    {
      id: "cq-177",
      chapter: "文件 I/O",
      difficulty: "中等",
      stem: "关于输出流缓冲与 fflush / fclose 的作用，下列说法正确的是？",
      code: "",
      options: [
        "A. 对输出文件流调用 fclose(fp) 时会直接丢弃缓冲区中尚未写入磁盘的数据",
        "B. 调用 fprintf 写入文件后，若不手动调用 fflush，即使正常 fclose 数据也不会落盘",
        "C. 对输出流调用 fflush(fp) 可立即将用户态缓冲区数据刷新到底层；调用 fclose(fp) 也会自动刷新输出缓冲区并释放文件资源",
        "D. 标准 C 规定 fflush(stdin) 是清空键盘输入缓冲区的唯一标准方法"
      ],
      answer: 2,
      explanation: "C 标准规定：fflush 对输出流（或最近操作为写的更新流）会立即将未写入的缓冲数据刷新到底层文件；fclose 在关闭文件前同样会自动刷新输出缓冲区。而 fflush(stdin) 在标准 C 中属于未定义行为。故 C 正确。"
    },
    {
      id: "cq-178",
      chapter: "文件 I/O",
      difficulty: "中等",
      stem: "关于 C 语言三个预定义标准流 stdin、stdout、stderr 的缓冲特性，下列说法正确的是？",
      code: "",
      options: [
        "A. stderr 默认无缓冲（立即输出，便于程序崩溃前仍能看到报错信息），stdout 连接终端时通常为行缓冲",
        "B. stderr 与 stdout 默认均为全缓冲，必须满 4KB 才会显示在屏幕上",
        "C. 使用 printf 输出的信息默认发往 stderr，perror 输出的信息默认发往 stdout",
        "D. 程序退出前必须手动调用 fclose(stdin) 与 fclose(stdout)，否则编译报错"
      ],
      answer: 0,
      explanation: "C 标准规定 stderr 初始时不是全缓冲的（通常无缓冲），确保错误信息无需等待换行或缓冲区满就能立即显示；stdout 指向交互终端时通常为行缓冲（遇 '\\n' 刷新），重定向到文件时变为全缓冲。故 A 正确。"
    },
    {
      id: "cq-179",
      chapter: "文件 I/O",
      difficulty: "中等",
      stem: "一个二进制文件中连续存放了 100 条 struct Record 记录（下标从 0 开始），已以 \"rb+\" 模式打开为 fp。若要直接定位并覆盖修改第 k 条记录（0 ≤ k < 100），正确的定位语句是？",
      code: "",
      options: [
        "A. fseek(fp, k, SEEK_SET);",
        "B. fseek(fp, (k + 1) * sizeof(struct Record), SEEK_SET);",
        "C. fseek(fp, (long)(k * sizeof(struct Record)), SEEK_END);",
        "D. fseek(fp, (long)(k * sizeof(struct Record)), SEEK_SET);"
      ],
      answer: 3,
      explanation: "第 k 条记录（0-indexed）距离文件开头（SEEK_SET）恰好偏移 k 个结构体大小，即 k * sizeof(struct Record) 字节。定位后再调用 fwrite(&rec, sizeof(struct Record), 1, fp) 即可原地覆盖该条记录。故 D 正确。"
    },
    {
      id: "cq-180",
      chapter: "文件 I/O",
      difficulty: "基础",
      stem: "关于 <stdio.h> 中的文件错误检查函数 ferror(fp) 与 clearerr(fp)，下列说法正确的是？",
      code: "",
      options: [
        "A. ferror(fp) 用于删除发生读写错误的磁盘文件",
        "B. ferror(fp) 用于检测流 fp 是否发生读写错误（非 0 表示有错），clearerr(fp) 用于同时清除该流的文件尾标志与错误标志",
        "C. 一旦 feof(fp) 变为真，即使调用 fseek 或 clearerr 也永远无法清除该标志",
        "D. ferror(fp) 返回 0 表示文件发生了严重错误"
      ],
      answer: 1,
      explanation: "ferror(fp) 在流发生读写错误时返回非零值，无错误返回 0；clearerr(fp) 清除指定流的 EOF 标志与错误标志（fseek/rewind 成功后也会清除 EOF 标志）。故 B 正确。"
    },
    {
      id: "cq-181",
      chapter: "预处理与宏",
      difficulty: "基础",
      stem: "在 C 语言头文件 utils.h 中编写如下条件编译结构（头文件守卫），它的核心作用是？",
      code: `#ifndef UTILS_H
#define UTILS_H
struct Point { int x; int y; };
#endif`,
      options: [
        "A. 防止同一源文件直接或间接多次 #include \"utils.h\" 时导致结构体、typedef 等重复定义报错",
        "B. 加密头文件内容，阻止其他源文件查看结构体成员",
        "C. 强制编译器把 struct Point 分配在只读内存区",
        "D. 自动将 utils.c 编译并链接到当前程序中"
      ],
      answer: 0,
      explanation: "头文件守卫（Include Guard）利用条件编译：首次包含时 UTILS_H 未定义，进入块内定义 UTILS_H 并展开内容；同一翻译单元再次间接包含时 #ifndef 为假，整个头文件被跳过，从而避免重复定义错误。故 A 正确。"
    },
    {
      id: "cq-182",
      chapter: "预处理与宏",
      difficulty: "难题",
      stem: "在工程中编写包含多条语句的宏时，为什么标准规范要求写成 #define SWAP_INC(a, b) do { (a)++; (b)++; } while (0) 而不是直接用大括号 { (a)++; (b)++; }？",
      code: `// 若写成 #define SWAP_INC(a, b) { (a)++; (b)++; }
if (cond)
    SWAP_INC(x, y);
else
    z = 0;`,
      options: [
        "A. 因为 C 语言语法规定宏定义体内禁止出现大括号",
        "B. do { ... } while (0) 会让循环体自动执行 2 次",
        "C. 若只用 { ... }，调用处 SWAP_INC(x, y); 展开后会在 } 后面多出一个空语句分号 ;，导致紧随其后的 else 找不到配对的 if 而编译报错",
        "D. do { ... } while (0) 可以让宏获得独立的返回值"
      ],
      answer: 2,
      explanation: "如果宏体是 { (a)++; (b)++; }，那么 if (cond) SWAP_INC(x, y); else z = 0; 展开为 if (cond) { (x)++; (y)++; }; else z = 0;，右花括号后的分号结束了整个 if 语句，导致 else 成为语法错误！用 do { ... } while (0)（末尾不加分号）恰好吞掉调用处的分号，使其表现如单条语句。故 C 正确。"
    },
    {
      id: "cq-183",
      chapter: "预处理与宏",
      difficulty: "中等",
      stem: "运行以下包含带参宏的 C 语言程序后，输出结果是？",
      code: `#define DOUBLE_VAL(x) ((x) + (x))
int main(void) {
    int a = 2;
    int r = DOUBLE_VAL(a + 1);
    printf("%d %d\\n", r, DOUBLE_VAL(3) * 2);
    return 0;
}`,
      options: [
        "A. 5 12",
        "B. 6 12",
        "C. 6 9",
        "D. 5 9"
      ],
      answer: 1,
      explanation: "该宏对形参与整体都加了括号：DOUBLE_VAL(a + 1) 展开为 ((a + 1) + (a + 1)) = 3 + 3 = 6；DOUBLE_VAL(3) * 2 展开为 ((3) + (3)) * 2 = 12。注意：即便如此，若传入带副作用的实参如 DOUBLE_VAL(a++) 仍会因求值两次而出错。故输出 6 12。"
    },
    {
      id: "cq-184",
      chapter: "预处理与宏",
      difficulty: "难题",
      stem: "已知 typedef char* PSTR_T; 与 #define PSTR_M char*，对比声明 const PSTR_T p1 = s; 与 const PSTR_M p2 = s;，下列说法正确的是？",
      code: "",
      options: [
        "A. p1 和 p2 的类型完全相同，均为指向常量字符的指针 const char *",
        "B. p1 和 p2 的类型完全相同，均为指针本身不可改的 char *const",
        "C. p1 为 const char *，p2 为 char *const",
        "D. p1 为 char *const（指针本身只读），而 p2 展开为 const char *p2（指向的内容只读）"
      ],
      answer: 3,
      explanation: "typedef 定义的 PSTR_T 是一个不可拆分的整体指针类型，const 修饰整个类型即“常量指针” char *const p1；而 #define 仅做文本替换，const PSTR_M p2 展开为 const char* p2，const 落在 * 左侧，表示指向常量字符的指针！这是 typedef 与 #define 最经典的深层差异之一。故 D 正确。"
    },
    {
      id: "cq-185",
      chapter: "预处理与宏",
      difficulty: "基础",
      stem: "若在程序开头误写了带分号的宏定义 #define N 10;，随后编写代码 int a = N + 5;，在编译预处理阶段展开后会导致什么结果？",
      code: `#define N 10;
int a = N + 5;`,
      options: [
        "A. 展开为 int a = 10; + 5;，其中 + 5 变为独立的无用表达式语句（甚至在某些上下文如数组维度 int arr[N]; 中直接编译报错）",
        "B. 预处理器会自动识别并删除宏定义末尾多余的分号，a 正常等于 15",
        "C. a 的值变为 15，且不会产生任何语法或语义差异",
        "D. 只有 #define 宏末尾必须加分号，不加分号才会报错"
      ],
      answer: 0,
      explanation: "#define 纯文本替换会把分号原封不动带入代码中：int a = N + 5; 变成两条语句 int a = 10; 和 + 5;，导致 a 错变为 10；在 int arr[N]; 或 if (x == N) 中更会直接触发语法错误！牢记宏定义末尾不要加分号。故 A 正确。"
    },
    {
      id: "cq-186",
      chapter: "预处理与宏",
      difficulty: "基础",
      stem: "在 C99/C11 调试日志宏中常使用 __FILE__、__LINE__ 与 __func__，关于它们的说法正确的是？",
      code: "",
      options: [
        "A. 三者都需要在程序开头 #include <debug.h> 才能使用",
        "B. __LINE__ 是字符串字面量，__FILE__ 是整数常量",
        "C. __FILE__ 展开为当前源文件名字符串，__LINE__ 展开为当前行号整数，__func__ 是函数内预定义的静态字符数组（当前函数名）",
        "D. 它们的值都是在程序运行期由操作系统动态扫描硬盘计算出来的"
      ],
      answer: 2,
      explanation: "__FILE__（字符串字面量）和 __LINE__（十进制整型常量）是标准预定义宏；__func__ 是 C99 引入的预定义标识符（static const char __func__[]），保存所在函数名，均在编译阶段确定，无需包含特殊头文件。故 C 正确。"
    },
    {
      id: "cq-187",
      chapter: "预处理与宏",
      difficulty: "中等",
      stem: "运行以下包含 #undef 的 C 语言程序后，输出结果是？",
      code: `#define K 10
int main(void) {
    int a = K;
#undef K
#define K 25
    int b = K;
    printf("%d %d\\n", a, b);
    return 0;
}`,
      options: [
        "A. 25 25",
        "B. 10 10",
        "C. 编译报错，宏 K 不能被重新定义",
        "D. 10 25"
      ],
      answer: 3,
      explanation: "预处理器从上到下顺序扫描：int a = K; 处 K 为 10；随后 #undef K 取消了旧宏定义，#define K 25 重新定义了新值，因此 int b = K; 处展开为 25。故输出 10 25。"
    },
    {
      id: "cq-188",
      chapter: "预处理与宏",
      difficulty: "基础",
      stem: "运行以下 C 语言程序后，输出结果是？",
      code: `#define ADD(a, b) a + b
int main(void) {
    printf("%d\\n", 2 * ADD(3, 4) * 5);
    return 0;
}`,
      options: [
        "A. 70",
        "B. 26",
        "C. 35",
        "D. 38"
      ],
      answer: 1,
      explanation: "宏体未加外层括号，直接文本替换为 2 * 3 + 4 * 5。由于乘法 * 优先级高于加法 +，先算 2 * 3 = 6 和 4 * 5 = 20，再相加得 26（而非期望的 2 * 7 * 5 = 70）。故输出 26。"
    },
    {
      id: "cq-189",
      chapter: "预处理与宏",
      difficulty: "中等",
      stem: "在条件编译指令中，若希望仅当宏 A 已定义且宏 B 未定义时才编译某段代码，最规范的写法是？",
      code: "",
      options: [
        "A. #if defined(A) && !defined(B)",
        "B. #ifdef A && !B",
        "C. #if A && !B（即使 A 定义为空宏 #define A 也适用）",
        "D. #ifndef B && #ifdef A"
      ],
      answer: 0,
      explanation: "#ifdef 只能接单个宏名，不支持逻辑组合（B、D 语法错）；若 A 是空宏 #define A，写 #if A 会因缺少表达式报错（C 错）；唯有 #if defined(A) && !defined(B) 支持任意逻辑组合且对空宏完全安全。故 A 正确。"
    },
    {
      id: "cq-190",
      chapter: "预处理与宏",
      difficulty: "基础",
      stem: "关于预处理指令 #error 的作用，下列说法正确的是？",
      code: `#if __STDC_VERSION__ < 199901L
#error "Require C99 or later"
#endif`,
      options: [
        "A. 在程序运行期向 stderr 打印一条错误消息后继续运行",
        "B. 用于捕获运行期的除零异常",
        "C. 在预处理阶段主动终止编译并输出指定报错信息，常用于检查平台、编译器或 C 标准版本要求",
        "D. 自动修复源文件中的语法错误"
      ],
      answer: 2,
      explanation: "#error 是标准 C 预处理指令，当条件编译分支命中 #error 时，预处理器会立刻发出诊断错误信息并中止编译过程，常用于强制校验环境宏或 C 标准版本。故 C 正确。"
    },
    {
      id: "cq-191",
      chapter: "经典算法与综合读程序写结果",
      difficulty: "基础",
      stem: "关于二分查找（Binary Search）的前提条件、时间复杂度及防溢出中点计算公式，下列说法完全正确的是？",
      code: "",
      options: [
        "A. 可直接用于无序链表，时间复杂度 O(log n)，中点写 mid = (l + r) / 2 绝不会溢出",
        "B. 要求待查序列有序且支持随机访问（如数组），时间复杂度 O(log n)，中点推荐写 mid = l + (r - l) / 2 以防 l + r 整型溢出",
        "C. 时间复杂度为 O(n)，比顺序查找更慢",
        "D. 只能在元素个数为 2 的幂的数组上使用"
      ],
      answer: 1,
      explanation: "二分查找要求数据有序且能 O(1) 随机访问（数组），每轮将搜索区间减半，时间复杂度 O(log n)；当 l 和 r 均很大时 l + r 可能超过 INT_MAX 溢出，写成 l + (r - l) / 2 可彻底避免溢出。故 B 正确。"
    },
    {
      id: "cq-192",
      chapter: "经典算法与综合读程序写结果",
      difficulty: "中等",
      stem: "在闭区间 [l, r]（初始 l = 0, r = n - 1）的二分查找实现中，循环条件与左右边界更新的标准写法是？",
      code: `int l = 0, r = n - 1;
while ( /* ① */ ) {
    int mid = l + (r - l) / 2;
    if (a[mid] == target) return mid;
    else if (a[mid] < target) /* ② */;
    else /* ③ */;
}`,
      options: [
        "A. ① l < r，② l = mid，③ r = mid",
        "B. ① l <= r，② l = mid，③ r = mid - 1",
        "C. ① l < r，② l = mid + 1，③ r = mid - 1",
        "D. ① l <= r，② l = mid + 1，③ r = mid - 1"
      ],
      answer: 3,
      explanation: "闭区间 [l, r] 在 l == r 时仍含 1 个未检元素，因此循环条件必须用 l <= r（若用 l < r 会漏检单元素）；既然 a[mid] != target，mid 必须排除出下一轮区间，更新为 l = mid + 1 与 r = mid - 1（若不加减 1 可能在 l == r 时死循环）。故 D 正确。"
    },
    {
      id: "cq-193",
      chapter: "经典算法与综合读程序写结果",
      difficulty: "基础",
      stem: "关于常见经典排序算法的时间复杂度，下列说法完全正确的是？",
      code: "",
      options: [
        "A. 冒泡排序、选择排序、插入排序的平均时间复杂度均为 O(n log n)",
        "B. 快速排序在最坏情况下（如已有序且总选首元素为枢轴）的时间复杂度仍严格为 O(n log n)",
        "C. 冒泡/选择/插入平均 O(n²)；归并/堆排序最坏与平均均为 O(n log n)；快速排序平均 O(n log n) 但最坏为 O(n²)",
        "D. 归并排序不需要任何额外辅助空间，原地空间复杂度恒为 O(1)"
      ],
      answer: 2,
      explanation: "三大基础排序（冒泡、选择、插入）平均时间复杂度为 O(n²)；归并排序与堆排序最坏和平均均为 O(n log n)（归并数组版需 O(n) 辅助空间）；快速排序平均 O(n log n)，但在最坏退化情形下为 O(n²)。故 C 正确。"
    },
    {
      id: "cq-194",
      chapter: "经典算法与综合读程序写结果",
      difficulty: "基础",
      stem: "排序算法的“稳定性”指相等元素的相对先后次序在排序后保持不变。下列全部属于稳定排序算法的一组是？",
      code: "",
      options: [
        "A. 冒泡排序、直接插入排序、归并排序",
        "B. 快速排序、选择排序、堆排序",
        "C. 冒泡排序、快速排序、归并排序",
        "D. 直接插入排序、希尔排序、选择排序"
      ],
      answer: 0,
      explanation: "牢记不稳定排序经典口诀“快选希堆”（快速排序、选择排序、希尔排序、堆排序均不稳定）；而冒泡排序、直接插入排序、归并排序在标准实现下均保持相等元素的相对顺序，属于稳定排序。故 A 正确。"
    },
    {
      id: "cq-195",
      chapter: "经典算法与综合读程序写结果",
      difficulty: "中等",
      stem: "对数组 {5, 1, 4, 2, 8} 执行一趟标准升序冒泡排序（相邻元素两两比较，前大后小则交换，从下标 0 扫到下标 3）后，数组变为？",
      code: "",
      options: [
        "A. {1, 2, 4, 5, 8}",
        "B. {1, 4, 2, 5, 8}",
        "C. {1, 5, 4, 2, 8}",
        "D. {5, 1, 2, 4, 8}"
      ],
      answer: 1,
      explanation: "追踪第一趟相邻比较交换：① (5,1) 交换 → {1,5,4,2,8}；② (5,4) 交换 → {1,4,5,2,8}；③ (5,2) 交换 → {1,4,2,5,8}；④ (5,8) 不交换。一趟结束最大元素 8 就位，数组为 {1, 4, 2, 5, 8}。补充：加 swapped 标志优化后，冒泡排序在已有序时最好时间复杂度可降至 O(n)。故 B 正确。"
    },
    {
      id: "cq-196",
      chapter: "经典算法与综合读程序写结果",
      difficulty: "中等",
      stem: "已知两个正整数 a、b 及其最大公约数 g = gcd(a, b)，为防止计算最小公倍数 lcm(a, b) 时发生中间乘法溢出，下列写法最安全的是？",
      code: "",
      options: [
        "A. a * b / g",
        "B. (a + b) / g",
        "C. (a * b) % g",
        "D. (a / g) * b"
      ],
      answer: 3,
      explanation: "由于 g 是 a 和 b 的公约数，a 必然能被 g 整除。先做除法 (a / g) 再乘以 b 与 a * b / g 数学上完全等价，但能把中间值大幅缩小 g 倍，有效避免 a * b 超过整型上限产生溢出。故 D 正确。"
    },
    {
      id: "cq-197",
      chapter: "经典算法与综合读程序写结果",
      difficulty: "中等",
      stem: "在试除法判断正整数 n 是否为质数时，循环条件写 for (int i = 2; i <= n / i; i++)，而在埃拉托斯特尼筛法中内层循环从 j = i * i 开始标记合数，关于这两处写法的理由正确的是？",
      code: "",
      options: [
        "A. i <= n / i 等价于 i ≤ √n 且可防止 i * i 整型溢出；埃氏筛从 i * i 开始是因为小于 i * i 且含因子 i 的合数早已被更小的质因子筛去",
        "B. i <= n / i 是因为质数一定能被 n / i 整除",
        "C. 埃氏筛必须从 j = i * i 开始，否则算法结果会漏掉 2 和 3 这两个质数",
        "D. 试除法判质数时，n = 1 会被该循环正确判为质数"
      ],
      answer: 0,
      explanation: "合数 n 必有不超过 √n 的因子，用 i <= n / i 代替 i * i <= n 可避免 n 接近 INT_MAX 时 i * i 溢出；埃氏筛中对质数 i，形如 2i, 3i, ..., (i-1)i 的合数一定含有小于 i 的质因子，早已在之前被标记过，直接从 i * i 开始可显著减少重复标记。注意 n < 2 必须单独特判返回 0（1 不是质数）。故 A 正确。"
    },
    {
      id: "cq-198",
      chapter: "经典算法与综合读程序写结果",
      difficulty: "中等",
      stem: "运行以下双指针原地去重有序数组的 C 语言程序段后，输出结果是？",
      code: `int a[] = {1, 1, 2, 2, 2, 3, 4, 4};
int n = 8, w = 1;
for (int r = 1; r < n; r++) {
    if (a[r] != a[w - 1]) a[w++] = a[r];
}
printf("%d %d %d\\n", w, a[2], a[3]);`,
      options: [
        "A. 4 2 3",
        "B. 3 3 4",
        "C. 4 3 4",
        "D. 5 3 4"
      ],
      answer: 2,
      explanation: "快慢读写双指针在 O(n) 时间、O(1) 空间内原地去除有序数组重复元素：去重后前 w 个元素变为 {1, 2, 3, 4}，新长度 w = 4，因此 a[2] = 3、a[3] = 4。故输出 4 3 4。"
    },
    {
      id: "cq-199",
      chapter: "经典算法与综合读程序写结果",
      difficulty: "中等",
      stem: "运行以下计算汉诺塔移动次数的 C 语言递归程序后，输出结果是？",
      code: `int hanoi_cnt(int n) {
    if (n <= 0) return 0;
    return 2 * hanoi_cnt(n - 1) + 1;
}
int main(void) {
    printf("%d %d\\n", hanoi_cnt(3), hanoi_cnt(5));
    return 0;
}`,
      options: [
        "A. 7 15",
        "B. 7 31",
        "C. 8 32",
        "D. 6 30"
      ],
      answer: 1,
      explanation: "汉诺塔递推式 T(n) = 2T(n - 1) + 1（T(0) = 0），闭式解为 T(n) = 2^n - 1。故 T(3) = 2^3 - 1 = 7，T(5) = 2^5 - 1 = 31。输出 7 31。"
    },
    {
      id: "cq-200",
      chapter: "经典算法与综合读程序写结果",
      difficulty: "难题",
      stem: "运行以下综合了指针偏移、循环与位运算的 C 语言程序后，输出结果是？",
      code: `int a[] = {3, 6, 9, 12, 15};
int *p = a + 4;
int s = 0;
while (p >= a) {
    if ((*p & 1) == 0) s += *p;
    p--;
}
printf("%d\\n", s);`,
      options: [
        "A. 27",
        "B. 45",
        "C. 12",
        "D. 18"
      ],
      answer: 3,
      explanation: "指针 p 从数组末元素 a[4]（15）向前逆序遍历至 a[0]（3）。(*p & 1) == 0 用于判断当前元素是否为偶数：数组中偶数为 6 和 12，其余 3、9、15 均为奇数被跳过。因此 s = 12 + 6 = 18。故输出 18。"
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
    },
    {
      id: "ce-7",
      type: "代码与设计",
      chapter: "经典查找与边界分析",
      title: "非递归二分查找（防溢出中点）与循环不变量边界分析",
      prompt: "给定升序整型数组 a[0..n-1] 与目标值 target：\n（1）编写非递归二分查找函数 int binary_search(const int a[], int n, int target)，找到返回任意匹配下标，未找到返回 -1；\n（2）说明为何计算中点应写成 l + (r - l) / 2 而非 (l + r) / 2，并分析闭区间 [l, r] 写法中 while (l <= r)、l = mid + 1 与 r = mid - 1 三处边界条件若改错会引发什么问题。",
      keywords: ["闭区间 [l, r]", "l + (r - l) / 2 防溢出", "while (l <= r)", "O(log n) 时间复杂度"],
      answer: "1. 非递归二分查找实现：\nint binary_search(const int a[], int n, int target) {\n    int l = 0, r = n - 1;\n    while (l <= r) {\n        int mid = l + (r - l) / 2; // 防止 l + r 超过 INT_MAX 溢出\n        if (a[mid] == target) return mid;\n        else if (a[mid] < target) l = mid + 1;\n        else r = mid - 1;\n    }\n    return -1;\n}\n\n2. 溢出来源与边界分析：\n- 防溢出：当数组极大且 l、r 均接近 INT_MAX/2 时，l + r 会发生有符号整型溢出变成负数，导致数组负下标越界；l + (r - l) / 2 在数学上等价且绝不会溢出。\n- while (l <= r)：闭区间 [l, r] 在 l == r 时仍含 1 个未检元素 a[l]；若误写为 l < r，会漏检单元素情形。\n- l = mid + 1 / r = mid - 1：已知 a[mid] != target，必须将 mid 排除出下一轮搜索区间；若误写为 l = mid 或 r = mid，在 l == r 或相邻区间时会陷入死循环。\n- 复杂度：每轮搜索区间至少减半，时间复杂度 O(log n)，辅助空间 O(1)。",
      tip: "闭区间 [0, n-1] 配 while(l <= r)、r = mid - 1；左闭右开 [0, n) 配 while(l < r)、r = mid。两种风格切勿混用！"
    },
    {
      id: "ce-8",
      type: "代码与设计",
      chapter: "字符串解析与安全输入",
      title: "整行文本字符分类统计与单词计数（fgets 实战）",
      prompt: "从标准输入读取一行不超过 255 字符的文本（可能包含前导空格、连续多个空格及标点），请编写核心 C 代码：\n（1）安全读取整行并剥离末尾可能存在的 '\\n'；\n（2）统计该行中英文字母、数字字符、空格及其他字符的个数；\n（3）用状态机（in_word 标志）准确统计该行中的英文单词个数（连续字母视作一个单词）。",
      keywords: ["fgets 安全读行", "strcspn 剥离 '\\n'", "isalpha / isdigit (unsigned char)", "in_word 状态机单词计数"],
      answer: "#include <stdio.h>\n#include <string.h>\n#include <ctype.h>\n\nint main(void) {\n    char line[256];\n    if (!fgets(line, sizeof(line), stdin)) return 0;\n    line[strcspn(line, \"\\n\")] = '\\0'; // 去除末尾换行符\n\n    int letters = 0, digits = 0, spaces = 0, others = 0;\n    int words = 0, in_word = 0;\n\n    for (size_t i = 0; line[i] != '\\0'; i++) {\n        unsigned char ch = (unsigned char)line[i];\n        if (isalpha(ch)) {\n            letters++;\n            if (!in_word) { words++; in_word = 1; }\n        } else {\n            in_word = 0;\n            if (isdigit(ch)) digits++;\n            else if (ch == ' ') spaces++;\n            else others++;\n        }\n    }\n    printf(\"letters=%d digits=%d spaces=%d others=%d words=%d\\n\",\n           letters, digits, spaces, others, words);\n    return 0;\n}",
      tip: "调用 <ctype.h> 的 isalpha/isdigit 时先强转为 (unsigned char)，可避免负值 char 触发未定义行为；统计单词千万不要简单用“空格数 + 1”，连续空格或首尾空格都会算错！"
    },
    {
      id: "ce-9",
      type: "代码与设计",
      chapter: "二维数组与矩阵运算",
      title: "矩阵转置与矩阵乘法（二维数组传参规范 + 维度校验）",
      prompt: "给定最大维度 #define MAXN 50：\n（1）编写函数 void transpose(const int a[][MAXN], int b[][MAXN], int r, int c)，将 r×c 矩阵 a 转置存入 c×r 矩阵 b；\n（2）编写函数 int mat_mul(const int a[][MAXN], int r1, int c1, const int b[][MAXN], int r2, int c2, int res[][MAXN])，先校验能否相乘（不能则返回 0），合法时计算 res = a × b 并返回 1。",
      keywords: ["列宽 MAXN 不可省", "b[j][i] = a[i][j]", "维度匹配 c1 == r2", "三重循环累加前清零"],
      answer: "#define MAXN 50\n\n// 1. 矩阵转置：r x c -> c x r\nvoid transpose(const int a[][MAXN], int b[][MAXN], int r, int c) {\n    for (int i = 0; i < r; i++)\n        for (int j = 0; j < c; j++)\n            b[j][i] = a[i][j];\n}\n\n// 2. 矩阵乘法：(r1 x c1) * (r2 x c2) -> (r1 x c2)\nint mat_mul(const int a[][MAXN], int r1, int c1,\n            const int b[][MAXN], int r2, int c2,\n            int res[][MAXN]) {\n    if (c1 != r2 || r1 <= 0 || c1 <= 0 || c2 <= 0 ||\n        r1 > MAXN || c1 > MAXN || c2 > MAXN) {\n        return 0; // 维度不合法\n    }\n    for (int i = 0; i < r1; i++) {\n        for (int j = 0; j < c2; j++) {\n            int sum = 0; // 必须初始化累加器为 0！\n            for (int k = 0; k < c1; k++)\n                sum += a[i][k] * b[k][j];\n            res[i][j] = sum;\n        }\n    }\n    return 1;\n}",
      tip: "常见失分点：① 忘记检查 c1 == r2；② 直接 res[i][j] += ... 却未先将 res[i][j] 清零；③ 方阵原地转置时内层循环未写 j = i + 1 导致交换两次变回原样！"
    },
    {
      id: "ce-10",
      type: "代码与设计",
      chapter: "数论算法与循环综合",
      title: "质数判定（试除法与埃氏筛）及完数 / 水仙花数综合编程",
      prompt: "（1）写出高效试除法判质数函数 int is_prime(int n)（要求用 i <= n / i 或 i * i <= n 并处理 n < 2 边界）；\n（2）写出埃拉托斯特尼筛法函数，标记 [2, N] 内全部质数并简述其时间复杂度；\n（3）写出求 [100, 999] 内全部水仙花数（各位数字立方和等于本身）与 [2, 1000] 内完数（真因子之和等于本身）的核心逻辑。",
      keywords: ["n < 2 返回 0", "i <= n / i 防溢出", "埃氏筛从 i*i 开始标记", "真因子配对求和"],
      answer: "1. 试除法判质数（O(√n)）：\nint is_prime(int n) {\n    if (n < 2) return 0;\n    if (n == 2) return 1;\n    if (n % 2 == 0) return 0;\n    for (int i = 3; i <= n / i; i += 2) // i <= n/i 避免 i*i 溢出\n        if (n % i == 0) return 0;\n    return 1;\n}\n\n2. 埃氏筛（时间复杂度 O(n log log n)）：\nvoid sieve(int n, unsigned char is_p[]) {\n    for (int i = 0; i <= n; i++) is_p[i] = (i >= 2);\n    for (int i = 2; i <= n / i; i++) {\n        if (is_p[i]) {\n            for (int j = i * i; j <= n; j += i) // 小于 i*i 的合数已被更小质因子筛去\n                is_p[j] = 0;\n        }\n    }\n}\n\n3. 水仙花数与完数核心判断：\n// 水仙花数 (100~999)：153, 370, 371, 407\nint is_narcissistic(int x) {\n    int a = x / 100, b = (x / 10) % 10, c = x % 10;\n    return a*a*a + b*b*b + c*c*c == x;\n}\n// 完数 (如 6, 28, 496)：真因子累加\nint is_perfect(int x) {\n    if (x < 2) return 0;\n    int sum = 1;\n    for (int i = 2; i <= x / i; i++) {\n        if (x % i == 0) {\n            sum += i;\n            if (i != x / i) sum += x / i; // 完全平方数避免重复加\n        }\n    }\n    return sum == x;\n}",
      tip: "判质数最常扣分的是漏掉 n <= 1 返回 0；完数成对加因子 i 和 x/i 时，务必判断 i != x / i 防止平方根被加两次！"
    },
    {
      id: "ce-11",
      type: "代码与设计",
      chapter: "结构体与 qsort 函数指针回调",
      title: "利用 qsort 回调实现结构体数组多关键字排序",
      prompt: "定义学生结构体：\ntypedef struct { char id[16]; char name[32]; int math, eng, total; } Student;\n请编写符合标准库 <stdlib.h> 中 qsort 要求的比较函数 cmp_student，实现以下多关键字排序规则：\n① 第一关键字：按总分 total 降序排列；\n② 第二关键字：总分相同时按数学成绩 math 降序排列；\n③ 第三关键字：前两者均相同时按学号 id 字典序升序排列。\n并写出调用 qsort 的完整语句。",
      keywords: ["const void * 强转", "多级关键字依次比较", "降序 (b > a) - (b < a)", "strcmp 字典序升序"],
      answer: "#include <stdlib.h>\n#include <string.h>\n\ntypedef struct {\n    char id[16];\n    char name[32];\n    int math, eng, total;\n} Student;\n\nint cmp_student(const void *pa, const void *pb) {\n    const Student *a = (const Student *)pa;\n    const Student *b = (const Student *)pb;\n    // 1. 总分降序（b 大则 b 排前，返回正数）\n    if (a->total != b->total)\n        return (b->total > a->total) - (b->total < a->total);\n    // 2. 数学成绩降序\n    if (a->math != b->math)\n        return (b->math > a->math) - (b->math < a->math);\n    // 3. 学号字典序升序\n    return strcmp(a->id, b->id);\n}\n\n// 调用方式（假设数组 stu 有 n 名学生）：\n// qsort(stu, n, sizeof(stu[0]), cmp_student);",
      tip: "牢记 qsort 比较器语义：返回负值表示 a 排在 b 前面，返回正值表示 a 排在 b 后面！升序用 a 与 b 比（strcmp(a->id, b->id)），降序把 b 放前面即可。"
    },
    {
      id: "ce-12",
      type: "代码与设计",
      chapter: "单链表指针综合",
      title: "单链表原地反转（三指针迭代）与快慢指针找中间节点",
      prompt: "已知无头结点单链表定义 typedef struct Node { int val; struct Node *next; } Node;，请分别实现：\n（1）Node *reverse_list(Node *head)：仅用 O(1) 辅助空间、O(n) 时间原地反转单链表并返回新头指针；\n（2）Node *find_middle(Node *head)：仅遍历一趟找出链表的中间节点（偶数个节点时返回偏右的第二个中间节点），并简述双指针原理。",
      keywords: ["三指针 prev/cur/next", "先保存 nxt 再断链", "快慢指针 slow/fast", "O(n) 时间 O(1) 空间"],
      answer: "1. 三指针迭代原地反转：\nNode *reverse_list(Node *head) {\n    Node *prev = NULL;\n    Node *cur = head;\n    while (cur != NULL) {\n        Node *nxt = cur->next; // ① 先暂存后继节点，防止断链丢失\n        cur->next = prev;      // ② 翻转当前节点的指针方向\n        prev = cur;            // ③ prev 前移\n        cur = nxt;             // ④ cur 前移\n    }\n    return prev; // 循环结束时 cur==NULL，prev 即新表头\n}\n\n2. 快慢指针一趟找中点：\nNode *find_middle(Node *head) {\n    Node *slow = head, *fast = head;\n    while (fast != NULL && fast->next != NULL) {\n        slow = slow->next;       // 每次走 1 步\n        fast = fast->next->next; // 每次走 2 步\n    }\n    return slow;\n}\n原理：fast 的步速是 slow 的两倍。当 fast 到达表尾（NULL 或最后节点）时，slow 恰好走了链表总长的一半；若需在偶数长度时返回偏左的第一个中点，只需初始化 fast = head->next（先判 head != NULL）。",
      tip: "反转链表务必先保存 nxt = cur->next 再改 cur->next = prev；快慢指针循环条件必须先判 fast != NULL 再判 fast->next != NULL，利用 && 短路防止空指针解引用！"
    },
    {
      id: "ce-13",
      type: "代码与设计",
      chapter: "字符串查找与压缩去重",
      title: "手写子串查找 my_strstr 与字符串去重 / 游程压缩综合编程",
      prompt: "不调用 <string.h> 中的 strstr，完成以下三个字符串编程任务：\n（1）编写 const char *my_strstr(const char *s, const char *sub)，返回子串 sub 在主串 s 中首次出现的起始指针，未找到返回 NULL（约定空子串 \"\" 返回 s）；\n（2）编写 void dedup_adjacent(char *s)，用双指针 O(n) 时间、O(1) 额外空间原地去除字符串中连续相邻的重复字符（如 \"aaabbbccddaa\" → \"abcda\"）；\n（3）编写 void compress_rle(const char *s, char *out)，实现基本游程编码压缩（如 \"aaabbc\" → \"a3b2c1\"）。",
      keywords: ["空子串边界返回 s", "朴素匹配双指针回溯", "读写双指针原地去重", "末尾补 '\\0' 与游程计数"],
      answer: "1. 手写子串查找 my_strstr：\nconst char *my_strstr(const char *s, const char *sub) {\n    if (!s || !sub) return NULL;\n    if (*sub == '\\0') return s; // 符合标准库语义：空子串匹配首位置\n    for (const char *p = s; *p != '\\0'; p++) {\n        const char *a = p, *b = sub;\n        while (*a != '\\0' && *b != '\\0' && *a == *b) {\n            a++; b++;\n        }\n        if (*b == '\\0') return p; // 子串全部匹配完成\n    }\n    return NULL;\n}\n\n2. 原地去除连续重复字符（读写双指针 O(n) / O(1)）：\nvoid dedup_adjacent(char *s) {\n    if (!s || *s == '\\0') return;\n    int w = 1; // 写指针，首字符必保留\n    for (int r = 1; s[r] != '\\0'; r++) {\n        if (s[r] != s[w - 1]) s[w++] = s[r];\n    }\n    s[w] = '\\0'; // 必须封口！\n}\n\n3. 游程长度压缩（RLE）：\nvoid compress_rle(const char *s, char *out) {\n    int i = 0, pos = 0;\n    while (s[i] != '\\0') {\n        char ch = s[i];\n        int cnt = 0;\n        while (s[i] == ch) { i++; cnt++; }\n        pos += sprintf(out + pos, \"%c%d\", ch, cnt);\n    }\n    out[pos] = '\\0';\n}",
      tip: "写 my_strstr 极易漏掉 *sub == '\\0' 的边界处理；写原地去重循环结束后千万别忘 s[w] = '\\0' 封口，否则尾部会残留旧字符！"
    },
    {
      id: "ce-14",
      type: "代码与设计",
      chapter: "递归与记忆化优化",
      title: "递归经典题——汉诺塔步骤打印与带记忆化递归对比分析",
      prompt: "（1）编写递归函数 void hanoi(int n, char from, char aux, char to)，按标准格式打印将 n 个盘子从柱子 from 借助辅助柱 aux 移动到目标柱 to 的完整移动步骤，并推导移动总次数的递推式与闭式解；\n（2）以斐波那契数列 F(n) = F(n-1) + F(n-2)（F(0)=0, F(1)=1）为例，写出带记忆化数组 memo 的递归实现 long long fib_memo(int n, long long memo[])，并对比朴素递归与记忆化递归的时间、空间复杂度。",
      keywords: ["hanoi 三步分解", "递推式 T(n)=2T(n-1)+1=2^n-1", "记忆化数组防重复计算", "O(2^n) 降至 O(n)"],
      answer: "1. 汉诺塔递归打印：\nvoid hanoi(int n, char from, char aux, char to) {\n    if (n <= 0) return;\n    hanoi(n - 1, from, to, aux);            // ① 将上面 n-1 个盘从 from 移到 aux\n    printf(\"Move %d: %c -> %c\\n\", n, from, to); // ② 将最大盘 n 直接移到 to\n    hanoi(n - 1, aux, from, to);            // ③ 将 n-1 个盘从 aux 移到 to\n}\n移动次数推导：T(1) = 1，T(n) = 2T(n - 1) + 1，递推展开得 T(n) = 2^n - 1，时间复杂度 O(2^n)，递归栈深度 O(n)。\n\n2. 带记忆化的斐波那契递归（调用前需将 memo[0..n] 初始化为 -1）：\nlong long fib_memo(int n, long long memo[]) {\n    if (n <= 1) return n;\n    if (memo[n] != -1) return memo[n]; // 命中缓存，直接返回\n    memo[n] = fib_memo(n - 1, memo) + fib_memo(n - 2, memo);\n    return memo[n];\n}\n\n3. 朴素递归 vs 记忆化递归对比：\n- 朴素递归：存在大量重叠子问题（如 F(n-2)、F(n-3) 被指数级重复计算），时间复杂度 O(2^n)，栈空间 O(n)；\n- 记忆化递归：每个状态 F(k) 仅实际计算一次并缓存，时间复杂度降至 O(n)，空间复杂度 O(n)（memo 数组 + 递归栈），n 较大时应使用 long long 防 32 位 int 溢出。",
      tip: "写 hanoi 时注意两次递归调用中三个柱子形参的位置互换：第一步 aux 和 to 互换，第三步 from 和 aux 互换；记忆化标记未计算常用 -1（而非 0，因为 F(0) 本身就是 0）！"
    },
    {
      id: "ce-15",
      type: "代码与设计",
      chapter: "双指针与有序数组归并",
      title: "两个有序数组线性归并去重与逆向原地归并（双指针 O(m+n)）",
      prompt: "给定两个非降序整型数组 a[0..m-1] 与 b[0..n-1]：\n（1）编写函数 int merge_unique(const int a[], int m, const int b[], int n, int out[])，用双指针在 O(m+n) 时间内将两数组归并到 out 中并去除所有重复元素，返回去重后的元素个数；\n（2）若数组 a 后端已预留足够空间（总容量 ≥ m + n），编写原地归并函数 void merge_inplace(int a[], int m, const int b[], int n)，并解释为何必须“从后往前”填充。",
      keywords: ["双指针 O(m+n)", "与 out[k-1] 判重", "逆向指针从 m+n-1 填充", "收尾处理剩余 b 元素"],
      answer: "1. 线性归并 + 去重（时间 O(m+n)，空间 O(m+n)）：\nint merge_unique(const int a[], int m, const int b[], int n, int out[]) {\n    int i = 0, j = 0, k = 0;\n    while (i < m || j < n) {\n        int val;\n        if (j >= n || (i < m && a[i] <= b[j])) val = a[i++];\n        else val = b[j++];\n        // 仅当 out 为空或新元素不等于上一个已写入元素时追加\n        if (k == 0 || out[k - 1] != val) out[k++] = val;\n    }\n    return k;\n}\n\n2. 原地归并（时间 O(m+n)，额外空间 O(1)）：\nvoid merge_inplace(int a[], int m, const int b[], int n) {\n    int i = m - 1, j = n - 1, k = m + n - 1;\n    while (i >= 0 && j >= 0) {\n        if (a[i] > b[j]) a[k--] = a[i--];\n        else a[k--] = b[j--];\n    }\n    // 若 b 仍有剩余较小元素则拷入前端；若仅 a 剩余则已在正确位置无需搬动\n    while (j >= 0) a[k--] = b[j--];\n}\n\n原因说明：若从前往后归并写入 a，会提前覆盖 a 中尚未比较的元素；而 a[m..m+n-1] 原本是空闲区域，从最大元素开始逆向写入位置 k = m + n - 1，因为 k 始终 ≥ i，绝不会覆盖 a 中未读取的有效数据。",
      tip: "原地归并收尾只需写 while (j >= 0) 拷贝剩余 b；若写成归并去重，注意不要只比较 a[i] == b[j]，同一个数组内部也可能有重复元素，与 out[k-1] 比较可一次性解决数组内和数组间全部去重！"
    },
    {
      id: "ce-16",
      type: "代码与设计",
      chapter: "二进制文件随机读写",
      title: "二进制学生档案文件随机定位修改（rb+ / fseek / fread / fwrite）",
      prompt: "已知定长学生档案结构体：\ntypedef struct { int id; char name[24]; double score; } Record;\n某二进制文件按顺序存有若干条 Record 记录（记录序号 k 从 1 开始计数）。请编写函数 int update_record(const char *filename, int k, double new_score)，完成以下要求：\n（1）以读写二进制模式 \"rb+\" 打开文件并判空，通过 fseek / ftell 校验第 k 条记录是否存在（越界则返回 0）；\n（2）定位并读取第 k 条记录，将其 score 更新为 new_score，再安全写回原位置，成功返回 1，失败返回 0；\n（3）说明为何在 fread 读取之后、fwrite 写回之前必须再次调用 fseek 定位。",
      keywords: ["\"rb+\" 读写不清空", "offset = (k-1)*sizeof(Record)", "fread 后须重新 fseek 写回", "fseek+ftell 越界校验"],
      answer: "#include <stdio.h>\n\ntypedef struct {\n    int id;\n    char name[24];\n    double score;\n} Record;\n\nint update_record(const char *filename, int k, double new_score) {\n    if (k < 1) return 0;\n    FILE *fp = fopen(filename, \"rb+\"); // 读写二进制且不清空原文件\n    if (!fp) return 0;\n\n    // 1. 计算文件总记录数并校验 k 是否越界\n    if (fseek(fp, 0, SEEK_END) != 0) { fclose(fp); return 0; }\n    long total = ftell(fp) / (long)sizeof(Record);\n    if (k > total) { fclose(fp); return 0; }\n\n    // 2. 定位并读取第 k 条记录（1-based -> 偏移 (k-1)*sizeof(Record)）\n    long offset = (long)(k - 1) * (long)sizeof(Record);\n    Record rec;\n    if (fseek(fp, offset, SEEK_SET) != 0 ||\n        fread(&rec, sizeof(Record), 1, fp) != 1) {\n        fclose(fp);\n        return 0;\n    }\n\n    // 3. 修改成绩并重新定位回该记录起始处写回\n    rec.score = new_score;\n    if (fseek(fp, offset, SEEK_SET) != 0 ||\n        fwrite(&rec, sizeof(Record), 1, fp) != 1) {\n        fclose(fp);\n        return 0;\n    }\n    fclose(fp);\n    return 1;\n}\n\n为何 fread 后必须再次 fseek：\n① fread 成功读取 1 条记录后，文件位置指示器已自动向后推进了 sizeof(Record) 字节（指向第 k+1 条记录开头），不重新定位直接 fwrite 会误覆盖下一条记录！\n② ISO C 标准规定，在 \"+\" 读写模式下，输入操作（fread）与输出操作（fwrite）切换时，中间必须调用定位函数（fseek / fsetpos / rewind）或清空缓冲，否则行为未定义。",
      tip: "常见失分点：① 误用 \"wb+\" 打开文件导致原档案瞬间被清空；② 忘记计算 (k - 1) * sizeof(Record) 或 fread 后直接 fwrite 覆盖了下一条记录；③ 异常返回前漏掉 fclose(fp) 导致文件句柄泄漏！"
    },
    {
      id: "ce-17",
      type: "简答论述",
      chapter: "指针进阶与数组名退化",
      title: "数组名与指针的本质区别、复杂指针声明及二维数组传参陷阱",
      prompt: "（1）为什么说“数组名不是指针变量”？列举表达式中数组名不发生指针退化的 3 种典型场景，并对比 int a[5] 与 int *p 在 sizeof、取地址及赋值上的区别；\n（2）按右左法则辨析指针数组 int *p[4]、数组指针 int (*p)[4]、const int *p 与 int *const p 的本质差异；\n（3）对 int m[3][4]，写出 m、m[0] 与 &m 各自的类型及加 1 后的字节偏移量，并解释为何不能用 int **pp 接收二维数组实参。",
      keywords: ["数组名不可作左值", "sizeof/&a/初始化不退化", "int (*p)[4] vs int *p[4]", "左定值右定向", "int ** 与二维数组不兼容"],
      answer: "1. 数组名与指针变量的本质区别：\n- 存储与左值性：int a[5] 在内存中分配连续的 5 个 int 空间，a 仅代表该连续空间起始位置的符号常量，不是变量，不能执行 a++ 或 a = p；int *p 本身是一个独立指针变量（64 位占 8B），存放某地址，可修改指向。\n- 数组名不退化为首元素指针的 3 种场景：① 作为 sizeof(a) 的操作数（求整数组字节数 20B，而非指针大小 8B）；② 作为取地址运算符 &a 的操作数（类型为 int (*)[5]，&a + 1 跳过整个数组 20B）；③ 用字符串字面量初始化字符数组时（如 char s[] = \"abc\"）。\n\n2. 复杂声明与 const 辨析：\n- 指针数组 int *p[4]：[] 优先级高于 *，p 是含 4 个 int * 元素的数组（64 位占 32B）；\n- 数组指针 int (*p)[4]：括号强制先结合 *，p 是单个指针（占 8B），指向含 4 个 int 的一维数组，p + 1 偏移 16B；\n- const int *p（等价 int const *p）：“左定值”，不能经 *p 修改目标值，但 p 可重新指向；\n- int *const p：“右定向”，p 初始化后不可改指向，但可经 *p 修改所指变量的值。\n\n3. 二维数组 int m[3][4] 类型与传参陷阱（设 sizeof(int) = 4）：\n- m 退化为指向第 0 行的数组指针 int (*)[4]，m + 1 偏移 4 × 4 = 16B；\n- m[0] 退化为指向第 0 行首元素的指针 int *，m[0] + 1 偏移 4B；\n- &m 类型为指向整个二维数组的指针 int (*)[3][4]，&m + 1 偏移 3 × 4 × 4 = 48B。\n- 为何不能用 int **pp 接收：二维数组内存是一维线性连续排布的 12 个 int，m 退化后是指向“长度 4 的数组”的指针 int (*)[4]；而 int ** 指向的是“int * 指针元素”，两者解引用步长与二级寻址语义完全不同，强行解引用 pp[i][j] 会把数组中的整数值误当作地址访问，直接引发段错误。",
      tip: "闭卷选择与简答高频铁律：形参写成 void f(int a[10]) 会退化为 int *a，函数内 sizeof(a) 永远等于指针大小；二维数组传参只能写成 int a[][4] 或 int (*a)[4]！"
    },
    {
      id: "ce-18",
      type: "简答论述",
      chapter: "存储类别与程序内存分区",
      title: "static / extern / const 作用机制与栈区、堆区、静态区内存模型",
      prompt: "（1）简述 C 语言程序运行时的五大内存分区（代码段、只读常量区、全局/静态区、栈区、堆区）及其分配方式与生命周期；\n（2）分别说明 static 修饰局部变量、全局变量和函数时的具体作用，并与 extern 跨文件声明及 const 只读限定作对比；\n（3）分析“返回局部数组地址”与“修改 char *p = \"hello\" 指向的内容”两类经典段错误/未定义行为的根源。",
      keywords: ["五大内存分区", "static 内部链接性", "extern 外部声明不分配空间", "栈帧销毁致悬空指针", ".rodata 只读常量区"],
      answer: "1. C 程序五大内存分区：\n① 代码段（.text）：存放编译后的机器指令，通常只读；\n② 只读数据段（.rodata）：存放字符串字面量与部分全局 const 常量，程序运行期有效且禁止写入；\n③ 全局/静态区（.data 存已初始化非零值，.bss 存未初始化或初始化为 0 的数据，启动前自动清零）：存放全局变量与 static 变量，生命周期贯穿整个程序；\n④ 栈区（Stack）：由编译器自动分配与回收，存放函数形参、局部变量与返回地址，函数返回即销毁，空间较小（通常几 MB）且未初始化值为随机垃圾；\n⑤ 堆区（Heap）：由程序员调用 malloc/calloc/realloc 手动申请、free 手动释放，容量大，若忘记释放会造成内存泄漏。\n\n2. static / extern / const 对比：\n- static 局部变量：存储从栈区移至静态区，生命周期变长至整个程序，仅首次执行到定义时初始化一次（默认 0），但作用域仍仅限本函数；\n- static 全局变量 / 函数：将链接属性由外部链接改为内部链接（仅限当前 .c 源文件可见），实现模块封装、防止多文件同名冲突；\n- extern 变量/函数：声明该符号定义在其他源文件或后文，不额外分配内存（除非带初始化器），用于跨文件共享全局变量；\n- const：编译期只读约束（并非一定不占内存），保护形参如 const char * 不被误改，在 C 语言中 const int n = 10 仍不能作定长数组维度（C99 变长数组除外）。\n\n3. 两类经典崩溃根源：\n- 返回局部数组地址（char *f(){ char s[16]=\"ok\"; return s; }）：s 位于函数栈帧，函数返回后栈帧被回收，主调方拿到悬空指针，解引用为未定义行为（应改由调用方传入缓冲区、或返回 static/malloc 内存）；\n- 修改字符串字面量（char *p = \"hello\"; p[0] = 'H';）：\"hello\" 位于只读常量区 .rodata，写入触发硬件页保护段错误（应写成 char s[] = \"hello\" 拷贝到可写栈数组，指针应加 const char *p 防呆）。",
      tip: "牢记 static 的两副面孔：修饰局部变量改“生命周期”（不变作用域），修饰全局变量/函数改“链接作用域”（限制在本文件内）！"
    },
    {
      id: "ce-19",
      type: "代码与设计",
      chapter: "联合体、字节序与位运算",
      title: "联合体内存共用机制、大小端判定函数与 32 位字节序反转",
      prompt: "（1）对比结构体 struct 与联合体 union 在内存分配及对齐规则上的核心区别，并计算 64 位默认对齐下 union U { char s[9]; int x; double d; } 的 sizeof(union U)；\n（2）分别用“联合体法”和“unsigned char * 指针法”编写函数 int is_little_endian(void)，判断当前机器为小端（返回 1）还是大端（返回 0），并说明大小端存储定义；\n（3）用位运算编写 uint32_t bswap32(uint32_t v)，将 32 位无符号整数按字节逆序转换（如 0x12345678 → 0x78563412）。",
      keywords: ["union 共享起始地址", "大小向上取整至最大对齐倍数", "小端低字节存低地址", "unsigned char * 按字节读取", "位掩码与移位互转"],
      answer: "1. struct vs union 内存与对齐规则：\n- struct 各成员按声明顺序依次独立分配并满足各自偏移对齐，总大小取各成员对齐最大值向上取整；\n- union 所有成员共享同一块起始地址（偏移均为 0），同一时刻仅一个成员有效；其大小至少为最大成员的字节数，且必须向上取整为所有成员最大自然对齐值的整数倍。\n- 计算 sizeof(union U)：成员大小分别为 char[9]=9B（对齐 1）、int=4B（对齐 4）、double=8B（对齐 8）。最大成员为 9B，最大对齐系数为 8，9 向上取整为 8 的倍数即 16，故 sizeof(union U) = 16。\n\n2. 大小端定义与两种判定代码：\n- 定义：小端（Little-Endian）将数据的最低有效字节（LSB）存放在最低内存地址；大端（Big-Endian，网络字节序）将最高有效字节（MSB）存放在最低地址。\n\n// 法一：联合体法\nint is_little_endian_union(void) {\n    union { unsigned int i; unsigned char c; } u;\n    u.i = 1;           // 0x00000001\n    return u.c == 1;   // 低地址字节为 0x01 即小端\n}\n\n// 法二：字节指针法\nint is_little_endian_ptr(void) {\n    unsigned int x = 1;\n    return *(unsigned char *)&x == 1;\n}\n\n3. 32 位无符号整数大小端互转：\n#include <stdint.h>\nuint32_t bswap32(uint32_t v) {\n    return ((v & 0x000000FFu) << 24) |\n           ((v & 0x0000FF00u) << 8)  |\n           ((v & 0x00FF0000u) >> 8)  |\n           ((v & 0xFF000000u) >> 24);\n}",
      tip: "求 union 大小最易踩的坑：看到 char s[9] 和 double d 直接答 9！别忘了 union 也遵守整体对齐，9 必须补齐到 8 的倍数 16；写位运算常量加后缀 u 可避免有符号左移溢出未定义行为！"
    },
    {
      id: "ce-20",
      type: "代码与设计",
      chapter: "单链表删除与动态内存安全",
      title: "带头/不带头单链表差异、删除全部匹配节点及动态内存安全规范",
      prompt: "定义结点 typedef struct Node { int val; struct Node *next; } Node;，请完成以下任务：\n（1）简述带头结点（哨兵节点）与不带头结点单链表在表头插入、删除操作时的接口差异（为何不带头结点常需返回新头指针或传递二级指针 Node **head）；\n（2）利用局部虚拟头结点 dummy，编写 Node *remove_all(Node *head, int target)，删除无头单链表中所有值等于 target 的节点并安全释放内存，返回新头指针；\n（3）编写 Floyd 快慢指针判环函数 int has_cycle(const Node *head)，并归纳动态内存管理的 4 条防泄漏与防崩溃铁律（含 realloc 正确写法）。",
      keywords: ["虚拟头结点 dummy", "二级指针 Node **", "删除连续命中不漏检", "Floyd 快慢指针判环", "realloc 临时指针接收"],
      answer: "1. 带头结点 vs 不带头结点差异：\n- 不带头结点时，插入/删除首节点会改变外部头指针 head 本身；由于 C 语言按值传参，仅传 Node *head 无法修改主调方指针，必须改为返回新头指针（head = op(head)）或传二级指针 Node **phead。\n- 带头结点（哨兵节点不存有效数据）时，所有有效节点（含首元节点）均有前驱节点，头插、头删与中间操作完全统一，无需特判空表或修改头指针本身。\n\n2. 删除所有值等于 target 的节点（含连续命中与首节点释放）：\nNode *remove_all(Node *head, int target) {\n    Node dummy = { 0, head }; // 栈上哨兵节点，免 malloc/free\n    Node *prev = &dummy;\n    while (prev->next != NULL) {\n        Node *cur = prev->next;\n        if (cur->val == target) {\n            prev->next = cur->next; // 摘链，注意 prev 不前移以继续检查新后继\n            free(cur);              // 及时释放防内存泄漏\n        } else {\n            prev = cur;\n        }\n    }\n    return dummy.next;\n}\n\n3. 快慢指针检测链表是否存在环（O(n) 时间 / O(1) 空间）：\nint has_cycle(const Node *head) {\n    const Node *slow = head, *fast = head;\n    while (fast != NULL && fast->next != NULL) {\n        slow = slow->next;\n        fast = fast->next->next;\n        if (slow == fast) return 1; // 相遇必有环\n    }\n    return 0;\n}\n\n4. 动态内存 4 条安全铁律：\n① 申请必判空（malloc/calloc 返回 NULL 时优雅退出，严禁解引用）；\n② 谁申请谁释放，杜绝覆盖原指针导致孤儿内存泄漏；\n③ 释放后立刻置 NULL（free(p); p = NULL;），杜绝悬空指针与重复释放（Double Free）；\n④ realloc 必须先用临时指针接收：void *tmp = realloc(p, new_sz); if (tmp) p = tmp;，否则扩容失败返回 NULL 会直接把原指针 p 冲掉，导致原内存永久泄漏！",
      tip: "写 remove_all 最常见的逻辑 bug 是“删完节点后仍执行了 prev = prev->next”，会导致连续两个目标值漏删第二个！只有不删除时才推进 prev。"
    },
    {
      id: "ce-21",
      type: "代码与设计",
      chapter: "经典排序实现与复杂度对比",
      title: "快速排序与归并排序核心实现及经典排序复杂度、稳定性对比",
      prompt: "（1）编写整型数组升序快速排序函数 void quick_sort(int a[], int l, int r)（双边扫描或挖坑分区）及升序归并排序函数 void merge_sort(int a[], int tmp[], int l, int r)；\n（2）完整列出冒泡、直接插入、简单选择、希尔、快速、归并、堆排序七种算法的平均/最好/最坏时间复杂度、辅助空间复杂度及稳定性；\n（3）分析快速排序在什么输入下会退化为 O(n²)，并说明工程上常用的两种优化措施。",
      keywords: ["快排分区 pivot 归位", "归并分治稳定 O(n log n)", "七大排序复杂度与稳定性", "有序数组致快排退化", "三数取中与小区间插排"],
      answer: "1. 快速排序（挖坑填数法，左闭右闭 [l, r]）：\nvoid quick_sort(int a[], int l, int r) {\n    if (l >= r) return;\n    int i = l, j = r, pivot = a[l];\n    while (i < j) {\n        while (i < j && a[j] >= pivot) j--;\n        if (i < j) a[i++] = a[j];\n        while (i < j && a[i] <= pivot) i++;\n        if (i < j) a[j--] = a[i];\n    }\n    a[i] = pivot;\n    quick_sort(a, l, i - 1);\n    quick_sort(a, i + 1, r);\n}\n\n2. 归并排序（外层预分配等长 tmp[] 避免递归中反复 malloc）：\nvoid merge_sort(int a[], int tmp[], int l, int r) {\n    if (l >= r) return;\n    int mid = l + (r - l) / 2;\n    merge_sort(a, tmp, l, mid);\n    merge_sort(a, tmp, mid + 1, r);\n    int i = l, j = mid + 1, k = l;\n    while (i <= mid && j <= r)\n        tmp[k++] = (a[i] <= a[j]) ? a[i++] : a[j++]; // <= 保证稳定性！\n    while (i <= mid) tmp[k++] = a[i++];\n    while (j <= r)   tmp[k++] = a[j++];\n    for (int p = l; p <= r; p++) a[p] = tmp[p];\n}\n\n3. 七大经典排序对比（平均 / 最好 / 最坏 / 空间 / 稳定性）：\n- 冒泡排序：O(n²) / O(n)（加提前退出标志）/ O(n²) / O(1) / 稳定\n- 直接插入：O(n²) / O(n) / O(n²) / O(1) / 稳定\n- 简单选择：O(n²) / O(n²) / O(n²) / O(1) / 不稳定\n- 希尔排序：~O(n^1.3) / O(n) / O(n²) / O(1) / 不稳定\n- 快速排序：O(n log n) / O(n log n) / O(n²) / O(log n)~O(n) / 不稳定\n- 归并排序：O(n log n) / O(n log n) / O(n log n) / O(n) / 稳定\n- 堆排序　：O(n log n) / O(n log n) / O(n log n) / O(1) / 不稳定\n\n4. 快排退化与优化：\n- 退化场景：数组本身基本有序（升序/降序）或全为重复元素且固定选端点作基准时，每次划分极度不均（1 vs n-1），递归树退化为链，时间退化为 O(n²)，栈深退化为 O(n)。\n- 优化措施：① 随机选基准或“三数取中”（首、中、尾取中位数作基准）；② 递归子区间长度 ≤ 16 时改用直接插入排序，减少递归开销；重复元素多时改用三路快排。",
      tip: "稳定性速记口诀：「快些选堆」（快排、希尔、选择、堆排）全都不稳定，其余（插排、冒泡、归并、基数）全稳定！归并排序比较必须写 a[i] <= a[j]，写成 < 就会破坏稳定性！"
    },
    {
      id: "ce-22",
      type: "简答论述",
      chapter: "预处理器宏与文件 I/O 陷阱",
      title: "带参宏副作用、do{...}while(0) 封装原理及避坑 while(!feof(fp))",
      prompt: "（1）分析以下两段带参宏定义分别存在什么严重隐患，并给出修正思路：\n  ① #define SQ(x) x * x（调用 SQ(a + 1)）；\n  ② #define MAX(a, b) ((a) > (b) ? (a) : (b))（调用 MAX(i++, j)）；\n（2）编写多语句宏时，为何惯用 do { ... } while (0) 包裹，而不是直接用普通花括号 { ... }？请用 if-else 展开示例说明；\n（3）说明为何文件循环读取严禁写成 while (!feof(fp)) { fread(...); process(...); }，并写出文本文件与二进制文件的正确循环读取范式。",
      keywords: ["预处理纯文本替换", "参数括号与二次求值副作用", "do{...}while(0) 防 if-else 悬挂", "feof 滞后触发多读一次", "以读函数返回值为循环条件"],
      answer: "1. 带参宏两大经典陷阱：\n- 陷阱① 缺括号导致优先级错乱：宏在预处理期仅做机械文本替换，SQ(a + 1) 展开为 a + 1 * a + 1 = 2a + 1 而非 (a + 1)²。修正时每个形参与整个宏体均须加括号：#define SQ(x) ((x) * (x))。\n- 陷阱② 参数多次求值副作用：MAX(i++, j) 展开为 ((i++) > (j) ? (i++) : (j))，若 i > j，i++ 会被执行两次！标准 C 中无法仅靠加括号根除带副作用实参的宏展开问题，应避免传入带 ++/--/函数调用的实参，或直接改用 static inline 内联函数（具备类型检查且实参只求值一次）。\n\n2. 多语句宏为何必须用 do { ... } while (0)：\n假设定义 #define SWAP_BAD(a, b) { int t = (a); (a) = (b); (b) = t; }，在调用：\n  if (cond) SWAP_BAD(x, y); else z = 0;\n预处理后变成：\n  if (cond) { int t = (x); (x) = (y); (y) = t; }; else z = 0;\n花括号后多出的分号 ; 构成空语句提前结束了 if，导致 else 失去匹配的 if 而直接编译报错！而写成 #define SWAP(a, b) do { int t = (a); (a) = (b); (b) = t; } while (0)（注意末尾不写分号），展开后与调用处的分号正好合成单条合法语句，在任何 if/else 分支下均安全无误。\n\n3. 为何严禁 while (!feof(fp)) 读取文件：\n- 机理：C 标准库中，文件流到达末尾时 EOF 标志并不会“提前”置位，而是在某次读取函数（fscanf / fgets / fread）真正尝试越界读到末尾并失败之后，feof(fp) 才变为非零。\n- 后果：当刚读完最后一条有效数据时 feof(fp) 仍为 0，while (!feof(fp)) 会再多进入一轮循环；此时 fread/fscanf 失败未更新缓冲区，紧接着的 process() 会把最后一条旧数据重复处理一遍（或处理垃圾值）！\n- 正确范式（直接以读取函数的返回值控制循环）：\n  · 文本按行读：while (fgets(buf, sizeof(buf), fp) != NULL) { ... }\n  · 文本格式化读：while (fscanf(fp, \"%d %s\", &id, name) == 2) { ... }\n  · 二进制块读：while (fread(&rec, sizeof(rec), 1, fp) == 1) { ... }\n  循环结束后，再用 feof(fp) 区分是正常读到文件尾，还是 ferror(fp) 发生了磁盘/流读取错误。",
      tip: "口诀记忆：「宏体参数双括号，多句套上 do-while(0) 不加分号；读文件看返回值，循环之后再用 feof/ferror 验病因！」"
    }
  ]
};
